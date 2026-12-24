# 验证记录

本记录对应 `0.2.0` 本地全量复核与双平台 CI 验证结果（2026-12-23）。完整验收命令见 [MVP 验收指南](MVP.zh-CN.md)，双平台自动检查与发布包构建见 [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)。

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
| Wasm / Wasm-GC / JavaScript / Native 严格测试（`--target all --deny-warn`） | 通过，四目标各 **44/44** |
| Native Release 构建（`--target native --release --deny-warn`） | 通过（生成 `cmd/main` 与 `examples/lint_api` 原生程序） |
| JS Release 构建（`--target js --release`） | 通过，生成 `web/moondocklint.mjs` 并在 Node.js v24 验证全部 12 个导出函数与字节同步 |
| CLI 与 Web ESM 端到端集成测试（`tools/test_integration.py`） | 通过，**19/19**（2.22s） |
| 离线 MVP 演示（`tools/demo.py --no-build`） | 通过（`PASS: good_go, multistage DAG, autofix diff, SARIF 2.1.0 and API example`） |
| Mooncakes 源码包消费与在线注册表校验（`tools/check_module.py`） | 通过（本地 `moon package --frozen` 与线上 `python tools/check_module.py --registry` 均在独立消费者项目导入 `STW135-2026/moondocklint@0.2.0` 实跑输出 `100:1`） |
| 预编译发布包构建与沙箱校验（`tools/package_release.py` + `tools/check_release.py`） | 通过（`moondocklint-0.2.0-windows-x86_64.zip` 校验 `.sha256`、`BUILD.json` 逐文件哈希、含空格临时目录、空 `PATH` 与无 `MOON_HOME` 环境、`--help`、错误退出码 `1/2` 仅写 `stderr`、演示与缺失程序报错） |
| 核心分析库覆盖率（`moon test --enable-coverage`） | 核心包 2179 / 2640（**82.5%**），含 `rules/rules.mbt` 95.5%、`reliability_rules.mbt` 91.6%、`cache_rules.mbt` 90.3%、`graph.mbt` 87.3% |

## GitHub Actions 双平台 CI 验证

- 工作流记录（`v0.2.0`）：[MoonBit Checks #5](https://github.com/STW135-2026/moondocklint/actions/runs/51369748838)（commit `62194f2`，分支 `main`，状态 **Success**）
- `verify-and-package (ubuntu-24.04)`：通过，在洁净 Linux 环境完成全目标严格检查与测试（44/44）、19 项 CLI + Node ESM 集成测试、MVP 演示、源码包独立消费校验，以及 Linux x86_64 预编译发布包打包与沙箱校验，已上传产物 `moondocklint-ubuntu-24.04`（`722 KB`）
- `verify-and-package (windows-2025)`：通过，在洁净 Windows 环境完成全部同口径校验与 Windows x86_64 预编译发布包打包校验，已上传产物 `moondocklint-windows-2025`（`482 KB`）

## Mooncakes.io 在线发布验证

- 已发布模块：[STW135-2026/moondocklint@0.2.0](https://mooncakes.io/docs/STW135-2026/moondocklint)（发布时间 `2026-12-24`，License `Apache-2.0`）
- 在线安装校验：`python tools/check_module.py --registry` 在干净临时消费者项目中直接从 `mooncakes.io` 安装 `STW135-2026/moondocklint@0.2.0` 并编译实跑通过（`PASS: STW135-2026/moondocklint@0.2.0 from Mooncakes: 100:1`）

## 尚需外部验证的事项

- 暂未与真实 `hadolint` 命令行在大规模公开 Dockerfile 语料库上逐条对拍。
