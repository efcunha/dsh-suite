# dsh-docker 验证记录

## 2026-10-26：0.4.3

[本次修复、回归与未验收范围](validation-0.4.3.md)。

本页整理原 README 的历史验证说明，保留当时的版本、日期与范围。自动测试、启动检查、浏览器操作和真实服务验收分别记录，不能相互替代。更详细的版本验收文件仍保留在仓库中。

## Bundle 安装

本页记录的验证均在 DSH 的 **desktop** 与 **web** 配置中完成。以下说明与组装该验证 bundle 时使用的安装方式一致。

### 在 DSH 中安装

本插件以 npm 包形式分发，可安装到 DSH 的 **desktop** 配置（本机应用）或 **web** 配置（DSH web）。

**desktop 配置：**

```bash
dsh plugin --profile desktop add @stardustlc/dsh-docker
```

**web 配置：**

```bash
dsh plugin --profile web add @stardustlc/dsh-docker
```

在界面中，等价操作是 **Plugins → Add plugin** 并填写包名。安装后需**重启 DSH**：配置组合会在启动时重建。

宿主要求：DSH `>=0.2.2-rc.3`。

### npm 版本与本仓库的差异

上述命令安装的是 **npm 上已发布的最新版本**，它可能**早于**本仓库中的代码——用 `npm view @stardustlc/dsh-docker version`
核对，并与本包 `package.json` 中的 `version` 比较。若要运行此处的代码，请用 `link:` 安装本地目录：
它会创建符号链接，插件直接从该目录加载代码——无需重新构建，也无需发布：

```bash
dsh plugin --profile desktop add link:/absolute/path/dsh-suite/packages/docker
dsh plugin --profile web    add link:/absolute/path/dsh-suite/packages/docker
```

套件的完整指南（包矩阵、本地安装、移除、更新与验证）见
[`docs/INSTALL.md`](https://github.com/efcunha/dsh-suite/blob/main/docs/INSTALL.md).

### 安装验证

- `docker_health` 检查 Docker daemon 连通性，以及当前配置中启用的审批门。
- `pnpm install` 与 `pnpm test` 可在本地 checkout 中复现该包的测试套件。
- 验证结束后如需从配置中移除插件，见[使用说明](USAGE.zh.md#卸载)中的卸载章节。

## 原中文记录

验证宿主：官方源码构建的 Harness `0.2.0-rc.1`（commit `407e65c8`）+ Node `24.16.0`（2026-09-28）。36 项插件测试在隔离环境全部通过；同一个宿主里 18 个插件共同加载，注册 7 个工具，工具 schema 与健康检查契约通过。本轮未启用真实端口与外部服务。

## Original English record

Validation host: Harness `0.2.0-rc.1` built from official sources (commit `407e65c8`) with Node `24.16.0` on 2026-09-28. All 36 plugin tests pass in an isolated environment; all 18 plugins mount together in one host registering 7 tools, with tool schemas and health-check contracts passing. No live ports or external services were exercised in this round.

2026-09-13 fix: retain the service receiver when calling `subprocess.spawn`, preventing failures caused by passing the method as an unbound callback. Verified against a real isolated host subprocess service. `docker_ps` passes through the real host subprocess service with a Node child producing fixed Docker output. A live Docker daemon was not used.
