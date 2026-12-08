# AI마중 DAILY — 2026-12-09

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-06 ~ 2026-12-09 (발표일 기준 · 기본 창 (마지막 실행 2026-12-08))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 1010 | 1065 | 0 | 1 | 4 | 1 | 549 | 520 | 3 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (1)

### 1. 구글 스프레드시트 '시트 캔버스', 한국어 등 28개 언어 지원 확대
- id `a27f6f99c2d6` · 제안 slug `sheets-canvas-available-28-additional-languages` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 PRODUCT_UPDATE
- 원문: [Google Workspace Updates — Sheets canvas is now available in 28 additional languages](https://workspaceupdates.googleblog.com/2026/12/sheets-canvas-is-now-available-in-28-additional-languages.html) · 발표 2026-12-07
- 요약: 제미나이 기반의 구글 스프레드시트 '시트 캔버스' 기능이 기존 영어 외에 한국어, 스페인어 등 28개 언어로 확대 지원됩니다.
- 사용자 영향: 구글 계정 언어를 한국어 등 지원되는 언어로 설정한 사용자는 제미나이가 탑재된 스프레드시트 환경에서 시트 캔버스 기능을 활용할 수 있습니다.
- 추천 이유: 사건 신호 MODEL·PRODUCT_LAUNCH·AVAILABILITY (우선순위 12) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) (중요도 4/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 11개 · 판정 PASS · DEEP 아님(배경 설명 필요, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/a27f6f99c2d6.md` · 📮 뉴스레터 후보

## AI 초안 (3) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| 구글 스프레드시트 '시트 캔버스', 한국어 등 28개 언어 지원 확대 | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/a27f6f99c2d6.md` |
| 구글, 이미지 모델 'Nano Banana 3' 공개 및 Gemini … | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/cf0f43770c62.md` |
| 밀레니엄, 오픈AI와 다년간 협력 확대…ChatGPT·Codex 활용 … | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/9d8294588bf0.md` |

### ✅ 구글 스프레드시트 '시트 캔버스', 한국어 등 28개 언어 지원 확대
- 후보 `a27f6f99c2d6` · 원문 [Google Workspace Updates](https://workspaceupdates.googleblog.com/2026/12/sheets-canvas-is-now-available-in-28-additional-languages.html) · 발표 2026-12-07 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 612자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2551/694 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**구글 스프레드시트 '시트 캔버스', 한국어 등 28개 언어 지원 확대**

**핵심 요약** 제미나이 기반의 구글 스프레드시트 '시트 캔버스' 기능이 기존 영어 외에 한국어, 스페인어 등 28개 언어로 확대 지원됩니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 제미나이 기반의 시트 캔버스 기능이 기존 영어 외에 한국어, 일본어, 스페인어, 포르투갈어, 프랑스어, 독일어 등 28개 언어를 추가로 지원합니다. `E0,E4`
- 사용자는 자연어 프롬프트를 입력해 스프레드시트 데이터를 대화형 미니 앱으로 만들 수 있으며, 추가 프롬프트를 통해 내용을 반복적으로 수정할 수 있습니다. `E3,E6`
- 해당 기능은 2026년 12월 2일부터 래피드 릴리스 및 스케줄 릴리스 도메인에 걸쳐 최대 15일간 점진적으로 배포되기 시작했습니다. `E12`

**왜 중요한가** (AI마중의 해석) 자연어 프롬프트 기반의 데이터 관리 도구가 다국어를 지원하게 됨으로써, 특정 언어 사용자들도 스프레드시트 내에서 더 직관적으로 맞춤형 미니 앱을 개발하고 수정할 수 있게 되었습니다.

구글 계정 언어를 한국어 등 지원되는 언어로 설정한 사용자는 제미나이가 탑재된 스프레드시트 환경에서 시트 캔버스 기능을 활용할 수 있습니다.

**독자가 확인할 사항**
- 기능 사용을 위해 제미나이가 포함된 스프레드시트(Gemini in Sheets)가 활성화되어 있어야 하며, 워크스페이스 스마트 기능이 켜져 있어야 합니다.
- 관리자가 기능을 활성화한 경우 기본적으로 제공됩니다.

**아직 확인되지 않은 부분**
- 모든 국가에서의 구체적인 개별 사용자 단위 적용 가능 여부

</details>

### ⛔ 구글, 이미지 모델 'Nano Banana 3' 공개 및 Gemini 편집 기능 개편
- 후보 `cf0f43770c62` · 원문 [Google (The Keyword · AI)](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/) · 발표 2026-12-08 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 523자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2537/611 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] 근거에 없는 수치 '8' — "구글은 2026년 12월 8일, 새로운 이미지 생성 및 편집 모델인 'Nano …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[0])

<details><summary>초안 본문 보기</summary>

**구글, 이미지 모델 'Nano Banana 3' 공개 및 Gemini 편집 기능 개편**

**핵심 요약** 구글이 새로운 이미지 생성 모델 'Nano Banana 3'를 Gemini에 도입하고, 시각 작업 생산성을 높이는 편집 도구를 함께 출시했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 구글은 2026년 12월 8일, 새로운 이미지 생성 및 편집 모델인 'Nano Banana 3'를 Gemini에 공식 출시했습니다. `E7,E8,E9,E10`
- 이번 업데이트를 통해 Gemini는 스타일 팩과 정밀 편집 제어 도구를 포함한 새로운 시각 작업 환경을 제공합니다. `E0,E11`
- 18세 이상의 모든 Gemini 사용자가 Nano Banana 3를 이용할 수 있으며, 이용 한도는 사용자의 구독 유형에 따라 달라집니다. `E12`

**왜 중요한가** (AI마중의 해석) 사용자가 머릿속의 아이디어를 시각적 결과물로 보다 정확하게 구현할 수 있도록 생성 모델 성능을 높이고 편집 도구를 재설계한 것으로 풀이됩니다.

사용자는 기존보다 정밀한 편집 도구와 새로운 스타일 팩을 활용해 이미지 생성 및 편집 작업을 수행할 수 있게 됩니다.

**독자가 확인할 사항**
- 이용 가능한 기능의 범위와 한도는 사용 중인 Gemini 구독 요금제에 따라 차이가 있습니다.
- 만 18세 이상 사용자만 이용할 수 있습니다.

**아직 확인되지 않은 부분**
- 대한민국 지역 내 출시 여부 및 한국어 지원 상세 범위는 근거에 명시되어 있지 않습니다.
- 구독 유형별 구체적인 이용 한도 차이는 확인되지 않았습니다.

</details>

### ⛔ 밀레니엄, 오픈AI와 다년간 협력 확대…ChatGPT·Codex 활용 강화
- 후보 `9d8294588bf0` · 원문 [OpenAI](https://openai.com/index/millennium-expands-openai-access) · 발표 2026-12-08 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 561자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2505/654 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] 근거에 없는 제품·모델 이름 'GPT 6 Astra'
  - [FACT/FAIL] 근거에 없는 제품·모델 이름 'GPT 6.2 Sol'
  - [FACT/FAIL] products의 'GPT-6 Astra'가 근거에 없음
  - [FACT/FAIL] products의 'GPT-6.2 Sol'가 근거에 없음
  - [FACT/REVIEW] 근거에서 찾지 못한 영문 이름 'GPT-6'
  - [FACT/REVIEW] 근거에서 찾지 못한 영문 이름 'GPT-6.2'

<details><summary>초안 본문 보기</summary>

**밀레니엄, 오픈AI와 다년간 협력 확대…ChatGPT·Codex 활용 강화**

**핵심 요약** 글로벌 투자 기업 밀레니엄이 오픈AI와 다년간 계약을 체결하며 ChatGPT, Codex 등 모델과 전문 기술에 대한 접근성을 높입니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 밀레니엄은 오픈AI와 다년간의 계약을 통해 ChatGPT, Codex 및 오픈AI의 전문 기술에 대한 접근성을 확대하기로 했습니다. `E0,E3`
- 기존에 밀레니엄의 투자, 기술, 운영 팀은 오픈AI 모델을 연구 및 분석을 포함한 복잡한 업무 흐름에 적용해 왔으며, 앞으로도 오픈AI 엔지니어들과 협력할 계획입니다. `E5,E7`
- 이번 협력 확대는 금융 기관, 은행, 헤지펀드 등에서 GPT-6 Astra 및 GPT-6.2 Sol 모델의 채택이 가속화되는 흐름 속에서 이루어졌습니다. `E4`

**왜 중요한가** (AI마중의 해석) 금융 및 투자 분야에서 생성형 AI 모델의 실질적인 업무 적용 사례가 늘어나고 있으며, 이를 지원하기 위해 기업과 AI 개발사 간의 기술적 협업이 심화되고 있음을 보여줍니다.

밀레니엄 내부 임직원들은 더욱 폭넓은 상용 AI 도구를 연구와 분석 업무에 활용할 수 있게 될 전망입니다.

**독자가 확인할 사항**
- 본 협력은 밀레니엄과 오픈AI 간의 기업 대 기업 계약이며, 일반 사용자가 즉시 체감할 수 있는 일반 서비스 제공과는 별개입니다.

**아직 확인되지 않은 부분**
- 일반 사용자 대상 서비스와의 연동 여부
- 해당 기업 내부에서 사용하는 모델의 구체적인 권한 및 보안 설정
- 한국 내 기업 대상 서비스 제공 범위 및 도입 시기

</details>

## 보류 (549)

- **Introducing Nano Banana 3 and a fresh new image experience in Gemini** (Google (The Keyword · AI), 2026-12-08) — 사건 신호 MODEL·PRODUCT_LAUNCH·CONSUMER (우선순위 10) · 근거 확인 통과 (확인 사실 9개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 수치 '8' — "구글은 2026년 12월 8일, 새로운 이미지 생성 및 편집 모델인 'Nano …" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 확인 필요: 없음
- **Millennium expands access to OpenAI models and expertise** (OpenAI, 2026-12-08) — 사건 신호 AVAILABILITY·CONSUMER (우선순위 8) · 근거 확인 통과 (확인 사실 9개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 제품·모델 이름 'GPT 6 Astra' · 근거에 없는 제품·모델 이름 'GPT 6.2 Sol' · products의 'GPT-6 Astra'가 근거에 없음 · 확인 필요: 근거에 없는 이름, unverified_term
- **Claude Tag is now generally available on Slack** (Claude (claude.com articles), 2026-12-08) — 사건 신호 AVAILABILITY (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Get transcripts in seconds with the new Amazon Transcribe synchronous API** (AWS Machine Learning Blog, 2026-12-08) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **High-performance document and image search using a multi-tiered cache with Amazon Bedrock AgentCore and Amazon ElastiCache** (AWS Machine Learning Blog, 2026-12-07) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Unify multi-service authentication for AI agents with AgentCore Gateway** (AWS Machine Learning Blog, 2026-12-07) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **How Commonwealth Bank of Australia built agentic data lineage** (AWS Machine Learning Blog, 2026-12-07) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Governed AI access to file data with Nasuni and Amazon Bedrock AgentCore** (AWS Machine Learning Blog, 2026-12-07) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Workload Authorization Grant: an open standard for secure agent access** (Claude (claude.com articles), 2026-12-08) — 사건 신호 SECURITY_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **AI safety can’t wait—We need bold action now to protect the public** (Microsoft (Official Blog), 2026-12-08) — 사건 신호 MODEL_MENTION·SECURITY_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Perplexity Computer Runs on NVIDIA Accelerated Computing, Speeding Productivity at NVIDIA** (NVIDIA Blog, 2026-12-08) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **NVIDIA Open Models Invite Researchers to Break Ground Across Fields** (NVIDIA Blog, 2026-12-07) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- Scaling a coordinated response to critical vulnerabilities (OpenAI, 2026-12-08) — 우선순위 1 — 근거 확인 기준(4) 미달
- Introducing training, model deployment, and observability capabilities for SageMaker HyperPod EKS in SageMaker Studio (AWS Machine Learning Blog, 2026-12-07) — 2026-12-08 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Microsoft president says AI models converse using "language" humans don't understand (Ars Technica, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL)
- 메타, 소형 모델 '뮤즈 엠버 1.1' 출시…성능 높이고 작업 비용 절반으로 (AI타임스, 2026-12-09) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 구글, '나노 바나나 3' 출시…이미지 생성 넘어 전문 편집 도구로 (AI타임스, 2026-12-09) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- AI 연구 자동화 아직 역부족...최고 모델도 전문가 기준 달성률 3.4% (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 수노, AI 음악에 '인간 창작' 배지 도입...수익화 제한 대응 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 목포 마른김거래소에 15억7400만원 투입 추진…AI로 품질 판별하고 전자경매로 거래 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PRICING)
- GIST·서울대, AI에 매회 베팅액 결정 맡기자…모의실험 파산율 5%서 85%로 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 캘리포니아, AI 기업에 안전 감사관 배치 추진...모델 개발 중단 권한도 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·REGULATION·MODEL_MENTION)
- 메타, 유럽서 AI 에이전트 '뮤즈' 출시...개인 AI 시장 경쟁 본격화 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 미국 기업 74% "5년 내 지능형 로봇 도입"…현재 도입은 4% 그쳐 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- KT·엔비디아, 'AI 기반 6G' 공동 연구…피지컬 AI 네트워크 선점 나서 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 INFRA·PARTNERSHIP)
- AI 검색 광고 시장 내년 229억달러 전망…1년 만에 2.3배 성장 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- AI가 60년 된 수학 난제 풀었나…450만줄 증명 코드 공개 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 오픈AI "학교 총격범 요청 1800회 거부"…WSJ "유해 답변도 수백건" (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 동남아 대형 데이터센터 3분의 1 중국과 연계...미 자본도 유입 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION·INFRA)
- 네이버, '서울 월드 모델 2' 공개…AI가 실제 도시 시뮬레이션 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 KOREA·PRODUCT_LAUNCH)
- 오퍼스 5.5, 기업 업무 지시 42.8% 임의 변경…타사 모델 평균의 7배 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 알리바바, 한 번에 45초 영상 생성하는 '해피완' 공개 (AI타임스, 2026-12-08) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 API_PLATFORM·PRODUCT_LAUNCH·MODEL_MENTION)
- … 외 517건 (run.json)

## 제외 (520)

- 중복 1건: Nano Banana 3 brings precise creative control to y
- 가치 낮음 519건: Perplexity builds and secures AI search with Codex · Bringing QuickBooks Financial Platform into Claude · Nano Banana 3 brings precise creative control to y · Create comics with Gemini Notebook. · Bringing Nano Banana 3 to Google Flow · American Manufacturing Needs You, NVIDIA’s Supplie · Copilot Fusion: #1 among coding agents, at one-thi · SPECTER3: Embeddings for scientific search and pat …

## 소스 상태 (정상 21, 그중 기간 안 새 글 0건 5 · 경고 5 · 저하 4 · 실패 1 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Meta Newsroom | **FAILED** | - | -/- | 0 | 0 | 2026-12-08 | 요청 실패 (failed) |
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 2/211 | 0 | 54 | 2026-12-09 | 발행일을 확인하지 못한 글 1건 (후보에서 제외) · 기간 안 새 글 0건 54회 연속 (마지막 수집 기록 없음) |
| xAI API Release Notes (docs.x.ai) | **DEGRADED** | 200 ↪ | 60/60 | 0 | 17 | 2026-12-09 | 리다이렉트 → https://docs.grok.com/developers/release-notes · 기간 안 새 글 0건 17회 연속 (마지막 수집 2026-11-22) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 40 | 2026-12-09 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 40회 연속 (마지막 수집 2026-10-30) |
| Samsung Newsroom | **DEGRADED** | 200 | 50/50 | 0 | 24 | 2026-12-09 | 기간 안 새 글 0건 24회 연속 (마지막 수집 2026-11-15) |
| Anthropic | **WARNING** | 200 | 284/612 | 0 | 3 | 2026-12-09 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 1 | 0 | 2026-12-09 | 리다이렉트 → https://blog.github.com/feed/ |
| GitHub Changelog | **WARNING** | 200 ↪ | 10/10 | 0 | 2 | 2026-12-09 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| Microsoft Research Blog | **WARNING** | 200 | 10/10 | 0 | 6 | 2026-12-09 | 기간 안 새 글 0건 6회 연속 (마지막 수집 2026-12-03) |
| Kakao Tech | **WARNING** | 200 ↪ | 10/10 | 0 | 3 | 2026-12-09 | 리다이렉트 → https://tech.kakao.com/feed |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Introducing Claude Opus 5.5 (Anthropic (모델 발표 페이지)) · Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic)

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 13건 · 원고 작성 3건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 1곳
- 수집 범위가 기간 전체를 덮지 못한 소스 6곳 (놓쳤을 수 있음):
  - Claude (claude.com articles): 피드의 가장 오래된 항목(2026-12-08)이 시작일(2026-12-06)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - AWS Machine Learning Blog: 피드의 가장 오래된 항목(2026-12-07)이 시작일(2026-12-06)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - AI타임스: 피드의 가장 오래된 항목(2026-12-07)이 시작일(2026-12-06)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-08)이 시작일(2026-12-06)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 전자신문: 피드의 가장 오래된 항목(2026-12-08)이 시작일(2026-12-06)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - arXiv cs.AI (신규 논문): 피드의 가장 오래된 항목(2026-12-08)이 시작일(2026-12-06)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 12 · 소식 · MODEL·PRODUCT_LAUNCH·AVAILABILITY — Sheets canvas is now available in 28 additional languages → **PUBLISH**
- 12 · 소식 · KOREA·PRODUCT_LAUNCH — 네이버, '서울 월드 모델 2' 공개…AI가 실제 도시 시뮬레이션 → **HOLD**
- 11 · 소식 · INFRA·PRODUCT_LAUNCH·ACQ_INVEST·REGULATION — 엔비디아, 중국과 맺은 '비밀 협정'…딥시크 AI 개발에도 영향 → **HOLD**
- 11 · 소식 · API_PLATFORM·PRODUCT_LAUNCH·PRICING·MODEL_MENTION — 구글, '제미나이 4' 고성능 모델 API 가격 두 배로 인상 → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·PARTNERSHIP·REGULATION·INFRA·MODEL_MENTION — SKT, 국산 NPU '리벨서버' 40대 도입…'모두의 AI'에 투입 → **HOLD**
- 11 · 소식 · MODEL·PRODUCT_LAUNCH·INFRA — Armil: Verifiable Recursive Self-Improvement of AI Infrastr… → **HOLD**
- 11 · 소식 · MODEL·PRICING·MODEL_MENTION — Specialists Hold, Generalists Discount: Asymmetric Equilibr… → **HOLD**
- 11 · 소식 · MODEL·PRODUCT_LAUNCH·RESEARCH_RESULT — SEAR: Self-Evolving Agentic Robotics → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·CONSUMER — Introducing Nano Banana 3 and a fresh new image experience … → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — 목포 마른김거래소에 15억7400만원 투입 추진…AI로 품질 판별하고 전자경매로 거래 → **HOLD**

**근거 확인 명단 13건** (원문 요청 상한 40, 최종 추천 상한 0)
- Sheets canvas is now available in 28 additional languages — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Introducing Nano Banana 3 and a fresh new image experience … — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Millennium expands access to OpenAI models and expertise — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Claude Tag is now generally available on Slack — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Get transcripts in seconds with the new Amazon Transcribe s… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- High-performance document and image search using a multi-ti… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Unify multi-service authentication for AI agents with Agent… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- How Commonwealth Bank of Australia built agentic data linea… — 원문 OK · 확인 사실 8 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Governed AI access to file data with Nasuni and Amazon Bedr… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Workload Authorization Grant: an open standard for secure a… — 원문 OK · 확인 사실 7 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- AI safety can’t wait—We need bold action now to protect the… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Perplexity Computer Runs on NVIDIA Accelerated Computing, S… — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- NVIDIA Open Models Invite Researchers to Break Ground Acros… — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 88건**: Scaling a coordinated response to criti… (고객 사례, HOLD) · Create comics with Gemini Notebook. (사용법, EXCLUDE) · How CentralSquare builds and tests soft… (고객 사례, EXCLUDE) · Deploy AI agents with layered, policy-g… (사용법, EXCLUDE) · Bring dashboards, datasets, and agents … (사용법, EXCLUDE) · Migrate your Microsoft Copilot agents t… (사용법, EXCLUDE) · Enforce content safety with guardrails … (사용법, EXCLUDE) · Best practices for reducing image summa… (사용법, EXCLUDE) · Governed AI at scale: How CNX built Dwi… (고객 사례, EXCLUDE) · How to use prompt caching for LLMs on A… (사용법, EXCLUDE) · Optimize biomedical database agents on … (사용법, EXCLUDE) · Agentic OS: How AWS Quick runs and coor… (사용법, EXCLUDE) …

**DEEP 판단**
- Sheets canvas is now available in 28 additional languages → STANDARD (DEEP 아님: 배경 설명 필요, STANDARD로는 맥락 누락)
- Introducing Nano Banana 3 and a fresh new image experience … → STANDARD (DEEP 아님: 중요도 4+, 배경 설명 필요, STANDARD로는 맥락 누락)

**보류 이유 (549건)**: 언론 보도 474 · N-N-N DAILY에서 이미 추천함 61 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 10 · 우선순위 N 2 · 초안 QA FAIL: 근거에 없는 제품·모델 이름 'GPT N Astra' · 근거에 없는 1 · 초안 QA FAIL: 근거에 없는 수치 'N' 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 3/12 · 입력 7593 · 출력 1959 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-08T21:55:48.552Z → 2026-12-08T21:58:09.994Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

| 상태 | 제목 | 사건일 | 공식 출처 | 초안 QA | 확인 필요 |
|---|---|---|---|---|---|
| ✅ 승인 대기 | 구글 스프레드시트 '시트 캔버스', 한국어 등 28개 언어 지원 확대 | 2026-12-07 | [Google Workspace Updates](https://workspaceupdates.googleblog.com/2026/12/sheets-canvas-is-now-available-in-28-additional-languages.html) | PASS | 모든 국가에서의 구체적인 개별 사용자 단위 적용 가능 여부 |

<details><summary>구글 스프레드시트 '시트 캔버스', 한국어 등 28개 언어 지원 확대 — 원고 펼치기</summary>

**핵심 요약** 제미나이 기반의 구글 스프레드시트 '시트 캔버스' 기능이 기존 영어 외에 한국어, 스페인어 등 28개 언어로 확대 지원됩니다.

**사실**
- 제미나이 기반의 시트 캔버스 기능이 기존 영어 외에 한국어, 일본어, 스페인어, 포르투갈어, 프랑스어, 독일어 등 28개 언어를 추가로 지원합니다.
- 사용자는 자연어 프롬프트를 입력해 스프레드시트 데이터를 대화형 미니 앱으로 만들 수 있으며, 추가 프롬프트를 통해 내용을 반복적으로 수정할 수 있습니다.
- 해당 기능은 2026년 12월 2일부터 래피드 릴리스 및 스케줄 릴리스 도메인에 걸쳐 최대 15일간 점진적으로 배포되기 시작했습니다.

**왜 중요한가** 자연어 프롬프트 기반의 데이터 관리 도구가 다국어를 지원하게 됨으로써, 특정 언어 사용자들도 스프레드시트 내에서 더 직관적으로 맞춤형 미니 앱을 개발하고 수정할 수 있게 되었습니다.

**그래서 나에게는** 구글 계정 언어를 한국어 등 지원되는 언어로 설정한 사용자는 제미나이가 탑재된 스프레드시트 환경에서 시트 캔버스 기능을 활용할 수 있습니다.

**미확인** 모든 국가에서의 구체적인 개별 사용자 단위 적용 가능 여부

작성 gemini · gemini-3.1-flash-lite · 2026-12-08T21:57:29.757Z · 직접 사용하지 않음 (handsOn: false)

</details>

> PR을 승인·병합해도 사이트에 공개되지 않습니다. 발행은 Actions → **AI마중 기사 발행** (production-publish 승인) 에서만:
> drafts_ref `automation/daily-2026-12-09` · drafts_path `site/ingest/daily/2026-12-09/drafts/editorial-drafts.json` · (일부만) only=slug,slug
