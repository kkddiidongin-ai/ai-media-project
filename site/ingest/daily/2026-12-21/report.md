# AI마중 DAILY — 2026-12-21

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-18 ~ 2026-12-21 (발표일 기준 · 기본 창 (마지막 실행 2026-12-20))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 108 | 159 | 0 | 3 | 6 | 0 | 140 | 28 | 2 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (0)

오늘은 발행을 추천할 만큼 근거가 충분한 소식이 없습니다. (0건도 정상입니다)

## AI 초안 (2) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| OpenAI, 실시간 영상 인식 가능한 'GPT-Live-1.2' 공개 | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/3aeade938fba.md` |
| 애플, 음성 전용 언어 모델의 신경망 스케일링 법칙 연구 발표 | SHORT | ⛔ FAIL | ⛔ | ✅ | ✅ | ⚠️ | ✅ | ✅ | `drafts/d0dae09765d6.md` |

### ⛔ OpenAI, 실시간 영상 인식 가능한 'GPT-Live-1.2' 공개
- 후보 `3aeade938fba` · 원문 [OpenAI](https://openai.com/index/introducing-gpt-live-1-2) · 발표 2026-12-18 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 749자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2655/741 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] 모델·버전 'GPT-Live 1' — 근거에는 GPT-Live 1.2 brings, GPT-Live 1.2 with
  - [FACT/FAIL] products의 'GPT-Live-1.2 Quip'가 근거에 없음

<details><summary>초안 본문 보기</summary>

**OpenAI, 실시간 영상 인식 가능한 'GPT-Live-1.2' 공개**

**핵심 요약** OpenAI가 음성과 영상을 동시에 처리하는 풀듀플렉스(full-duplex) 영상 기능을 갖춘 새 모델 GPT-Live-1.2를 발표했습니다. 사용자가 공유하는 영상을 보며 실시간으로 대화할 수 있습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 기존 GPT-Live-1의 풀듀플렉스 음성 아키텍처를 영상까지 확장해, 모델이 실시간으로 사용자의 말을 듣고 말하며 동시에 영상을 볼 수 있게 되었습니다. `E7,E8`
- GPT-Live-1.2는 ChatGPT의 Plus, Pro, Business, Enterprise 요금제 사용자를 위한 기본 음성 모델로 설정되었으며, iOS와 Android에서 실시간 영상 및 화면 공유를 지원합니다. `E4`
- GPT-Live-1.2 Quip 모델이 ChatGPT의 Free 및 Go 사용자를 위한 기본 음성 모델로 적용되었습니다. `E5`
- 개발자는 OpenAI API를 통해 실시간 영상 기능을 포함한 GPT-Live-1.2를 사용할 수 있습니다. `E6,E10`

**왜 중요한가** (AI마중의 해석) 기존 음성 중심의 실시간 상호작용이 시각 정보 처리까지 결합된 형태로 발전했습니다. 시각 장애인이나 저시력자가 주변 환경에 대한 실시간 안내를 받거나 일상 업무를 처리하는 등 보조 도구로 활용될 가능성이 열렸습니다.

ChatGPT 내에서 영상을 공유하며 즉각적인 피드백을 받을 수 있게 되어 사용자 경험이 확장될 예정입니다.

**독자가 확인할 사항**
- GPT-Live-1.2는 ChatGPT 내 요금제에 따라 사용 가능한 기본 음성 모델이 다르게 설정되어 있습니다.
- iOS 및 Android 환경에서 실시간 영상과 화면 공유 기능을 사용할 수 있습니다.

**아직 확인되지 않은 부분**
- 한국 내 서비스 제공 여부 및 구체적인 출시 범위

</details>

### ⛔ 애플, 음성 전용 언어 모델의 신경망 스케일링 법칙 연구 발표
- 후보 `d0dae09765d6` · 원문 [Apple Machine Learning Research](https://machinelearning.apple.com/research/scaling-laws-speech-models) · 발표 2026-12-18 · 유형 SHORT (근거 기준 최대 SHORT) · 본문 509자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2624/618 · $0.0000
- 수정 필요 사항: 
  - [STRUCTURE/REVIEW] 본문 509자 — SHORT 기준 약 150~350자 (정보 밀도 확인)
  - [FACT/FAIL] 근거에 없는 수치 '700' — "애플은 700만 시간 분량의 음성 데이터를 사용하여 음성 전용 언어 모델의 성능…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[0])
  - [FACT/FAIL] 근거에 없는 수치 '70' — "최대 70억 파라미터 규모의 컴퓨트 최적화 모델을 학습하여 손실값을 0.25% …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[2])
  - [FACT/FAIL] 근거에 없는 수치 '18' — "본 내용은 2026년 12월 18일 공개된 연구 논문으로, 실제 서비스 적용 여…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (checks[0])

<details><summary>초안 본문 보기</summary>

**애플, 음성 전용 언어 모델의 신경망 스케일링 법칙 연구 발표**

**핵심 요약** 애플이 텍스트 감독 없이 음성 데이터만으로 학습하는 모델의 성능 향상 법칙을 규명하고 효율적인 학습 경로를 제시했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 애플은 700만 시간 분량의 음성 데이터를 사용하여 음성 전용 언어 모델의 성능 향상과 관련된 신경망 스케일링 법칙을 연구했습니다. `E5,E6`
- 연구 결과, 음성 전용 언어 모델은 규모가 커질수록 기존 텍스트 기반 언어 모델 대비 데이터 효율성이 높아지는 특성을 보였습니다. `E7`
- 최대 70억 파라미터 규모의 컴퓨트 최적화 모델을 학습하여 손실값을 0.25% 오차 범위 내에서 예측하는 결과를 확인했습니다. `E8`

**왜 중요한가** (AI마중의 해석) 이번 연구는 음성 토큰화 기술을 통해 텍스트 감독 없이도 음성의 언어적 내용뿐만 아니라 화법까지 모델링할 수 있는 가능성을 제시합니다.

음성 전용 모델이 대규모 학습에서 데이터 효율성을 입증함에 따라, 향후 더 적은 데이터로 정교한 음성 기반 AI를 구현하는 토대가 될 것으로 예상됩니다.

**독자가 확인할 사항**
- 본 내용은 2026년 12월 18일 공개된 연구 논문으로, 실제 서비스 적용 여부와는 별개의 연구 결과입니다.

**아직 확인되지 않은 부분**
- 본 연구 모델의 실제 제품 탑재 및 상용화 일정은 확인되지 않았습니다.
- 한국어 지원 여부와 일반 사용자 대상 서비스 제공 계획은 확인되지 않았습니다.

</details>

## 보류 (140)

- **Introducing Gemini Helium in Google Workspace** (Google Workspace Updates, 2026-12-18) — 근거 부족 (원문 HTTP_429, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **Introducing GPT-Live-1.2 with full-duplex video** (OpenAI, 2026-12-18) — 사건 신호 PRODUCT_LAUNCH·API_PLATFORM·CONSUMER (우선순위 8) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 모델·버전 'GPT-Live 1' — 근거에는 GPT-Live 1.2 brings, GPT-Live 1.2 with · products의 'GPT-Live-1.2 Quip'가 근거에 없음 · 확인 필요: 없음
- **Scaling Laws for Speech-Only Language Models** (Apple Machine Learning Research, 2026-12-18) — 사건 신호 REGULATION (우선순위 6) · 근거 확인 통과 (확인 사실 12개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 수치 '700' — "애플은 700만 시간 분량의 음성 데이터를 사용하여 음성 전용 언어 모델의 성능…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 근거에 없는 수치 '70' — "최대 70억 파라미터 규모의 컴퓨트 최적화 모델을 학습하여 손실값을 0.25% …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 근거에 없는 수치 '18' — "본 내용은 2026년 12월 18일 공개된 연구 논문으로, 실제 서비스 적용 여…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 확인 필요: 숫자가 근거에 그대로 없음, length_out_of_range
- **How we built Intelligent UI in ChatGPT** (OpenAI, 2026-12-18) — 사건 신호 CONSUMER (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **How a small wealth firm puts ChatGPT, Codex, and dots to work** (OpenAI, 2026-12-18) — 사건 신호 CONSUMER (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Market beyond your means** (OpenAI, 2026-12-18) — 사건 신호 CONSUMER (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock AgentCore** (AWS Machine Learning Blog, 2026-12-18) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Gemini Helium in GitHub Copilot** (GitHub Changelog, 2026-12-18) — 사건 신호 AVAILABILITY (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **AI Scan adds alerts for weak and classical cryptography** (GitHub Changelog, 2026-12-18) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **From better models to faster inference with Etched** (OpenAI, 2026-12-18) — 사건 신호 INFRA (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch** (Hugging Face Blog, 2026-12-17) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- Meta’s 2026 Highlights: Muse, AI Glasses, and Building a Positive AI Future (Meta Newsroom, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Adding segmentation and text-free pointing to vLLM for Molmo 3 (Hugging Face Blog, 2026-12-17) — 중복 불확실: 기존 기사와 같은 제품(Molmo 3) — 같은 사안인지 사람이 판단
- Introducing GLM 5.4 on Amazon Bedrock (AWS Machine Learning Blog, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Separate policy for Copilot in GitHub Mobile (GitHub Changelog, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- GitHub Copilot app versions now available in the usage metrics API (GitHub Changelog, 2026-12-18) — 2026-12-18 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- More ways to learn with Immersive Audio Overviews and comics in Gemini Notebook (Google Workspace Updates, 2026-12-18) — 중복 불확실: 원문 제목이 기존 기사와 비슷함 (0.50)
- Run Any Inference Engine in Its Own Container with a More Modular Dynamo (NVIDIA Technical Blog, 2026-12-18) — 2026-12-19 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- AI 과학자 검증 잇따라...실험은 해도 측정 오류·위험 신호 놓쳐 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- [AI 이슈트렌드] 조희대 탄핵·이상민 징역 확정 속 '모두의 AI'·미 정부 해킹 화제 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·REGULATION·SECURITY)
- 오픈AI, 연구·안전 조직 통합 5개월 만에 철회...기술 기밀·안전 검증 놓고 갈등 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 SECURITY)
- 중국 주도 세계AI협력기구 공식 가동...왕이 "실리콘 커튼 반대" (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP·REGULATION·MODEL_MENTION)
- [AI 모델 신작] 퍼플렉시티의 다중 에이전트 연구 AI 등 5종 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PARTNERSHIP·MODEL_MENTION)
- 클로드의 1450만줄 수학 증명에 학계 반발...보이콧 촉구에 알푀게 사과 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 줌 통화 상대방 목소리에 내 맥이 반응...오픈AI '스카이다이브' 보안 논란 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·SECURITY)
- 앤트로픽, AI 모델 '바꿔치기' 잡는 기술 개선...처리 속도 30배 향상 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 오픈AI "기존 답변 형식이 AI 활용에 걸림돌"...UI 생성 기술 공개 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 구글, AI 코딩 토큰 최대 50% 절감 기술 공개...클로드 코드·코덱스 지원 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- AI에 자판기 맡겼더니 다이아몬드 1톤씩 판매...결국 벤치마크 폐지 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL_MENTION)
- 구글, 스마트폰서 의료 영상·진료 기록 검색하는 '임베딩젬마' 출시 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 메타, AI 비서 '뮤즈'와 나눈 과거 대화까지 광고에 활용 (AI타임스, 2026-12-20) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- … 외 109건 (run.json)

## 제외 (28)

- 가치 낮음 28건: Staying in the loop: Measuring human oversight of  · Qodo reviews code 1.5x as fast with 50% fewer toke · Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Wh · The finest Qwen4 harness adapters: a single LoRA a · Mapping the AI Evaluation Ecosystem: Expertise, Ac · SmolSwarm: learning to collaborate through self-di · Set numeric targets in Amazon SageMaker AI inferen · GitHub Copilot models deprecated on December 18, 2 …

## 소스 상태 (정상 20, 그중 기간 안 새 글 0건 8 · 경고 6 · 저하 5 · 실패 0 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 0/211 | 0 | 66 | 2026-12-18 | HTTP 200인데 글 주소 0개 (전체 211개 중 형식 일치 0 · 4회 연속) — 구조 변경 의심 |
| Microsoft (Official Blog) | **DEGRADED** | 200 | 10/10 | 0 | 10 | 2026-12-21 | 기간 안 새 글 0건 10회 연속 (마지막 수집 2026-12-11) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 52 | 2026-12-21 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 52회 연속 (마지막 수집 2026-10-30) |
| NVIDIA Newsroom (Press Releases) | **DEGRADED** | 200 | 20/20 | 0 | 16 | 2026-12-21 | 기간 안 새 글 0건 16회 연속 (마지막 수집 2026-12-05) |
| arXiv cs.AI (신규 논문) | **DEGRADED** | 200 | 0/0 | 0 | 2 | 2026-12-19 | HTTP 200인데 글 주소 0개 (전체 0개 중 형식 일치 0 · 2회 연속) — 구조 변경 의심 |
| Anthropic | **WARNING** | 200 | 289/642 | 0 | 1 | 2026-12-21 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) |
| Google (The Keyword · AI) | **WARNING** | 200 | 1735/12032 | 0 | 2 | 2026-12-21 | 발행일을 확인하지 못한 글 11건 (후보에서 제외) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 0 | 1 | 2026-12-21 | 리다이렉트 → https://blog.github.com/feed/ |
| xAI API Release Notes (docs.x.ai) | **WARNING** | 200 ↪ | 61/61 | 0 | 4 | 2026-12-21 | 리다이렉트 → https://docs.grok.com/developers/release-notes |
| GitHub Changelog | **WARNING** | 200 ↪ | 10/10 | 6 | 0 | 2026-12-21 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| Kakao Tech | **WARNING** | 200 ↪ | 10/10 | 0 | 1 | 2026-12-21 | 리다이렉트 → https://tech.kakao.com/feed |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic) · Gemini App (Google (The Keyword · AI))

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 11건 · 원고 작성 2건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 0곳
- 수집 범위가 기간 전체를 덮지 못한 소스 3곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-18)이 시작일(2026-12-18)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-20)이 시작일(2026-12-18)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 전자신문: 피드의 가장 오래된 항목(2026-12-20)이 시작일(2026-12-18)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 13 · 소식 · MODEL·PRODUCT_LAUNCH·AVAILABILITY·API_PLATFORM — Introducing GLM 5.4 on Amazon Bedrock → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·REGULATION·SECURITY — [AI 이슈트렌드] 조희대 탄핵·이상민 징역 확정 속 '모두의 AI'·미 정부 해킹 화제 → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·REGULATION·INFRA — [ZD브리핑] 'AI 해커' 막는 에이전틱 AI 공개...한국 플랫폼 규제 국제 지수 첫 발표 → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·CONSUMER — Introducing Gemini Helium in Google Workspace → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — Introducing usage-based pricing for Amazon SageMaker AI bid… → **HOLD**
- 10 · 소식 · PRICING·SECURITY_MENTION·API_PLATFORM — Run agents securely and efficiently with the next generatio… → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing file slicing controls in the Gemini API → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing mid-conversation instructions in the Gemini API → **HOLD**
- 9 · 소식 · PRODUCT_LAUNCH·PARTNERSHIP·MODEL_MENTION — [AI 모델 신작] 퍼플렉시티의 다중 에이전트 연구 AI 등 5종 → **HOLD**
- 9 · 소식 · PRODUCT_LAUNCH·REGULATION·MODEL_MENTION — "중국 키미·GLM, 이전 버전보다 클로드 더 닮아"...증류 정황 포착 → **HOLD**

**근거 확인 명단 11건** (원문 요청 상한 40, 최종 추천 상한 0)
- Introducing Gemini Helium in Google Workspace — 원문 HTTP_429 · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Introducing GPT-Live-1.2 with full-duplex video — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Scaling Laws for Speech-Only Language Models — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- How we built Intelligent UI in ChatGPT — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- How a small wealth firm puts ChatGPT, Codex, and dots to wo… — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Market beyond your means — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Understanding AI agent costs: Agent-level cost visibility w… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Gemini Helium in GitHub Copilot — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- AI Scan adds alerts for weak and classical cryptography — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- From better models to faster inference with Etched — 원문 OK · 확인 사실 8 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Granite Switch 4.1.2: Augmenting Frontier Models with Grani… — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 5건**: Corrected VS Code agent counts in Copil… (문서·소소한 갱신, EXCLUDE) · Why Europe’s search data sharing mandat… (의견·전망, EXCLUDE) · Route coding agent requests to the righ… (사용법, HOLD) · Publish a Sheets canvas as a standalone… (고객 사례, HOLD) · Navigating EU AI Act requirements for L… (사용법, HOLD)

**DEEP 판단**
- 해당 없음

**보류 이유 (140건)**: N-N-N DAILY에서 이미 추천함 65 · 언론 보도 62 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 8 · 초안 QA FAIL: 모델·버전 'GPT-Live N' 1 · 중복 불확실: 기존 기사와 같은 제품 1 · 중복 불확실: 원문 제목이 기존 기사와 비슷함 1 · 근거 부족 1 · 초안 QA FAIL: 근거에 없는 수치 'N' 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 2/12 · 입력 5279 · 출력 1359 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-20T15:40:25.224Z → 2026-12-20T15:41:57.561Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

이번 실행에서 만든 원고가 없습니다 (생성 수단 미설정·한도·근거 부족이면 '원고 작성 대기'로 이월).
