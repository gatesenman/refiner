# Refiner

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Herramienta progresiva de escritura y revisión con IA que protege sus ediciones manuales

**Última versión:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · Una herramienta de refinamiento progresivo: deje que la IA bosqueje primero la pieza entera y luego apriete solo lo que seleccione. Las ediciones que haga usted mismo quedan protegidas.

- El modo simple conserva solo los controles necesarios para terminar el trabajo; el modo experto muestra los roles de agente y la canalización.
- El modo de demostración no necesita una clave de API y puede ejecutar ejemplos integrados de extremo a extremo.
- Parta de materiales Word / PDF / Excel / XMind existentes, con referencias, ordenación por arrastrar y soltar y comparación de versiones lado a lado.
- Vista previa de generación en vivo, seguimiento de tokens y costes, techos de presupuesto, copias de seguridad automáticas y claves de API cifradas.
- El texto que usted editó no lo sobrescriben pasos posteriores de IA.
- Guardados y copias de seguridad más fiables; al cancelar un refinamiento múltiple largo se conservan las partes terminadas y se puede reanudar tras un fallo; los cambios de origen se pueden fusionar a tres bandas; los zips de entrega se pueden importar de nuevo.
- Barra lateral de revisión para partes añadidas/cambiadas/eliminadas; confirmación opcional de cada una al refinar varios sitios; las preferencias pueden ser globales e importarse/exportarse; una breve nota multiperspectiva antes del primer esquema; exporte una página HTML autónoma, tablas Markdown o un paquete zip de entrega.

- Electron + TypeScript
- Vitest

## Capturas de pantalla

![Área de trabajo del esquema de un plan de producto](docs/screenshots/01-workbench.png)

*Área de trabajo del esquema de un plan de producto*

![Expansión elemento a elemento con confirmación de la IA](docs/screenshots/02-item-review.png)

*Expansión elemento a elemento con confirmación de la IA*

![Plan del proyecto «Organizar un team building de tres días»: registro de agentes y comprobaciones en modo experto](docs/screenshots/03-project-plan.png)

*Plan del proyecto «Organizar un team building de tres días»: registro de agentes y comprobaciones en modo experto*

## Funciones

- El modo simple conserva solo los controles necesarios para terminar el trabajo; el modo experto muestra los roles de agente y la canalización.
- El modo de demostración no necesita clave de API y puede ejecutar los ejemplos integrados de extremo a extremo.
- Parta de materiales Word / PDF / Excel / XMind existentes, con referencias, ordenación por arrastrar y soltar y comparación de versiones lado a lado.
- Vista previa de generación en vivo, seguimiento de tokens y costes, techos de presupuesto, copias de seguridad automáticas y claves de API cifradas.
- El texto que usted mismo editó no lo sobrescriben los pasos de IA posteriores.
- Guardados y copias de seguridad más fiables; al cancelar un refinamiento múltiple largo se conservan las partes terminadas y se puede reanudar tras un fallo; los cambios de origen se pueden fusionar a tres bandas; los zip de traspaso se pueden importar de nuevo.
- Barra lateral de revisión para partes añadidas/cambiadas/eliminadas; confirmación opcional de cada una al refinar varios sitios; las preferencias pueden ser globales e importarse/exportarse; una breve nota multiperspectiva antes del primer esquema; exporte una página HTML autónoma, tablas Markdown o un paquete zip de entrega.

## Requisitos

- Electron + TypeScript
- Vitest

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores. `package.json` indica la versión 2.13.0.

```bash
npm install
npm start            # compile primero si el README lo exige
npm test
npm run build
```
La guía de usuario es `文档/使用说明.md` (confíe en package.json para la versión actual, ahora 2.13.0).

## Stack tecnológico

- Electron + TypeScript
- Vitest

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

