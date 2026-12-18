# AI마중 DAILY — 2026-12-13

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-10 ~ 2026-12-13 (발표일 기준 · 기본 창 (마지막 실행 2026-12-12))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 129 | 182 | 0 | 1 | 6 | 1 | 138 | 50 | 1 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (1)

### 1. GitHub Copilot, 의사 결정 모델 퍼블릭 프리뷰 공개
- id `edd0991a2df6` · 제안 slug `decision-models-github-copilot` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_CODING
- 원문: [GitHub Changelog — Decision models in GitHub Copilot](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/) · 발표 2026-12-12
- 요약: GitHub Copilot SDK와 모든 클라이언트에서 의사 결정 모델을 프로그래밍 방식으로 사용할 수 있게 되었습니다. 2026년 12월 12일부터 퍼블릭 프리뷰로 제공됩니다.
- 사용자 영향: 사용자는 기존의 텍스트 기반 대화를 넘어, 구조화된 데이터를 기반으로 하는 자동화된 의사 결정 로직을 코딩 워크플로우에 직접 도입할 수 있습니다.
- 추천 이유: 사건 신호 PRODUCT_LAUNCH·PREVIEW·API_PLATFORM (우선순위 8) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) (중요도 2/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 11개 · 판정 LIMITED · DEEP 아님(중요도 4+, 배경 설명 필요, 근거 PASS, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/edd0991a2df6.md`

## AI 초안 (1) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| GitHub Copilot, 의사 결정 모델 퍼블릭 프리뷰 공개 | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/edd0991a2df6.md` |

### ✅ GitHub Copilot, 의사 결정 모델 퍼블릭 프리뷰 공개
- 후보 `edd0991a2df6` · 원문 [GitHub Changelog](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/) · 발표 2026-12-12 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 650자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2537/720 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**GitHub Copilot, 의사 결정 모델 퍼블릭 프리뷰 공개**

**핵심 요약** GitHub Copilot SDK와 모든 클라이언트에서 의사 결정 모델을 프로그래밍 방식으로 사용할 수 있게 되었습니다. 2026년 12월 12일부터 퍼블릭 프리뷰로 제공됩니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- GitHub Copilot SDK와 모든 클라이언트에서 의사 결정 모델을 프로그래밍 방식으로 사용할 수 있는 퍼블릭 프리뷰가 시작되었습니다. `E0,E3`
- 의사 결정 모델은 예·아니오, 객관식, 점수 매기기 질문에 대해 답변과 각 답변의 확률을 한 번에 도출할 수 있습니다. `E4`
- Copilot SDK에서는 'decisions.ask'를 통해 최대 32개의 구조화된 질문을 할 수 있으며, 'models.list'로 사용 가능한 모델 목록을 확인할 수 있습니다. `E5`
- 모든 Copilot 클라이언트 및 워크플로우에서 '--decision' 옵션과 파이프된 표준 입력을 사용해 헤드리스 방식으로 모델을 호출할 수 있습니다. `E6`

**왜 중요한가** (AI마중의 해석) 개발자가 코딩 도구 내에서 의사 결정 과정을 자동화하고, 복잡한 질문에 대해 확률 기반의 구조화된 답변을 스크립트나 워크플로우에 통합할 수 있게 되었습니다.

사용자는 기존의 텍스트 기반 대화를 넘어, 구조화된 데이터를 기반으로 하는 자동화된 의사 결정 로직을 코딩 워크플로우에 직접 도입할 수 있습니다.

**독자가 확인할 사항**
- 모든 GitHub Copilot 요금제 이용자에게 퍼블릭 프리뷰 형태로 제공됩니다.

**아직 확인되지 않은 부분**
- 한국 내 정식 서비스 제공 여부
- 추후 요금제 변경 가능성

</details>

## 보류 (138)

- **Verizon and Samsung Launch Sites With Next-Generation vRAN** (Samsung Newsroom, 2026-12-10) — 근거 부족 (원문 TIMEOUT, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **Introducing GPT‑6.3 Astra** (OpenAI, 2026-12-11) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Track agent failures with continuous insights in Amazon Bedrock AgentCore** (AWS Machine Learning Blog, 2026-12-10) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **From approval to enforcement: How Hyland and AWS built AI agent governance with AgentCore** (AWS Machine Learning Blog, 2026-12-10) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **GPT-6.3 Astra in GitHub Copilot** (GitHub Changelog, 2026-12-12) — 사건 신호 AVAILABILITY (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Issue artifacts are now generally available** (GitHub Changelog, 2026-12-10) — 사건 신호 AVAILABILITY (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Work with Word, Excel and PowerPoint files in the GitHub Copilot app** (GitHub Changelog, 2026-12-10) — 사건 신호 CONSUMER (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Training the next Olmo with Google Cloud TPUs** (Hugging Face Blog, 2026-12-10) — 사건 신호 INFRA (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **QVAC TranscribePsy2: More Accurate Multilingual Speech Recognition, from Phone to GPU** (Hugging Face Blog, 2026-12-10) — 사건 신호 INFRA (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Google Workspace Weekly Recap - December 11, 2026** (Google Workspace Updates, 2026-12-11) — 사건 신호 PRODUCT_LAUNCH·AVAILABILITY (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action Planning with Personal User Context** (Apple Machine Learning Research, 2026-12-10) — 사건 신호 RESEARCH_RESULT (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- How Mozilla used GPT-6 Cyber to find 146 Firefox bugs (OpenAI, 2026-12-11) — 중복 불확실: 기존 기사와 같은 제품(GPT-6 Cyber) — 같은 사안인지 사람이 판단
- Introducing Claude Managed Agents for Amazon Bedrock (preview) (AWS Machine Learning Blog, 2026-12-11) — 2026-12-12 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Programmatic tool calling in GitHub Copilot (GitHub Changelog, 2026-12-10) — 2026-12-11 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Image generation in GitHub Copilot is generally available (GitHub Changelog, 2026-12-10) — 중복 불확실: 원문 제목이 기존 기사와 비슷함 (0.50)
- Edit HTML files from Google Drive in Google Sites (Google Workspace Updates, 2026-12-10) — 2026-12-11 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Preview HTML files natively in Google Drive (Google Workspace Updates, 2026-12-10) — 2026-12-11 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Get more out of the Gemini app with new plugins (Google Workspace Updates, 2026-12-10) — 2026-12-11 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Develop NVIDIA OptiX Applications Faster with MockOptix (NVIDIA Technical Blog, 2026-12-10) — 2026-12-11 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- JuiceFS P2P 워밍업 — GPU 노드들이 캐시를 서로 나눠 채우게 하기 (NAVER D2, 2026-12-10) — 2026-12-03 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- 자체 멀티모달 기술을 하나로, 온디바이스 옴니모달 AI 모델 Kanana-2-o-1.3b 개발기 (Kakao Tech, 2026-12-10) — 2026-12-11 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- "12시간 만에 3D 게임 제작"...GPT-6.3 아스트라에 쏟아지는 호평 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 뉴섬, 퇴임 앞두고 AI 규제 강화...RSI 제한 추진·AI 해고 신고 의무화 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION·MODEL_MENTION)
- 소프트뱅크, 젠슨 황이 추천한 데이터센터 기업 되팔았다 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 ACQ_INVEST·INFRA)
- [AI 모델 신작] 나이언틱의 피지컬 AI·구글의 실시간 음악 생성 모델 등 4종 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 구글 "최신 모델 적용으로 '제미나이 노트북' 환각 93% 감소" (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 미드저니, 'V9' 출시...이미지 생성에 '추론 모드' 본격 도입 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 사카나 AI, 물리 데이터로 시뮬레이터 직접 만드는 AI 공개 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 메타 AI, 인간 뇌 활동 읽어 30초 분량 영상·소리·대사 복원 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 구글, '제미나이 4' 캐시 저장에 25% 추가 요금...내년 1월 시행 (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 API_PLATFORM·PRICING)
- 오픈AI, 첫 AI 기기 공개 내년으로 연기..."디자인은 이미 확정" (AI타임스, 2026-12-13) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- … 외 107건 (run.json)

## 제외 (50)

- 가치 낮음 50건: Investing in San Francisco · Honoring human rights defenders · Additional privacy information for Australian user · Reconstructing molecular structures with AI · Easing power grid congestion · Accurate, robust transcription for real-world audi · AlphaFold Kinome: Mapping the internal wiring of t · Into the Omniverse: How Developers Turn Ideas Into …

## 소스 상태 (정상 20, 그중 기간 안 새 글 0건 5 · 경고 8 · 저하 3 · 실패 0 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 2/211 | 0 | 58 | 2026-12-13 | 발행일을 확인하지 못한 글 1건 (후보에서 제외) · 기간 안 새 글 0건 58회 연속 (마지막 수집 기록 없음) |
| xAI API Release Notes (docs.x.ai) | **DEGRADED** | 200 ↪ | 60/60 | 0 | 21 | 2026-12-13 | 리다이렉트 → https://docs.grok.com/developers/release-notes · 기간 안 새 글 0건 21회 연속 (마지막 수집 2026-11-22) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 44 | 2026-12-13 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 44회 연속 (마지막 수집 2026-10-30) |
| Anthropic | **WARNING** | 200 | 285/622 | 0 | 2 | 2026-12-13 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 0 | 1 | 2026-12-13 | 리다이렉트 → https://blog.github.com/feed/ |
| Mistral AI | **WARNING** | 200 | 99/99 | 0 | 7 | 2026-12-13 | 기간 안 새 글 0건 7회 연속 (마지막 수집 2026-12-06) |
| GitHub Changelog | **WARNING** | 200 ↪ | 20/20 | 8 | 0 | 2026-12-13 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| NVIDIA Newsroom (Press Releases) | **WARNING** | 200 | 20/20 | 0 | 8 | 2026-12-13 | 기간 안 새 글 0건 8회 연속 (마지막 수집 2026-12-05) |
| AWS News Blog | **WARNING** | 200 | 20/20 | 0 | 8 | 2026-12-13 | 기간 안 새 글 0건 8회 연속 (마지막 수집 2026-12-05) |
| Kakao Tech | **WARNING** | 200 ↪ | 10/10 | 1 | 0 | 2026-12-13 | 리다이렉트 → https://tech.kakao.com/feed |
| arXiv cs.AI (신규 논문) | **WARNING** | 200 | 0/0 | 0 | 1 | 2026-12-13 | HTTP 200인데 글 주소 0개 (전체 0개 중 형식 일치 0) — 구조 변경 의심 |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Introducing Claude Opus 5.5 (Anthropic (모델 발표 페이지)) · Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic)

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 1건 · 원고 작성 0건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 0곳
- 수집 범위가 기간 전체를 덮지 못한 소스 3곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-11)이 시작일(2026-12-10)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-13)이 시작일(2026-12-10)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 전자신문: 피드의 가장 오래된 항목(2026-12-12)이 시작일(2026-12-10)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 12 · 소식 · PRODUCT_LAUNCH·KOREA — Verizon and Samsung Launch Sites With Next-Generation vRAN → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·PARTNERSHIP·REGULATION·INFRA — 화웨이, AI 칩 출하량 100만개 돌파...공급 부족에도 5년 내 10배 전망 → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·PARTNERSHIP·REGULATION — 미국, 첨단 AI ‘소프트 국유화’ 논의…정부 승인·연구 기밀화 거론 → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·REGULATION·SECURITY — 알트먼·빌 게이츠 여권 정보 노출…한국인 비자 신청서 9843건도 포함 → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·ACQ_INVEST·REGULATION — 딥시크, IPO 목표 기업가치 330조원...내년 2월 초 상장 신청 전망 → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·PREVIEW·API_PLATFORM — Introducing Claude Managed Agents for Amazon Bedrock (previ… → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — Introducing usage-based pricing for Amazon SageMaker AI bid… → **HOLD**
- 10 · 소식 · PRICING·SECURITY_MENTION·API_PLATFORM — Run agents securely and efficiently with the next generatio… → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing file slicing controls in the Gemini API → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing mid-conversation instructions in the Gemini API → **HOLD**

**근거 확인 명단 12건** (원문 요청 상한 40, 최종 추천 상한 0)
- Verizon and Samsung Launch Sites With Next-Generation vRAN — 원문 TIMEOUT · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Decision models in GitHub Copilot — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Introducing GPT‑6.3 Astra — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Track agent failures with continuous insights in Amazon Bed… — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- From approval to enforcement: How Hyland and AWS built AI a… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- GPT-6.3 Astra in GitHub Copilot — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Issue artifacts are now generally available — 원문 OK · 확인 사실 7 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Work with Word, Excel and PowerPoint files in the GitHub Co… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Training the next Olmo with Google Cloud TPUs — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- QVAC TranscribePsy2: More Accurate Multilingual Speech Reco… — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Google Workspace Weekly Recap - December 11, 2026 — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- ASTRA-bench: Evaluating Tool-Use Agent Reasoning and Action… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 12건**: Honoring human rights defenders (사용법, EXCLUDE) · Accelerating Color’s beta development w… (사용법, EXCLUDE) · How Jamf built an agentic AI assistant … (사용법, EXCLUDE) · Build conversational voice agents on We… (사용법, EXCLUDE) · How Databox built personalization into … (고객 사례, EXCLUDE) · Accelerate data preparation with the Am… (사용법, EXCLUDE) · How GUESS builds shoppable looks with A… (사용법, EXCLUDE) · Google Workspace Weekly Recap - Decembe… (행사, HOLD) · Research Shaping the Future of AI: Micr… (의견·전망, EXCLUDE) · Route coding agent requests to the righ… (사용법, HOLD) · Publish a Sheets canvas as a standalone… (고객 사례, HOLD) · Navigating EU AI Act requirements for L… (사용법, HOLD)

**DEEP 판단**
- 해당 없음

**보류 이유 (138건)**: N-N-N DAILY에서 이미 추천함 68 · 언론 보도 57 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 10 · 중복 불확실: 기존 기사와 같은 제품 1 · 중복 불확실: 원문 제목이 기존 기사와 비슷함 1 · 근거 부족 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 0/12 · 입력 0 · 출력 0 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-13T09:36:28.054Z → 2026-12-13T09:37:57.784Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

| 상태 | 제목 | 사건일 | 공식 출처 | 초안 QA | 확인 필요 |
|---|---|---|---|---|---|
| ✏️ 수정·재검증 대기 | GitHub Copilot, 의사 결정 모델 퍼블릭 프리뷰 공개 | 2026-12-12 | [GitHub Changelog](https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/) | PASS | 원고 점검 FAIL: 편집 품질 FAIL: 요약·사실이 제목 반복 수준 · 한국 내 정식 서비스 제공 여부 · 추후 요금제 변경 가능성 |

<details><summary>GitHub Copilot, 의사 결정 모델 퍼블릭 프리뷰 공개 — 원고 펼치기</summary>

**핵심 요약** GitHub Copilot SDK와 모든 클라이언트에서 의사 결정 모델을 프로그래밍 방식으로 사용할 수 있게 되었습니다. 2026년 12월 12일부터 퍼블릭 프리뷰로 제공됩니다.

**사실**
- GitHub Copilot SDK와 모든 클라이언트에서 의사 결정 모델을 프로그래밍 방식으로 사용할 수 있는 퍼블릭 프리뷰가 시작되었습니다.
- 의사 결정 모델은 예·아니오, 객관식, 점수 매기기 질문에 대해 답변과 각 답변의 확률을 한 번에 도출할 수 있습니다.
- Copilot SDK에서는 'decisions.ask'를 통해 최대 32개의 구조화된 질문을 할 수 있으며, 'models.list'로 사용 가능한 모델 목록을 확인할 수 있습니다.
- 모든 Copilot 클라이언트 및 워크플로우에서 '--decision' 옵션과 파이프된 표준 입력을 사용해 헤드리스 방식으로 모델을 호출할 수 있습니다.

**왜 중요한가** 개발자가 코딩 도구 내에서 의사 결정 과정을 자동화하고, 복잡한 질문에 대해 확률 기반의 구조화된 답변을 스크립트나 워크플로우에 통합할 수 있게 되었습니다.

**그래서 나에게는** 사용자는 기존의 텍스트 기반 대화를 넘어, 구조화된 데이터를 기반으로 하는 자동화된 의사 결정 로직을 코딩 워크플로우에 직접 도입할 수 있습니다.

**미확인** 한국 내 정식 서비스 제공 여부 · 추후 요금제 변경 가능성

작성 gemini · gemini-3.1-flash-lite · 2026-12-13T02:00:26.303Z · 직접 사용하지 않음 (handsOn: false)

</details>

> PR을 승인·병합해도 사이트에 공개되지 않습니다. 발행은 Actions → **AI마중 기사 발행** (production-publish 승인) 에서만:
> drafts_ref `automation/daily-2026-12-13` · drafts_path `site/ingest/daily/2026-12-13/drafts/editorial-drafts.json` · (일부만) only=slug,slug
