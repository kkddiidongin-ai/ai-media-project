# AI마중 DAILY — 2026-12-22

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-19 ~ 2026-12-22 (발표일 기준 · 기본 창 (마지막 실행 2026-12-21))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 479 | 534 | 0 | 0 | 5 | 1 | 328 | 210 | 1 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (1)

### 1. GitHub Copilot, OpenAI의 GPT-Ada 프라이빗 프리뷰 시작
- id `c62bdb672c02` · 제안 slug `gpt-ada-private-preview-github-copilot` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_CODING
- 원문: [GitHub Changelog — GPT-Ada is now in private preview for GitHub Copilot](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/) · 발표 2026-12-21
- 요약: GitHub Copilot에서 OpenAI의 GPT-Ada 모델을 일부 고객을 대상으로 프라이빗 프리뷰 형태로 제공합니다.
- 사용자 영향: 프라이빗 프리뷰 대상자로 선정된 일부 고객에 한해 새로운 모델을 테스트하고 활용할 수 있는 환경이 조성되었습니다.
- 추천 이유: 사건 신호 PRODUCT_LAUNCH·AVAILABILITY·PREVIEW (우선순위 10) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) (중요도 3/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 11개 · 판정 LIMITED · DEEP 아님(중요도 4+, 배경 설명 필요, 근거 PASS, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/c62bdb672c02.md` · 📮 뉴스레터 후보

## AI 초안 (1) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| GitHub Copilot, OpenAI의 GPT-Ada 프라이빗 프리… | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/c62bdb672c02.md` |

### ✅ GitHub Copilot, OpenAI의 GPT-Ada 프라이빗 프리뷰 시작
- 후보 `c62bdb672c02` · 원문 [GitHub Changelog](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/) · 발표 2026-12-21 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 473자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2495/562 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**GitHub Copilot, OpenAI의 GPT-Ada 프라이빗 프리뷰 시작**

**핵심 요약** GitHub Copilot에서 OpenAI의 GPT-Ada 모델을 일부 고객을 대상으로 프라이빗 프리뷰 형태로 제공합니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- OpenAI의 GPT-Ada 모델이 GitHub Copilot 환경에서 프라이빗 프리뷰로 제공되기 시작했습니다. `E0,E3,E4`
- 프라이빗 프리뷰 접근 권한이 있는 사용자는 GitHub Copilot 경험 내 모델 선택 도구(model picker)에서 GPT-Ada를 직접 선택할 수 있습니다. `E5`
- GPT-Ada 프라이빗 프리뷰에 참여하는 조직의 관리자는 Copilot 설정의 모델 정책을 통해 사용자 접근 권한을 관리할 수 있습니다. `E6`

**왜 중요한가** (AI마중의 해석) GitHub Copilot이 지원하는 모델 선택지를 확장하여 개발 환경에서의 선택권을 넓히려는 움직임으로 보입니다.

프라이빗 프리뷰 대상자로 선정된 일부 고객에 한해 새로운 모델을 테스트하고 활용할 수 있는 환경이 조성되었습니다.

**독자가 확인할 사항**
- 현재 이 기능은 제한된 수의 고객에게만 제공되는 프라이빗 프리뷰 단계입니다.

**아직 확인되지 않은 부분**
- 일반 사용자 대상의 전체 공개(GA) 일정은 확인되지 않았습니다.
- 한국 사용자를 포함한 특정 지역별 제공 여부는 근거에 없습니다.
- GPT-Ada 모델 이용을 위한 별도의 요금제나 추가 비용 여부는 명시되지 않았습니다.

</details>

## 보류 (328)

- **Introducing EFAv5: Nearly a decade of engineering on AWS Nitro** (AWS Machine Learning Blog, 2026-12-21) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Open source local AI for text, speech, and LLMs with memory on macOS** (AWS Machine Learning Blog, 2026-12-21) — 사건 신호 API_PLATFORM·MODEL_MENTION (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Turn ideas into physical objects with Claude 3D Builds** (Claude (claude.com articles), 2026-12-21) — 사건 신호 PREVIEW (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- Introducing OpenAI Voyager (OpenAI, 2026-12-21) — 중복 불확실: 원문 제목이 기존 기사와 비슷함 (0.50)
- AI 시대 국내 일자리 명암...수혜 직종도 20대 후반 고용 10% 감소 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 오픈AI, 자체 목표 추구하기 시작한 AI 에이전트 가동 중단 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·INFRA·MODEL_MENTION)
- 오픈AI, 수학 7대 난제 'BSD 추측' 핵심 증명 주장...외부 기계 검증 통과 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 앤트로픽, 직원 5300명에 AI 에이전트 4만3000개...AI도 관료주의 빠져 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 구글의 수학 AI '코젠틱'은 어떻게 난제를 푸나...실패한 증명도 활용 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 행렬 곱셈 없앤 AI 모델 등장...2.5W로 초당 100토큰 생성 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 INFRA·PRODUCT_LAUNCH·MODEL_MENTION)
- 구글 제미나이 보안 결함...로그인 없이 타인 채팅 제목 실시간 노출 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·SECURITY)
- 알리바바, AI 연환산 매출 6조 돌파...영상 생성 모델이 성장 견인 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- AI 에이전트의 흔한 거짓말은 "완료했습니다"...일상 업무 성공률 최고 52% (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 머스크, 80조에 커서 인수했지만...그록 사용 비중 석 달 만에 반토막 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 ACQ_INVEST·MODEL_MENTION)
- AI 입힌 CCTV, 도로·공장 지킨다…노타·한국딥러닝 실증 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL_MENTION)
- 정부, 사이버침해 대응 TF 출범...국가핵심기술 보유기업 집중 점검 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP·REGULATION·SECURITY)
- 해커 잡으려 만든 AI '아텍스'...전 세계 해커들의 무기로 돌변 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·SECURITY)
- 내년 공공 SW·ICT장비 사업 7.3조…AX 투자 확대에 22% 증가 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION)
- AMD, 7630억 매개변수 '딥시크 V4.1'을 PC 한 대로 구동 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL_MENTION)
- 메디인테크, AI 내시경으로 438억 시리즈C 투자 유치 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 ACQ_INVEST)
- 제논, NH투자증권 21억 규모 '전사 AI 플랫폼 구축 사업' 수주 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL_MENTION)
- 앤트로픽, AI 코딩 시대 겨냥한 새 프로그래밍 언어 '래틀' 공개 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- KT·연세의료원, 의료 데이터 표준화로 '개방형 의료 AI 생태계' 구축 (AI타임스, 2026-12-21) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP)
- … 외 305건 (run.json)

