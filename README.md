# Refiner

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Progressive AI writing and review tool that protects your manual edits

**Latest release:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · A progressive refinement tool: let AI sketch the whole piece first, then tighten only what you select. Edits you make yourself are protected.

- Simple mode keeps only the controls needed to finish the job; expert mode shows agent roles and the pipeline.
- Demo mode needs no API key and can run built-in examples end to end.
- Start from existing Word / PDF / Excel / XMind materials, with references, drag-and-drop ordering, and side-by-side version compare.
- Live generation preview, token and cost tracking, budget caps, automatic backups, and encrypted API keys.
- Text you edited yourself is not overwritten by later AI steps.
- More reliable saves and backups; cancelling a long multi-refine keeps finished parts and can resume after a crash; upstream changes can be three-way merged; handoff zips can be imported again.
- Review sidebar for added/changed/removed parts; optional confirm-each when refining several places; preferences can be global and imported/exported; a short multi-perspective memo before the first outline; export a self-contained HTML page, Markdown tables, or a zip handoff pack.

- Electron + TypeScript
- Vitest

## Screenshots

![Outline workbench for a product plan](docs/screenshots/01-workbench.png)

*Outline workbench for a product plan*

![Item-by-item expansion with an AI confirmation prompt](docs/screenshots/02-item-review.png)

*Item-by-item expansion with an AI confirmation prompt*

![Project plan “A three-day team outing”: agent log and expert-mode checks](docs/screenshots/03-project-plan.png)

*Project plan “A three-day team outing”: agent log and expert-mode checks*

## Features

- Simple mode keeps only the controls needed to finish the job; expert mode shows agent roles and the pipeline.
- Demo mode needs no API key and can run built-in examples end to end.
- Start from existing Word / PDF / Excel / XMind materials, with references, drag-and-drop ordering, and side-by-side version compare.
- Live generation preview, token and cost tracking, budget caps, automatic backups, and encrypted API keys.
- Text you edited yourself is not overwritten by later AI steps.
- More reliable saves and backups; cancelling a long multi-refine keeps finished parts and can resume after a crash; upstream changes can be three-way merged; handoff zips can be imported again.
- Review sidebar for added/changed/removed parts; optional confirm-each when refining several places; preferences can be global and imported/exported; a short multi-perspective memo before the first outline; export a self-contained HTML page, Markdown tables, or a zip handoff pack.

## Requirements

- Electron + TypeScript
- Vitest

## Installation

Source is at the repository root. This repository does not include installers. `package.json` reports version 2.13.0.

```bash
npm install
npm start            # build first if the README requires it
npm test
npm run build
```
The user guide is `文档/使用说明.md` (trust package.json for the current version, now 2.13.0).

## Tech stack

- Electron + TypeScript
- Vitest

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/refiner/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

