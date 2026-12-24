# MoonDockLint 项目申报书

**项目名称：** MoonDockLint：纯 MoonBit 的 Dockerfile 静态分析与多阶段构建图诊断工具

**参赛者：** 苏天纬

**GitHub：** https://github.com/STW135-2026/moondocklint

**Mooncakes：** https://mooncakes.io/docs/STW135-2026/moondocklint

## 用途与意义

写 Dockerfile 时，很多问题要到镜像构建变慢、体积暴涨甚至上线审计时才会暴露：比如把 `COPY . .` 写在依赖安装前面导致每次改代码都击穿 BuildKit 缓存，多阶段构建改来改去留下一段不再被引用的孤立阶段，最终镜像默认以 `root` 运行、硬编码密钥，或者用 Shell 形式写 `CMD` 导致容器收不到 `SIGTERM`。

现有常用工具各有取舍：Docker Build Checks 依赖本地 Docker/BuildKit 运行时；`hadolint` 用 Haskell 编写，适合命令行检查，但体积较大、不便嵌入浏览器，也缺少多阶段构建图可视化与自动修复。MoonDockLint 用纯 MoonBit 从零实现了一套轻量静态分析器与可复用库：无需安装 Docker daemon，同一份零第三方依赖的核心代码既能编成原生 CLI 接入本地开发和 GitHub Actions（输出 SARIF 2.1.0 / Markdown 报告），也能直接编译为 JS/Wasm 在浏览器里离线分析与修复 Dockerfile。

## 已完成的功能

- **Dockerfile 解析器（`parser`）**：支持 `# syntax` / `# escape` 指令与合法性校验、跨行续行（含中间注释）、BuildKit 单/多 Heredoc（`RUN <<EOF` / `COPY <<EOF1 <<EOF2` 及未闭合检测）、严格 JSON Exec 数组与 Shell 形式、带端口的镜像名解析（区分 `localhost:5000/app` 与 `:tag`），并同时兼容 `# moondocklint ignore=` 与 `# hadolint ignore=` 行内忽略注释，方便现有项目迁移。
- **多阶段构建图分析（`graph`）**：抽取 `FROM <stage>`、`COPY`/`ADD --from=<stage>` 和 `RUN --mount=...,from=<stage>` 依赖边，支持按最终阶段或 `--target <stage>` 反向可达性定位孤立阶段、重复别名和非法前向引用，可直接输出 ASCII、Mermaid 及多通道防重叠 SVG 矢量图。
- **36 条检查规则与 10 类自动修复（`rules`）**：覆盖安全（`MDL001`–`MDL009`、`MDL035`）、BuildKit 缓存与体积（`MDL010`–`MDL018`）、多阶段结构（`MDL019`–`MDL021`、`MDL034`）以及可靠性与风格（`MDL022`–`MDL033`、`MDL036`）；支持跨 `FROM <parent>` 阶段继承分析（`USER`、`HEALTHCHECK`、`PIP_NO_CACHE_DIR`、`SHELL pipefail`）与高置信度密钥/敏感文件拦截，并提供 `--fix` / `--diff` / `--write` 幂等自动修复。
- **多格式输出与离线 Playground（`report`、`cmd/main`、`web`）**：支持多文件批量分析、`-o/--output` 导出、0–100 健康评分、终端高亮、JSON、多文件 SARIF 2.1.0、GitHub Actions 注解和 Markdown 报告；`web/index.html` 直接加载 MoonBit 编译产出的 `web/moondocklint.mjs`，支持目标阶段切换、点击跳转行号与拖拽加载本地文件，零外部前端框架即可离线运行。

## 复用价值与同类项目关系

核心包（`ast`、`parser`、`graph`、`rules`、`report`）仅依赖 `moonbitlang/core`，零第三方依赖，可在 Wasm、Wasm-GC、JavaScript 和 Native 四个目标编译运行，适合被其他 MoonBit 工具、IDE 插件或 CI 脚本直接导入复用（仅 `cmd/main` 使用官方 `moonbitlang/x@0.5.5` 做文件读写与退出码控制）。

2026-12-19 检索 `mooncakes.io` 及公开仓库，MoonBit 生态内暂未发现同类 Dockerfile 静态分析与多阶段构图工具。与 `hadolint`、Docker Build Checks、`trivy config` 的定位差异与边界详见 [相关项目与实现边界](DIFFERENTIATION.zh-CN.md)。

## 验证与边界

项目已在 Windows 本机及 GitHub Actions 双平台（`ubuntu-24.04` / `windows-2025`）通过全套校验：四目标严格检查与测试（`--deny-warn`）、19 项 CLI 与浏览器 ESM 端到端集成测试、离线 MVP 演示、源码包独立消费者导入实跑，以及双平台预编译发布包的哈希与空 `PATH` 沙箱校验；详见 [MVP 验收指南](MVP.zh-CN.md) 与 [验证记录](VALIDATION.zh-CN.md)。

边界方面，当前聚焦静态文本与构建结构分析，不包含 `RUN` 内部完整 Bash 语法树（不替代完整 ShellCheck），也不做镜像构建期文件系统检查、CVE 漏洞扫描或 `docker-compose.yml` 跨文件联动审计。开发过程中使用 AI 辅助检索、编码、测试与文档整理，架构取舍与全部验收结果均由参赛者核查把关。
