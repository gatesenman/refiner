# Refiner

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

수동 편집을 지키는 점진적 AI 작성·검토 도구

**최신 릴리스:** [v2.13.0](https://github.com/gatesenman/refiner/releases/tag/v2.13.0)

**2.13.0** · 점진적 다듬기 도구: 먼저 AI가 전체 초안을 그리게 한 뒤, 선택한 부분만 조입니다. 직접 고친 편집은 보호됩니다.

- 간단 모드는 작업을 마치는 데 필요한 컨트롤만 남깁니다. 전문가 모드는 에이전트 역할과 파이프라인을 보여 줍니다.
- 데모 모드는 API 키가 필요 없으며 내장 예제를 처음부터 끝까지 실행할 수 있습니다.
- 기존 Word / PDF / Excel / XMind 자료에서 시작하고, 참조, 끌어서 놓기 정렬, 나란히 버전 비교를 쓸 수 있습니다.
- 실시간 생성 미리보기, 토큰과 비용 추적, 예산 한도, 자동 백업, 암호화된 API 키.
- 직접 편집한 텍스트는 이후 AI 단계에서 덮어쓰지 않습니다.
- 더 확실한 저장과 백업. 긴 다중 다듬기를 취소해도 끝난 부분은 남고, 충돌 후에 재개할 수 있습니다. 업스트림 변경은 삼방 병합할 수 있으며, 인도 zip을 다시 가져올 수 있습니다.
- 추가/변경/제거된 부분의 검토 사이드바. 여러 곳을 다듬을 때의 선택적 개별 확인. 기본 설정은 전역일 수 있고 가져오기/내보내기가 됩니다. 첫 개요 전의 짧은 다관점 메모. 자급적인 HTML 페이지, Markdown 표, 또는 zip 인도 팩을 내보낼 수 있습니다.

- Electron + TypeScript
- Vitest

## 스크린샷

![제품 계획 개요 작업대](docs/screenshots/01-workbench.png)

*제품 계획 개요 작업대*

![항목별 펼치기와 AI 확인 프롬프트](docs/screenshots/02-item-review.png)

*항목별 펼치기와 AI 확인 프롬프트*

![프로젝트 「3일간의 팀 빌딩 기획」: 에이전트 로그와 전문가 모드 점검](docs/screenshots/03-project-plan.png)

*프로젝트 「3일간의 팀 빌딩 기획」: 에이전트 로그와 전문가 모드 점검*

## 기능

- 간단 모드는 작업을 마치는 데 필요한 컨트롤만 남깁니다. 전문가 모드는 에이전트 역할과 파이프라인을 보여 줍니다.
- 데모 모드는 API 키가 필요 없으며 내장 예제를 처음부터 끝까지 실행할 수 있습니다.
- 기존 Word / PDF / Excel / XMind 자료에서 시작하고, 참조, 끌어서 놓기 정렬, 나란히 버전 비교를 쓸 수 있습니다.
- 실시간 생성 미리보기, 토큰과 비용 추적, 예산 한도, 자동 백업, 암호화된 API 키.
- 직접 편집한 텍스트는 이후 AI 단계에서 덮어쓰지 않습니다.
- 더 확실한 저장과 백업. 긴 다중 정제를 취소해도 끝난 부분은 남고, 충돌 후 이어갈 수 있습니다. 업스트림 변경은 삼방향 병합할 수 있고, 인계 zip을 다시 가져올 수 있습니다.
- 추가/변경/제거된 부분의 검토 사이드바. 여러 곳을 다듬을 때의 선택적 개별 확인. 기본 설정은 전역일 수 있고 가져오기/내보내기가 됩니다. 첫 개요 전의 짧은 다관점 메모. 자급적인 HTML 페이지, Markdown 표, 또는 zip 인도 팩을 내보낼 수 있습니다.

## 요구 사항

- Electron + TypeScript
- Vitest

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다. `package.json`은 버전 2.13.0을 보고합니다.

```bash
npm install
npm start            # README가 요구하면 먼저 빌드
npm test
npm run build
```
사용자 안내는 `文档/使用说明.md`입니다(현재 버전은 package.json을 믿으세요. 지금은 2.13.0).

## 기술 스택

- Electron + TypeScript
- Vitest

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

