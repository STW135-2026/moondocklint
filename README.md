# MoonDockLint

[![MoonBit Checks](https://github.com/STW135-2026/moondocklint/actions/workflows/ci.yml/badge.svg)](https://github.com/STW135-2026/moondocklint/actions/workflows/ci.yml)
[![mooncakes.io](https://img.shields.io/badge/mooncakes.io-STW135--2026%2Fmoondocklint%400.3.0-blue)](https://mooncakes.io/docs/STW135-2026/moondocklint)

MoonDockLint 是用纯 MoonBit 编写的 Dockerfile 静态分析器、多阶段构建图（DAG）诊断工具、BuildKit 层缓存顾问与安全检查器。核心库零第三方依赖，可在 Wasm、Wasm-GC、JavaScript 和 Native 四个目标运行，同时提供命令行 CLI、可复用 MoonBit API 与纯 MoonBit 编译驱动的浏览器离线 Playground。

## 用来做什么

在日常容器开发和 CI 中，Dockerfile 常见隐患（如将 `COPY . .` 写在依赖安装前击穿 BuildKit 缓存、多阶段构建遗留未引用的孤立阶段、最终阶段默认以 `root` 运行、硬编码密钥、未清理包管理器缓存或 Shell 形式 `CMD` 阻断 `SIGTERM`）往往直到构建变慢或上线审计才被发现。

MoonDockLint 无需安装 Docker daemon，即可在本地终端、CI 流水线或浏览器中离线解析 Dockerfile，给出精确行号定位、多阶段构建图、0–100 健康评分、安全自动修复补丁及 SARIF 2.1.0 / Markdown 报告。与其他语言工具的对比和边界见[相关项目与差异说明](docs/DIFFERENTIATION.zh-CN.md)。

## 已实现的范围

| 模块 | 支持内容 |
| :--- | :--- |
| 解析器 (`parser`) | Dockerfile 解析（`# syntax`/`# escape` 校验、跨行续行、BuildKit 单/多 Heredoc、严格 JSON Exec 数组、端口感知镜像引用、行内忽略）+ 纯 MoonBit `.dockerignore` 解析与 `**`/`!negation` 通配匹配 + `.moondocklint.json` 策略解析 |
| 多阶段构建图 (`graph`) | 识别 `FROM <stage>`、`COPY`/`ADD --from=<stage>` 与 `RUN --mount=...,from=<stage>` 依赖边，支持 `--target <stage>` 反向可达性检测孤立阶段、重复别名及非法前向引用，输出 ASCII / Mermaid / 多通道彩色 SVG 矢量图 |
| 规则引擎 (`rules`) | 40 条内置规则（`MDL001`–`MDL040`），覆盖安全、BuildKit 缓存与体积、多阶段架构、可靠性与风格，以及 `.dockerignore` 联检（`MDL037`）、受信任镜像源白名单（`MDL038`）、必填 OCI 标签（`MDL039`）与 `apt` 脚本兼容检查（`MDL040`）；支持跨 `FROM <parent>` 阶段继承 |
| 安全自动修复 (`rules/fixer`) | 12 类安全确定性自动修复（`--fix` / `--diff` / `--write`，含 `apt -> apt-get -y --no-install-recommends ... && rm -rf /var/lib/apt/lists/*` 单次组合修复与 `PIP_NO_CACHE_DIR` 感知），经幂等测试验证 |
| 报告与 CLI (`report`, `cmd/main`) | 终端高亮（ANSI）、JSON、SARIF 2.1.0（单/多文件合并，含 `helpUri` 与标签元数据）、GitHub Actions 注解（`--format github`）、Markdown（含 Mermaid 图）、Unified Diff；支持多文件批量检查、`stdin` 管道（`-`）、`--config`、`--dockerignore`、`--trusted-registry`、`--require-label`、`--target`、`-o/--output` 与明确退出码 `0 / 1 / 2` |
| 浏览器 Playground (`web/`) | 由 `web/bridge` 经 `moon build --target js --release` 编译为 `web/moondocklint.mjs`（13 个 ESM 导出），支持目标阶段切换、企业策略与 `.dockerignore` 面板、严重级别过滤、点击诊断跳转源码行、本地文件拖拽上传与结果下载，零外部前端框架离线运行 |

当前仅做静态文本与结构分析，不包含 `RUN` 内联完整 Bash 语法树（ShellCheck 全量规则）、镜像 CVE 漏洞扫描或 `docker-compose.yml` 跨文件联动审计。

## 安装方式

### 1. 作为 MoonBit 依赖库安装（推荐）

要求 `moonc >= 1.0.0-rc3`：

```bash
moon add STW135-2026/moondocklint
```

### 2. 从源码构建原生 CLI

```bash
git clone https://github.com/STW135-2026/moondocklint.git
cd moondocklint

# 若本机 moonc 低于 1.0.0-rc3，可使用随仓脚本安装锁定版工具链到隔离目录（不覆盖全局 ~/.moon）
python tools/install_toolchain.py ./moon-rc3

# 编译原生 Release CLI（生成 _build/native/release/build/cmd/main/main.exe）
moon build --target native --release --deny-warn
```

### 3. 直接使用预编译发布包（无需安装 MoonBit 或 Docker）

可从 [GitHub Actions](https://github.com/STW135-2026/moondocklint/actions/workflows/ci.yml) 最新通过的工作流下载 `moondocklint-ubuntu-24.04`（Linux x86_64）或 `moondocklint-windows-2025`（Windows x86_64）产物，完整解压后直接运行 `bin/moondocklint`（详见 [预编译包说明](docs/BINARY.zh-CN.md)）。

## 一键离线验收演示

无需 Docker daemon 或第三方 Python 包（仅需 Python 3.10+ 标准库）：

```bash
python tools/demo.py
```

演示会自动构建（或在预编译发布包中直接使用随包二进制），核对 `examples/good_go.Dockerfile`（100 分 Grade A）、`examples/bad_multistage.Dockerfile`（缓存失效 + 孤立阶段 + 自动修复 Diff）、`examples/bad_python.Dockerfile`（SARIF 2.1.0）以及可执行库示例 `examples/lint_api`，全部通过后输出 `PASS`。详细验收步骤见 [MVP 验收指南](docs/MVP.zh-CN.md)。

## 命令行用法

```bash
# 分析规范的多阶段 Go + Distroless Dockerfile 并展示 ASCII 构建图
moon run cmd/main -- examples/good_go.Dockerfile --graph

# 分析带缓存失效与孤立阶段的多阶段 Dockerfile
moon run cmd/main -- examples/bad_multistage.Dockerfile --graph --fail-on none

# 指定目标阶段（--target）分析 BuildKit 高级示例并输出 GitHub Actions 注解
moon run cmd/main -- examples/bad_buildkit.Dockerfile --target dev --graph --fail-on none
moon run cmd/main -- examples/bad_buildkit.Dockerfile --format github --fail-on none

# 输出安全自动修复的 Unified Diff
moon run cmd/main -- examples/bad_multistage.Dockerfile --diff

# 多文件批量输出合并后的 SARIF 2.1.0 报告到指定文件
moon run cmd/main -- examples/good_go.Dockerfile examples/bad_python.Dockerfile --format sarif -o results.sarif --fail-on none

# 输出含 Mermaid 图的 Markdown PR 报告
moon run cmd/main -- examples/bad_multistage.Dockerfile --format markdown --fail-on none

# 指定策略配置文件或 .dockerignore 联检，以及 Unix 管道 stdin 模式
moon run cmd/main -- examples/good_go.Dockerfile --config examples/policy.moondocklint.json
moon run cmd/main -- examples/bad_node.Dockerfile --dockerignore examples/sample.dockerignore --fail-on none
cat examples/good_go.Dockerfile | moon run cmd/main -- - --format json

# 列出全部 40 条内置规则，或运行内置 --demo 示例（node|python|multistage|buildkit|good）
moon run cmd/main -- --rules
moon run cmd/main -- --demo buildkit --graph --fail-on none
```

退出码：`0` 通过或信息查询成功、`1` 命中 `--fail-on` 阈值（支持 `error|warning|info|style|none`）或文件读写失败、`2` 参数错误或未知 `--target` 阶段（错误仅输出到 `stderr`）。完整参数说明可运行 `moon run cmd/main -- --help`。

## 启动浏览器离线 Playground

```bash
# （可选）从 MoonBit 源码重新编译浏览器 ESM 模块
moon build --target js --release
cp _build/js/release/build/web/bridge/bridge.js web/moondocklint.mjs

# 启动本地静态服务器后访问 http://localhost:8080
python -m http.server -d web 8080
```

## 作为 MoonBit 库使用

在 `moon.mod` 的 `import` 中加入 `"STW135-2026/moondocklint@0.3.0"`，并在 `moon.pkg` 中导入 `"STW135-2026/moondocklint" @dock`。完整可执行示例见 [examples/lint_api/main.mbt](examples/lint_api/main.mbt)：

```moonbit
let (_, src) = @dock.demo_dockerfile("multistage")
let result = @dock.lint(src, source_name="Dockerfile")
let fixed = @dock.autofix(src)
println(@dock.format_terminal(result, show_graph=true))
println(@dock.format_unified_diff(src, fixed.fixed_source))
```

运行 `python tools/check_module.py` 可验证打包后的源码包，运行 `python tools/check_module.py --registry` 可直接从 [mooncakes.io](https://mooncakes.io/docs/STW135-2026/moondocklint) 拉取 `STW135-2026/moondocklint@0.3.0` 并在全新独立 MoonBit 消费者项目中编译实跑。

## 全套检查、集成测试与发布包验证

```bash
moon fmt --check
moon info
moon check --target all --deny-warn
moon test --target all --deny-warn
moon test --target all --release --deny-warn
moon build --target native --release --deny-warn
moon build --target js --release
python tools/test_integration.py
python tools/demo.py --no-build
python tools/check_module.py
python tools/package_release.py
python tools/check_release.py
```

## 文档与资料

* [项目申报书](docs/PROPOSAL.zh-CN.md) · [变更记录](CHANGELOG.md)
* [MVP 离线验收指南](docs/MVP.zh-CN.md) · [验证记录与覆盖率](docs/VALIDATION.zh-CN.md)
* [相关项目与差异说明](docs/DIFFERENTIATION.zh-CN.md) · [预编译包说明](docs/BINARY.zh-CN.md)
* [架构设计说明](docs/ARCHITECTURE.md) · [40 条规则参考表](docs/RULES.md)

本项目全部源码采用 [Apache-2.0](LICENSE) 许可，规则设计参考 Docker 官方最佳实践、Hadolint 公开规则与 SARIF 2.1.0 规范，未复制任何第三方实现源码。
