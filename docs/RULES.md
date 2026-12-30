# MoonDockLint 规则参考（40 条内置规则）

| ID | 级别 | 类别 | 自动修复 | Hadolint 别名 | 规则说明 |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `MDL001` | Warning | Security | - | `DL3002` | 最终运行阶段默认以 `root` 运行（缺失非 root `USER`） |
| `MDL002` | Error | Security | - | - | `ENV` 或 `ARG` 中疑似硬编码密码/Token/API Key |
| `MDL003` | Warning | Security | Yes | `DL3020` | 优先使用 `COPY` 而非 `ADD`（本地非归档文件及远程 URL） |
| `MDL004` | Error | Security | - | - | `RUN` 中将 `curl`/`wget` 直接管道输入 `sh`/`bash` 执行 |
| `MDL005` | Error | Security | - | `DL3004` | 容器构建中禁止使用 `sudo` |
| `MDL006` | Error | Security | - | - | `chmod 777` / `666` / `a+w` / `o+w` 过宽权限 |
| `MDL007` | Info | Security | - | - | 最终运行阶段缺失 `HEALTHCHECK` |
| `MDL008` | Warning | Security | - | `DL3007` | 基础镜像使用 `:latest` 或未固定版本标签与 `@sha256` 摘要 |
| `MDL009` | Warning | Security | - | `DL3011` | `EXPOSE` 暴露非法端口或危险管理端口（22/23/3389） |
| `MDL010` | Warning | Performance | - | - | **层缓存失效**：宽泛 `COPY . .` 写在依赖安装前 |
| `MDL011` | Warning | Performance | - | `DL3009` | `apt-get update` 单独写在独立 `RUN` 层中 |
| `MDL012` | Info | Performance | Yes | `DL3015` | `apt-get install` 缺少 `--no-install-recommends` |
| `MDL013` | Warning | Performance | Yes | `DL3009` | `apt-get install` 同层未清理 `/var/lib/apt/lists/*` |
| `MDL014` | Warning | Performance | Yes | `DL3019` | `apk add` 缺少 `--no-cache` |
| `MDL015` | Warning | Performance | Yes | `DL3042` | `pip install` 缺少 `--no-cache-dir` |
| `MDL016` | Info | Performance | - | - | 建议使用 `npm ci` 替代 `npm install` |
| `MDL017` | Info | Performance | - | `DL3059` | 连续多条 `RUN` 可合并以减少镜像层数 |
| `MDL018` | Warning | Performance | - | `DL3032` | `yum`/`dnf install` 同层未执行 `clean all` |
| `MDL019` | Warning | Multi-Stage | - | - | 多阶段构建中存在未被最终阶段引用的孤立阶段 |
| `MDL020` | Error | Multi-Stage | - | `DL3024` | 存在重复的构建阶段别名（`FROM ... AS <alias>`） |
| `MDL021` | Error | Multi-Stage | - | `DL3022` | `COPY --from` 引用了非法或后置构建阶段 |
| `MDL022` | Warning | Reliability | - | `DL3003` | `RUN` 中使用 `cd` 而非 `WORKDIR` |
| `MDL023` | Warning | Reliability | - | `DL3000` | `WORKDIR` 使用相对路径而非绝对路径 |
| `MDL024` | Warning | Reliability | - | `DL4003` | 同一构建阶段存在多个 `CMD` |
| `MDL025` | Warning | Reliability | - | `DL4004` | 同一构建阶段存在多个 `ENTRYPOINT` |
| `MDL026` | Warning | Reliability | Yes | `DL3025` | `CMD` / `ENTRYPOINT` 使用 Shell 形式（建议改为 JSON Exec 形式） |
| `MDL027` | Warning | Reliability | - | `DL4006` | `RUN` 中使用管道 `|` 但未启用 `pipefail` |
| `MDL028` | Warning | Style | Yes | `DL4000` | 使用已废弃的 `MAINTAINER` 指令 |
| `MDL029` | Style | Style | Yes | - | 使用旧版 `ENV KEY VALUE` 语法而非 `ENV KEY=VALUE` |
| `MDL030` | Error | Reliability | Yes | `DL3021` | 多源文件 `COPY` 目标路径未以 `/` 结尾 |
| `MDL031` | Style | Style | Yes | - | Dockerfile 指令关键字未统一大写 |
| `MDL032` | Style | Reliability | - | `DL3008` | `apt-get` / `apk` / `pip` 安装的软件包未固定版本号（`--strict-pinning` 可升级为 Warning） |
| `MDL033` | Warning | Reliability | Yes | `DL3014` | `apt-get install` 缺少 `-y` / `--yes`（非交互构建挂起风险） |
| `MDL034` | Error | Multi-Stage | - | - | `FROM` 引用了未在全局声明的 `ARG`（自动豁免 BuildKit 内置平台变量如 `BUILDPLATFORM`） |
| `MDL035` | Error | Security | - | - | `COPY` / `ADD` 将 `.env`、`.git`、SSH 私钥或 `.pem`/`.key` 等敏感文件打入镜像层 |
| `MDL036` | Warning | Reliability | - | `DL3005` | 在 Dockerfile 中执行 `apt-get upgrade` / `apk upgrade` / `yum`/`dnf upgrade` 全局升级 |
| `MDL037` | Warning | Security | - | - | 宽泛 `COPY . .` / `ADD . .` 对应的 `.dockerignore` 未排除 `.git` 或 `.env`（传入 `--dockerignore` 时启用） |
| `MDL038` | Error | Security | - | `DL3026` | 基础镜像来自受信任镜像仓库白名单之外（配置 `--trusted-registry` 或策略文件时启用） |
| `MDL039` | Info | Style | - | `DL3049` | 目标运行阶段缺少策略要求的必填 OCI `LABEL`（支持跨阶段继承，配置 `--require-label` 时启用） |
| `MDL040` | Warning | Reliability | Yes | `DL3027` | 使用接口不稳定的 `apt` CLI，建议改为 `apt-get` |

## 行内忽略用法

在目标指令正上方添加注释即可忽略单条或多条规则（支持 `MDL` 与 `DL` 别名）：

```dockerfile
# moondocklint ignore=MDL008
FROM node:latest

# hadolint ignore=DL3025
CMD node server.js
```