## 제외 (210)

- 가치 낮음 210건: GPT-Ada helps physicists make progress on decades- · The next generation of game development · Updating Claude’s constitution · These are the Copilot skills GitHub employees use  · Up to 4.5x faster LFM3 on laptops and phones with  · From Prompt to Action: Agentic Control of Microduc · Encoding AI-discovered document linkage rules with · Cyber security LLM training and long-context infer …

## 소스 상태 (정상 20, 그중 기간 안 새 글 0건 12 · 경고 7 · 저하 4 · 실패 0 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 1/213 | 0 | 67 | 2026-12-22 | 발행일을 확인하지 못한 글 1건 (후보에서 제외) · 기간 안 새 글 0건 67회 연속 (마지막 수집 기록 없음) |
| Microsoft (Official Blog) | **DEGRADED** | 200 | 10/10 | 0 | 11 | 2026-12-22 | 기간 안 새 글 0건 11회 연속 (마지막 수집 2026-12-11) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 53 | 2026-12-22 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 53회 연속 (마지막 수집 2026-10-30) |
| NVIDIA Newsroom (Press Releases) | **DEGRADED** | 200 | 20/20 | 0 | 17 | 2026-12-22 | 기간 안 새 글 0건 17회 연속 (마지막 수집 2026-12-05) |
| Anthropic | **WARNING** | 200 | 290/646 | 1 | 0 | 2026-12-22 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 1 | 0 | 2026-12-22 | 리다이렉트 → https://blog.github.com/feed/ |
| xAI API Release Notes (docs.x.ai) | **WARNING** | 200 ↪ | 61/61 | 0 | 5 | 2026-12-22 | 리다이렉트 → https://docs.grok.com/developers/release-notes · 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-17) |
| GitHub Changelog | **WARNING** | 200 ↪ | 10/10 | 1 | 0 | 2026-12-22 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| Microsoft Research Blog | **WARNING** | 200 | 10/10 | 0 | 5 | 2026-12-22 | 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-17) |
| AWS News Blog | **WARNING** | 200 | 20/20 | 0 | 5 | 2026-12-22 | 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-17) |
| Kakao Tech | **WARNING** | 200 ↪ | 10/10 | 0 | 2 | 2026-12-22 | 리다이렉트 → https://tech.kakao.com/feed |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Introducing Claude Opus 5.6 and Claude Sonnet 5.6 (Anthropic (모델 발표 페이지)) · Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic)

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 4건 · 원고 작성 1건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 0곳
- 수집 범위가 기간 전체를 덮지 못한 소스 4곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-20)이 시작일(2026-12-19)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-21)이 시작일(2026-12-19)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 전자신문: 피드의 가장 오래된 항목(2026-12-21)이 시작일(2026-12-19)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - arXiv cs.AI (신규 논문): 피드의 가장 오래된 항목(2026-12-21)이 시작일(2026-12-19)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 11 · 소식 · PRODUCT_LAUNCH·PARTNERSHIP·REGULATION — 캐나다, 공동소유형 태양광·AI 전기차 충전 등 전력망 혁신에 44억원 지원 → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·REGULATION·SECURITY — [AI 이슈트렌드] 조희대 탄핵·이상민 징역 확정 속 '모두의 AI'·미 정부 해킹 화제 → **HOLD**
- 11 · 소식 · MODEL·PRODUCT_LAUNCH·SECURITY·SECURITY_MENTION·MODEL_MENTION — When Signs Give the Orders: A Security Analysis of Tool Hij… → **HOLD**
- 11 · 소식 · MODEL·MODEL_MENTION·PRICING — Orchelio: Priority-Aware, Prompt-Blind Routing across Local… → **HOLD**
- 11 · 소식 · MODEL·SECURITY·INFRA·API_PLATFORM — Unlearning Mimicry Attack: On the Limits of Black-Box Unlea… → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·AVAILABILITY·PREVIEW — GPT-Ada is now in private preview for GitHub Copilot → **PUBLISH**
- 10 · 소식 · PARTNERSHIP·REGULATION·SECURITY — 정부, 사이버침해 대응 TF 출범...국가핵심기술 보유기업 집중 점검 → **HOLD**
- 10 · 소식 · REGULATION·SECURITY·INFRA·MODEL_MENTION — 미 상원, AI 칩 수출 통제 강화 법안 통과…중국의 해외 클라우드 이용도 제한 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — 브라질 태양광 모듈 수입량 41% 감소…가격은 18% 상승 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — Introducing usage-based pricing for Amazon SageMaker AI bid… → **HOLD**

