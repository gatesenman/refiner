# Refiner

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

手作業の編集を守る、段階的な AI 執筆・レビューツール

**最新リリース:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · 段階的な精錬ツール：まず AI に全体を下書きさせ、選んだ箇所だけを締めます。自分で直した編集は保護されます。

- 簡易モードは作業を終えるのに必要な操作だけを残します。専門モードはエージェントの役割とパイプラインを表示します。
- デモモードは API キー不要で、組み込み例を端から端まで実行できます。
- 既存の Word / PDF / Excel / XMind 資料から始め、参照、ドラッグ＆ドロップの並び替え、並べての版比較ができます。
- ライブ生成プレビュー、トークンとコストの追跡、予算上限、自動バックアップ、暗号化された API キー。
- 自分で編集した文章は、その後の AI ステップで上書きされません。
- より確実な保存とバックアップ。長い複数精錬をキャンセルしても完了した部分は残り、落ちたあとに再開できます。上流の変更は三方マージできます。引き渡し zip を再取り込みできます。
- 追加 / 変更 / 削除された箇所のレビューサイドバー。複数箇所を精錬するときの任意の逐次確認。設定は全体に適用でき、入出力できます。最初のアウトラインの前に短い多視点メモ。自己完結の HTML ページ、Markdown 表、または zip の引き渡しパックを書き出せます。

- Electron + TypeScript
- Vitest

## スクリーンショット

![製品計画のアウトライン作業画面](docs/screenshots/01-workbench.png)

*製品計画のアウトライン作業画面*

![項目ごとの展開と AI 確認プロンプト](docs/screenshots/02-item-review.png)

*項目ごとの展開と AI 確認プロンプト*

![プロジェクト「3日間のチームビルディング企画」：エージェントログとエキスパートモードのチェック](docs/screenshots/03-project-plan.png)

*プロジェクト「3日間のチームビルディング企画」：エージェントログとエキスパートモードのチェック*

## 機能

- 簡易モードは作業を終えるのに必要な操作だけを残します。専門モードはエージェントの役割とパイプラインを表示します。
- デモモードは API キー不要で、内蔵例を最初から最後まで実行できます。
- 既存の Word / PDF / Excel / XMind 資料から始め、参照、ドラッグ＆ドロップの並び替え、並べての版比較ができます。
- ライブ生成プレビュー、トークンとコストの追跡、予算上限、自動バックアップ、暗号化された API キー。
- 自分で編集した文章は、後の AI ステップで上書きされません。
- より確実な保存とバックアップ。長い複数回の精錬を取り消しても、完了した部分は残り、クラッシュ後に再開できます。上流の変更は三方向マージでき、引き渡し zip を再インポートできます。
- 追加 / 変更 / 削除された箇所のレビューサイドバー。複数箇所を精錬するときの任意の逐次確認。設定は全体に適用でき、入出力できます。最初のアウトラインの前に短い多視点メモ。自己完結の HTML ページ、Markdown 表、または zip の引き渡しパックを書き出せます。

## 動作環境

- Electron + TypeScript
- Vitest

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。`package.json` の版は 2.13.0 です。

```bash
npm install
npm start            # README が要求する場合は先に構築
npm test
npm run build
```
ユーザーガイドは `文档/使用说明.md` です（現行版は package.json を信頼してください。現在は 2.13.0）。

## 技術スタック

- Electron + TypeScript
- Vitest

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

