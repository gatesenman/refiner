# 漸進 Refiner

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

漸進 Refiner — 漸進式 AI 內容精修與評審工具

**最新發行版:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · 漸進式內容精修工具：先讓 AI 大膽鋪開整體，再一步步只改你選中的部分；你親手改過的內容會被保護。

- 預設簡單模式，介面只保留完成任務所需控件；專家模式可查看智能體分工與流水線。
- 演示模式無需 API Key，可用內建例子走完流程。
- 可從已有 Word / PDF / Excel / XMind 等材料開始，支持參考資料、拖拽排序、並排對比版本。
- 運行中顯示生成內容，統計 tokens 與費用，支持預算上限、自動備份與 API Key 加密。
- 你改過的內容不會被後續 AI 步驟覆蓋。
- 保存與備份更可靠；長任務中途停止會留下已完成的部分，退出後還可還原；上遊更新可三方合併；交接包可再匯入。
- 待審閱時右側有改動清單；多處細化可逐處確認；偏好可設爲所有作品並匯入匯出；第一次鋪整體前可先看多視角備忘；可匯出離線 HTML、Markdown 表格和交接 zip 包。

- Electron + TypeScript
- Vitest

源碼在倉庫根目錄。本倉庫不包含安裝包。`package.json` 版本爲 2.13.0。

```bash
npm install
npm start            # 需先按 README 構建，或查看其 start/build 腳本
npm test
npm run build
```
使用說明見 `文檔/使用說明.md`（文檔中的版本號以 package.json 為準，當前爲 2.13.0）。

- [使用說明](文档/使用说明.md)
- [規劃文檔](文档/规划文档.md)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 介面截圖

![產品計劃大綱工作檯](docs/screenshots/01-workbench.png)

*產品計劃大綱工作檯*

![逐項展開與 AI 確認](docs/screenshots/02-item-review.png)

*逐項展開與 AI 確認*

![項目「策劃一場三天的團建」：智能體日誌與專家模式檢查點](docs/screenshots/03-project-plan.png)

*項目「策劃一場三天的團建」：智能體日誌與專家模式檢查點*

## 功能特色

- 預設簡單模式，介面只保留完成任務所需控件；專家模式可查看智能體分工與流水線。
- 演示模式無需 API Key，可用內建例子走完流程。
- 可從已有 Word / PDF / Excel / XMind 等材料開始，支持參考資料、拖拽排序、並排對比版本。
- 運行中顯示生成內容，統計 tokens 與費用，支持預算上限、自動備份與 API Key 加密。
- 你改過的內容不會被後續 AI 步驟覆蓋。
- 保存與備份更可靠；長任務中途停止會留下已完成的部分，退出後還可還原；上遊更新可三方合併；交接包可再匯入。
- 待審閱時右側有改動清單；多處細化可逐處確認；偏好可設爲所有作品並匯入匯出；第一次鋪整體前可先看多視角備忘；可匯出離線 HTML、Markdown 表格和交接 zip 包。

## 執行環境

- Electron + TypeScript
- Vitest

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。`package.json` 版本爲 2.13.0。

```bash
npm install
npm start            # 需先按 README 構建，或查看其 start/build 腳本
npm test
npm run build
```
使用說明見 `文檔/使用說明.md`（文檔中的版本號以 package.json 為準，當前爲 2.13.0）。

## 技術棧

- Electron + TypeScript
- Vitest

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/refiner/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

