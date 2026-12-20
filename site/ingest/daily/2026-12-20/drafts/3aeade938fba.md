# OpenAI, 풀 듀플렉스 비디오 지원하는 GPT-Live-1.2 발표

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ⛔ **FAIL** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `3aeade938fba`

**핵심 요약** OpenAI가 음성과 영상을 동시에 실시간으로 처리하는 새로운 모델 GPT-Live-1.2를 출시했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- GPT-Live-1.2는 이전 모델이 지원하던 풀 듀플렉스 오디오 아키텍처를 확장하여 음성뿐만 아니라 실시간 비디오를 동시에 처리하고 이해할 수 있도록 설계되었습니다. `E7,E8`
- ChatGPT 유료 구독 등급인 Plus, Pro, Business, Enterprise 사용자는 iOS와 Android에서 라이브 비디오 및 화면 공유 기능을 포함한 GPT-Live-1.2를 사용할 수 있습니다. `E4`
- Free 및 Go 사용자를 위한 기본 음성 모델로는 GPT-Live-1.2 Quip이 적용되었습니다. `E5`
- 개발자는 OpenAI API를 통해 GPT-Live-1.2의 풀 듀플렉스 비디오 기능을 사용할 수 있습니다. `E6,E10`
- OpenAI는 GPT-Live-1.2가 자체 평가한 5개 비디오 벤치마크 중 4개에서 다른 모델보다 높거나 동등한 성적을 거두었다고 밝혔습니다. `E9`

**왜 중요한가** (AI마중의 해석)
이전 모델이 음성 대화에 집중했다면, 이번 모델은 사용자가 공유하는 시각 정보를 실시간으로 결합하여 음성 에이전트의 인지 범위를 시각 영역까지 확장했다는 점이 핵심입니다. `E0,E8`

ChatGPT 유료 사용자는 모바일 환경에서 카메라로 주변 상황을 보여주며 실시간으로 안내받을 수 있으며, 시각 장애가 있는 사용자는 주변 환경 정보를 더 독립적으로 얻는 데 도움을 받을 수 있습니다. `E4,E11,E12`

**독자가 확인할 사항**
- 사용하는 ChatGPT 요금제(Free, Go, Plus, Pro, Business, Enterprise)에 따라 제공되는 모델 버전이 다르므로 확인이 필요합니다. `E4,E5`
- 라이브 비디오 및 화면 공유 기능은 iOS 및 Android 모바일 환경에서 제공됩니다. `E4`

**아직 확인되지 않은 부분**
- 한국 내 서비스 이용 가능 여부 및 적용 일정
- 상세 요금제별 이용 시간 제한 여부

**출처 및 확인 범위**
- 원문: [OpenAI — Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2) · 발표 2026-12-18
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-19 15:30 UTC
- 직접 사용 여부: AI마중은 이 기능을 직접 써 보지 않았습니다 (공식 발표 기준)

---

## 자동 QA: ⛔ FAIL

| 항목 | 결과 | 내용 |
|---|---|---|
| FACT | ⛔ FAIL | products의 'GPT-Live-1.2 Quip'가 근거에 없음 |
| EVIDENCE | ✅ PASS | - |
| EDITORIAL | ✅ PASS | - |
| STRUCTURE | ✅ PASS | - |
| DUPLICATE | ✅ PASS | - |
| SAFETY | ✅ PASS | - |

### 수정 필요 사항
- [FACT/FAIL] products의 'GPT-Live-1.2 Quip'가 근거에 없음

### 근거 장부
- `E0` (feed) GPT-Live-1.2 brings full-duplex video to ChatGPT and the OpenAI API. It can see what you share while listening and responding to you in real time.
- `E1` (body) • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • Introducing GPT-Live-1.2 with full-duplex video | OpenAI • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • • …
- `E2` (body) Introducing GPT‑Live‑1.2 with full-duplex video
- `E3` (body) We’re introducing GPT‑Live‑1.2, our smartest and most natural-sounding voice model yet, with native support for full-duplex video.
- `E4` (body) GPT‑Live‑1.2 is now the default voice model for Plus, Pro, Business, and Enterprise users in ChatGPT, and includes live video and screen sharing on iOS and Android.
- `E5` (body) GPT‑Live‑1.2 Quip is the default voice model for Free and Go users in ChatGPT.
- `E6` (body) Developers can now use GPT‑Live‑1.2 in the OpenAI API, including full-duplex video capabilities.
- `E7` (body) GPT‑Live‑1 introduced a full-duplex audio architecture, allowing the model to listen and speak at the same time.
- `E8` (body) GPT‑Live‑1.2 extends this architecture to live video — enabling the model to listen, speak, and see all at once.
- `E9` (body) GPT‑Live‑1.2 scored higher than or tied every other model we evaluated on 4 out of 5 video benchmarks.
- `E10` (body) GPT‑Live‑1.2 with live video is available in the OpenAI API, enabling developers to build voice agents that can hear, speak, and see at the same time.
- `E11` (body) Similarly, GPT‑Live‑1.2 with live video can help people who are blind or have low vision navigate the world more independently.
- `E12` (body) They have been testing GPT‑Live‑1.2 to help users get real-time guidance about their surroundings and complete everyday tasks with confidence.

### 생성 정보
- gemini · 모델 gemini-3.1-flash-lite · 프롬프트 draft-v4 · 이전 생성 재사용(추가 호출 없음)
- 토큰 입력 2655 · 출력 793 · 예상 비용 $0.0000 · 생성 2026-12-19T15:31:13.295Z
- 승인: 불가 (QA FAIL)
