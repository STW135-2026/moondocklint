# MoonDockLint MVP 验收指南

本页提供零外部依赖（无需 Docker daemon、无需联网、无需第三方 Python 包）的端到端验收流程，支持从源码运行或直接解压预编译发布包运行。

---

## 一、一键离线演示（源码或预编译包通用）

在仓库根目录（或完整解压后的预编译包目录）运行：

```bash
python tools/demo.py
```

Linux 使用 `python3`。脚本会执行编译后的 `moondocklint` 主程序和 `moondocklint-example` 库示例程序，自动核对以下 5 项：
1. `examples/good_go.Dockerfile`：100/100（Grade A）、2 阶段、0 问题、退出码 0；
2. `examples/bad_multistage.Dockerfile`：检出 `MDL010`（层缓存失效）、`MDL019`（孤立阶段）、`MDL030`（多源 `COPY` 缺 `/`）、`MDL014`、`MDL026` 及 `unused_stages=1`、`fixable=3`；
3. `--diff` 安全自动修复：准确生成 `--no-cache`、尾部 `/` 及 Exec JSON 形式 `CMD` 补丁；
4. `examples/bad_python.Dockerfile --format sarif`：合法 SARIF 2.1.0，注册全部 40 条规则；
5. `examples/lint_api` 可执行库示例：输出 `good_go=100/100 (Grade A), multistage=36->65/100 (unused_stages=1, fixes=3)`。

全部通过后输出：

```text
PASS: good_go, multistage DAG, autofix diff, SARIF 2.1.0 and API example
```

加 `--json` 可直接输出核对后的多阶段分析完整 JSON。

---

## 二、全套工程门禁验证（源码目录）

```bash
moon fmt --check
moon info
moon check --target all --deny-warn
moon test --target all --deny-warn
moon test --target all --release --deny-warn
moon build --target native --release --deny-warn
moon build --target js --release
python tools/test_integration.py
python tools/check_module.py
python tools/package_release.py
python tools/check_release.py
```

检验内容覆盖：
- **四目标严格检查与单元测试**：`wasm`、`wasm-gc`、`js`、`native` 调试态与 `--release` 发布态均 0 警告且全部通过；
- **22 组 CLI 与浏览器 ESM 端到端集成测试**（`tools/test_integration.py`）：覆盖 `stdin` 管道模式（`-`）、`--config` 策略文件、`--dockerignore`、受信任镜像源与必填 OCI 标签、多文件批量分析、`--target`、`-o/--output`、多格式输出、`--write` 幂等修复以及 `web/moondocklint.mjs` 同步与 Node.js ESM 13 导出函数实跑；
- **独立消费者源码包验证**（`tools/check_module.py`）：执行 `moon package --frozen`，在干净临时项目中作为依赖导入并实跑；
- **独立预编译发布包沙箱校验**（`tools/check_release.py`）：校验 `.sha256` 与 `BUILD.json` 逐文件哈希，解压到仓库外**含空格路径**，清空 `PATH` 并移除 `MOON_HOME` 后验证 `--help`、错误退出码、`demo.py` 及缺失二进制文件时的友好报错。

---

## 三、浏览器离线 Playground 验收

```bash
python -m http.server -d web 8080
```

浏览器打开 `http://localhost:8080`：
- 切换 5 组预设 Dockerfile（含 BuildKit 高级示例）实时分析评分与诊断卡片，点击诊断可跳转对应源码行；
- 切换 Target Stage 与严重级别过滤，查看 MoonBit 原生渲染的多阶段构建 DAG 矢量 SVG 图并一键下载；
- 支持拖拽或上传本地 Dockerfile，展开策略与 `.dockerignore` 面板实时校验 `MDL037`/`MDL038`/`MDL039`，点击 **Apply Safe Auto-Fix** 一键修复，并查看/复制彩色 Diff、SARIF 2.1.0、Markdown、GitHub CI 注解与可搜索的 40 条规则总表。

---

## 当前边界

- 静态分析不执行 `docker build`，不替代真实构建验证或镜像 CVE 扫描；
- `RUN` 内联命令检查面向高频安全/缓存/可靠性模式，不包含完整 Bash ShellCheck 语法树；
- 暂不支持 `docker-compose.yml` 跨文件审计。
