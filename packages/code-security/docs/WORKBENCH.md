# dsh-code-security 工作台 / Workbench

代码安全主工作台，默认「精密雷达态势仪（OP-SEC Hardware Instrument Cockpit）」暖陶瓷硬件机身 + OLED 态势屏 + 24 点可点击 LED 雷达矩阵 + 机械键帽控制行 + 代码显微检视舱（一键可切回经典「列表」双栏视图），集成 13 套风格 + 8 套字体、`? 引导` 分步导览、窄屏自适应顶栏，并保护未保存设置与通过原生会话打开文件。

Security workbench featuring a default Braun/TE-inspired Hardware Instrument Cockpit (ceramic bezel, recessed dark-olive OLED posture display, interactive 24-dot LED scan matrix, mechanical filter/transport keycaps, and Code Microscope inspection bay, plus 1-click classic List split view), 13 themes + 8 fonts, interactive `? Tour`, narrow-panel header adaptation, unsaved-settings protection, and native session file opening.

## 在 DSH 中安装 / Installing on DSH

本插件以 npm 包形式分发，可安装到 DSH 的 **desktop** 配置（本机应用）或 **web** 配置（DSH web）。

**desktop 配置：**

```bash
dsh plugin --profile desktop add dsh-code-security
```

**web 配置：**

```bash
dsh plugin --profile web add dsh-code-security
```

在界面中，等价操作是 **Plugins → Add plugin** 并填写包名。安装后需**重启 DSH**：配置组合会在启动时重建。

宿主要求：DSH `>=0.2.2-rc.3`。

### npm 版本与本仓库的差异 / npm version vs this repository

上述命令安装的是 **npm 上已发布的最新版本**，它可能**早于**本仓库中的代码——用 `npm view dsh-code-security version`
核对，并与本包 `package.json` 中的 `version` 比较。若要运行此处的代码，请用 `link:` 安装本地目录：
它会创建符号链接，插件直接从该目录加载代码——无需重新构建，也无需发布：

```bash
dsh plugin --profile desktop add link:/absolute/path/dsh-suite/packages/code-security
dsh plugin --profile web    add link:/absolute/path/dsh-suite/packages/code-security
```

套件的完整指南（包矩阵、本地安装、移除、更新与验证）见
[`docs/INSTALL.md`](https://github.com/efcunha/dsh-suite/blob/main/docs/INSTALL.md)。

This plugin ships as an npm package and can be installed in the DSH **desktop** profile (local app) or the
**web** profile (DSH web).

**Desktop profile:**

```bash
dsh plugin --profile desktop add dsh-code-security
```

**Web profile:**

```bash
dsh plugin --profile web add dsh-code-security
```

From the UI, the equivalent is **Plugins → Add plugin** with the package name. **Restart the DSH** after
installing: the profile composition is rebuilt on boot.

Host requirement: DSH `>=0.2.2-rc.3`.

The command above installs the **latest version published on npm**, which may be **older** than the code in
this repository — check `npm view dsh-code-security version` and compare it with the `version` in this package's
`package.json`. To run exactly the code here, install the local folder with `link:`, which creates a
symbolic link to the folder and loads the code from there, with no rebuild and nothing published:

```bash
dsh plugin --profile desktop add link:/absolute/path/dsh-suite/packages/code-security
dsh plugin --profile web    add link:/absolute/path/dsh-suite/packages/code-security
```

The suite's complete guide (package matrix, local install, removal, update and verification) is in
[`docs/INSTALL.md`](https://github.com/efcunha/dsh-suite/blob/main/docs/INSTALL.md).

## 使用 / Use

更新插件并重启 DSH，在原生左侧栏打开工作台；没有固定时可在“更多”中找到。原有“设置”入口继续可用。侧栏排序和固定由 DSH 管理。

Update the plugin, restart DSH and open its native sidebar panel (or More if it is not pinned). The existing Settings entry remains available. DSH owns sidebar order and pinning.

界面跟随宿主中英文和深浅色，保留用户内容原文。窄窗口中先显示列表，打开详情后可返回；编辑器按可用宽度分栏或顺序排列。危险操作需要明确确认，未保存内容不会因切页而静默丢失。

The UI follows host language and theme without translating user content. Narrow master/detail views have a Back action; editors adapt their columns to available space. Destructive actions require confirmation and edits are protected.

## 源码 / Source

编辑 templates/client.js、templates/panels/*.js 与 templates/workbench-ui.js，运行 pnpm run build。lib/client.js 是确定性产物，请随源码提交。公共组件的规范源位于 dsh-suite/ui/workbench-ui.js，Suite 的同步脚本显式分发副本；单个仓库可独立构建和安装。

Edit the template sources and run pnpm run build. Commit generated lib/client.js with source changes. The vendored UI has no Suite runtime dependency.

## 验收范围 / Validation boundary

当前版本要求宿主 DSH `>=0.2.2-rc.3`。历史回归基线（2026-10-25）：Windows、官方 DSH 0.2.1-rc.3 Web，后台 Chrome/Playwright 实际点击和输入；覆盖中英文、浅深色、1536px 与 390px、状态读回与控制台。Browser plugin 不可用，因此使用本地 Playwright。

邮件使用受控 AgentMail HTTP 服务，日历使用受控 CalDAV 协议传输；插件处理器、存储、校验和原生宿主均实际运行。未使用真实邮箱、真实日历账号或付费模型。RSS 访问 Node.js 官方公开来源。PPT 实际生成并渲染 PPTX、下载 ZIP；两个视频插件实际运行官方引擎并播放 MP4。

这些是 Web 共用界面的验收结果，不代表已验收 Electron 专属菜单、系统权限、真实账号、全部外部来源或所有可选模型/引擎。Docker、Slack、钉钉继续按用户约定搁置。
