# AI마중 DAILY — 2026-12-14

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-11 ~ 2026-12-14 (발표일 기준 · 기본 창 (마지막 실행 2026-12-13))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 466 | 521 | 0 | 0 | 5 | 1 | 300 | 225 | 1 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (1)

### 1. 네이버, NAVER Engineering Day 10th 세션 공개
- id `76d046b3078e` · 제안 slug `harness-mcp` · 깊이 **SHORT** (근거 기준 최대 SHORT) · 분류 RESEARCH
- 원문: [NAVER D2 — 실사 느낌 광고 영상 제작을 위한 harness MCP 기반 프롬프팅](https://d2.naver.com/helloworld/3951194) · 발표 2026-12-14
- 요약: 네이버가 사내 기술 교류 행사인 NAVER Engineering Day 10th의 일부 세션을 공개했습니다.
- 사용자 영향: 광고 이미지나 영상 제작 시 실사 AI 인물을 생성하고 활용하려는 사용자가 프롬프트 작성 노하우를 참고할 수 있습니다.
- 추천 이유: 사건 신호 KOREA·PRODUCT_LAUNCH (우선순위 12) · 근거 확인 통과 (확인 사실 3개, SUFFICIENT_SHORT) (중요도 3/5, 한국 관련 3/3)
- 근거: 원문 OK · 근거 문장 7개 · 서로 다른 확인 사실 3개 · 판정 FAIL · DEEP 아님(중요도 4+, 확인 사실 6+, 근거 PASS, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/76d046b3078e.md` · 📮 뉴스레터 후보

## AI 초안 (1) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| 네이버, NAVER Engineering Day 10th 세션 공개 | SHORT | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/76d046b3078e.md` |

### ✅ 네이버, NAVER Engineering Day 10th 세션 공개
- 후보 `76d046b3078e` · 원문 [NAVER D2](https://d2.naver.com/helloworld/3951194) · 발표 2026-12-14 · 유형 SHORT (근거 기준 최대 SHORT) · 본문 375자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2383/490 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**네이버, NAVER Engineering Day 10th 세션 공개**

**핵심 요약** 네이버가 사내 기술 교류 행사인 NAVER Engineering Day 10th의 일부 세션을 공개했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 네이버가 사내 기술 교류 행사인 NAVER Engineering Day 10th에서 발표된 세션 내용을 공개했습니다. `E1,E5`
- 공개된 세션은 실사에 가까운 AI 인물을 생성하고 이를 활용해 긴 영상을 만드는 데 필요한 프롬프트 작성 방법을 다룹니다. `E2`

**왜 중요한가** (AI마중의 해석) 실무 개발 경험과 기술 트렌드를 공유하는 사내 행사의 발표 내용을 외부에 공유함으로써 기술 활용법을 전파하고자 하는 것으로 풀이됩니다.

광고 이미지나 영상 제작 시 실사 AI 인물을 생성하고 활용하려는 사용자가 프롬프트 작성 노하우를 참고할 수 있습니다.

**독자가 확인할 사항**
- 공개된 세션 내용은 NAVER D2 채널에서 확인할 수 있습니다.

**아직 확인되지 않은 부분**
- 세션에서 언급된 MCP(Model Context Protocol) 및 시각적 프롬프팅 기술의 구체적인 활용 범위나 적용 플랫폼
- 해당 기술을 외부 사용자가 즉시 적용할 수 있는 환경 제공 여부

</details>

## 보류 (300)

- **Introducing GPT‑6.3 Astra** (OpenAI, 2026-12-11) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **GPT-6.3 Astra in GitHub Copilot** (GitHub Changelog, 2026-12-12) — 사건 신호 AVAILABILITY (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Google Workspace Weekly Recap - December 11, 2026** (Google Workspace Updates, 2026-12-11) — 사건 신호 PRODUCT_LAUNCH·AVAILABILITY (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- How Mozilla used GPT-6 Cyber to find 146 Firefox bugs (OpenAI, 2026-12-11) — 중복 불확실: 기존 기사와 같은 제품(GPT-6 Cyber) — 같은 사안인지 사람이 판단
- Introducing Claude Managed Agents for Amazon Bedrock (preview) (AWS Machine Learning Blog, 2026-12-11) — 2026-12-12 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Decision models in GitHub Copilot (GitHub Changelog, 2026-12-12) — 2026-12-13 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- 모두의 AI Q&A, 무료 기간·공공 API 개방·사고 시 책임은 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 API_PLATFORM·PRODUCT_LAUNCH·REGULATION)
- 앤트로픽 "미소스, 연구자가 수정한 기억 몰래 복구"...감시 시스템도 놓쳐 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 아모데이 "출시하기에 너무 위험한 AI 모델은 아직 없어" (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 웨이모, 3억5500만km 주행 분석...인간보다 인적 피해 보험 청구 95% 적어 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- AI 해킹 에이전트, '테트리스' 함정에 빠져 수시간 허비 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·SECURITY)
- 소리 내지 않고 전화 통화...AI로 입 움직임 해석하는 이어폰 '리버' 등장 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PRICING)
- LG CNS, 해킹 조사 중 임직원·협력사 개인정보 유출 가능성 확인 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP·SECURITY)
- 알리바바, 그림·애니메이션·음향을 코드 하나로 생성하는 '큐원-SVG' 공개 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 솔트룩스, 오픈AI·MS·엔비디아 주도 'AI 컨텍스트 표준 협력체' 합류 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PARTNERSHIP)
- “모두의 AI, 모델·반도체와 삼각편대...세계인 서비스로 육성” (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·REGULATION·INFRA)
- 블랙 포레스트 랩스, '플럭스 3.1 비디오' 공개...영상 합성 평가 1위 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PRICING·MODEL_MENTION)
- OECD "업무에 AI 매일 사용하는 성인 6% 불과"...시장 기대 못 미쳐 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PARTNERSHIP)
- [AI 모델 신작] 아이디오그램의 이미지 모델·자이프라의 확산 LLM 등 5종 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL·PRODUCT_LAUNCH·MODEL_MENTION)
- 앤트로픽, 클로드 이용자 49만명 조사..."AI 안전·과도한 의존에 불안감" (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- AI '제번스의 역설' 흔들리나...토큰 소비 89% 늘었지만 지출은 제자리 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRICING)
- 메타·엔비디아, 베라 루빈으로 8160억 매개변수 모델 학습 효율 4배 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 INFRA·MODEL_MENTION)
- 인티큐브, 공식 IP 기반 AI 캐릭터 대화 서비스 '후츄' 출시 (AI타임스, 2026-12-14) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- … 외 277건 (run.json)

