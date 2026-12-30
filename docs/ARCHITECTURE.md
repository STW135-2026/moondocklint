# MoonDockLint 架构设计说明

本文档说明 `MoonDockLint` 的模块划分、关键工程权衡与实现原理，便于维护、二次开发及技术评审。

---

## 1. 设计目标与依赖策略

1. **核心库零外部依赖**：`ast`、`parser`、`graph`、`rules`、`report` 及根门面包 `moondocklint` 仅依赖 `moonbitlang/core`，确保核心分析能力能够无障碍编译至 **Wasm、JS、Native** 全后端。
2. **I/O 与纯计算彻底解耦**：仅 `cmd/main` 依赖 `moonbitlang/x/fs` 与 `moonbitlang/x/sys` 负责命令行参数、文件读写与进程退出码；核心逻辑全为纯函数，天然适合单元测试与浏览器沙箱运行。
3. **无损行号追踪**：解析器保留原始源码行数组（`lines`）及每条指令的 `[start_line, end_line]` 跨度，用于精确报错、源码片段高亮以及安全行级自动修复。

---

## 2. 包职责说明

| 包路径 | 职责 |
| :--- | :--- |
| `ast` | 定义核心数据结构：`Span`、`Severity`、`Category`、`Directive`、`Instruction`、`InstructionKind`、`StageGraph`、`Diagnostic`、`LintConfig`、`LintResult`。 |
| `parser` | 手写确定性解析器集合：Dockerfile 解析（CRLF 归一化、顶部指令校验、行内忽略、多行续行、单/多 Heredoc 与未闭合检测、严格 JSON Exec 数组、端口感知 `parse_image_ref`）、`.dockerignore` 解析与 `**`/`!negation` 通配匹配（`dockerignore.mbt`），以及 `.moondocklint.json` 零依赖递归下降 JSON 策略解析器（`config.mbt`）。 |
| `graph` | 多阶段构建图分析：将指令切分为全局 `ARG` 与有序 `BuildStage`；解析 `FROM <stage>`、`COPY`/`ADD --from=<stage>` 与 `RUN --mount=...,from=<stage>` 依赖边（自动区分外部镜像如 `ghcr.io/a/b:1` 与非法本地阶段引用）；支持按默认最终阶段或 `--target <stage>` 执行反向 BFS 计算 `reachable_stages` 与 `unused_stages`；内置 ASCII、Mermaid 与多通道防重叠原生 SVG 渲染器。 |
| `rules` | 分文件组织 40 条静态分析规则（`security_rules.mbt`、`cache_rules.mbt`、`reliability_rules.mbt`、`policy_rules.mbt`）、规则目录与 Hadolint 别名映射（`catalog.mbt`）、跨 `FROM <parent>` 阶段继承分析、健康分计算与排序编排（`rules.mbt`）、12 类确定性安全自动修复器（`fixer.mbt`）。 |
| `report` | 多格式输出器：ANSI 终端诊断（带源码上下文与修复提示）、严格转义 JSON、标准 SARIF 2.1.0（单/多文件合并，含 `helpUri` 与标签元数据）、GitHub Actions 注解（`--format github`）、PR 友好型 Markdown（附带 Mermaid 图）以及连续块 Unified Diff 生成器。 |
| `cmd/main` | 跨后端 CLI 入口，兼容 Wasm/Native/Node.js 参数偏移，支持多文件批量检查、`stdin` 管道模式（`-`）、`--config` 策略文件、`--dockerignore` 上下文联检、`--trusted-registry` / `--require-label`、`--target <stage>`、`-o/--output` UTF-8 输出、内置 `--demo`、自动修复写回（`--write`）和可配置 CI 退出码（`--fail-on`）。 |
| `web/bridge` | 使用 MoonBit `#export_name` 导出 13 个 ESM 函数，编译为 `web/moondocklint.mjs`，直接驱动零框架单页交互 Playground（`web/index.html`，支持目标阶段切换、策略与 `.dockerignore` 抽屉、严重级别过滤、点击诊断跳转行号与拖拽上传）。 |

---

## 3. 关键工程细节

* **镜像引用端口与标签区分（`parser/parser.mbt`）**：在 `localhost:5000/org/app` 中冒号位于最后一个 `/` 之前，属于 registry 端口而非版本标签；`parse_image_ref` 先拆分 `@digest`，再比较 `last_colon > last_slash`，避免把端口号误判为已固定版本。
* **BuildKit 缓存失效检测（`MDL010`）**：在每个构建阶段内维护状态机，记录是否在依赖安装前已先复制过依赖清单（`package.json`、`requirements.txt`、`go.mod`、`Cargo.toml`、`moon.mod` 等）；仅当未先复制清单而直接执行宽泛 `COPY . .` 且后续出现包管理器安装命令时触发警告，大幅降低误报。
* **减少误报的上下文感知与跨阶段继承**：
  * 自动沿 `FROM <parent>` 继承链传递 `USER`、`HEALTHCHECK`、`ENV PIP_NO_CACHE_DIR=1` 与 `SHELL pipefail`，避免子阶段重复告警；
  * 自动豁免 `scratch` 与 `:nonroot`（如 Distroless）基础镜像的 root/HEALTHCHECK 告警；
  * 识别 `RUN --mount=type=cache`、`RUN --mount=type=bind,from=<stage>` 与 BuildKit 内置平台参数（`BUILDPLATFORM`/`TARGETARCH` 等）；
  * 仅在可执行命令位检测 `sudo`（忽略 `echo "sudo"` 等参数文本），并区分 `API_KEY_FILE` / `.env.example` / `*.pub` 以降低安全规则误报。
* **安全幂等自动修复（`rules/fixer.mbt`）**：支持 12 类语义等价的安全自动修复（含 `apt -> apt-get` + `-y` + `--no-install-recommends` + `&& rm -rf /var/lib/apt/lists/*` 单次组合修复与 `ENV PIP_NO_CACHE_DIR=1` 感知），并在测试中验证 `autofix(autofix(x)) == autofix(x)` 的幂等性。
