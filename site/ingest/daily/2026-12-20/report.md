# AI마중 DAILY — 2026-12-20

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-17 ~ 2026-12-20 (발표일 기준 · 기본 창 (마지막 실행 2026-12-19))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 119 | 167 | 0 | 4 | 8 | 0 | 131 | 48 | 4 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (0)

오늘은 발행을 추천할 만큼 근거가 충분한 소식이 없습니다. (0건도 정상입니다)

## AI 초안 (4) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| 구글 워크스페이스, 새로운 모델 'Gemini Helium' 도입 | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/a06bb67e4996.md` |
| OpenAI, 풀 듀플렉스 비디오 지원하는 GPT-Live-1.2 발표 | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/3aeade938fba.md` |
| OpenAI, 2026년 글로벌 선거 기간 투표 정보 지원 결과 발표 | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/7379159793ef.md` |
| 애플, 음성 전용 언어 모델을 위한 신경 스케일링 법칙 연구 발표 | SHORT | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/d0dae09765d6.md` |

### ⛔ 구글 워크스페이스, 새로운 모델 'Gemini Helium' 도입
- 후보 `a06bb67e4996` · 원문 [Google Workspace Updates](https://workspaceupdates.googleblog.com/2026/12/introducing-gemini-helium-in-google-workspace.html) · 발표 2026-12-18 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 695자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2595/698 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] products의 'Google Sheets'가 근거에 없음
  - [FACT/FAIL] products의 'Google Slides'가 근거에 없음

<details><summary>초안 본문 보기</summary>

**구글 워크스페이스, 새로운 모델 'Gemini Helium' 도입**

**핵심 요약** 구글이 속도와 효율성을 강조한 새 AI 모델 'Gemini Helium'을 워크스페이스 앱과 Gemini 앱에 순차적으로 적용합니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 구글은 2026년 12월 18일부터 워크스페이스 고객을 대상으로 새로운 AI 모델 'Gemini Helium'을 Gemini 앱 및 Docs, Sheets, Slides, Apps Script의 일부 기능에 적용하기 시작했습니다. `E0,E4,E8`
- Gemini Helium은 고용량 워크로드 처리에 특화된 모델로, 지능과 속도, 효율성을 제공하도록 설계되었습니다. `E0,E4`
- Gemini 앱 내 무료 개인 계정 사용자는 프롬프트에 적합한 경우 자동 모델 선택을 통해 Gemini Helium을 이용할 수 있습니다. `E10`
- 워크스페이스 관리자는 관리 콘솔의 Gemini 설정을 통해 Gemini 앱 및 워크스페이스 앱 내 기능을 제어할 수 있습니다. `E6`

**왜 중요한가** (AI마중의 해석) 이번 업데이트는 구글이 워크스페이스 환경에서 대규모 작업을 더 효율적으로 처리하려는 목적을 가지고 있습니다. 기존 작업 흐름에 지능형 모델을 배치하여 성능 최적화를 도모합니다.

해당 기능을 사용할 수 있는 구글 워크스페이스 및 구글 AI 구독자는 업데이트가 진행됨에 따라 Gemini Helium을 자동으로 제공받게 됩니다.

**독자가 확인할 사항**
- 대상 기능은 2026년 12월 18일부터 순차적으로 배포되며, 기능 표시까지 최대 15일 이상 소요될 수 있습니다.
- 이 모델은 지원되는 시장과 언어 환경에서만 제공됩니다.

**아직 확인되지 않은 부분**
- 대한민국 내 구글 워크스페이스 사용자를 위한 구체적인 지원 일정은 근거에 명시되지 않았습니다.

</details>

### ⛔ OpenAI, 풀 듀플렉스 비디오 지원하는 GPT-Live-1.2 발표
- 후보 `3aeade938fba` · 원문 [OpenAI](https://openai.com/index/introducing-gpt-live-1-2) · 발표 2026-12-18 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 823자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2655/793 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] products의 'GPT-Live-1.2 Quip'가 근거에 없음

<details><summary>초안 본문 보기</summary>

**OpenAI, 풀 듀플렉스 비디오 지원하는 GPT-Live-1.2 발표**

**핵심 요약** OpenAI가 음성과 영상을 동시에 실시간으로 처리하는 새로운 모델 GPT-Live-1.2를 출시했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- GPT-Live-1.2는 이전 모델이 지원하던 풀 듀플렉스 오디오 아키텍처를 확장하여 음성뿐만 아니라 실시간 비디오를 동시에 처리하고 이해할 수 있도록 설계되었습니다. `E7,E8`
- ChatGPT 유료 구독 등급인 Plus, Pro, Business, Enterprise 사용자는 iOS와 Android에서 라이브 비디오 및 화면 공유 기능을 포함한 GPT-Live-1.2를 사용할 수 있습니다. `E4`
- Free 및 Go 사용자를 위한 기본 음성 모델로는 GPT-Live-1.2 Quip이 적용되었습니다. `E5`
- 개발자는 OpenAI API를 통해 GPT-Live-1.2의 풀 듀플렉스 비디오 기능을 사용할 수 있습니다. `E6,E10`
- OpenAI는 GPT-Live-1.2가 자체 평가한 5개 비디오 벤치마크 중 4개에서 다른 모델보다 높거나 동등한 성적을 거두었다고 밝혔습니다. `E9`

**왜 중요한가** (AI마중의 해석) 이전 모델이 음성 대화에 집중했다면, 이번 모델은 사용자가 공유하는 시각 정보를 실시간으로 결합하여 음성 에이전트의 인지 범위를 시각 영역까지 확장했다는 점이 핵심입니다.

ChatGPT 유료 사용자는 모바일 환경에서 카메라로 주변 상황을 보여주며 실시간으로 안내받을 수 있으며, 시각 장애가 있는 사용자는 주변 환경 정보를 더 독립적으로 얻는 데 도움을 받을 수 있습니다.

**독자가 확인할 사항**
- 사용하는 ChatGPT 요금제(Free, Go, Plus, Pro, Business, Enterprise)에 따라 제공되는 모델 버전이 다르므로 확인이 필요합니다.
- 라이브 비디오 및 화면 공유 기능은 iOS 및 Android 모바일 환경에서 제공됩니다.

**아직 확인되지 않은 부분**
- 한국 내 서비스 이용 가능 여부 및 적용 일정
- 상세 요금제별 이용 시간 제한 여부

</details>

### ⛔ OpenAI, 2026년 글로벌 선거 기간 투표 정보 지원 결과 발표
- 후보 `7379159793ef` · 원문 [OpenAI](https://openai.com/index/global-post-election-report) · 발표 2026-12-17 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 800자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2683/882 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] 근거에 없는 수치 '6' — "… 장치가 포함되었으며, 해당 주간에 6억 4,600만 건 이상의 전 세계 관련 …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[1])
  - [FACT/FAIL] 근거에 없는 수치 '4600' — "미국 선거일 직전 주간에 진행된 정치 관련 대화에는 응답이 편향되지 않도록 돕는…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[1])
  - [FACT/FAIL] 근거에 없는 지역 '미국' (facts[1])
  - [FACT/FAIL] 근거에 없는 수치 '300' — "…d)' 처리되었으며, 출시 이후 총 300만 건에 가까운 이미지가 이와 같이 처…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[2])
  - [FACT/FAIL] 근거에 없는 수치 '2000' — "Democracy Works로부터 검증된 정보를 바탕으로 선거 기간 동안 2,0…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[3])
  - [FACT/FAIL] 근거에 없는 수치 '1500' — "The Associated Press가 제공하는 실시간 투표 집계 데이터를 활용…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[4])

<details><summary>초안 본문 보기</summary>

**OpenAI, 2026년 글로벌 선거 기간 투표 정보 지원 결과 발표**

**핵심 요약** OpenAI가 2026년 전 세계 선거 기간 동안 ChatGPT를 통해 유권자에게 신뢰할 수 있는 정보를 제공하고 선거 시스템을 보호하기 위해 수행한 노력을 정리했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 2024년 말 이후 ChatGPT search가 도입되면서 투표나 등록 요건에 대한 질문에 응답하는 정확도가 높아졌다고 OpenAI가 밝혔습니다. `E5`
- 미국 선거일 직전 주간에 진행된 정치 관련 대화에는 응답이 편향되지 않도록 돕는 안전 장치가 포함되었으며, 해당 주간에 6억 4,600만 건 이상의 전 세계 관련 대화가 처리되었습니다. `E6`
- 선거와 관련된 민감한 이미지는 미국 중간선거 전후 주간에 '만화화(cartoonified)' 처리되었으며, 출시 이후 총 300만 건에 가까운 이미지가 이와 같이 처리되었습니다. `E7,E12`
- Democracy Works로부터 검증된 정보를 바탕으로 선거 기간 동안 2,000만 건 이상의 유권자 등록 및 절차 관련 질문에 답변했습니다. `E9`
- The Associated Press가 제공하는 실시간 투표 집계 데이터를 활용해 선거일 전후로 1,500만 건에 가까운 질문에 답변했습니다. `E10`

**왜 중요한가** (AI마중의 해석) AI 기술이 선거 기간 동안 유권자에게 정확하고 중립적인 정보를 전달하고, 오남용을 방지하기 위한 안전 장치를 어떻게 운영하는지 보여주는 사례입니다.

사용자는 선거 관련 질문 시 신뢰할 수 있는 출처로부터 검증된 정보를 확인할 수 있으며, 민감한 이미지 생성 제한 등을 통해 허위 정보 확산 방지 노력을 체감할 수 있습니다.

**독자가 확인할 사항**
- 본 보고서는 2026년 선거와 관련된 OpenAI의 활동 결과를 담고 있으며, 향후 2027년 이후에도 선거 지원을 계속할 예정입니다.

**아직 확인되지 않은 부분**
- 보고서에 언급된 안전 조치 및 정보 제공 기능이 현재 모든 사용자에게 동일하게 적용되는지 여부
- 한국어 사용자를 대상으로 한 구체적인 정보 제공 정책 및 적용 범위

</details>

### ⛔ 애플, 음성 전용 언어 모델을 위한 신경 스케일링 법칙 연구 발표
- 후보 `d0dae09765d6` · 원문 [Apple Machine Learning Research](https://machinelearning.apple.com/research/scaling-laws-speech-models) · 발표 2026-12-18 · 유형 SHORT (근거 기준 최대 SHORT) · 본문 406자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2624/525 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] 근거에 없는 수치 '18' — "해당 내용은 2026년 12월 18일 공개된 연구 논문으로, 실제 서비스 적용 …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (checks[0])

<details><summary>초안 본문 보기</summary>

**애플, 음성 전용 언어 모델을 위한 신경 스케일링 법칙 연구 발표**

**핵심 요약** 애플이 텍스트 감독 없이 음성 데이터만으로 학습하는 모델의 성능 향상 원리를 규명한 연구 결과를 발표했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 애플은 7M 시간 분량의 음성 데이터를 기반으로 음성 전용 언어 모델의 신경 스케일링 법칙을 도출했습니다. `E5,E6`
- 연구를 통해 7B 파라미터 규모까지 계산 최적화된 음성 언어 모델을 학습시켰으며, 예측 손실률을 0.25% 오차 범위 내로 검증했습니다. `E8`

**왜 중요한가** (AI마중의 해석) 음성 전용 모델이 텍스트 기반 모델과 비교해 규모가 커질수록 데이터 효율성이 높아진다는 점을 확인한 것이 의미가 있습니다.

직접적인 사용자 서비스 적용 여부는 확인되지 않았으나, 음성 인식 및 처리 기술의 효율적인 모델링 방향을 제시합니다.

**독자가 확인할 사항**
- 해당 내용은 2026년 12월 18일 공개된 연구 논문으로, 실제 서비스 적용 일정이나 구체적인 기술 사양은 공개되지 않았습니다.

**아직 확인되지 않은 부분**
- 일반 사용자 대상 서비스 출시 여부
- 상용화된 제품에 탑재되는 시점
- 한국어 지원 여부

</details>

## 보류 (131)

- **Introducing Gemini Helium in Google Workspace** (Google Workspace Updates, 2026-12-18) — 사건 신호 MODEL·PRODUCT_LAUNCH·CONSUMER (우선순위 10) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) · 초안 QA FAIL: products의 'Google Sheets'가 근거에 없음 · products의 'Google Slides'가 근거에 없음 · 확인 필요: 없음
- **Samsung To Showcase New Kitchen Lineup Aimed at Easing Everyday Tasks at CES 2027** (Samsung Newsroom, 2026-12-17) — 근거 부족 (원문 TIMEOUT, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **Introducing GPT-Live-1.2 with full-duplex video** (OpenAI, 2026-12-18) — 사건 신호 PRODUCT_LAUNCH·API_PLATFORM·CONSUMER (우선순위 8) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) · 초안 QA FAIL: products의 'GPT-Live-1.2 Quip'가 근거에 없음 · 확인 필요: 없음
- **Global post-election report** (OpenAI, 2026-12-17) — 사건 신호 SECURITY·CONSUMER (우선순위 7) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 수치 '6' — "… 장치가 포함되었으며, 해당 주간에 6억 4,600만 건 이상의 전 세계 관련 …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 근거에 없는 수치 '4600' — "미국 선거일 직전 주간에 진행된 정치 관련 대화에는 응답이 편향되지 않도록 돕는…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 근거에 없는 지역 '미국' · 확인 필요: 숫자가 근거에 그대로 없음
- **Scaling Laws for Speech-Only Language Models** (Apple Machine Learning Research, 2026-12-18) — 사건 신호 REGULATION (우선순위 6) · 근거 확인 통과 (확인 사실 12개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 수치 '18' — "해당 내용은 2026년 12월 18일 공개된 연구 논문으로, 실제 서비스 적용 …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 확인 필요: 없음
- **How we built Intelligent UI in ChatGPT** (OpenAI, 2026-12-18) — 사건 신호 CONSUMER (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **How a small wealth firm puts ChatGPT, Codex, and dots to work** (OpenAI, 2026-12-18) — 사건 신호 CONSUMER (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Market beyond your means** (OpenAI, 2026-12-18) — 사건 신호 CONSUMER (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock AgentCore** (AWS Machine Learning Blog, 2026-12-18) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Agent-driven MLOps at GS Caltex with Amazon SageMaker AI, part 2** (AWS Machine Learning Blog, 2026-12-17) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Gemini Helium in GitHub Copilot** (GitHub Changelog, 2026-12-18) — 사건 신호 AVAILABILITY (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **AI Scan adds alerts for weak and classical cryptography** (GitHub Changelog, 2026-12-18) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **From better models to faster inference with Etched** (OpenAI, 2026-12-18) — 사건 신호 INFRA (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Expanding our safeguards on AI research** (Anthropic, 2026-12-18) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch** (Hugging Face Blog, 2026-12-17) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Where to split large models across GPU nodes, Part 1: Training** (AWS Machine Learning Blog, 2026-12-17) — 사건 신호 INFRA (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Cut Diffusion Model Latency on RTX GPUs with Torch-TensorRT-RTX** (NVIDIA Technical Blog, 2026-12-17) — 사건 신호 INFRA (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- Meta’s 2026 Highlights: Muse, AI Glasses, and Building a Positive AI Future (Meta Newsroom, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Adding segmentation and text-free pointing to vLLM for Molmo 3 (Hugging Face Blog, 2026-12-17) — 중복 불확실: 기존 기사와 같은 제품(Molmo 3) — 같은 사안인지 사람이 판단
- Introducing GLM 5.4 on Amazon Bedrock (AWS Machine Learning Blog, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Separate policy for Copilot in GitHub Mobile (GitHub Changelog, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- GitHub Copilot app versions now available in the usage metrics API (GitHub Changelog, 2026-12-18) — 2026-12-18 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Customize GitHub Copilot in the cloud with dotfiles (GitHub Changelog, 2026-12-17) — 중복 불확실: 원문 제목이 기존 기사와 비슷함 (0.50)
- GitHub Copilot is now generally available in Xcode (GitHub Changelog, 2026-12-17) — 중복 불확실: 원문 제목이 기존 기사와 비슷함 (0.57)
- More ways to learn with Immersive Audio Overviews and comics in Gemini Notebook (Google Workspace Updates, 2026-12-18) — 중복 불확실: 원문 제목이 기존 기사와 비슷함 (0.50)
- Run Any Inference Engine in Its Own Container with a More Modular Dynamo (NVIDIA Technical Blog, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- MS, AI 위협에 양자내성암호 전환 2년 앞당겨...빅테크 잇따라 일정 단축 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 SECURITY)
- 머스크, 오픈AI처럼 '루프 트랜스포머' 도입...다음달 그록 4.9 출시 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 엔비디아, '고객의 고객'까지 확인 요구...미국은 메가스피드 계열사 제재 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION)
- 오픈AI·앤트로픽 전 연구원들 "안전성 검증은 모델 출시를 위한 절차에 불과" (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- GPT-6.3 아스트라, 이번에는 파쇄 문서 20분 만에 복원 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 오픈AI, '스카이다이브' 윈도우로 확대...애플워치선 '닷츠'와 통화 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 구글, 대화 5번으로 AI 미세조정하는 에이전트 공개...평균 90분도 안 걸려 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- "중국 키미·GLM, 이전 버전보다 클로드 더 닮아"...증류 정황 포착 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·REGULATION·MODEL_MENTION)
- 앤트로픽, 상장 한달 만에 시총 2조달러 돌파...주가 저점서 두 배로 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 ACQ_INVEST)
- 오픈AI "연구진도 AI가 내린 핵심 결정 절반밖에 파악 못 해" (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 메타, '뮤즈 글리머 1.5' 오픈 공개...노트북서 1조 매개변수 AI 넘어 (AI타임스, 2026-12-19) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- … 외 94건 (run.json)

## 제외 (48)

- 중복 1건: Where to split large models across GPU nodes, Part
- 가치 낮음 47건: Staying in the loop: Measuring human oversight of  · Qodo reviews code 1.5x as fast with 50% fewer toke · PerfectTed is making AI everyone’s advantage · Into the Omniverse: How Developers Turn Ideas Into · How GitHub Copilot Fusion picks a model, and other · Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Wh · The finest Qwen4 harness adapters: a single LoRA a · Mapping the AI Evaluation Ecosystem: Expertise, Ac …

## 소스 상태 (정상 19, 그중 기간 안 새 글 0건 5 · 경고 7 · 저하 3 · 실패 2 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Kakao Tech | **FAILED** | - | -/- | 0 | 0 | 2026-12-19 | 요청 실패 (failed) |
| 전자신문 | **FAILED** | - | -/- | 0 | 0 | 2026-12-19 | 요청 실패 (failed) |
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 0/211 | 0 | 65 | 2026-12-18 | HTTP 200인데 글 주소 0개 (전체 211개 중 형식 일치 0 · 3회 연속) — 구조 변경 의심 |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 51 | 2026-12-20 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 51회 연속 (마지막 수집 2026-10-30) |
| NVIDIA Newsroom (Press Releases) | **DEGRADED** | 200 | 20/20 | 0 | 15 | 2026-12-20 | 기간 안 새 글 0건 15회 연속 (마지막 수집 2026-12-05) |
| Anthropic | **WARNING** | 200 | 289/642 | 1 | 0 | 2026-12-20 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) |
| Google (The Keyword · AI) | **WARNING** | 200 | 1735/12032 | 0 | 1 | 2026-12-20 | 발행일을 확인하지 못한 글 11건 (후보에서 제외) |
| Microsoft (Official Blog) | **WARNING** | 200 | 10/10 | 0 | 9 | 2026-12-20 | 기간 안 새 글 0건 9회 연속 (마지막 수집 2026-12-11) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 1 | 0 | 2026-12-20 | 리다이렉트 → https://blog.github.com/feed/ |
| xAI API Release Notes (docs.x.ai) | **WARNING** | 200 ↪ | 61/61 | 0 | 3 | 2026-12-20 | 리다이렉트 → https://docs.grok.com/developers/release-notes |
| GitHub Changelog | **WARNING** | 200 ↪ | 20/20 | 9 | 0 | 2026-12-20 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| arXiv cs.AI (신규 논문) | **WARNING** | 200 | 0/0 | 0 | 1 | 2026-12-19 | HTTP 200인데 글 주소 0개 (전체 0개 중 형식 일치 0) — 구조 변경 의심 |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic) · Gemini App (Google (The Keyword · AI))

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 17건 · 원고 작성 4건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 2곳
- 수집 범위가 기간 전체를 덮지 못한 소스 2곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-18)이 시작일(2026-12-17)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-18)이 시작일(2026-12-17)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 13 · 소식 · MODEL·PRODUCT_LAUNCH·AVAILABILITY·API_PLATFORM — Introducing GLM 5.4 on Amazon Bedrock → **HOLD**
- 11 · 소식 · INFRA·PRODUCT_LAUNCH·REGULATION·MODEL_MENTION — '모두의 AI' 사흘 만에 하루 이용자 200만...내년 1700억 차등 지원 → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·CONSUMER — Introducing Gemini Helium in Google Workspace → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — 쇼핑 특화 AI 비서 '키링', 출시 한 달 가입자 10만 돌파 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — Introducing usage-based pricing for Amazon SageMaker AI bid… → **HOLD**
- 10 · 소식 · PRICING·SECURITY_MENTION·API_PLATFORM — Run agents securely and efficiently with the next generatio… → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing file slicing controls in the Gemini API → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing mid-conversation instructions in the Gemini API → **HOLD**
- 9 · 소식 · KOREA — Samsung To Showcase New Kitchen Lineup Aimed at Easing Ever… → **HOLD**
- 9 · 소식 · PRODUCT_LAUNCH·REGULATION·MODEL_MENTION — "중국 키미·GLM, 이전 버전보다 클로드 더 닮아"...증류 정황 포착 → **HOLD**

**근거 확인 명단 17건** (원문 요청 상한 40, 최종 추천 상한 0)
- Introducing Gemini Helium in Google Workspace — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Samsung To Showcase New Kitchen Lineup Aimed at Easing Ever… — 원문 TIMEOUT · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Introducing GPT-Live-1.2 with full-duplex video — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Global post-election report — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Scaling Laws for Speech-Only Language Models — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- How we built Intelligent UI in ChatGPT — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- How a small wealth firm puts ChatGPT, Codex, and dots to wo… — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Market beyond your means — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Understanding AI agent costs: Agent-level cost visibility w… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Agent-driven MLOps at GS Caltex with Amazon SageMaker AI, p… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Gemini Helium in GitHub Copilot — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- AI Scan adds alerts for weak and classical cryptography — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- From better models to faster inference with Etched — 원문 OK · 확인 사실 8 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Expanding our safeguards on AI research — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Granite Switch 4.1.2: Augmenting Frontier Models with Grani… — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Where to split large models across GPU nodes, Part 1: Train… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Cut Diffusion Model Latency on RTX GPUs with Torch-TensorRT… — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 8건**: PerfectTed is making AI everyone’s adva… (고객 사례, EXCLUDE) · Build and refine dashboards through con… (사용법, EXCLUDE) · From baseline to best model: Customizin… (사용법, EXCLUDE) · Corrected VS Code agent counts in Copil… (문서·소소한 갱신, EXCLUDE) · Why Europe’s search data sharing mandat… (의견·전망, EXCLUDE) · Route coding agent requests to the righ… (사용법, HOLD) · Publish a Sheets canvas as a standalone… (고객 사례, HOLD) · Navigating EU AI Act requirements for L… (사용법, HOLD)

**DEEP 판단**
- Introducing Gemini Helium in Google Workspace → STANDARD (DEEP 아님: 중요도 4+, 배경 설명 필요, STANDARD로는 맥락 누락)

**보류 이유 (131건)**: N-N-N DAILY에서 이미 추천함 65 · 언론 보도 45 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 12 · 중복 불확실: 원문 제목이 기존 기사와 비슷함 3 · 초안 QA FAIL: 근거에 없는 수치 'N' 2 · 초안 QA FAIL: products의 'GPT-Live-N.N Quip'가 근거에 없음 1 · 중복 불확실: 기존 기사와 같은 제품 1 · 초안 QA FAIL: products의 'Google Sheets'가 근거에 없음 · pr 1 · 근거 부족 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 4/12 · 입력 10557 · 출력 2898 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-19T15:28:26.532Z → 2026-12-19T15:31:52.035Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

이번 실행에서 만든 원고가 없습니다 (생성 수단 미설정·한도·근거 부족이면 '원고 작성 대기'로 이월).
