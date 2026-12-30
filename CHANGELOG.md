# 变更记录

## 0.3.0 — 2026-12-30

- **工具链与 CI 升级至 `moonc v1.0.0-rc3+59b6157b9`**：
  - 锁定并 SHA-256 校验双平台 `moonc v1.0.0-rc3+59b6157b9` 工具链；CI 新增四目标发布态测试 `moon test --target all --release --deny-warn`；新增 `.moonignore` 精简 `mooncakes.io` 发布包体积。
- **跨文件 `.dockerignore` 分析与企业级策略即代码（`.moondocklint.json`）**：
  - 新增纯 MoonBit `.dockerignore` 解析与通配匹配器（`parser/dockerignore.mbt`，支持 `#` 注释、`!` 取反、`*`/`?`/`**` 通配与目录前缀匹配）。
  - 新增纯 MoonBit 零依赖 `.moondocklint.json` JSON 策略解析器（`parser/config.mbt`）与 `LintPolicy` / `lint_with_policy` 公共 API。
- **规则引擎升级至 40 条内置规则（`MDL001`–`MDL040`）与 12 类安全自动修复**：
  - 新增 `MDL037`（宽泛 `COPY . .` 对应 `.dockerignore` 未排除 `.git`/`.env`）、`MDL038`（受信任镜像仓库白名单校验，别名 `DL3026`）、`MDL039`（目标阶段必填 OCI `LABEL` 校验，支持跨阶段继承，别名 `DL3049`）与 `MDL040`（避免在脚本中使用不稳定 `apt` CLI，别名 `DL3027`）。
  - 新增 `MDL040`（`apt -> apt-get`）与单行 `MDL013`（追加 `&& rm -rf /var/lib/apt/lists/*`）自动修复，单次即可将 `RUN apt update && apt install curl=8.5.0-1` 幂等修复为符合最佳实践的完整命令。
- **CLI 与浏览器 Playground 增强**：
  - CLI 新增 `stdin` 管道模式（`moondocklint -`）、`--config <file>`、`--dockerignore <file>`、`--trusted-registry <list>` 与 `--require-label <list>`；新增示例策略 [examples/policy.moondocklint.json](examples/policy.moondocklint.json) 与 [examples/sample.dockerignore](examples/sample.dockerignore)。
  - `web/bridge` 扩展至 13 个 ESM 导出（新增 `lint_json_with_policy`）；`web/index.html` 新增可折叠企业策略与 `.dockerignore` 交互面板及 40 条可搜索规则表。

## 0.2.0 — 2026-12-23

- **解析器与多阶段构建图升级**：
  - `parser` 支持 BuildKit 多 Heredoc（如 `COPY <<EOF1 <<EOF2 /app/`）、未闭合 Heredoc 与非法 `# escape` 指令报错，以及严格 JSON Exec 数组解析（拒绝尾随逗号）。
  - `graph` 支持解析 `RUN --mount=type=bind|cache,from=<stage>` 跨阶段依赖边，避免现代 BuildKit 多阶段构建误报孤立阶段；新增 `--target <stage>` 目标阶段可达性分析与多通道防重叠彩色 SVG 渲染。
- **规则引擎升级至 36 条内置规则（`MDL001`–`MDL036`）与 10 类自动修复**：
  - 新增 `MDL033`（`apt-get install` 缺少 `-y`，支持自动修复，别名 `DL3014`）、`MDL034`（`FROM` 引用未在全局声明的 `ARG`，豁免 BuildKit 内置平台变量）、`MDL035`（拦截 `COPY`/`ADD` 打入 `.env`/`.git`/私钥/证书密钥等敏感文件）、`MDL036`（避免系统级 `apt-get/apk/yum/dnf upgrade`，别名 `DL3005`）。
  - 实现跨 `FROM <parent>` 阶段继承分析（自动继承 `USER`、`HEALTHCHECK`、`ENV PIP_NO_CACHE_DIR=1` 与 `SHELL pipefail`）；修复 `sudo` 非命令位误报；增强 `MDL002` 高置信度凭证字面量（GitHub PAT、AWS AKIA、含密码数据库连接 URI）识别；扩展 `MDL010` 对 `ADD . .` 与 Bun/uv/pdm/dotnet/Maven/Elixir/MoonBit 清单与命令的支持。
  - 加固自动修复器：`autofix` 同步尊重继承/本地 `PIP_NO_CACHE_DIR=1`、支持 `MDL033` + `MDL012` 单次组合修复、兼容行尾空格与大小写敏感边界。
- **报告、CLI 与离线 Playground 升级**：
  - 新增 `--format github`（GitHub Actions 行级注解）、多文件合并 SARIF 2.1.0（补充 `helpUri` 与标签元数据）及连续块 Unified Diff；CLI 新增多文件批量检查、`--target <stage>`、`-o/--output` UTF-8 写入、`--fail-on info|style` 与 `--demo buildkit`。
  - `web/bridge` 扩展至 12 个 ESM 导出函数；`web/index.html` 新增目标阶段切换、严重级别过滤、Strict Pinning 开关、点击诊断跳转行号、拖拽加载本地 Dockerfile、复制/下载输出与可搜索 36 条规则表。
  - 新增 `examples/bad_buildkit.Dockerfile`，扩充单元测试与 19 项 CLI/Node ESM 端到端集成校验（含 `web/moondocklint.mjs` 同步性检查）。

## 0.1.0 — 2026-12-19

- 实现纯 MoonBit、零外部依赖核心分析库（`ast`、`parser`、`graph`、`rules`、`report`），通过 Wasm、Wasm-GC、JavaScript、Native 四目标 `--deny-warn` 检查与测试。
- 支持 Dockerfile 完整解析（`# syntax` / `# escape` 指令、续行与中间注释、BuildKit Heredoc、Exec/Shell 形式、端口感知镜像引用解析、兼容 `moondocklint` 与 `hadolint` 的行内忽略注释）。
- 实现多阶段构建图（DAG）分析与孤立阶段、重复别名、非法前向 `--from` 检测，支持 ASCII、Mermaid 与独立 SVG 渲染。
- 内置 32 条安全、BuildKit 缓存失效、多阶段、可靠性与风格规则（`MDL001`–`MDL032`），以及 9 类确定性安全自动修复（`--fix` / `--diff` / `--write`）。
- 提供终端高亮、JSON、SARIF 2.1.0、Markdown 多格式报告与 0–100 健康分评级；CLI 错误严格输出至 `stderr` 并区分退出码 `0 / 1 / 2`。
- 新增可执行库示例 `examples/lint_api`、纯 MoonBit 编译驱动的浏览器离线 Playground（`web/index.html`），以及离线演示、14 组 CLI 集成测试、Mooncakes 源码消费包校验和预编译发布包校验脚本（`tools/`）。
