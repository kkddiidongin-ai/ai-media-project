# GitHub Copilot, 대화형 MCP 앱 퍼블릭 프리뷰 지원

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ✅ **PASS** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `bcd6e1aa500e`

**핵심 요약** GitHub Copilot 앱에서 대화형 Model Context Protocol(MCP) 앱을 직접 사용하거나 사이드 패널에서 확인할 수 있게 되었습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- GitHub Copilot 앱에서 대화형 MCP 앱을 사용할 수 있는 퍼블릭 프리뷰가 시작되었습니다. `E0,E3`
- 연결된 서버에서 제공하는 MCP 앱을 통해 차트 탐색, 대시보드 검토, 양식 작성 등을 대화창 안에서 직접 수행할 수 있습니다. `E4,E5`
- 대화 흐름을 유지하기 위해 지원되는 뷰를 세션 사이드 패널에서 열어 상시 확인할 수 있습니다. `E5`
- Datadog MCP 서버를 통한 지연 시간 차트 탐색이나 Excalidraw MCP 서버를 통한 아키텍처 다이어그램 확인 등이 가능합니다. `E6`

**왜 중요한가** (AI마중의 해석)
사용자가 외부 도구의 인터페이스를 대화창 내에서 직접 제어함으로써, 컨텍스트 전환 없이 더 효율적으로 데이터를 시각화하거나 작업 정보를 처리할 수 있게 됩니다. `E4,E5,E6`

사용자는 도구를 사용하기 위해 별도의 애플리케이션으로 이동할 필요 없이, GitHub Copilot 대화 세션 내에서 시각적 정보와 상호작용할 수 있습니다. `E5,E6`

**독자가 확인할 사항**
- 이 기능을 사용하려면 사용자가 MCP 앱을 제공하는 MCP 서버를 직접 연결해야 합니다. `E7`

**아직 확인되지 않은 부분**
- 모든 국가 및 언어에 대한 출시 여부
- 개인 또는 기업용 요금제에 따른 기능 제한 여부

**출처 및 확인 범위**
- 원문: [GitHub Changelog — MCP Apps in the GitHub Copilot app](https://blog.github.com/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/) · 발표 2026-12-16
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-16 19:56 UTC
- 직접 사용 여부: AI마중은 이 기능을 직접 써 보지 않았습니다 (공식 발표 기준)

---

## 자동 QA: ✅ PASS

| 항목 | 결과 | 내용 |
|---|---|---|
| FACT | ✅ PASS | - |
| EVIDENCE | ✅ PASS | - |
| EDITORIAL | ✅ PASS | - |
| STRUCTURE | ✅ PASS | - |
| DUPLICATE | ✅ PASS | - |
| SAFETY | ✅ PASS | - |

### 수정 필요 사항
- 자동 점검에서 찾은 항목 없음 — 그래도 사람이 원문과 대조해 확인

### 근거 장부
- `E0` (feed) You can now use interactive Model Context Protocol (MCP) Apps in the GitHub Copilot app in public preview. The post MCP Apps in the GitHub Copilot app appeared first on The GitHub Blog .
- `E1` (body) MCP Apps in the GitHub Copilot app - GitHub Changelog • • • • • • • • • • • • • Back to changelog
- `E2` (body) Release December 16, 2026 • 1 minute read
- `E3` (body) You can now use interactive Model Context Protocol (MCP) Apps in the GitHub Copilot app in public preview.
- `E4` (body) When a tool from a connected server returns an MCP App, you might use it to explore a chart, inspect a dashboard, or fill out a form.
- `E5` (body) You can interact with the app directly in the conversation or open supported views in the session's side panel to keep them visible while you continue chatting.
- `E6` (body) For example, connect the Datadog MCP server to explore an interactive latency chart, or the Excalidraw MCP server to open an interactive architecture diagram without leaving the conversation.
- `E7` (body) To try the preview, connect an MCP server that offers an MCP App.
- `E8` (body) GitHub Copilot models deprecated on December 14, 2026
- `E9` (body) Kimi K3.1 Pro is now available in GitHub Copilot
- `E10` (body) GitHub Copilot now supports computer use in cloud sessions
- `E11` (body) Copilot Automations: easier sharing and new tools
- `E12` (body) Copilot code review: Max, Adaptive, security scans generally available, new 30% off discount

### 생성 정보
- gemini · 모델 gemini-3.1-flash-lite · 프롬프트 draft-v4 · 이전 생성 재사용(추가 호출 없음)
- 토큰 입력 2519 · 출력 629 · 예상 비용 $0.0000 · 생성 2026-12-16T19:58:51.557Z
- 승인: 편집자가 확인 후 `npm run daily:approve`
