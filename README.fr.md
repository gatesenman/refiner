# Refiner

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Outil progressif d'écriture et de relecture IA qui protège vos modifications manuelles

**Dernière version:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · Un outil d'affinage progressif : laissez d'abord l'IA esquisser l'ensemble, puis resserrez seulement ce que vous sélectionnez. Les éditions que vous faites vous-même sont protégées.

- Le mode simple ne garde que les commandes nécessaires pour terminer le travail ; le mode expert affiche les rôles d'agent et le pipeline.
- Le mode démo n'a pas besoin de clé d'API et peut exécuter des exemples intégrés de bout en bout.
- Partez de documents Word / PDF / Excel / XMind existants, avec des références, un ordonnancement par glisser-déposer et une comparaison de versions côte à côte.
- Aperçu de génération en direct, suivi des jetons et des coûts, plafonds de budget, sauvegardes automatiques et clés d'API chiffrées.
- Le texte que vous avez édité vous-même n'est pas écrasé par les étapes IA suivantes.
- Enregistrements et sauvegardes plus fiables ; annuler un long affinage multiple conserve les parties terminées et peut reprendre après un arrêt brutal ; les changements d'origine peuvent être fusionnés à trois voies ; les zips de transmission peuvent être importés de nouveau.
- Barre latérale de relecture pour les parties ajoutées/modifiées/supprimées ; confirmation facultative de chacune lors de l'affinage de plusieurs endroits ; les préférences peuvent être globales et importées/exportées ; une courte note multi-perspectives avant le premier plan ; exportez une page HTML autonome, des tableaux Markdown ou un paquet zip de transmission.

- Electron + TypeScript
- Vitest

## Captures d'écran

![Espace de travail de plan produit (outline)](docs/screenshots/01-workbench.png)

*Espace de travail de plan produit (outline)*

![Développement élément par élément avec confirmation de l’IA](docs/screenshots/02-item-review.png)

*Développement élément par élément avec confirmation de l’IA*

![Plan du projet « Organiser un team building de trois jours » : journal des agents et contrôles en mode expert](docs/screenshots/03-project-plan.png)

*Plan du projet « Organiser un team building de trois jours » : journal des agents et contrôles en mode expert*

## Fonctionnalités

- Le mode simple ne garde que les commandes nécessaires pour terminer le travail ; le mode expert affiche les rôles d'agent et le pipeline.
- Le mode démo n'a pas besoin de clé API et peut exécuter les exemples intégrés de bout en bout.
- Partez de documents Word / PDF / Excel / XMind existants, avec des références, un ordonnancement par glisser-déposer et une comparaison de versions côte à côte.
- Aperçu de génération en direct, suivi des jetons et des coûts, plafonds de budget, sauvegardes automatiques et clés d'API chiffrées.
- Le texte que vous avez modifié vous-même n'est pas écrasé par les étapes IA suivantes.
- Enregistrements et sauvegardes plus fiables ; l'annulation d'un raffinage multiple long conserve les parties terminées et peut reprendre après un plantage ; les changements d'amont peuvent être fusionnés à trois voies ; les zip de passation peuvent être importés de nouveau.
- Barre latérale de relecture pour les parties ajoutées/modifiées/supprimées ; confirmation facultative de chacune lors de l'affinage de plusieurs endroits ; les préférences peuvent être globales et importées/exportées ; une courte note multi-perspectives avant le premier plan ; exportez une page HTML autonome, des tableaux Markdown ou un paquet zip de transmission.

## Prérequis

- Electron + TypeScript
- Vitest

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs. `package.json` indique la version 2.13.0.

```bash
npm install
npm start            # construisez d'abord si le README l'exige
npm test
npm run build
```
Le guide utilisateur est `文档/使用说明.md` (faites confiance à package.json pour la version actuelle, aujourd'hui 2.13.0).

## Pile technique

- Electron + TypeScript
- Vitest

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

