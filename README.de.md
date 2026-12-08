# Refiner

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Fortschreitendes KI-Schreib- und Prüfungswerkzeug, das Ihre manuellen Änderungen schützt

**Aktuelle Version:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · Ein Werkzeug zur schrittweisen Verfeinerung: lassen Sie die KI zuerst das Ganze skizzieren und ziehen Sie dann nur das Ausgewählte nach. Bearbeitungen, die Sie selbst vornehmen, sind geschützt.

- Der einfache Modus behält nur die Steuerelemente, die zum Abschluss der Aufgabe nötig sind; der Expertenmodus zeigt Agentenrollen und die Pipeline.
- Der Demo-Modus braucht keinen API-Schlüssel und kann eingebaute Beispiele von Anfang bis Ende ausführen.
- Beginnen Sie mit vorhandenen Word- / PDF- / Excel- / XMind-Unterlagen, mit Verweisen, Drag-and-Drop-Reihenfolge und einem Versionsvergleich nebeneinander.
- Live-Erzeugungsvorschau, Token- und Kostenverfolgung, Budgetobergrenzen, automatische Sicherungen und verschlüsselte API-Schlüssel.
- Text, den Sie selbst bearbeitet haben, wird von späteren KI-Schritten nicht überschrieben.
- Zuverlässigere Speicherungen und Sicherungen; das Abbrechen einer langen Mehrfachverfeinerung behält fertige Teile und kann nach einem Absturz fortgesetzt werden; Änderungen der Quelle können dreiseitig zusammengeführt werden; Übergabe-Zips können erneut importiert werden.
- Prüfungsseitenleiste für hinzugefügte/geänderte/entfernte Teile; optionale Einzelbestätigung beim Verfeinern mehrerer Stellen; Einstellungen können global sein und importiert/exportiert werden; eine kurze Mehrperspektiven-Notiz vor der ersten Gliederung; exportieren Sie eine eigenständige HTML-Seite, Markdown-Tabellen oder ein Zip-Übergabepaket.

- Electron + TypeScript
- Vitest

## Screenshots

![Outline-Arbeitsbereich für einen Produktplan](docs/screenshots/01-workbench.png)

*Outline-Arbeitsbereich für einen Produktplan*

![Punktweise Erweiterung mit KI-Bestätigungsdialog](docs/screenshots/02-item-review.png)

*Punktweise Erweiterung mit KI-Bestätigungsdialog*

![Projektplan „Dreitägiges Teambuilding planen“: Agentenprotokoll und Prüfungen im Expertenmodus](docs/screenshots/03-project-plan.png)

*Projektplan „Dreitägiges Teambuilding planen“: Agentenprotokoll und Prüfungen im Expertenmodus*

## Funktionen

- Der einfache Modus behält nur die Steuerelemente, die zum Abschluss der Aufgabe nötig sind; der Expertenmodus zeigt Agentenrollen und die Pipeline.
- Der Demo-Modus braucht keinen API-Schlüssel und kann eingebaute Beispiele von Anfang bis Ende ausführen.
- Beginnen Sie mit vorhandenen Word- / PDF- / Excel- / XMind-Unterlagen, mit Verweisen, Drag-and-Drop-Reihenfolge und einem Versionsvergleich nebeneinander.
- Live-Erzeugungsvorschau, Token- und Kostenverfolgung, Budgetobergrenzen, automatische Sicherungen und verschlüsselte API-Schlüssel.
- Von Ihnen selbst bearbeiteter Text wird von späteren KI-Schritten nicht überschrieben.
- Zuverlässigere Speicherungen und Sicherungen; beim Abbruch einer langen Mehrfachverfeinerung bleiben fertige Teile erhalten und können nach einem Absturz fortgesetzt werden; vorgeschaltete Änderungen lassen sich dreiseitig zusammenführen; Übergabe-Zips können erneut importiert werden.
- Prüfungsseitenleiste für hinzugefügte/geänderte/entfernte Teile; optionale Einzelbestätigung beim Verfeinern mehrerer Stellen; Einstellungen können global sein und importiert/exportiert werden; eine kurze Mehrperspektiven-Notiz vor der ersten Gliederung; exportieren Sie eine eigenständige HTML-Seite, Markdown-Tabellen oder ein Zip-Übergabepaket.

## Voraussetzungen

- Electron + TypeScript
- Vitest

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer. `package.json` gibt Version 2.13.0 an.

```bash
npm install
npm start            # zuerst erstellen, wenn das README es verlangt
npm test
npm run build
```
Der Benutzerleitfaden ist `文档/使用说明.md` (vertrauen Sie package.json für die aktuelle Version, jetzt 2.13.0).

## Technik

- Electron + TypeScript
- Vitest

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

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

