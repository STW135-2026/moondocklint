# MoonDockLint 预编译版

MoonDockLint 是用 MoonBit 编写的 Dockerfile 静态分析、多阶段构建图（DAG）诊断、BuildKit 缓存优化与安全检查工具。程序已编译，直接分析 Dockerfile **无需安装 MoonBit、Docker 或 Python**；一键自动核对演示脚本另需 Python 3.10+（仅使用标准库，无需额外 pip 包）。

Windows 包用于 x86_64；Linux 包在 Ubuntu 24.04 x86_64 构建和测试，未验证其他发行版。请完整解压，以下命令均在解压后的目录运行。

## 先运行一键离线演示

Windows PowerShell：

```powershell
.\bin\moondocklint.exe --help
python tools/demo.py
```

Linux：

```sh
./bin/moondocklint --help
python3 tools/demo.py
```

演示会依次运行随包程序检验 `examples/` 下的规范 Go 多阶段 Dockerfile（100 分 / Grade A）、含层缓存失效与孤立阶段的多阶段 Dockerfile、安全自动修复 Unified Diff、SARIF 2.1.0 报告以及 MoonBit API 示例程序，全部核对通过后输出 `PASS`。加 `--json` 可查看完整 JSON 输出。

## 直接分析你自己的 Dockerfile

Windows PowerShell：

```powershell
.\bin\moondocklint.exe path\to\Dockerfile --graph
.\bin\moondocklint.exe path\to\Dockerfile --target dev --graph --fail-on none
.\bin\moondocklint.exe path\to\Dockerfile --diff
.\bin\moondocklint.exe path\to\Dockerfile --format sarif -o results.sarif --fail-on none
.\bin\moondocklint.exe path\to\Dockerfile --format github --fail-on none
.\bin\moondocklint.exe path\to\Dockerfile --config examples\policy.moondocklint.json
.\bin\moondocklint.exe path\to\Dockerfile --dockerignore .dockerignore --fail-on none
.\bin\moondocklint.exe path\to\Dockerfile --format markdown --fail-on none
```

Linux 将 `.\bin\moondocklint.exe` 换成 `./bin/moondocklint`。直接运行 CLI 不需要 Python。

退出码：`0` 未触及失败阈值或信息查询成功、`1` 检出问题达到 `--fail-on` 阈值或文件读写失败、`2` 参数错误；参数和文件错误仅写入 `stderr`。

## 启动随包浏览器离线 Playground

```powershell
python -m http.server -d web 8080
```

浏览器打开 `http://localhost:8080` 即可离线编辑 Dockerfile、查看 MoonBit 渲染的多阶段 SVG 构建图与自动修复 Diff。

当前为静态分析工具，不替代真实 `docker build`、完整 Bash ShellCheck 或镜像 CVE 漏洞扫描。完整文档见[项目仓库](https://github.com/STW135-2026/moondocklint)。

`BUILD.json` 记录源代码提交、工具链及各文件 SHA-256；`LICENSE`、`NOTICE.txt` 和 `licenses/` 保留完整许可与来源说明。可用 `.sha256` 文件校验压缩包完整性：Windows 用 `Get-FileHash 文件名 -Algorithm SHA256`，Linux 用 `sha256sum -c 文件名.sha256`。
