# AI마중 DAILY — 2026-12-29

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-26 ~ 2026-12-29 (발표일 기준 · 기본 창 (마지막 실행 2026-12-28))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 78 | 134 | 0 | 0 | 4 | 1 | 113 | 24 | 1 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (1)

### 1. AWS, Amazon Bedrock Managed Agents for OpenAI 프리뷰 공개
- id `eb2ba05f71bc` · 제안 slug `introducing-amazon-bedrock-managed-agents-openai-preview` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_AGENT
- 원문: [AWS Machine Learning Blog — Introducing Amazon Bedrock Managed Agents for OpenAI (preview)](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) · 발표 2026-12-28
- 요약: AWS가 OpenAI 모델을 활용한 상태 유지 에이전트를 구축 및 실행할 수 있는 'Amazon Bedrock Managed Agents for OpenAI'를 프리뷰로 출시했습니다.
- 사용자 영향: 기존 OpenAI 에이전트 개발 패턴을 유지하면서 Amazon Bedrock 환경으로 확장하여 서비스 구축이 가능해졌으며, Python 3.12 이상과 AWS CLI 버전 2 등이 필요합니다.
- 추천 이유: 사건 신호 PRODUCT_LAUNCH·PREVIEW·API_PLATFORM (우선순위 8) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) (중요도 2/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 11개 · 판정 PASS · DEEP 아님(중요도 4+, 배경 설명 필요, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/eb2ba05f71bc.md`

## AI 초안 (1) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| AWS, Amazon Bedrock Managed Agents for … | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/eb2ba05f71bc.md` |

### ✅ AWS, Amazon Bedrock Managed Agents for OpenAI 프리뷰 공개
- 후보 `eb2ba05f71bc` · 원문 [AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) · 발표 2026-12-28 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 836자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2567/719 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**AWS, Amazon Bedrock Managed Agents for OpenAI 프리뷰 공개**

**핵심 요약** AWS가 OpenAI 모델을 활용한 상태 유지 에이전트를 구축 및 실행할 수 있는 'Amazon Bedrock Managed Agents for OpenAI'를 프리뷰로 출시했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- AWS는 OpenAI의 Codex 에이전트 루프를 Amazon Bedrock의 관리형 기능으로 실행하는 Amazon Bedrock Managed Agents for OpenAI를 프리뷰로 발표했습니다. `E0,E1,E6`
- 이 서비스는 OpenAI의 에이전트 API를 따르므로 기존에 OpenAI 방식으로 에이전트를 개발하던 팀이 동일한 패턴을 적용할 수 있습니다. `E5`
- 사용자는 Amazon Bedrock에서 추론과 세션 상태를 유지하면서, 도구 실행은 직접 제어하는 컴퓨팅 환경에서 관리할 수 있습니다. `E0`

**왜 중요한가** (AI마중의 해석) OpenAI의 Codex 에이전트 루프를 AWS가 직접 관리형 서비스로 제공함으로써, 개발자는 자체 에이전트 개발 과정에서 인프라 구성보다 에이전트 고유 기능 구현에 더 집중할 수 있게 되었습니다.

기존 OpenAI 에이전트 개발 패턴을 유지하면서 Amazon Bedrock 환경으로 확장하여 서비스 구축이 가능해졌으며, Python 3.12 이상과 AWS CLI 버전 2 등이 필요합니다.

**독자가 확인할 사항**
- 개발 환경에는 Python 3.12 이상, AWS CLI 버전 2, 그리고 openai[bedrock]와 boto3 패키지가 필요합니다.
- 세션 생성 및 메시지 제출은 리전별 Amazon Bedrock 엔드포인트(bedrock.<region>.amazonaws.com/openai/v1)를 통해 요청할 수 있습니다.
- Amazon Bedrock 및 Amazon Bedrock AgentCore 가격 페이지에서 관련 비용을 확인할 수 있습니다.

**아직 확인되지 않은 부분**
- 서비스가 제공되는 구체적인 리전 정보
- 한국 내 정식 출시 여부
- 구체적인 요금 체계

</details>

## 보류 (113)

- **Samsung To Showcase C-Lab Startups at CES 2027** (Samsung Newsroom, 2026-12-29) — 근거 부족 (원문 TIMEOUT, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- 2026 was the year that AI changed security forever (Ars Technica, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 SECURITY_MENTION)
- 오픈AI, 안전 문제 제기한 연구원에 승진 불이익 의혹...회사 측은 부인 (AI타임스, 2026-12-29) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·SECURITY·MODEL_MENTION)
- 국민성장펀드, DPU·감속기·천안 AIDC 등 1.25조 승인…올해 34.7조 공급 (AI타임스, 2026-12-29) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 ACQ_INVEST·INFRA)
- 미국, 중국 최대 D램 업체 CXMT 군수기업 명단서 제외 (AI타임스, 2026-12-29) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·REGULATION·INFRA)
- 힌튼, 고성능 오픈 모델 금지 촉구..."내년 AI판 체르노빌 위험" (AI타임스, 2026-12-29) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·REGULATION·MODEL_MENTION)
- 하이퍼엑셀, 삼성 4나노 AI 추론칩 내년 3분기 본격 양산 (AI타임스, 2026-12-29) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP·INFRA)
- 개인정보위, AI 비서 개인정보 책임·수집 범위 가이드라인 제시 (AI타임스, 2026-12-29) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION)
- [12월28일] "AI가 발전하는 동안 잠이나 자라"...'대수면 이론'이 화제인 이유 (AI타임스, 2026-12-29) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 오픈AI, 밀레니엄 난제 'BSD 추측' 완전 증명 주장...검증 진행 중 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 중국 개발자들, 앤트로픽에 집단 반격...'클로드 금지' 라이선스 잇따라 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL_MENTION)
- '클로드'로 미출시 게임 20분 만에 모방...인디 개발자 반발 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 노트북서 구동하는 AI, 최첨단 모델과 코딩·추론 격차 5~7개월 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 오픈 모델, 재학습 없이 PC 실시간 조작...'스카이다이브'보다 빠른 반응 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 INFRA·PRODUCT_LAUNCH·MODEL_MENTION)
- 중국, AI 종합법 제정 착수...산업 육성·안전 규제 통합 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION)
- 테슬라, 화면 터치로 자율주행·주차...'탭 투 고' 실제 영상 공개 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 오픈AI, 차세대 '솔' 모델 테스트설...기존 가격 유지 가능성 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 API_PLATFORM·PRODUCT_LAUNCH·PRICING·MODEL_MENTION)
- 앤트로픽, 데이터센터 주민 설득 전문가에 연봉 최대 6억5000만원 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION·INFRA)
- 미스트랄, AI 코딩 도구 '바이브' 해킹 피해...약 50일 뒤 이용자 통보 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 SECURITY)
- 로봇이 로봇 만드는 시대...중국, 휴머노이드 생산에 로봇 투입 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·INFRA)
- 서울대·LG전자, 피지컬 AI 공동연구센터 추진…거실·주방 재현해 로봇 기술 실증 (AI타임스, 2026-12-28) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP)
- … 외 92건 (run.json)

