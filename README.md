# 渐进 Refiner

**2.13.0** · 渐进式内容精修工具：先让 AI 大胆铺开整体，再一步步只改你选中的部分；你亲手改过的内容会被保护。

## 功能特性

- 默认简单模式，界面只保留完成任务所需控件；专家模式可查看智能体分工与流水线。
- 演示模式无需 API Key，可用内置例子走完流程。
- 可从已有 Word / PDF / Excel / XMind 等材料开始，支持参考资料、拖拽排序、并排对比版本。
- 运行中显示生成内容，统计 tokens 与费用，支持预算上限、自动备份与 API Key 加密。
- 你改过的内容不会被后续 AI 步骤覆盖。
- 保存与备份更可靠；长任务中途停止会留下已完成的部分，退出后还可恢复；上游更新可三方合并；交接包可再导入。
- 待审阅时右侧有改动清单；多处细化可逐处确认；偏好可设为所有作品并导入导出；第一次铺整体前可先看多视角备忘；可导出离线 HTML、Markdown 表格和交接 zip 包。

## 下载

本仓库目前没有已发布的 GitHub Release 安装包。请从源码运行。GitHub 自动生成的 Source code zip/tar 不算安装包。

## 界面截图

以下两张是开发机上已有的真实产品窗口截图，标题栏为 **渐进 Refiner v2.0.0**。项目是示例「产品发布执行计划」，模型标识为 `fake-pro-2026-10-preview`，画面中无 API Key。这些图不是 Windows 安装后截取。

![大纲工作台](docs/screenshots/01-workbench.png)

![逐条改动审阅](docs/screenshots/02-main-or-result.png)

## 技术栈

- Electron + TypeScript
- Vitest

## 从源码运行

源码在仓库根目录。本仓库不包含安装包。`package.json` 版本为 2.13.0。

```bash
npm install
npm start            # 需先按 README 构建，或查看其 start/build 脚本
npm test
npm run build
```
使用说明见 `文档/使用说明.md`（文档中的版本号以 package.json 为准，当前为 2.13.0）。

## 文档

- [使用说明](文档/使用说明.md)
- [规划文档](文档/规划文档.md)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 许可证

本仓库尚未附带 LICENSE 文件，许可证未指定。

---

## English

# Refiner

**2.13.0** · A progressive refinement tool: let AI sketch the whole piece first, then tighten only what you select. Edits you make yourself are protected.

## Features

- Simple mode keeps only the controls needed to finish the job; expert mode shows agent roles and the pipeline.
- Demo mode needs no API key and can run built-in examples end to end.
- Start from existing Word / PDF / Excel / XMind materials, with references, drag-and-drop ordering, and side-by-side version compare.
- Live generation preview, token and cost tracking, budget caps, automatic backups, and encrypted API keys.
- Text you edited yourself is not overwritten by later AI steps.
- More reliable saves and backups; cancelling a long multi-refine keeps finished parts and can resume after a crash; upstream changes can be three-way merged; handoff zips can be imported again.
- Review sidebar for added/changed/removed parts; optional confirm-each when refining several places; preferences can be global and imported/exported; a short multi-perspective memo before the first outline; export a self-contained HTML page, Markdown tables, or a zip handoff pack.

## Downloads

This repository has no published GitHub Release installer. Run it from source. The automatic Source code zip/tar from GitHub is not an installer.

### Screenshots

These two images are real product-window captures already present on the development machine. The title bar shows **渐进 Refiner v2.0.0**. The project is the sample “产品发布执行计划”, and the model badge reads `fake-pro-2026-10-preview`; no API key is visible. They were not taken after a Windows install.

![Outline workbench](docs/screenshots/01-workbench.png)

![Per-change review](docs/screenshots/02-main-or-result.png)

## Tech stack

- Electron + TypeScript
- Vitest

## Getting started

Source is at the repository root. This repository does not include installers. `package.json` reports version 2.13.0.

```bash
npm install
npm start            # build first if the README requires it
npm test
npm run build
```
The user guide is `文档/使用说明.md` (trust package.json for the current version, now 2.13.0).

## Documentation

- [使用说明](文档/使用说明.md)
- [规划文档](文档/规划文档.md)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report vulnerabilities privately via [SECURITY.md](SECURITY.md). This project follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

No LICENSE file is included in this repository; the license is unspecified.
