# MoonDockLint 项目申报书

**项目名称：** MoonDockLint：纯 MoonBit 的 Dockerfile 静态分析与多阶段构建图诊断工具

**参赛者：** 苏天纬

**GitHub：** https://github.com/STW135-2026/moondocklint

## 用途与意义

MoonDockLint 面向使用 Docker / BuildKit 构建容器镜像的开发者与 CI 流水线，提供纯 MoonBit 实现的 Dockerfile 静态分析、多阶段构建图（DAG）检查、BuildKit 层缓存失效预警、安全合规规则与安全自动修复能力。

实际工程中，Dockerfile 常见问题包括：将宽泛的 `COPY . .` 写在依赖安装之前导致每次改代码都击穿构建缓存、多阶段构建留下未被引用的孤立阶段、最终运行阶段默认以 `root` 运行或遗漏 `HEALTHCHECK`、在 `ENV`/`ARG` 中硬编码凭证、使用 Shell 形式 `CMD` 阻断 `SIGTERM` 信号、以及包管理器缓存未清理导致镜像膨胀。MoonDockLint 将这些问题转为确定性的静态检查规则与机器可读报告，可嵌入本地 CLI、GitHub Actions（SARIF 2.1.0 / PR Markdown 报告）或编译为 JS/Wasm 在浏览器中离线运行。

## 已完成的功能

- **纯 MoonBit 解析器（`parser`）**：支持解析指令（`# syntax=` / `# escape=\` 与 `` ` ``）、跨行续行（含中间注释）、BuildKit Heredoc（`RUN <<EOF` / `COPY <<EOF`）、Exec JSON 数组与 Shell 形式、端口感知镜像引用解析（正确区分 `localhost:5000/app` 与 `:tag`）、以及行内忽略注释（同时兼容 `# moondocklint ignore=...` 与 `# hadolint ignore=...`）。
- **多阶段构建 DAG 分析与可视化（`graph`）**：识别 `FROM <stage>` 与 `COPY --from=<stage>` 依赖边，通过反向可达性找出孤立阶段、重复别名及非法前向引用，支持输出 ASCII、Mermaid 与独立 SVG 矢量图。
- **32 条内置规则（`rules`）**：覆盖安全（`MDL001`–`MDL009`）、BuildKit 缓存与体积（`MDL010`–`MDL018`）、多阶段架构（`MDL019`–`MDL021`）、可靠性与风格（`MDL022`–`MDL032`）；结合上下文避免误报（自动识别 `scratch`、`:nonroot`、`--mount=type=cache`、`PIP_NO_CACHE_DIR=1` 与 `SHELL pipefail`）。
- **安全自动修复与多格式报告（`rules/fixer`、`report`、`cmd/main`、`web`）**：支持 9 类规则的安全确定性自动修复（`--fix` / `--diff` / `--write`），输出 0–100 健康分、终端高亮、JSON、SARIF 2.1.0 与 Markdown 报告，并提供由纯 MoonBit 编译驱动的浏览器离线 Playground（`web/index.html`）。

## 复用价值与已有项目的关系

核心库（`ast`、`parser`、`graph`、`rules`、`report`）零第三方依赖，仅依赖 `moonbitlang/core`，可跨 Wasm、Wasm-GC、JavaScript 和 Native 四个目标运行；仅 CLI 入口使用官方 `moonbitlang/x/fs` 与 `moonbitlang/x/sys`。

在容器生态中已有成熟的非 MoonBit 工具（如 Haskell 的 `hadolint`、Docker Build Checks 与 `trivy config`）；在 MoonBit 生态（`mooncakes.io` 及 GitHub 公开仓库，2026-12-19 检索）中尚无同类 Dockerfile 静态分析与多阶段构建图工具。详细对比与边界见[同类项目与差异说明](DIFFERENTIATION.zh-CN.md)。

## 验证与边界

Windows 本机已通过 Wasm、Wasm-GC、JavaScript、Native 全四目标严格检查与测试（`--deny-warn`）、Native/JS release 构建、CLI 真实示例文件实跑与 Node.js ESM 接口校验；详细步骤与边界见 [MVP 验收指南](MVP.zh-CN.md) 与 [验证记录](VALIDATION.zh-CN.md)。

当前范围聚焦于静态文本与结构分析，不包含 `RUN` 内部完整 Bash 语法树（如 ShellCheck 全量规则）、镜像构建期动态文件存在性检查或 Docker Compose 多文件联动审计。开发中使用 AI 辅助检索、编码、测试与文档整理，架构与验收结果由参赛者核查把关。
