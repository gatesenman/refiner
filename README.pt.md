# Refiner

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Ferramenta progressiva de escrita e revisão com IA que protege as suas edições manuais

**Última versão:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · Uma ferramenta de refinamento progressivo: deixe a IA esboçar primeiro a peça inteira e depois aperte apenas o que selecionar. As edições que fizer você mesmo ficam protegidas.

- O modo simples conserva apenas os controlos necessários para concluir o trabalho; o modo especialista mostra os papéis de agente e o pipeline.
- O modo de demonstração não precisa de uma chave de API e pode executar exemplos integrados de ponta a ponta.
- Comece a partir de materiais Word / PDF / Excel / XMind existentes, com referências, ordenação por arrastar e largar e comparação de versões lado a lado.
- Pré-visualização de geração em direto, acompanhamento de tokens e custos, tetos de orçamento, cópias de segurança automáticas e chaves de API encriptadas.
- O texto que editou você mesmo não é sobrescrito por passos de IA posteriores.
- Guardas e cópias de segurança mais fiáveis; cancelar um refinamento múltiplo longo conserva as partes concluídas e pode retomar após uma falha; as alterações de origem podem ser fundidas a três vias; os zips de entrega podem ser importados de novo.
- Barra lateral de revisão para partes adicionadas/alteradas/removidas; confirmação opcional de cada uma ao refinar vários sítios; as preferências podem ser globais e importadas/exportadas; uma breve nota multiperspetiva antes do primeiro esquema; exporte uma página HTML autónoma, tabelas Markdown ou um pacote zip de entrega.

- Electron + TypeScript
- Vitest

## Capturas de ecrã

![Área de trabalho do esquema de um plano de produto](docs/screenshots/01-workbench.png)

*Área de trabalho do esquema de um plano de produto*

![Expansão item a item com confirmação da IA](docs/screenshots/02-item-review.png)

*Expansão item a item com confirmação da IA*

![Plano do projeto «Planear um team building de três dias»: registo de agentes e verificações em modo especialista](docs/screenshots/03-project-plan.png)

*Plano do projeto «Planear um team building de três dias»: registo de agentes e verificações em modo especialista*

## Funcionalidades

- O modo simples conserva apenas os controlos necessários para concluir o trabalho; o modo especialista mostra os papéis de agente e o pipeline.
- O modo de demonstração não precisa de chave de API e pode executar os exemplos incluídos de ponta a ponta.
- Comece a partir de materiais Word / PDF / Excel / XMind existentes, com referências, ordenação por arrastar e largar e comparação de versões lado a lado.
- Pré-visualização de geração em direto, acompanhamento de tokens e custos, tetos de orçamento, cópias de segurança automáticas e chaves de API encriptadas.
- O texto que você mesmo editou não é substituído por passos de IA posteriores.
- Gravações e cópias de segurança mais fiáveis; ao cancelar um refinamento múltiplo longo conservam-se as partes concluídas e pode retomar-se após uma falha; as alterações de origem podem ser fundidas a três vias; os zip de passagem podem ser importados de novo.
- Barra lateral de revisão para partes adicionadas/alteradas/removidas; confirmação opcional de cada uma ao refinar vários sítios; as preferências podem ser globais e importadas/exportadas; uma breve nota multiperspetiva antes do primeiro esquema; exporte uma página HTML autónoma, tabelas Markdown ou um pacote zip de entrega.

## Requisitos

- Electron + TypeScript
- Vitest

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores. `package.json` indica a versão 2.13.0.

```bash
npm install
npm start            # compile primeiro se o README o exigir
npm test
npm run build
```
O guia do utilizador é `文档/使用说明.md` (confie no package.json para a versão atual, agora 2.13.0).

## Stack tecnológica

- Electron + TypeScript
- Vitest

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