## 제외 (225)

- 가치 낮음 225건: Easing power grid congestion · Swarms, Solos, Messageboards, and Artifactory: Whe · Petabyte-scale streaming copy from Amazon S3 to Hu · Improvements to GitHub Copilot usage reporting · 10 years: From a landmark paper to one million AI  · Research Shaping the Future of AI: Microsoft at Ne · Serve More Shoppers at Once: Scale Your Retail AI  · GPT-6.3 아스트라, 로봇 제어 능력 급상승...20분 만에 조작법 습득 …

## 소스 상태 (정상 21, 그중 기간 안 새 글 0건 8 · 경고 7 · 저하 3 · 실패 0 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 2/211 | 0 | 59 | 2026-12-14 | 발행일을 확인하지 못한 글 1건 (후보에서 제외) · 기간 안 새 글 0건 59회 연속 (마지막 수집 기록 없음) |
| xAI API Release Notes (docs.x.ai) | **DEGRADED** | 200 ↪ | 60/60 | 0 | 22 | 2026-12-14 | 리다이렉트 → https://docs.grok.com/developers/release-notes · 기간 안 새 글 0건 22회 연속 (마지막 수집 2026-11-22) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 45 | 2026-12-14 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 45회 연속 (마지막 수집 2026-10-30) |
| Anthropic | **WARNING** | 200 | 285/622 | 0 | 3 | 2026-12-14 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 0 | 2 | 2026-12-14 | 리다이렉트 → https://blog.github.com/feed/ |
| Mistral AI | **WARNING** | 200 | 99/99 | 0 | 8 | 2026-12-14 | 기간 안 새 글 0건 8회 연속 (마지막 수집 2026-12-06) |
| GitHub Changelog | **WARNING** | 200 ↪ | 10/10 | 3 | 0 | 2026-12-14 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| NVIDIA Newsroom (Press Releases) | **WARNING** | 200 | 20/20 | 0 | 9 | 2026-12-14 | 기간 안 새 글 0건 9회 연속 (마지막 수집 2026-12-05) |
| AWS News Blog | **WARNING** | 200 | 20/20 | 0 | 9 | 2026-12-14 | 기간 안 새 글 0건 9회 연속 (마지막 수집 2026-12-05) |
| Kakao Tech | **WARNING** | 200 ↪ | 10/10 | 0 | 1 | 2026-12-14 | 리다이렉트 → https://tech.kakao.com/feed |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Introducing Claude Opus 5.5 (Anthropic (모델 발표 페이지)) · Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic)

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 1건 · 원고 작성 1건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 0곳
- 수집 범위가 기간 전체를 덮지 못한 소스 4곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-13)이 시작일(2026-12-11)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-14)이 시작일(2026-12-11)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 전자신문: 피드의 가장 오래된 항목(2026-12-14)이 시작일(2026-12-11)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - arXiv cs.AI (신규 논문): 피드의 가장 오래된 항목(2026-12-14)이 시작일(2026-12-11)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 13 · 소식 · MODEL·RESEARCH_RESULT·KOREA — A Negative-Control Protocol for Clinical EEG Foundation-Mod… → **HOLD**
- 12 · 소식 · KOREA·PRODUCT_LAUNCH — 실사 느낌 광고 영상 제작을 위한 harness MCP 기반 프롬프팅 → **PUBLISH**
- 12 · 소식 · PRODUCT_LAUNCH·PRICING·REGULATION — 정부 "모두의 AI, 챗봇·공공서비스 유료화 없다" → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·REGULATION·INFRA — “모두의 AI, 모델·반도체와 삼각편대...세계인 서비스로 육성” → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·REGULATION·INFRA·MODEL_MENTION — 화웨이 "중국 AI 모델, 내년 10조 매개변수 시대 진입" → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·PREVIEW·API_PLATFORM — Introducing Claude Managed Agents for Amazon Bedrock (previ… → **HOLD**
- 10 · 소식 · API_PLATFORM·PRODUCT_LAUNCH·REGULATION — 모두의 AI Q&A, 무료 기간·공공 API 개방·사고 시 책임은 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — 소리 내지 않고 전화 통화...AI로 입 움직임 해석하는 이어폰 '리버' 등장 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING·MODEL_MENTION — 블랙 포레스트 랩스, '플럭스 3.1 비디오' 공개...영상 합성 평가 1위 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·AVAILABILITY·MODEL_MENTION — 인트릭스, 메타 '뮤즈' 대응 AI 검색·에이전트 점검 서비스 확대 → **HOLD**

**근거 확인 명단 4건** (원문 요청 상한 40, 최종 추천 상한 0)
- 실사 느낌 광고 영상 제작을 위한 harness MCP 기반 프롬프팅 — 원문 OK · 확인 사실 3 · SUFFICIENT_SHORT · 깊이 SHORT → **PUBLISH**
- Introducing GPT‑6.3 Astra — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- GPT-6.3 Astra in GitHub Copilot — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Google Workspace Weekly Recap - December 11, 2026 — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 28건**: Google Workspace Weekly Recap - Decembe… (행사, HOLD) · Research Shaping the Future of AI: Micr… (의견·전망, EXCLUDE) · LLMs as Automated Trading Strategy Gene… (논문, EXCLUDE) · Separating Weight-Derived and Activatio… (논문, EXCLUDE) · DartMoQP: A Unified Framework for Mixed… (논문, HOLD) · How Humans Could Tame AI Agents: Contra… (의견·전망, EXCLUDE) · Beyond Outcome: Trajectory-Driven Promp… (논문, EXCLUDE) · Edge-Authored, Cloud-Advised: Sparse Ca… (논문, EXCLUDE) · Beyond Single-Turn Safety: Evaluating P… (문서·소소한 갱신, HOLD) · Mix Once, Learn Together: Budgeted Late… (논문, EXCLUDE) · ReCaP: Resumable Code as Policy with On… (행사, EXCLUDE) · HARVEST: Harnessing Analogical Rescue f… (논문, EXCLUDE) …

**DEEP 판단**
- 실사 느낌 광고 영상 제작을 위한 harness MCP 기반 프롬프팅 → SHORT (DEEP 아님: 중요도 4+, 확인 사실 6+, 근거 PASS, STANDARD로는 맥락 누락)

**보류 이유 (300건)**: 언론 보도 234 · N-N-N DAILY에서 이미 추천함 62 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 3 · 중복 불확실: 기존 기사와 같은 제품 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 1/12 · 입력 2383 · 출력 490 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-14T09:58:41.720Z → 2026-12-14T09:59:46.490Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

| 상태 | 제목 | 사건일 | 공식 출처 | 초안 QA | 확인 필요 |
|---|---|---|---|---|---|
| ✏️ 수정·재검증 대기 | 네이버, NAVER Engineering Day 10th 세션 공개 | 2026-12-14 | [NAVER D2](https://d2.naver.com/helloworld/3951194) | PASS | 원고 점검 FAIL: 편집 품질 FAIL: 요약·사실이 제목 반복 수준 · 세션에서 언급된 MCP(Model Context Protocol) 및 시각적 프롬프팅 기술의 구체적인 활용 범위나 적용 플랫폼 · 해당 기술을 외부 사용자가 즉시 적용할 수 있는 환경 제공 여부 |

<details><summary>네이버, NAVER Engineering Day 10th 세션 공개 — 원고 펼치기</summary>

**핵심 요약** 네이버가 사내 기술 교류 행사인 NAVER Engineering Day 10th의 일부 세션을 공개했습니다.

**사실**
- 네이버가 사내 기술 교류 행사인 NAVER Engineering Day 10th에서 발표된 세션 내용을 공개했습니다.
- 공개된 세션은 실사에 가까운 AI 인물을 생성하고 이를 활용해 긴 영상을 만드는 데 필요한 프롬프트 작성 방법을 다룹니다.

**왜 중요한가** 실무 개발 경험과 기술 트렌드를 공유하는 사내 행사의 발표 내용을 외부에 공유함으로써 기술 활용법을 전파하고자 하는 것으로 풀이됩니다.

**그래서 나에게는** 광고 이미지나 영상 제작 시 실사 AI 인물을 생성하고 활용하려는 사용자가 프롬프트 작성 노하우를 참고할 수 있습니다.

**미확인** 세션에서 언급된 MCP(Model Context Protocol) 및 시각적 프롬프팅 기술의 구체적인 활용 범위나 적용 플랫폼 · 해당 기술을 외부 사용자가 즉시 적용할 수 있는 환경 제공 여부

작성 gemini · gemini-3.1-flash-lite · 2026-12-14T09:59:46.446Z · 직접 사용하지 않음 (handsOn: false)

</details>

> PR을 승인·병합해도 사이트에 공개되지 않습니다. 발행은 Actions → **AI마중 기사 발행** (production-publish 승인) 에서만:
> drafts_ref `automation/daily-2026-12-14` · drafts_path `site/ingest/daily/2026-12-14/drafts/editorial-drafts.json` · (일부만) only=slug,slug