## 제외 (24)

- 가치 낮음 24건: Dedicated cryptanalysis safeguards for Gemini · How WEX built a shared, identity-aware MCP Gateway · Design for fast-changing models: Managing foundati · [Editorial] Reimagining Television in the Age of A · 오픈AI, 내년 광고 수익으로 무료 사용자 전체 비용 충당 전망 · 함저협, AI 활용 음악 등록 기준 마련…“AI 기업도 학습에 사용한 음악 밝혀야” · [AI리더의 서가] AI를 어떻게 통제할 것인가 · '클로드', 단백질 서열 몰래 삭제 논란...앤트로픽 내부서도 발생 …

## 소스 상태 (정상 12, 그중 기간 안 새 글 0건 5 · 경고 11 · 저하 8 · 실패 0 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 1/213 | 0 | 74 | 2026-12-29 | 발행일을 확인하지 못한 글 1건 (후보에서 제외) · 기간 안 새 글 0건 74회 연속 (마지막 수집 기록 없음) |
| Microsoft (Official Blog) | **DEGRADED** | 200 | 10/10 | 0 | 18 | 2026-12-29 | 기간 안 새 글 0건 18회 연속 (마지막 수집 2026-12-11) |
| xAI API Release Notes (docs.x.ai) | **DEGRADED** | 200 ↪ | 61/61 | 0 | 12 | 2026-12-29 | 리다이렉트 → https://docs.grok.com/developers/release-notes · 기간 안 새 글 0건 12회 연속 (마지막 수집 2026-12-17) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 60 | 2026-12-29 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 60회 연속 (마지막 수집 2026-10-30) |
| NVIDIA Newsroom (Press Releases) | **DEGRADED** | 200 | 20/20 | 0 | 24 | 2026-12-29 | 기간 안 새 글 0건 24회 연속 (마지막 수집 2026-12-05) |
| Microsoft Research Blog | **DEGRADED** | 200 | 10/10 | 0 | 12 | 2026-12-29 | 기간 안 새 글 0건 12회 연속 (마지막 수집 2026-12-17) |
| AWS News Blog | **DEGRADED** | 200 | 20/20 | 0 | 12 | 2026-12-29 | 기간 안 새 글 0건 12회 연속 (마지막 수집 2026-12-17) |
| arXiv cs.AI (신규 논문) | **DEGRADED** | 200 | 0/0 | 0 | 3 | 2026-12-26 | HTTP 200인데 글 주소 0개 (전체 0개 중 형식 일치 0 · 3회 연속) — 구조 변경 의심 |
| Anthropic | **WARNING** | 200 | 291/651 | 0 | 7 | 2026-12-29 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) · 기간 안 새 글 0건 7회 연속 (마지막 수집 2026-12-22) |
| Claude (claude.com articles) | **WARNING** | 200 | 19/333 | 0 | 7 | 2026-12-29 | 기간 안 새 글 0건 7회 연속 (마지막 수집 2026-12-22) |
| Google (The Keyword · AI) | **WARNING** | 200 | 1739/12039 | 0 | 6 | 2026-12-29 | 기간 안 새 글 0건 6회 연속 (마지막 수집 2026-12-23) |
| Meta Newsroom | **WARNING** | 200 | 10/10 | 0 | 5 | 2026-12-29 | 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-24) |
| NVIDIA Blog | **WARNING** | 200 | 18/18 | 0 | 9 | 2026-12-29 | 기간 안 새 글 0건 9회 연속 (마지막 수집 2026-12-20) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 0 | 4 | 2026-12-29 | 리다이렉트 → https://blog.github.com/feed/ |
| Hugging Face Blog | **WARNING** | 200 | 100/100 | 0 | 5 | 2026-12-29 | 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-24) |
| GitHub Changelog | **WARNING** | 200 ↪ | 10/10 | 0 | 2 | 2026-12-29 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| Google Workspace Updates | **WARNING** | 200 | 150/150 | 0 | 8 | 2026-12-29 | 기간 안 새 글 0건 8회 연속 (마지막 수집 2026-12-21) |
| NVIDIA Technical Blog | **WARNING** | 200 | 100/100 | 0 | 8 | 2026-12-29 | 기간 안 새 글 0건 8회 연속 (마지막 수집 2026-12-21) |
| Kakao Tech | **WARNING** | 200 ↪ | 10/10 | 0 | 2 | 2026-12-29 | 리다이렉트 → https://tech.kakao.com/feed |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Introducing Claude Opus 5.6 and Claude Sonnet 5.6 (Anthropic (모델 발표 페이지)) · Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic)

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 1건 · 원고 작성 0건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 0곳
- 수집 범위가 기간 전체를 덮지 못한 소스 3곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-27)이 시작일(2026-12-26)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-29)이 시작일(2026-12-26)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 전자신문: 피드의 가장 오래된 항목(2026-12-28)이 시작일(2026-12-26)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 11 · 소식 · PRODUCT_LAUNCH·REGULATION·INFRA — 미국, 중국 최대 D램 업체 CXMT 군수기업 명단서 제외 → **HOLD**
- 11 · 소식 · API_PLATFORM·PRODUCT_LAUNCH·PRICING·MODEL_MENTION — 오픈AI, 차세대 '솔' 모델 테스트설...기존 가격 유지 가능성 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — "AI 비서 전화 AI가 받는다"...캠프하이브 '콜메이트' 출시 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — Introducing usage-based pricing for Amazon SageMaker AI bid… → **HOLD**
- 10 · 소식 · PRICING·SECURITY_MENTION·API_PLATFORM — Run agents securely and efficiently with the next generatio… → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing file slicing controls in the Gemini API → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing mid-conversation instructions in the Gemini API → **HOLD**
- 9 · 소식 · KOREA — Samsung To Showcase C-Lab Startups at CES 2027 → **HOLD**
- 9 · 소식 · PRODUCT_LAUNCH·SECURITY·MODEL_MENTION — 오픈AI, 안전 문제 제기한 연구원에 승진 불이익 의혹...회사 측은 부인 → **HOLD**
- 9 · 소식 · PRODUCT_LAUNCH·REGULATION·MODEL_MENTION — 힌튼, 고성능 오픈 모델 금지 촉구..."내년 AI판 체르노빌 위험" → **HOLD**

