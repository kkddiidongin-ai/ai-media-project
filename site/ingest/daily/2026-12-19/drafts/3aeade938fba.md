# OpenAI, 풀 듀플렉스 비디오 지원하는 GPT-Live-1.2 발표

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ⛔ **FAIL** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `3aeade938fba`

**핵심 요약** OpenAI가 보고 듣고 말하는 것을 동시에 수행하는 풀 듀플렉스 비디오 기능을 갖춘 신규 모델 GPT-Live-1.2를 공개했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- GPT-Live-1.2는 기존 GPT-Live-1의 풀 듀플렉스 오디오 아키텍처를 확장해 실시간으로 듣고 말하면서 화면과 영상을 보고 이해할 수 있습니다. `E7,E8`
- ChatGPT Plus, Pro, Business, Enterprise 사용자는 iOS와 Android 환경에서 실시간 영상 및 화면 공유 기능을 사용할 수 있습니다. `E4`
- 개발자는 OpenAI API를 통해 음성과 영상을 동시에 처리하는 음성 에이전트를 구축할 수 있습니다. `E6,E10`
- GPT-Live-1.2는 5개의 영상 벤치마크 중 4개 항목에서 기존 평가 모델보다 높거나 같은 점수를 기록했다고 밝혔습니다. `E9`

**왜 중요한가** (AI마중의 해석)
사용자가 공유하는 영상을 실시간으로 인지하고 응답함으로써 시각 장애인이나 저시력자의 독립적인 환경 탐색과 일상 업무 수행을 지원할 수 있습니다. `E0,E11,E12`

유료 구독 사용자 및 무료 사용자가 사용하는 모델이 구분되며, 사용자는 모바일 기기에서 실시간 영상 공유 기능을 활용해 주변 환경에 대한 즉각적인 안내를 받을 수 있습니다. `E4,E5,E12`

**독자가 확인할 사항**
- ChatGPT Plus, Pro, Business, Enterprise 사용자는 GPT-Live-1.2를 기본 음성 모델로 사용하며, Free 및 Go 사용자는 GPT-Live-1.2 Quip을 사용합니다. `E4,E5`

**아직 확인되지 않은 부분**
- 한국 내 서비스 제공 여부
- 각 요금제별 상세 가격 정보

**출처 및 확인 범위**
- 원문: [OpenAI — Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2) · 발표 2026-12-18
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-19 01:14 UTC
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
- gemini · 모델 gemini-3.1-flash-lite · 프롬프트 draft-v4
- 토큰 입력 2655 · 출력 690 · 예상 비용 $0.0000 · 생성 2026-12-19T01:15:46.256Z
- 승인: 불가 (QA FAIL)
