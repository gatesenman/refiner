# 渐进 Refiner

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

渐进 Refiner — 渐进式 AI 内容精修与评审工具

**最新发行版:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · 渐进式内容精修工具：先让 AI 大胆铺开整体，再一步步只改你选中的部分；你亲手改过的内容会被保护。

- 默认简单模式，界面只保留完成任务所需控件；专家模式可查看智能体分工与流水线。
- 演示模式无需 API Key，可用内置例子走完流程。
- 可从已有 Word / PDF / Excel / XMind 等材料开始，支持参考资料、拖拽排序、并排对比版本。
- 运行中显示生成内容，统计 tokens 与费用，支持预算上限、自动备份与 API Key 加密。
- 你改过的内容不会被后续 AI 步骤覆盖。
- 保存与备份更可靠；长任务中途停止会留下已完成的部分，退出后还可恢复；上游更新可三方合并；交接包可再导入。
- 待审阅时右侧有改动清单；多处细化可逐处确认；偏好可设为所有作品并导入导出；第一次铺整体前可先看多视角备忘；可导出离线 HTML、Markdown 表格和交接 zip 包。

- Electron + TypeScript
- Vitest

源码在仓库根目录。本仓库不包含安装包。`package.json` 版本为 2.13.0。

```bash
npm install
npm start            # 需先按 README 构建，或查看其 start/build 脚本
npm test
npm run build
```
使用说明见 `文档/使用说明.md`（文档中的版本号以 package.json 为准，当前为 2.13.0）。

- [使用说明](文档/使用说明.md)
- [规划文档](文档/规划文档.md)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 界面截图

![产品计划大纲工作台](docs/screenshots/01-workbench.png)

*产品计划大纲工作台*

![逐项展开与 AI 确认](docs/screenshots/02-item-review.png)

*逐项展开与 AI 确认*

![项目「策划一场三天的团建」：智能体日志与专家模式检查点](docs/screenshots/03-project-plan.png)

*项目「策划一场三天的团建」：智能体日志与专家模式检查点*

## 功能特性

- 默认简单模式，界面只保留完成任务所需控件；专家模式可查看智能体分工与流水线。
- 演示模式无需 API Key，可用内置例子走完流程。
- 可从已有 Word / PDF / Excel / XMind 等材料开始，支持参考资料、拖拽排序、并排对比版本。
- 运行中显示生成内容，统计 tokens 与费用，支持预算上限、自动备份与 API Key 加密。
- 你改过的内容不会被后续 AI 步骤覆盖。
- 保存与备份更可靠；长任务中途停止会留下已完成的部分，退出后还可恢复；上游更新可三方合并；交接包可再导入。
- 待审阅时右侧有改动清单；多处细化可逐处确认；偏好可设为所有作品并导入导出；第一次铺整体前可先看多视角备忘；可导出离线 HTML、Markdown 表格和交接 zip 包。

## 运行环境

- Electron + TypeScript
- Vitest

## 安装

源码在仓库根目录。本仓库不包含安装包。`package.json` 版本为 2.13.0。

```bash
npm install
npm start            # 需先按 README 构建，或查看其 start/build 脚本
npm test
npm run build
```
使用说明见 `文档/使用说明.md`（文档中的版本号以 package.json 为准，当前为 2.13.0）。

## 技术栈

- Electron + TypeScript
- Vitest

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/refiner/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/refiner/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/refiner/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

