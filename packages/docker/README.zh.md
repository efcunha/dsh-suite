**简体中文** · [English](README.en.md)

# Docker

> **在 DeepSeek Harness 里只读巡检容器与日志，审批确认后再执行变更。**

DeepSeek Harness（`>=0.2.2-rc.3`）Docker 管理插件：提供容器/镜像状态巡检、日志排障与受宿主审批保护的 `exec` 及生命周期操作，支持 Cordis 热重载清理。

[![npm](https://img.shields.io/npm/v/@stardustlc/dsh-docker)](https://www.npmjs.com/package/@stardustlc/dsh-docker) [![downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-docker-downloads.svg)](https://www.npmjs.com/package/@stardustlc/dsh-docker) [![total downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-docker-total-downloads.svg)](https://www.npmjs.com/package/@stardustlc/dsh-docker)

**[核心能力](#核心能力) · [在 DSH 中安装](#在-dsh-中安装) · [快速上手](#开始使用) · [完整说明](https://github.com/efcunha/dsh-suite/blob/main/packages/docker/docs/REFERENCE.zh.md)**

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 640px)" srcset="https://raw.githubusercontent.com/efcunha/dsh-suite/main/packages/docker/docs/assets/intro/workflow-zh-mobile-dark.svg">
  <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/efcunha/dsh-suite/main/packages/docker/docs/assets/intro/workflow-zh-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/efcunha/dsh-suite/main/packages/docker/docs/assets/intro/workflow-zh-dark.svg">
  <img src="https://raw.githubusercontent.com/efcunha/dsh-suite/main/packages/docker/docs/assets/intro/workflow-zh-light.svg" alt="在 DSH 里看容器状态、读日志、处理问题。 · 流程示意" width="100%">
</picture>

## 核心能力

| 能力 | 说明 |
| :--- | :--- |
| **只读巡检** | 查看容器运行状态、镜像列表、端口映射、启动时间与引擎健康自检，零破坏风险 |
| **日志排障** | 拉取异常或退出容器的近期日志，直接结合工作区代码定位报错根因 |
| **受控执行与审批门** | 容器内诊断命令（`exec`）及破坏性生命周期操作（`stop` / `restart` / `rm`）均经宿主明确审批确认（`start` 直接放行），清晰反馈权限原因 |

## 在 DSH 中安装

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
[`docs/INSTALL.md`](https://github.com/efcunha/dsh-suite/blob/main/docs/INSTALL.md)。

## 开始使用

1. **确认本地 Docker 运行**：启动 Docker Desktop 或守护进程；状态巡检与日志读取全程只读。
2. **定位异常容器**：让助手列出异常退出的容器并拉取最近报错日志，结合当前项目代码排查原因。
3. **审批后执行变更**：需在容器内跑命令或重启/停止/删除容器时，核对宿主弹出的确认卡片后再放行并复查日志。

### 常用对话示例

- **只读排障**：`看看现在有哪些容器在跑或刚挂掉，把报错容器最近 100 行日志拉出来分析原因，先别重启。`
- **核对联调环境**：`检查本地数据库和缓存容器的镜像版本、端口映射与运行健康状态是否和项目配置一致。`
- **确认后重启验证**：`重启 api-server 容器（执行前让我确认），启动后再看最新日志确认无报错。`

## 开始前要知道

- 需本机 Docker Engine 处于运行状态且当前用户可访问；写操作受宿主审批策略约束。
- 详细配置、工具与排错见 [完整说明](https://github.com/efcunha/dsh-suite/blob/main/packages/docker/docs/REFERENCE.zh.md)。

## 插件更新

在原生插件详情页底部检查更新。默认自动检查，**默认不自动安装**；Suite 管理的组件随整包更新。

## 文档与反馈

- [完整使用、配置与边界](https://github.com/efcunha/dsh-suite/blob/main/packages/docker/docs/REFERENCE.zh.md) · [更新记录](https://github.com/efcunha/dsh-suite/blob/main/packages/docker/CHANGELOG.md) · [验证历史](https://github.com/efcunha/dsh-suite/blob/main/packages/docker/docs/VALIDATION.md)
- 欢迎 Star、提交 [Issues](https://github.com/efcunha/dsh-suite/issues) 与 [PR](https://github.com/efcunha/dsh-suite/pulls)（反馈请附版本与复现步骤，并移除凭据）。

## License

[MIT](https://github.com/efcunha/dsh-suite/blob/main/packages/docker/LICENSE)

<a id="依赖与配置"></a>