**근거 확인 명단 4건** (원문 요청 상한 40, 최종 추천 상한 0)
- GPT-Ada is now in private preview for GitHub Copilot — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Introducing EFAv5: Nearly a decade of engineering on AWS Ni… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Open source local AI for text, speech, and LLMs with memory… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Turn ideas into physical objects with Claude 3D Builds — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 26건**: Encoding AI-discovered document linkage… (사용법, EXCLUDE) · Cyber security LLM training and long-co… (고객 사례, EXCLUDE) · ASPIRE: A Weight-Space Programming Syst… (논문, HOLD) · Paper2ALE: Synthesizing Verifiable Long… (논문, EXCLUDE) · MARCO: Multi-Agent Research-and-Coding … (논문, EXCLUDE) · Uncertainty-Aware Sequential Monte Carl… (논문, HOLD) · Advancing Auto-bidding with Theory-Empo… (논문, EXCLUDE) · ACRL: Structured Multi-Context Reinforc… (논문, EXCLUDE) · SparseDFlash: Dynamic Context Retrieval… (논문, EXCLUDE) · MiND-SLAM: A Microcontroller-deployable… (논문, EXCLUDE) · EvoLog: Tracking Knowledge Evolution wi… (논문, EXCLUDE) · BiasBreakers@CC-MMD 2026: Token-Level G… (논문, EXCLUDE) …

