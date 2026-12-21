# OpenAI, 실시간 영상 인식 가능한 'GPT-Live-1.2' 공개

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ⛔ **FAIL** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `3aeade938fba`

**핵심 요약** OpenAI가 음성과 영상을 동시에 처리하는 풀듀플렉스(full-duplex) 영상 기능을 갖춘 새 모델 GPT-Live-1.2를 발표했습니다. 사용자가 공유하는 영상을 보며 실시간으로 대화할 수 있습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 기존 GPT-Live-1의 풀듀플렉스 음성 아키텍처를 영상까지 확장해, 모델이 실시간으로 사용자의 말을 듣고 말하며 동시에 영상을 볼 수 있게 되었습니다. `E7,E8`
- GPT-Live-1.2는 ChatGPT의 Plus, Pro, Business, Enterprise 요금제 사용자를 위한 기본 음성 모델로 설정되었으며, iOS와 Android에서 실시간 영상 및 화면 공유를 지원합니다. `E4`
- GPT-Live-1.2 Quip 모델이 ChatGPT의 Free 및 Go 사용자를 위한 기본 음성 모델로 적용되었습니다. `E5`
- 개발자는 OpenAI API를 통해 실시간 영상 기능을 포함한 GPT-Live-1.2를 사용할 수 있습니다. `E6,E10`

**왜 중요한가** (AI마중의 해석)
기존 음성 중심의 실시간 상호작용이 시각 정보 처리까지 결합된 형태로 발전했습니다. 시각 장애인이나 저시력자가 주변 환경에 대한 실시간 안내를 받거나 일상 업무를 처리하는 등 보조 도구로 활용될 가능성이 열렸습니다. `E11,E12`

ChatGPT 내에서 영상을 공유하며 즉각적인 피드백을 받을 수 있게 되어 사용자 경험이 확장될 예정입니다. `E0,E4`

**독자가 확인할 사항**
- GPT-Live-1.2는 ChatGPT 내 요금제에 따라 사용 가능한 기본 음성 모델이 다르게 설정되어 있습니다. `E4,E5`
- iOS 및 Android 환경에서 실시간 영상과 화면 공유 기능을 사용할 수 있습니다. `E4`

**아직 확인되지 않은 부분**
- 한국 내 서비스 제공 여부 및 구체적인 출시 범위

**출처 및 확인 범위**
- 원문: [OpenAI — Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2) · 발표 2026-12-18
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-20 15:41 UTC
- 직접 사용 여부: AI마중은 이 기능을 직접 써 보지 않았습니다 (공식 발표 기준)

---

## 자동 QA: ⛔ FAIL

| 항목 | 결과 | 내용 |
|---|---|---|
| FACT | ⛔ FAIL | 모델·버전 'GPT-Live 1' — 근거에는 GPT-Live 1.2 brings, GPT-Live 1.2 with · products의 'GPT-Live-1.2 Quip'가 근거에 없음 |
| EVIDENCE | ✅ PASS | - |
| EDITORIAL | ✅ PASS | - |
| STRUCTURE | ✅ PASS | - |
| DUPLICATE | ✅ PASS | - |
| SAFETY | ✅ PASS | - |

### 수정 필요 사항
- [FACT/FAIL] 모델·버전 'GPT-Live 1' — 근거에는 GPT-Live 1.2 brings, GPT-Live 1.2 with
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
- 토큰 입력 2655 · 출력 741 · 예상 비용 $0.0000 · 생성 2026-12-20T15:41:37.884Z
- 승인: 불가 (QA FAIL)
