# 变更记录

## 0.1.0 — 2026-12-19

- 实现纯 MoonBit、零外部依赖核心分析库（`ast`、`parser`、`graph`、`rules`、`report`），通过 Wasm、Wasm-GC、JavaScript、Native 四目标 `--deny-warn` 检查与测试。
- 支持 Dockerfile 完整解析（`# syntax` / `# escape` 指令、续行与中间注释、BuildKit Heredoc、Exec/Shell 形式、端口感知镜像引用解析、兼容 `moondocklint` 与 `hadolint` 的行内忽略注释）。
- 实现多阶段构建图（DAG）分析与孤立阶段、重复别名、非法前向 `--from` 检测，支持 ASCII、Mermaid 与独立 SVG 渲染。
- 内置 32 条安全、BuildKit 缓存失效、多阶段、可靠性与风格规则（`MDL001`–`MDL032`），以及 9 类确定性安全自动修复（`--fix` / `--diff` / `--write`）。
- 提供终端高亮、JSON、SARIF 2.1.0、Markdown 多格式报告与 0–100 健康分评级；CLI 错误严格输出至 `stderr` 并区分退出码 `0 / 1 / 2`。
- 新增可执行库示例 `examples/lint_api`、纯 MoonBit 编译驱动的浏览器离线 Playground（`web/index.html`），以及离线演示、14 组 CLI 集成测试、Mooncakes 源码消费包校验和预编译发布包校验脚本（`tools/`）。