**DEEP 판단**
- GPT-Ada is now in private preview for GitHub Copilot → STANDARD (DEEP 아님: 중요도 4+, 배경 설명 필요, 근거 PASS, STANDARD로는 맥락 누락)

**보류 이유 (328건)**: 언론 보도 263 · N-N-N DAILY에서 이미 추천함 60 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 3 · 중복 불확실: 원문 제목이 기존 기사와 비슷함 1 · 우선순위 N 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 1/12 · 입력 2495 · 출력 562 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-21T19:48:01.026Z → 2026-12-21T19:48:38.932Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

| 상태 | 제목 | 사건일 | 공식 출처 | 초안 QA | 확인 필요 |
|---|---|---|---|---|---|
| ✏️ 수정·재검증 대기 | GitHub Copilot, OpenAI의 GPT-Ada 프라이빗 프리뷰 시작 | 2026-12-21 | [GitHub Changelog](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/) | PASS | 원고 점검 FAIL: 편집 품질 FAIL: 요약·사실이 제목 반복 수준 · 일반 사용자 대상의 전체 공개(GA) 일정은 확인되지 않았습니다. · 한국 사용자를 포함한 특정 지역별 제공 여부는 근거에 없습니다. |

<details><summary>GitHub Copilot, OpenAI의 GPT-Ada 프라이빗 프리뷰 시작 — 원고 펼치기</summary>

**핵심 요약** GitHub Copilot에서 OpenAI의 GPT-Ada 모델을 일부 고객을 대상으로 프라이빗 프리뷰 형태로 제공합니다.

**사실**
- OpenAI의 GPT-Ada 모델이 GitHub Copilot 환경에서 프라이빗 프리뷰로 제공되기 시작했습니다.
- 프라이빗 프리뷰 접근 권한이 있는 사용자는 GitHub Copilot 경험 내 모델 선택 도구(model picker)에서 GPT-Ada를 직접 선택할 수 있습니다.
- GPT-Ada 프라이빗 프리뷰에 참여하는 조직의 관리자는 Copilot 설정의 모델 정책을 통해 사용자 접근 권한을 관리할 수 있습니다.

**왜 중요한가** GitHub Copilot이 지원하는 모델 선택지를 확장하여 개발 환경에서의 선택권을 넓히려는 움직임으로 보입니다.

**그래서 나에게는** 프라이빗 프리뷰 대상자로 선정된 일부 고객에 한해 새로운 모델을 테스트하고 활용할 수 있는 환경이 조성되었습니다.

**미확인** 일반 사용자 대상의 전체 공개(GA) 일정은 확인되지 않았습니다. · 한국 사용자를 포함한 특정 지역별 제공 여부는 근거에 없습니다. · GPT-Ada 모델 이용을 위한 별도의 요금제나 추가 비용 여부는 명시되지 않았습니다.

작성 gemini · gemini-3.1-flash-lite · 2026-12-21T19:48:38.902Z · 직접 사용하지 않음 (handsOn: false)

</details>

> PR을 승인·병합해도 사이트에 공개되지 않습니다. 발행은 Actions → **AI마중 기사 발행** (production-publish 승인) 에서만:
> drafts_ref `automation/daily-2026-12-22` · drafts_path `site/ingest/daily/2026-12-22/drafts/editorial-drafts.json` · (일부만) only=slug,slug
