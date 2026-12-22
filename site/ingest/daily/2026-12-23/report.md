# AI마중 DAILY — 2026-12-23

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-20 ~ 2026-12-23 (발표일 기준 · 기본 창 (마지막 실행 2026-12-22))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 1005 | 1057 | 0 | 2 | 6 | 1 | 585 | 479 | 2 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (1)

### 1. AWS, 기존 사용자 평가 도구를 Amazon Bedrock AgentCore로 자동 전환하는 기능 발표
- id `ef7d4dbb0272` · 제안 slug `introducing-migrating-evaluators-agentcore-skill-automated-m` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_AGENT
- 원문: [AWS Machine Learning Blog — Introducing migrating-evaluators-to-agentcore skill: Automated migration of custom evaluators to Amazon Bedrock AgentCore](https://aws.amazon.com/blogs/machine-learning/introducing-migrating-evaluators-to-agentcore-skill-automated-migration-of-custom-evaluators-to-amazon-bedrock-agentcore/) · 발표 2026-12-22
- 요약: Amazon Bedrock AgentCore에서 기존 커스텀 평가 도구를 활용할 수 있도록 지원하는 'migrating-evaluators-to-agentcore' 기술이 공개되었습니다.
- 사용자 영향: 기존에 수동으로 구축했던 복잡한 평가 스크립트를 자동화된 도구로 전환하여 유지보수 부담을 줄일 수 있을 것으로 보입니다.
- 추천 이유: 사건 신호 PRODUCT_LAUNCH·API_PLATFORM (우선순위 8) · 근거 확인 통과 (확인 사실 10개, SUFFICIENT_STANDARD) (중요도 2/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 10개 · 판정 PASS · DEEP 아님(중요도 4+, 배경 설명 필요, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/ef7d4dbb0272.md`

## AI 초안 (2) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| OpenAI, 사이버 보안 전용 모델 'GPT-6.2 Cyber' 공개 | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/996a2b0ffaad.md` |
| AWS, 기존 사용자 평가 도구를 Amazon Bedrock Agent… | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/ef7d4dbb0272.md` |

### ⛔ OpenAI, 사이버 보안 전용 모델 'GPT-6.2 Cyber' 공개
- 후보 `996a2b0ffaad` · 원문 [OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber) · 발표 2026-12-21 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 654자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2661/678 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] 모델·버전 'GPT 6.3 Astra' — 근거에는 GPT 6.2 Cyber
  - [FACT/FAIL] 모델·버전 'GPT 6 Astra' — 근거에는 GPT 6.2 Cyber
  - [FACT/FAIL] 모델·버전 'GPT 6.1 Sol' — 근거에는 GPT 6.2 Cyber
  - [FACT/FAIL] 모델·버전 'GPT 6 Cyber' — 근거에는 GPT 6.2 Cyber
  - [FACT/FAIL] products의 'GPT-6 Astra'가 근거에 없음
  - [FACT/FAIL] products의 'GPT-6.1 Sol'가 근거에 없음
  - [FACT/FAIL] products의 'GPT-6.3 Astra'가 근거에 없음
  - [FACT/FAIL] products의 'GPT-6 Cyber'가 근거에 없음
  - … 외 2건 (drafts/996a2b0ffaad.md)

<details><summary>초안 본문 보기</summary>

**OpenAI, 사이버 보안 전용 모델 'GPT-6.2 Cyber' 공개**

**핵심 요약** OpenAI가 취약점 분석과 바이너리 역공학에 특화된 모델 GPT-6.2 Cyber를 공개했습니다. Daybreak Red 고객에게 제한적으로 제공됩니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- OpenAI는 취약점 연구 및 바이너리 역공학을 수행하는 사이버 보안 전용 모델인 GPT-6.2 Cyber를 새롭게 발표했습니다. `E0,E1,E2`
- GPT-6.2 Cyber와 GPT-6.3 Astra는 이전 모델 대비 사이버 보안 평가에서 높은 성능을 보이며 특히 바이너리 분석과 익스플로잇 개발 분야에서 큰 성능 향상을 기록했습니다. `E6,E10`
- GPT-6.2 Cyber는 기존 frontier 모델들보다 복잡한 문제를 더 적은 시간에 해결하며, 스스로 취약점을 발견하고 수정한 뒤 해당 패치의 견고함을 확인하는 redteaming을 수행할 수 있습니다. `E3,E7,E8`

**왜 중요한가** (AI마중의 해석) 기존 모델이 해결하지 못한 복잡한 보안 문제를 빠른 시간 안에 분석하고 처리할 수 있게 됨으로써 보안 실무자의 작업 효율성이 향상될 것으로 보입니다.

Daybreak Red 고객은 Amazon Bedrock을 포함한 채널을 통해 GPT-6.2 Cyber를 사용할 수 있게 되었습니다.

**독자가 확인할 사항**
- GPT-6.2 Cyber는 Daybreak Red 고객 중 일부 선택된 사용자에게 제공되며, Daybreak Blue 고객은 GPT-6 Astra 및 GPT-6.1 Sol의 테스트에 참여할 수 있습니다.

**아직 확인되지 않은 부분**
- 대한민국 내 서비스 제공 여부
- 개별 이용 요금 및 서비스 가격 체계
- Daybreak Red 서비스의 상세 가입 조건 및 가용 범위

</details>

### ✅ AWS, 기존 사용자 평가 도구를 Amazon Bedrock AgentCore로 자동 전환하는 기능 발표
- 후보 `ef7d4dbb0272` · 원문 [AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/introducing-migrating-evaluators-to-agentcore-skill-automated-migration-of-custom-evaluators-to-amazon-bedrock-agentcore/) · 발표 2026-12-22 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 802자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2877/717 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**AWS, 기존 사용자 평가 도구를 Amazon Bedrock AgentCore로 자동 전환하는 기능 발표**

**핵심 요약** Amazon Bedrock AgentCore에서 기존 커스텀 평가 도구를 활용할 수 있도록 지원하는 'migrating-evaluators-to-agentcore' 기술이 공개되었습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 기존에 작성한 커스텀 평가 도구와 DeepEval, Phoenix, RAGAS, Strands Evals 기반 도구를 Amazon Bedrock AgentCore로 옮길 수 있는 'migrating-evaluators-to-agentcore' 기술이 추가되었습니다. `E0,E8`
- 이 기술은 평가 도구를 배포 경로에 매핑하고 핸들러를 생성하며, AWS CDK로 패키징한 뒤 기존 점수와 비교하여 마이그레이션 결과를 검증합니다. `E0,E5`
- 마이그레이션 과정에서 per-case 점수, 평균 점수, 소스 및 변환된 평가 도구 정보, 지표별 차이 등을 포함한 JSON 기록 파일을 생성합니다. `E11`
- 내부 실험 결과, 해당 기술을 활용한 코딩 에이전트는 기존 방식 대비 성공적인 마이그레이션 비용이 3배 저렴하며, absolute SSR 수치가 45~53% 개선된 것으로 나타났습니다. `E10`

**왜 중요한가** (AI마중의 해석) 사용자는 기존 평가 환경을 그대로 유지하면서 Amazon Bedrock AgentCore의 평가 기능을 활용할 수 있게 되어, 평가 모델 이전 과정의 효율성과 정확성을 확보할 수 있습니다.

기존에 수동으로 구축했던 복잡한 평가 스크립트를 자동화된 도구로 전환하여 유지보수 부담을 줄일 수 있을 것으로 보입니다.

**독자가 확인할 사항**
- 사용자는 AWS Lambda 함수, IAM 역할, AWS CloudFormation 스택 생성 및 Amazon Bedrock 모델 추론 호출 권한이 포함된 AWS 자격 증명이 필요합니다.

**아직 확인되지 않은 부분**
- 한국 내 서비스 제공 여부와 구체적인 가격 정책은 공개되지 않았습니다.

</details>

## 보류 (585)

- **Samsung Unveils New Soundbar Lineup Ahead of CES 2027, Led by Flagship HW-Q1000J** (Samsung Newsroom, 2026-12-22) — 근거 부족 (원문 TIMEOUT, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **Samsung To Unveil New Bespoke AI Appliances Designed To Make Better Use of Space and Time at CES 2027** (Samsung Newsroom, 2026-12-22) — 근거 부족 (원문 TIMEOUT, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **Introducing GPT‑6.2 Cyber and cyber-critical models in Daybreak** (OpenAI, 2026-12-21) — 사건 신호 PRODUCT_LAUNCH·PREVIEW·SECURITY·SECURITY_MENTION (우선순위 9) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 모델·버전 'GPT 6.3 Astra' — 근거에는 GPT 6.2 Cyber · 모델·버전 'GPT 6 Astra' — 근거에는 GPT 6.2 Cyber · 모델·버전 'GPT 6.1 Sol' — 근거에는 GPT 6.2 Cyber · 확인 필요: 근거에 없는 이름, unverified_term
- **[Video] [CES 2027] Samsung To Unveil the Next Chapter of Bespoke AI at The First Look 2027** (Samsung Newsroom, 2026-12-22) — 근거 부족 (원문 SKIPPED_HOST_BLOCKED, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **Calibrate LLM judges with human experts using dataset generation in Amazon Bedrock AgentCore evaluation** (AWS Machine Learning Blog, 2026-12-21) — 사건 신호 API_PLATFORM·MODEL_MENTION (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Legacy ETL migration with SnapLogic and Amazon Bedrock AgentCore** (AWS Machine Learning Blog, 2026-12-21) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Introducing EFAv5: Nearly a decade of engineering on AWS Nitro** (AWS Machine Learning Blog, 2026-12-21) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Open source local AI for text, speech, and LLMs with memory on macOS** (AWS Machine Learning Blog, 2026-12-21) — 사건 신호 API_PLATFORM·MODEL_MENTION (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Bringing real-time security oversight to AI agents** (Google DeepMind, 2026-12-22) — 사건 신호 SECURITY_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Mistral Discovery: Frontier AI in the hands of scientists** (Mistral AI, 2026-12-22) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- Introducing OpenAI Voyager (OpenAI, 2026-12-21) — 중복 불확실: 원문 제목이 기존 기사와 비슷함 (0.50)
- Introducing Claude Opus 5.6 and Claude Sonnet 5.6 on AWS (AWS Machine Learning Blog, 2026-12-21) — 2026-12-22 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- Claude Opus 5.6 and Claude Sonnet 5.6 in GitHub Copilot (GitHub Changelog, 2026-12-21) — 중복 불확실: 기존 기사와 같은 제품(Claude Opus 5.6) — 같은 사안인지 사람이 판단
- GPT-Ada is now in private preview for GitHub Copilot (GitHub Changelog, 2026-12-21) — 2026-12-22 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- 앤트로픽에 쏟아진 개발자 반발...코드 삭제 제안 역대 최다 반응 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 앤트로픽, 내년 여름 RSI 본격화 예상...AI 자기개선 '속도 제한' 첫 시험 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 아마존, 외부 AI 에이전트에 상품 검색 첫 허용...결제는 자사 플랫폼에서 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP)
- 클로드, 대화로 3D 물체 설계...시뮬레이션부터 실제 제작까지 지원 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 미스트랄, 음성 모델 '복스트랄 3.1' 출시...성능 높이고 가격 유지 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PRICING)
- 리플렉션, 기업에 사전 학습 모델 제공...맞춤형 AI 개발 지원 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 MODEL_MENTION)
- 업스테이지도 해킹 피해...고객 정보 유출 "재발 방지 최선" (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 API_PLATFORM·PRODUCT_LAUNCH·PRICING·SECURITY·MODEL_MENTION)
- 딥시크, 챗봇 유료화 추진...월 구독 대신 사용량만큼 과금 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 API_PLATFORM·PRICING)
- 딥시크, 하루 100조개 토큰 처리...저비용 AI 서비스 비결 공개 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 INFRA·PRODUCT_LAUNCH·MODEL_MENTION)
- 피클, 알토스벤처스 등서 투자 유치…누적 1000억원 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 ACQ_INVEST·MODEL_MENTION)
- 피클, KT·LGU+와 잇달아 제휴...통신사 협력 확대 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP)
- AI로 소 수정란 등급 판별…전남대, 농가 실증서 수태율 11.8% 개선 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP)
- AI가 사이버 위협 대응 절차까지 짠다…KISA, 130억원 규모 사업화 성과 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION)
- 메타, 개인 AI끼리 연결하는 '뮤즈 네트워크' 출시...AI 간 상거래도 구상 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- "피클, 제일 싼 거 골라줘" 안 통했다...가격보다 '신뢰' 먼저 봤다 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRICING)
- 과기정통부, SKB 분할 조건부 인가…AI 인프라 기업 'SK호라이즌' 내년 2월 출범 (AI타임스, 2026-12-22) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION·INFRA)
- … 외 555건 (run.json)

## 제외 (479)

- 중복 1건: Bringing real-time security oversight to AI agents
- 가치 낮음 478건: Opening an OpenAI Office in Canada · GPT-Ada helps physicists make progress on decades- · The next generation of game development · Hebbia gets the right answer in 40% fewer steps wi · GM is building its new in-car OnStar assistant wit · Muse Network: Connect Your Muses and Get More Done · What if your data analytics agent can learn in bet · These are the Copilot skills GitHub employees use  …

## 소스 상태 (정상 18, 그중 기간 안 새 글 0건 6 · 경고 7 · 저하 4 · 실패 2 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Kakao Tech | **FAILED** | - | -/- | 0 | 0 | 2026-12-22 | 요청 실패 (failed) |
| 전자신문 | **FAILED** | - | -/- | 0 | 0 | 2026-12-22 | 요청 실패 (failed) |
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 1/213 | 0 | 68 | 2026-12-23 | 발행일을 확인하지 못한 글 1건 (후보에서 제외) · 기간 안 새 글 0건 68회 연속 (마지막 수집 기록 없음) |
| Microsoft (Official Blog) | **DEGRADED** | 200 | 10/10 | 0 | 12 | 2026-12-23 | 기간 안 새 글 0건 12회 연속 (마지막 수집 2026-12-11) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 54 | 2026-12-23 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 54회 연속 (마지막 수집 2026-10-30) |
| NVIDIA Newsroom (Press Releases) | **DEGRADED** | 200 | 20/20 | 0 | 18 | 2026-12-23 | 기간 안 새 글 0건 18회 연속 (마지막 수집 2026-12-05) |
| Anthropic | **WARNING** | 200 | 291/649 | 0 | 1 | 2026-12-23 | 발행일을 확인하지 못한 글 8건 (후보에서 제외) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 2 | 0 | 2026-12-23 | 리다이렉트 → https://blog.github.com/feed/ |
| xAI API Release Notes (docs.x.ai) | **WARNING** | 200 ↪ | 61/61 | 0 | 6 | 2026-12-23 | 리다이렉트 → https://docs.grok.com/developers/release-notes · 기간 안 새 글 0건 6회 연속 (마지막 수집 2026-12-17) |
| GitHub Changelog | **WARNING** | 200 ↪ | 10/10 | 2 | 0 | 2026-12-23 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| Microsoft Research Blog | **WARNING** | 200 | 10/10 | 0 | 6 | 2026-12-23 | 기간 안 새 글 0건 6회 연속 (마지막 수집 2026-12-17) |
| AWS News Blog | **WARNING** | 200 | 20/20 | 0 | 6 | 2026-12-23 | 기간 안 새 글 0건 6회 연속 (마지막 수집 2026-12-17) |
| NAVER D2 | **WARNING** | 200 | 20/20 | 0 | 5 | 2026-12-23 | 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-18) |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Introducing Claude Opus 5.6 and Claude Sonnet 5.6 (Anthropic (모델 발표 페이지)) · Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Policy (Anthropic)

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 11건 · 원고 작성 2건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 2곳
- 수집 범위가 기간 전체를 덮지 못한 소스 3곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-21)이 시작일(2026-12-20)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-22)이 시작일(2026-12-20)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - arXiv cs.AI (신규 논문): 피드의 가장 오래된 항목(2026-12-22)이 시작일(2026-12-20)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 14 · 소식 · MODEL·PRODUCT_LAUNCH·KOREA — Samsung Unveils New Soundbar Lineup Ahead of CES 2027, Led … → **HOLD**
- 13 · 소식 · API_PLATFORM·PRODUCT_LAUNCH·PRICING·SECURITY·MODEL_MENTION — 업스테이지도 해킹 피해...고객 정보 유출 "재발 방지 최선" → **HOLD**
- 12 · 소식 · PRODUCT_LAUNCH·KOREA — Samsung To Unveil New Bespoke AI Appliances Designed To Mak… → **HOLD**
- 11 · 소식 · MODEL·PRODUCT_LAUNCH·INFRA·MODEL_MENTION — Assay: Agents Propose, Code Disposes Large Gate-Guarded Aut… → **HOLD**
- 11 · 소식 · MODEL·PRODUCT_LAUNCH·SECURITY·SECURITY_MENTION·MODEL_MENTION — Delay, Detect, or Mislead? What Cyber Deception Does to Att… → **HOLD**
- 11 · 소식 · MODEL·PRODUCT_LAUNCH·RESEARCH_RESULT·MODEL_MENTION — What is Missing from AI Post-Training AI: An Empirical Anal… → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·AVAILABILITY·PREVIEW — GPT-Ada is now in private preview for GitHub Copilot → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — 미스트랄, 음성 모델 '복스트랄 3.1' 출시...성능 높이고 가격 유지 → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING·MODEL_MENTION — 앤트로픽, '오퍼스·소네트 5.6' 출시...성능 높이고 가격은 그대로 → **HOLD**
- 10 · 소식 · MODEL·ACQ_INVEST·MODEL_MENTION — Knowledge-Guided On-Policy Self Distillation for Medical ML… → **HOLD**

**근거 확인 명단 11건** (원문 요청 상한 40, 최종 추천 상한 0)
- Samsung Unveils New Soundbar Lineup Ahead of CES 2027, Led … — 원문 TIMEOUT · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Samsung To Unveil New Bespoke AI Appliances Designed To Mak… — 원문 TIMEOUT · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Introducing GPT‑6.2 Cyber and cyber-critical models in Dayb… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- [Video] [CES 2027] Samsung To Unveil the Next Chapter of Be… — 원문 SKIPPED_HOST_BLOCKED · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Introducing migrating-evaluators-to-agentcore skill: Automa… — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Calibrate LLM judges with human experts using dataset gener… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Legacy ETL migration with SnapLogic and Amazon Bedrock Agen… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Introducing EFAv5: Nearly a decade of engineering on AWS Ni… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Open source local AI for text, speech, and LLMs with memory… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Bringing real-time security oversight to AI agents — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Mistral Discovery: Frontier AI in the hands of scientists — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 61건**: Encoding AI-discovered document linkage… (사용법, EXCLUDE) · Cyber security LLM training and long-co… (고객 사례, EXCLUDE) · Preserving Plasticity in Continual Robo… (논문, EXCLUDE) · Interactive effects of seasonal-demand … (논문, EXCLUDE) · Barycentric Prototype Learning for Mult… (논문, EXCLUDE) · Spiking Integrated Diffusion Distillati… (의견·전망, EXCLUDE) · Co-occurring Emotion Prototype Learning… (논문, EXCLUDE) · The Value of Training Data Is Not Stati… (논문, EXCLUDE) · RepeatMem: Scope-Aware Retrieval for Sc… (논문, EXCLUDE) · Retrieving Historical Forecast Errors f… (논문, EXCLUDE) · Emergent Communication Topologies from … (논문, HOLD) · MindShape: Superquadric-Constrained Hig… (논문, EXCLUDE) …

**DEEP 판단**
- Introducing GPT‑6.2 Cyber and cyber-critical models in Dayb… → STANDARD (DEEP 아님: 중요도 4+, 사용자 영향)

**보류 이유 (585건)**: 언론 보도 508 · N-N-N DAILY에서 이미 추천함 62 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 6 · 근거 부족 3 · 우선순위 N 3 · 중복 불확실: 원문 제목이 기존 기사와 비슷함 1 · 초안 QA FAIL: 모델·버전 'GPT N.N Astra' 1 · 중복 불확실: 기존 기사와 같은 제품 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 2/12 · 입력 5538 · 출력 1395 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-22T17:31:53.860Z → 2026-12-22T17:35:06.925Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

| 상태 | 제목 | 사건일 | 공식 출처 | 초안 QA | 확인 필요 |
|---|---|---|---|---|---|
| ✅ 승인 대기 | AWS, 기존 사용자 평가 도구를 Amazon Bedrock AgentCore로 자동 전환하는 기능 발표 | 2026-12-22 | [AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/introducing-migrating-evaluators-to-agentcore-skill-automated-migration-of-custom-evaluators-to-amazon-bedrock-agentcore/) | PASS | 한국 내 서비스 제공 여부와 구체적인 가격 정책은 공개되지 않았습니다. |

<details><summary>AWS, 기존 사용자 평가 도구를 Amazon Bedrock AgentCore로 자동 전환하는 기능 발표 — 원고 펼치기</summary>

**핵심 요약** Amazon Bedrock AgentCore에서 기존 커스텀 평가 도구를 활용할 수 있도록 지원하는 'migrating-evaluators-to-agentcore' 기술이 공개되었습니다.

**사실**
- 기존에 작성한 커스텀 평가 도구와 DeepEval, Phoenix, RAGAS, Strands Evals 기반 도구를 Amazon Bedrock AgentCore로 옮길 수 있는 'migrating-evaluators-to-agentcore' 기술이 추가되었습니다.
- 이 기술은 평가 도구를 배포 경로에 매핑하고 핸들러를 생성하며, AWS CDK로 패키징한 뒤 기존 점수와 비교하여 마이그레이션 결과를 검증합니다.
- 마이그레이션 과정에서 per-case 점수, 평균 점수, 소스 및 변환된 평가 도구 정보, 지표별 차이 등을 포함한 JSON 기록 파일을 생성합니다.
- 내부 실험 결과, 해당 기술을 활용한 코딩 에이전트는 기존 방식 대비 성공적인 마이그레이션 비용이 3배 저렴하며, absolute SSR 수치가 45~53% 개선된 것으로 나타났습니다.

**왜 중요한가** 사용자는 기존 평가 환경을 그대로 유지하면서 Amazon Bedrock AgentCore의 평가 기능을 활용할 수 있게 되어, 평가 모델 이전 과정의 효율성과 정확성을 확보할 수 있습니다.

**그래서 나에게는** 기존에 수동으로 구축했던 복잡한 평가 스크립트를 자동화된 도구로 전환하여 유지보수 부담을 줄일 수 있을 것으로 보입니다.

**미확인** 한국 내 서비스 제공 여부와 구체적인 가격 정책은 공개되지 않았습니다.

작성 gemini · gemini-3.1-flash-lite · 2026-12-22T17:35:06.884Z · 직접 사용하지 않음 (handsOn: false)

</details>

> PR을 승인·병합해도 사이트에 공개되지 않습니다. 발행은 Actions → **AI마중 기사 발행** (production-publish 승인) 에서만:
> drafts_ref `automation/daily-2026-12-23` · drafts_path `site/ingest/daily/2026-12-23/drafts/editorial-drafts.json` · (일부만) only=slug,slug
