# 相关项目与实现边界

复核日期：2026-12-19。检索范围：`mooncakes.io` 包索引与 GitHub 公开仓库（检索关键词包括 `dockerfile moonbit`、`hadolint moonbit`、`docker lint moonbit`、`container moonbit`）。发布前未在 `mooncakes.io` 检索到同类纯 MoonBit Dockerfile 静态分析器；公开检索仅反映检索当天的索引状态，不代表不存在未收录或私有项目。

## 与相关工具的对比与边界

| 项目 / 工具 | 实现语言 | 已有核心能力 | MoonDockLint 的定位与边界 |
| :--- | :--- | :--- | :--- |
| [hadolint/hadolint](https://github.com/hadolint/hadolint) | Haskell | 成熟的 Dockerfile 规则集（`DL*`）并内置 ShellCheck 对 `RUN` 内联 Shell 做深度检查 | 非 MoonBit 工具，体积较大且不面向浏览器/Wasm 嵌入。MoonDockLint 提供纯 MoonBit 零依赖核心库，额外强化 **BuildKit 缓存失效（`MDL010`）**、**多阶段 DAG 孤立阶段检测与 SVG/Mermaid 可视化**及**安全自动修复 Diff**，同时兼容 `# hadolint ignore=DL*` 注释便于迁移；但**不声称替代完整 ShellCheck** |
| [Docker Build Checks](https://docs.docker.com/reference/build-checks/) | Go (BuildKit) | 集成在 BuildKit 构建器内，可结合实际构建上下文检查参数与指令 | 强依赖 Docker/BuildKit 运行时。MoonDockLint 无需安装或启动 Docker daemon，可在任意 CI、本地终端或浏览器离线运行 |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) (`trivy config`) | Go | 覆盖 IaC（Terraform/K8s/Dockerfile）与镜像 CVE 漏洞扫描 | 重型综合安全扫描器。MoonDockLint 聚焦 Dockerfile 静态分析、构建图可视化与轻量库集成，不做镜像层 CVE 数据库扫描 |
| `mooncakes.io` 现有基础设施库（如 `moonbit-community/yaml`、`moonbit-community/mermaid`） | MoonBit | 通用格式解析或图表渲染 | 职责正交；MoonDockLint 面向 Dockerfile 领域语义、规则诊断与自动修复 |

## 原创性与参考来源

- 本仓库全部 MoonBit 源码（词法/语法/策略/`.dockerignore` 解析、多阶段 DAG 分析与 SVG/Mermaid 渲染、40 条规则实现、12 类自动修复器、终端/JSON/SARIF/GitHub 注解/Markdown 报告器、CLI 与浏览器 Playground）均为从零原创编写，未拷贝上述任何工具的源代码。
- 规则设计思路参考了行业公开规范与最佳实践（Docker 官方 Dockerfile Best Practices、Docker Build Checks、Hadolint 公开规则列表及 OASIS SARIF 2.1.0 规范）。
- `cmd/main` 的文件读写与退出码调用官方扩展包 `moonbitlang/x@0.5.5`；核心分析库仅依赖 `moonbitlang/core`。
- 本文档说明的是功能与架构边界，不替代组委会对原创性与重复性的独立评审。
