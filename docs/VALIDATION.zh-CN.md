# 验证记录

本记录对应 `0.1.0` 本地全量复核结果（2026-12-19）。完整验收命令见 [MVP 验收指南](MVP.zh-CN.md)，双平台自动检查与发布包构建见 [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)。

## 验证环境

- 操作系统：Windows 11 x86_64（MSVC）
- MoonBit 工具链：`moon 0.1.20261126 (ccd306a 2026-11-26)` / `moonc v1.0.0-rc1+3c0520448`（通过 `tools/install_toolchain.py` 锁定并校验 SHA-256）
- 依赖：`moonbitlang/x@0.5.5`（仅用于 `cmd/main` 文件读写与退出码；核心库零第三方依赖）
- Python：`3.14.5`（仅使用标准库运行演示、集成测试、源码包与发布包校验，无第三方 pip 包）
- Node.js：`v24.19.0`（用于验证 `web/moondocklint.mjs` ESM 导出）

## 门禁命令与结果

```bash
moon info
moon fmt --check
moon check --target all --deny-warn
moon test --target all --deny-warn
moon build --target native --release --deny-warn
moon build --target js --release
python tools/test_integration.py
python tools/demo.py --no-build
python tools/check_module.py
python tools/package_release.py
python tools/check_release.py
```

| 门禁项目 | 结果 |
| :--- | :--- |
| 格式与接口生成（`moon fmt --check` / `moon info`） | 通过（0 差异） |
| 全目标严格检查（`moon check --target all --deny-warn`） | 通过（0 警告 0 错误） |
| Wasm / Wasm-GC / JavaScript / Native 严格测试（`--target all --deny-warn`） | 通过，四目标各 **33/33** |
| Native Release 构建（`--target native --release --deny-warn`） | 通过（生成 `cmd/main` 与 `examples/lint_api` 原生程序） |
| JS Release 构建（`--target js --release`） | 通过，生成 `web/moondocklint.mjs` 并在 Node.js v24 验证全部 9 个导出函数 |
| CLI 端到端集成测试（`tools/test_integration.py`） | 通过，**14/14**（1.49s） |
| 离线 MVP 演示（`tools/demo.py --no-build`） | 通过（`PASS: good_go, multistage DAG, autofix diff, SARIF 2.1.0 and API example`） |
| Mooncakes 源码包消费校验（`tools/check_module.py`） | 通过（`moon package --frozen` 打出 `STW135-2026-moondocklint-0.1.0.zip`，独立消费者项目导入实跑输出 `100:1`） |
| 预编译发布包构建与沙箱校验（`tools/package_release.py` + `tools/check_release.py`） | 通过（`moondocklint-0.1.0-windows-x86_64.zip` 校验 `.sha256`、`BUILD.json` 逐文件哈希、含空格临时目录、空 `PATH` 与无 `MOON_HOME` 环境、`--help`、错误退出码 `1/2` 仅写 `stderr`、演示与缺失程序报错） |
| 核心分析库覆盖率（`moon test --enable-coverage`） | 核心包 1647 / 2031（**81.1%**），含 `rules/rules.mbt` 97.7%、`cache_rules.mbt` 92.8%、`reliability_rules.mbt` 92.4% |

## 尚需外部验证的事项

- GitHub Actions 双平台 CI（`ubuntu-24.04` 与 `windows-2025`）及 Linux 预编译包需推送公开仓库后以对应 commit 的 Actions 记录为准；
- 发布至 Mooncakes 后需补充运行 `python tools/check_module.py --registry` 验证在线包安装；
- 暂未与真实 `hadolint` 命令行在大规模公开 Dockerfile 语料库上逐条对拍。
