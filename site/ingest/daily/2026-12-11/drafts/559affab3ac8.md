# GitHub Copilot, 프로그래밍 방식의 도구 호출 기능 공개 프리뷰 시작

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ✅ **PASS** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `559affab3ac8`

**핵심 요약** GitHub Copilot이 사용자가 도구 호출을 체계적으로 연결하고 처리할 수 있는 프로그래밍 방식의 도구 호출 기능을 공개 프리뷰로 제공합니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- GitHub Copilot이 공개 프리뷰를 통해 프로그래밍 방식의 도구 호출 기능을 새롭게 지원합니다. `E0,E3`
- 기존에는 개별 도구 호출마다 모델로 다시 돌아가야 했으나, 이제는 모델이 JavaScript 프로그램을 작성해 도구 호출을 연결하고 루프 처리나 데이터 필터링을 수행해 최종 결과만 반환할 수 있습니다. `E4`
- 해당 기능은 기본적으로 꺼져 있으며, 사용자가 설정에서 직접 활성화해야 합니다. `E5,E9`

**왜 중요한가** (AI마중의 해석)
모델이 자체적으로 도구 호출 로직을 수행하는 JavaScript를 작성함으로써, 복잡한 작업을 처리할 때 발생하는 반복적인 통신 과정을 줄이고 효율적인 데이터 처리가 가능해질 것으로 보입니다. `E4`

GitHub Copilot CLI(v1.0.123+), GitHub Copilot app(v1.7.0+), Copilot SDK(v2.0.11+) 사용자는 설정에서 이 기능을 활성화하여 업무 흐름에 적용할 수 있습니다. `E6,E7,E8`

**독자가 확인할 사항**
- 공개 프리뷰 기간에는 모든 GitHub Copilot 요금제에서 사용할 수 있으며, Copilot Business와 Copilot Enterprise는 기존 조직 정책을 따릅니다. `E9,E10`

**아직 확인되지 않은 부분**
- 한국 내 서비스 제공 여부
- 해당 기능을 정식 버전으로 전환하는 구체적인 일정

**출처 및 확인 범위**
- 원문: [GitHub Changelog — Programmatic tool calling in GitHub Copilot](https://blog.github.com/changelog/2026-12-10-programmatic-tool-calling-in-github-copilot/) · 발표 2026-12-10
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-11 03:22 UTC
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
- `E0` (feed) You can now opt in to programmatic tool calling in GitHub Copilot CLI, the GitHub Copilot app, Visual Studio Code, and the Copilot SDK, available in public preview. The post Programmatic tool calling in GitHub Copilot appeared first on The GitHub Blog .
- `E1` (body) Programmatic tool calling in GitHub Copilot - GitHub Changelog • • • • • • • • • • • Back to changelog
- `E2` (body) Programmatic tool calling in GitHub Copilot
- `E3` (body) You can now opt in to programmatic tool calling in GitHub Copilot CLI, the GitHub Copilot app, Visual Studio Code, and the Copilot SDK, available in public preview.
- `E4` (body) Instead of returning to the model after every individual tool call, the model can write a short JavaScript program that Copilot runs through the run_program tool to chain dependent calls, loop over items, filter large outputs, and return only the final result.
- `E5` (body) Programmatic tool calling is off by default during public preview:
- `E6` (body) GitHub Copilot CLI (v1.0.123+): Run /settings programmaticToolCalling on (or toggle programmaticToolCalling under Behavior in /settings ), then restart Copilot CLI.
- `E7` (body) GitHub Copilot app (v1.7.0+): Enable Programmatic tool calling under Settings → Experimental (applies to new sessions).
- `E8` (body) Copilot SDK (v2.0.11+): Set tools.programmaticToolCalling.enabled to true in your session options.
- `E9` (body) Programmatic tool calling is available in public preview for all GitHub Copilot plans, off by default.
- `E10` (body) On Copilot Business and Copilot Enterprise, access follows your organization's existing Copilot policies.
- `E11` (body) Image generation in GitHub Copilot is generally available
- `E12` (body) GitHub Copilot in VS Code, November 2026 releases

### 생성 정보
- gemini · 모델 gemini-3.1-flash-lite · 프롬프트 draft-v4 · 이전 생성 재사용(추가 호출 없음)
- 토큰 입력 2575 · 출력 619 · 예상 비용 $0.0000 · 생성 2026-12-11T03:23:11.178Z
- 승인: 편집자가 확인 후 `npm run daily:approve`