**근거 확인 명단 2건** (원문 요청 상한 40, 최종 추천 상한 0)
- Samsung To Showcase C-Lab Startups at CES 2027 — 원문 TIMEOUT · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Introducing Amazon Bedrock Managed Agents for OpenAI (previ… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 5건**: How WEX built a shared, identity-aware … (고객 사례, EXCLUDE) · Design for fast-changing models: Managi… (사용법, EXCLUDE) · Route coding agent requests to the righ… (사용법, HOLD) · Publish a Sheets canvas as a standalone… (고객 사례, HOLD) · Navigating EU AI Act requirements for L… (사용법, HOLD)

**DEEP 판단**
- 해당 없음

**보류 이유 (113건)**: N-N-N DAILY에서 이미 추천함 60 · 언론 보도 52 · 근거 부족 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 0/12 · 입력 0 · 출력 0 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-29T04:13:02.359Z → 2026-12-29T04:14:32.817Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

| 상태 | 제목 | 사건일 | 공식 출처 | 초안 QA | 확인 필요 |
|---|---|---|---|---|---|
| ✏️ 수정·재검증 대기 | AWS, Amazon Bedrock Managed Agents for OpenAI 프리뷰 공개 | 2026-12-28 | [AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) | PASS | 원고 점검 FAIL: 편집 품질 FAIL: 요약·사실이 제목 반복 수준 · 서비스가 제공되는 구체적인 리전 정보 · 한국 내 정식 출시 여부 |

<details><summary>AWS, Amazon Bedrock Managed Agents for OpenAI 프리뷰 공개 — 원고 펼치기</summary>

**핵심 요약** AWS가 OpenAI 모델을 활용한 상태 유지 에이전트를 구축 및 실행할 수 있는 'Amazon Bedrock Managed Agents for OpenAI'를 프리뷰로 출시했습니다.

**사실**
- AWS는 OpenAI의 Codex 에이전트 루프를 Amazon Bedrock의 관리형 기능으로 실행하는 Amazon Bedrock Managed Agents for OpenAI를 프리뷰로 발표했습니다.
- 이 서비스는 OpenAI의 에이전트 API를 따르므로 기존에 OpenAI 방식으로 에이전트를 개발하던 팀이 동일한 패턴을 적용할 수 있습니다.
- 사용자는 Amazon Bedrock에서 추론과 세션 상태를 유지하면서, 도구 실행은 직접 제어하는 컴퓨팅 환경에서 관리할 수 있습니다.

**왜 중요한가** OpenAI의 Codex 에이전트 루프를 AWS가 직접 관리형 서비스로 제공함으로써, 개발자는 자체 에이전트 개발 과정에서 인프라 구성보다 에이전트 고유 기능 구현에 더 집중할 수 있게 되었습니다.

**그래서 나에게는** 기존 OpenAI 에이전트 개발 패턴을 유지하면서 Amazon Bedrock 환경으로 확장하여 서비스 구축이 가능해졌으며, Python 3.12 이상과 AWS CLI 버전 2 등이 필요합니다.

**미확인** 서비스가 제공되는 구체적인 리전 정보 · 한국 내 정식 출시 여부 · 구체적인 요금 체계

작성 gemini · gemini-3.1-flash-lite · 2026-12-28T20:47:39.863Z · 직접 사용하지 않음 (handsOn: false)

</details>

> PR을 승인·병합해도 사이트에 공개되지 않습니다. 발행은 Actions → **AI마중 기사 발행** (production-publish 승인) 에서만:
> drafts_ref `automation/daily-2026-12-29` · drafts_path `site/ingest/daily/2026-12-29/drafts/editorial-drafts.json` · (일부만) only=slug,slug
