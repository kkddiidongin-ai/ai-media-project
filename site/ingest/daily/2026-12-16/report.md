# AI마중 DAILY — 2026-12-16

> ✍️ **Draft Mode (수동 실행)** — 검증된 발행 추천 후보에만 AI 초안을 만들고 자동 QA를 했습니다. 초안은 **편집자 검토용**이며 발행 승인이 아닙니다. 기사 발행·뉴스레터·배포는 하지 않습니다.

**상태: INCOMPLETE (미완료 — 남은 일을 다음 실행에서 이어서)** · 수집 창 2026-12-13 ~ 2026-12-16 (발표일 기준 · 기본 창 (마지막 실행 2026-12-15))

| 수집 | 신규 | 후속 | 중복 | 불확실 | 발행 추천 | 보류 | 제외 | 원고 |
|---|---|---|---|---|---|---|---|---|
| 594 | 646 | 0 | 4 | 4 | 5 | 380 | 269 | 8 |

> 자동으로 발행하지 않습니다. 아래 추천은 사람이 `npm run daily:approve -- <날짜> <id>`로 승인해야 기사 데이터에 들어갑니다. 뉴스레터도 만들거나 보내지 않습니다.

## 발행 추천 (5)

### 1. 메타, 인도에서 개인용 AI 에이전트 '뮤즈' 출시
- id `708d63d6d7c2` · 제안 slug `muse-available-india-world-s-first-personal` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_AGENT
- 원문: [Meta Newsroom — Muse Is Now Available in India: The World’s First Personal AI Agent Built for Everyone](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) · 발표 2026-12-16
- 요약: 메타가 인도에서 사용자를 대신해 업무를 수행하는 개인용 AI 에이전트 '뮤즈'를 공개했습니다. 사용자는 iOS와 왓츠앱을 통해 뮤즈를 이용할 수 있습니다.
- 사용자 영향: 사용자는 인도에서 iOS 기기와 왓츠앱을 통해 뮤즈를 활용해 일상적인 작업을 자동화하거나 개인화된 도움을 받을 수 있습니다.
- 추천 이유: 사건 신호 PRODUCT_LAUNCH·AVAILABILITY·CONSUMER (우선순위 11) · 근거 확인 통과 (확인 사실 10개, SUFFICIENT_STANDARD) (중요도 3/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 10개 · 판정 PASS · DEEP 아님(중요도 4+, 배경 설명 필요, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/708d63d6d7c2.md` · 📮 뉴스레터 후보

### 2. GitHub, VS Code Chat에 온디맨드 비밀 정보 스캔 기능 추가
- id `7d3070a693a6` · 제안 slug `demand-secret-scanning-expands-vs-code-chat` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_CODING
- 원문: [GitHub Changelog — On-demand secret scanning expands to VS Code Chat](https://blog.github.com/changelog/2026-12-15-on-demand-secret-scanning-expands-to-vs-code-chat/) · 발표 2026-12-16
- 요약: GitHub가 VS Code Chat의 Copilot 세션에서 온디맨드 비밀 정보 스캔 기능을 제공하기 시작했습니다. 해당 기능은 2027년 1월 29일부터 기본값으로 설정될 예정입니다.
- 사용자 영향: VS Code Chat 사용자는 별도의 과정 없이 보안 검토 기능을 활용해 자격 증명 유출을 방지할 수 있게 됩니다. 2027년 1월 29일 이후에는 자동으로 해당 기능이 적용됩니다.
- 추천 이유: 사건 신호 AVAILABILITY·API_PLATFORM·CONSUMER (우선순위 8) · 근거 확인 통과 (확인 사실 9개, SUFFICIENT_STANDARD) (중요도 2/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 9개 · 판정 PASS · DEEP 아님(중요도 4+, 배경 설명 필요, STANDARD로는 맥락 누락)
- 검증: 확인 필요 정식/프리뷰 구분 불확실
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/7d3070a693a6.md`

### 3. GitHub Copilot에서 Moonshot AI의 Kimi K3.1 Pro 이용 가능
- id `2da9cdc89c36` · 제안 slug `kimi-k3-1-pro-available-github-copilot` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_CODING
- 원문: [GitHub Changelog — Kimi K3.1 Pro is now available in GitHub Copilot](https://blog.github.com/changelog/2026-12-15-kimi-k3-1-pro-is-now-available-in-github-copilot/) · 발표 2026-12-15
- 요약: GitHub Copilot이 다단계 코딩 작업에 특화된 Moonshot AI의 오픈 웨이트 모델 'Kimi K3.1 Pro'를 정식 출시했습니다. Fireworks AI를 통해 호스팅되며, 요금제별로 순차 제공됩니다.
- 사용자 영향: 기존에 Copilot Business와 Copilot Enterprise를 이용하던 팀은 관리자의 설정 변경 없이는 Kimi K3.1 Pro 모델을 사용할 수 없습니다.
- 추천 이유: 사건 신호 PRODUCT_LAUNCH·AVAILABILITY (우선순위 8) · 근거 확인 통과 (확인 사실 11개, SUFFICIENT_STANDARD) (중요도 2/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 11개 · 판정 LIMITED · DEEP 아님(중요도 4+, 배경 설명 필요, 근거 PASS, STANDARD로는 맥락 누락)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/2da9cdc89c36.md`

### 4. GitHub Copilot 코드 리뷰, 'Adaptive' 등 5개 기능 정식 출시 및 할인 제공
- id `38b54824f4fe` · 제안 slug `copilot-code-review-max-adaptive-security-scans` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 AI_CODING
- 원문: [GitHub Changelog — Copilot code review: Max, Adaptive, security scans generally available, new 30% off discount](https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/) · 발표 2026-12-15
- 요약: GitHub Copilot 코드 리뷰의 Adaptive 및 Max 검토 수준과 Secret Protection AI 스캔을 포함한 5개 기능이 정식 출시되었습니다. 2026년 12월 31일까지 Adaptive 수준으로 자동 코드 리뷰를 실행하면 30% 할인 혜택을 받을 수 있습니다.
- 사용자 영향: 사용자는 설정 변경을 통해 보안 검토 기능을 강화하고, 정식 출시된 Adaptive 옵션을 선택하여 할인 혜택과 함께 프로젝트별 맞춤형 코드 리뷰를 수행할 수 있습니다.
- 추천 이유: 사건 신호 AVAILABILITY·SECURITY_MENTION (우선순위 7) · 근거 확인 통과 (확인 사실 8개, SUFFICIENT_STANDARD) (중요도 2/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 8개 · 판정 PASS · DEEP 아님(중요도 4+, 사용자 영향, 배경 설명 필요, STANDARD로는 맥락 누락)
- 검증: 확인 필요 숫자가 근거에 그대로 없음, 정식/프리뷰 구분 불확실
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/38b54824f4fe.md`

### 5. OpenAI, NGINX 취약점 실증 '동적 기이한 기계 프로그래밍' 공개
- id `4474ad40f155` · 제안 slug `dynamic-weird-machine-programming` · 깊이 **STANDARD** (근거 기준 최대 STANDARD) · 분류 SECURITY
- 원문: [OpenAI — Dynamic Weird Machine Programming](https://openai.com/index/dynamic-weird-machine-programming) · 발표 2026-12-15
- 요약: OpenAI가 GPT-6 Cyber 모델을 활용해 대상에 따라 페이로드를 실시간으로 변경하는 새로운 취약점 분석 기법을 발표했습니다.
- 사용자 영향: 공격자가 모든 설정 환경에 대응하는 단일 익스플로잇을 미리 생성할 필요 없이, 대상 환경에 맞춰 실시간으로 공격 기법을 최적화할 수 있게 되었습니다.
- 추천 이유: 사건 신호 SECURITY·SECURITY_MENTION (우선순위 6) · 근거 확인 통과 (확인 사실 8개, SUFFICIENT_STANDARD) (중요도 2/5, 한국 관련 0/3)
- 근거: 원문 OK · 근거 문장 13개 · 서로 다른 확인 사실 8개 · 판정 PASS · DEEP 아님(중요도 4+, 사용자 영향)
- 검증: 확인 필요 없음
- 원고: gemini (gemini-3.1-flash-lite) · 초안 QA ✅ PASS · `drafts/4474ad40f155.md`

## AI 초안 (8) — 편집자 검토용 · 발행 승인 아님

> 자동 QA PASS도 발행 승인이 아닙니다. 모든 초안은 사람이 원문과 대조해 확인합니다. FAIL 초안은 승인 대기에서 빠집니다.

| 초안 | 유형 | QA | FACT | EVIDENCE | EDITORIAL | STRUCTURE | DUPLICATE | SAFETY | 파일 |
|---|---|---|---|---|---|---|---|---|---|
| 메타, 인도에서 개인용 AI 에이전트 '뮤즈' 출시 | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/708d63d6d7c2.md` |
| 네이버, 양자내성암호로 서비스 보안 체계 전환 | STANDARD | ⛔ FAIL | ⛔ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/3db7f260fa48.md` |
| GitHub, VS Code Chat에 온디맨드 비밀 정보 스캔 기능 … | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/7d3070a693a6.md` |
| GitHub Copilot에서 Moonshot AI의 Kimi K3.1… | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/2da9cdc89c36.md` |
| GitHub Copilot 코드 리뷰, 'Adaptive' 등 5개 기… | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/38b54824f4fe.md` |
| OpenAI, NGINX 취약점 실증 '동적 기이한 기계 프로그래밍' … | STANDARD | ✅ PASS | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | `drafts/4474ad40f155.md` |
| Anthropic, 프런티어 AI 기업 내 독립적 평가자 배치 정책 원… | SHORT | ⛔ FAIL | ⛔ | ✅ | ✅ | ⚠️ | ✅ | ✅ | `drafts/a8710bda1c0d.md` |
| 구글, 음악 생성 모델 'Lyria 4' 공개…스튜디오 협업 기능 강화 | SHORT | ⛔ FAIL | ⛔ | ✅ | ✅ | ⚠️ | ✅ | ✅ | `drafts/c061f56dae5c.md` |

### ✅ 메타, 인도에서 개인용 AI 에이전트 '뮤즈' 출시
- 후보 `708d63d6d7c2` · 원문 [Meta Newsroom](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) · 발표 2026-12-16 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 611자
- 생성: gemini · gemini-3.1-flash-lite · 토큰 2632/649 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**메타, 인도에서 개인용 AI 에이전트 '뮤즈' 출시**

**핵심 요약** 메타가 인도에서 사용자를 대신해 업무를 수행하는 개인용 AI 에이전트 '뮤즈'를 공개했습니다. 사용자는 iOS와 왓츠앱을 통해 뮤즈를 이용할 수 있습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 메타가 개인용 AI 에이전트 '뮤즈'를 인도 시장에 출시했습니다. `E0,E5`
- 뮤즈는 질문에 답할 뿐 아니라 사용자를 대신해 작업을 수행할 수 있는 기능을 갖췄습니다. `E2`
- 뮤즈 출시와 함께 사용자의 개인화를 돕는 '스페이스' 기능도 인도에 도입되었습니다. `E10`
- 출시 시점에 Zomato, Blinkit, Swiggy, Instamart, Dineout, BookMyShow, District, MakeMyTrip, ixigo, Paytm Travel, Urban Company, Aditya Birla Lifestyle Brands 등 약 20곳의 브랜드 파트너와 협력합니다. `E7`

**왜 중요한가** (AI마중의 해석) 뮤즈는 단순한 정보 제공을 넘어 사용자를 대신해 실질적인 업무를 처리하도록 설계되었으며, 이를 통해 사용자가 중요한 일에 더 집중할 수 있도록 돕는 것을 목표로 합니다.

사용자는 인도에서 iOS 기기와 왓츠앱을 통해 뮤즈를 활용해 일상적인 작업을 자동화하거나 개인화된 도움을 받을 수 있습니다.

**독자가 확인할 사항**
- 인도 내 18세 이상 사용자만 이용할 수 있으며, 현재 iOS와 왓츠앱에서 지원합니다.

**아직 확인되지 않은 부분**
- 인도 외 지역의 출시 일정과 Android 버전의 구체적인 출시 날짜는 확인되지 않았습니다.
- 뮤즈 서비스 이용에 따른 요금제나 비용 관련 정보는 확인되지 않았습니다.

</details>

### ⛔ 네이버, 양자내성암호로 서비스 보안 체계 전환
- 후보 `3db7f260fa48` · 원문 [NAVER D2](https://d2.naver.com/helloworld/8385956) · 발표 2026-12-15 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 431자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2679/626 · $0.0000
- 수정 필요 사항: 
  - [FACT/FAIL] 근거에 없는 날짜 '2026년 1월' (facts[0])
  - [FACT/FAIL] 근거에 없는 지역 '미국' (facts[1])

<details><summary>초안 본문 보기</summary>

**네이버, 양자내성암호로 서비스 보안 체계 전환**

**핵심 요약** 네이버가 기존 공개키 암호의 보안 위협에 대응하기 위해 주요 서비스의 HTTPS 연결에 양자내성암호 키 교환을 적용했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 네이버는 2026년 1월부터 주요 서비스의 HTTPS 연결에 양자내성암호를 적용해 운영하고 있습니다. `E0`
- 미국 정부와 빅테크 기업들이 공개키 암호를 양자내성암호로 전환할 것을 권고하고 나섰습니다. `E0`
- 네이버 클라우드의 Edge Platform인 nFront와 YESSL 플랫폼이 서비스의 보안과 트래픽 처리를 담당합니다. `E2,E8`

**왜 중요한가** (AI마중의 해석) 인터넷 암호의 수학적 약점이 발견됨에 따라 양자내성암호로의 전환이 보안을 위한 필수적인 대응으로 강조되고 있습니다.

사용자는 네이버의 주요 서비스를 이용할 때 강화된 암호화 체계인 양자내성암호 기술을 통해 보안 연결을 유지할 수 있습니다.

**독자가 확인할 사항**
- 양자내성암호는 2026년 1월부터 네이버 주요 서비스의 HTTPS 연결에 적용되어 있습니다.

**아직 확인되지 않은 부분**
- 양자내성암호 전환이 구체적으로 어떤 서비스에 적용되는지 그 범위는 확인되지 않았습니다.
- 미국 정부가 밝힌 암호 체계의 구체적인 수학적 약점은 공개되지 않았습니다.

</details>

### ✅ GitHub, VS Code Chat에 온디맨드 비밀 정보 스캔 기능 추가
- 후보 `7d3070a693a6` · 원문 [GitHub Changelog](https://blog.github.com/changelog/2026-12-15-on-demand-secret-scanning-expands-to-vs-code-chat/) · 발표 2026-12-16 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 734자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2666/752 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**GitHub, VS Code Chat에 온디맨드 비밀 정보 스캔 기능 추가**

**핵심 요약** GitHub가 VS Code Chat의 Copilot 세션에서 온디맨드 비밀 정보 스캔 기능을 제공하기 시작했습니다. 해당 기능은 2027년 1월 29일부터 기본값으로 설정될 예정입니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 온디맨드 비밀 정보 스캔 기능이 VS Code Chat의 Copilot 하네스 세션까지 확대되어 기존의 Copilot CLI, Copilot 앱, Copilot SDK 통합 환경과 함께 제공됩니다. `E0,E3`
- VS Code 1.149 공개 프리미어 버전의 /security-review 명령어를 통해 비밀번호와 같이 형식을 식별하기 어려운 자격 증명을 탐지할 수 있습니다. `E5`
- 현재는 선택형(opt-in) 기능이나, 2027년 1월 29일부터는 온디맨드 보안 검토 시 기본으로 실행되는 정식 제공 버전으로 전환됩니다. `E4,E6`
- 비밀 정보 스캔은 저장소 전체가 아닌 변경 사항만 검토하며, 관련 없는 채팅 요청에는 작동하지 않습니다. `E8`

**왜 중요한가** (AI마중의 해석) 개발자가 코드를 작성하거나 검토하는 과정에서 의도치 않게 노출될 수 있는 비밀 정보와 자격 증명을 실시간으로 탐지하여 보안 위협을 예방할 수 있습니다.

VS Code Chat 사용자는 별도의 과정 없이 보안 검토 기능을 활용해 자격 증명 유출을 방지할 수 있게 됩니다. 2027년 1월 29일 이후에는 자동으로 해당 기능이 적용됩니다.

**독자가 확인할 사항**
- 온디맨드 보안 검토 에이전트 이용 시 2~10 AI 크레딧(0.02~0.10 달러)의 비용이 발생합니다.
- SDK를 통해 연동하는 경우, 사전에 안내된 인증 요건을 충족해야 합니다.

**아직 확인되지 않은 부분**
- 한국 시장에서의 구체적인 지원 여부나 시점은 별도로 언급되지 않았습니다.

</details>

### ✅ GitHub Copilot에서 Moonshot AI의 Kimi K3.1 Pro 이용 가능
- 후보 `2da9cdc89c36` · 원문 [GitHub Changelog](https://blog.github.com/changelog/2026-12-15-kimi-k3-1-pro-is-now-available-in-github-copilot/) · 발표 2026-12-15 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 797자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2566/796 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**GitHub Copilot에서 Moonshot AI의 Kimi K3.1 Pro 이용 가능**

**핵심 요약** GitHub Copilot이 다단계 코딩 작업에 특화된 Moonshot AI의 오픈 웨이트 모델 'Kimi K3.1 Pro'를 정식 출시했습니다. Fireworks AI를 통해 호스팅되며, 요금제별로 순차 제공됩니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- Moonshot AI의 오픈 웨이트 모델인 Kimi K3.1 Pro가 GitHub Copilot에서 정식으로 제공됩니다. `E0,E4`
- 해당 모델은 Fireworks AI를 통해 호스팅되며, GitHub Copilot 내에서 Moonshot AI의 토큰당 가격 체계에 따라 GitHub AI 크레딧으로 과금됩니다. `E5,E6`
- Copilot Pro, Copilot Pro+, Copilot Max, Copilot Business, Copilot Enterprise 요금제 사용자를 대상으로 순차 출시됩니다. `E7`
- Copilot Business 및 Copilot Enterprise 요금제에서는 해당 모델이 기본적으로 비활성화되어 있으며, 관리자가 Copilot 정책 설정에서 직접 활성화해야 합니다. `E8,E9`

**왜 중요한가** (AI마중의 해석) 다단계 코딩 작업에 최적화된 오픈 웨이트 모델이 도입되면서, 사용자는 작업 성격에 맞춰 더 다양한 모델을 선택해 코딩 환경에서 활용할 수 있게 되었습니다.

기존에 Copilot Business와 Copilot Enterprise를 이용하던 팀은 관리자의 설정 변경 없이는 Kimi K3.1 Pro 모델을 사용할 수 없습니다.

**독자가 확인할 사항**
- 사용 중인 요금제가 Pro, Pro+, Max, Business, Enterprise인지 확인이 필요하며, Business와 Enterprise 요금제 사용자는 관리자 설정에서 모델 활성화 여부를 확인해야 합니다.

**아직 확인되지 않은 부분**
- 한국 내 정식 제공 여부와 구체적인 토큰당 단가 정보는 확인할 수 없습니다.

</details>

### ✅ GitHub Copilot 코드 리뷰, 'Adaptive' 등 5개 기능 정식 출시 및 할인 제공
- 후보 `38b54824f4fe` · 원문 [GitHub Changelog](https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/) · 발표 2026-12-15 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 742자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2601/764 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**GitHub Copilot 코드 리뷰, 'Adaptive' 등 5개 기능 정식 출시 및 할인 제공**

**핵심 요약** GitHub Copilot 코드 리뷰의 Adaptive 및 Max 검토 수준과 Secret Protection AI 스캔을 포함한 5개 기능이 정식 출시되었습니다. 2026년 12월 31일까지 Adaptive 수준으로 자동 코드 리뷰를 실행하면 30% 할인 혜택을 받을 수 있습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- Adaptive 및 Max 검토 수준과 Secret Protection AI 스캔을 포함한 5개 기능이 정식 출시되었습니다. `E0,E3`
- Adaptive 검토 수준은 풀 리퀘스트의 복잡도와 위험도를 고려해 Lite, Balanced, Max 중 적절한 수준을 자동으로 선택하여 리뷰를 수행합니다. `E11`
- 이전에 미리보기 상태에서 저장된 Max, Adaptive, 스캔 설정은 미리보기 기능이 꺼져 있던 조직에도 동일하게 적용됩니다. `E5`
- 2026년 12월 15일부터 12월 31일(태평양 표준시)까지 Adaptive 수준으로 자동 코드 리뷰를 설정하면 이용 비용의 30%가 할인됩니다. `E7,E9`

**왜 중요한가** (AI마중의 해석) 자동화된 코드 리뷰에서 상황별로 검토 수준을 선택할 수 있는 기능을 정식으로 제공하여, 사용자에게 더욱 유연한 개발 환경을 지원합니다.

사용자는 설정 변경을 통해 보안 검토 기능을 강화하고, 정식 출시된 Adaptive 옵션을 선택하여 할인 혜택과 함께 프로젝트별 맞춤형 코드 리뷰를 수행할 수 있습니다.

**독자가 확인할 사항**
- 할인 혜택을 받으려면 코드 리뷰 설정을 'Adaptive' 수준으로 활성화해야 합니다.
- 30% 할인 기간은 2026년 12월 15일부터 12월 31일(태평양 표준시)까지입니다.

**아직 확인되지 않은 부분**
- 할인 적용 대상이 되는 특정 구독 요금제나 계정 유형에 대한 구체적인 정보는 근거에 없습니다.
- 본 업데이트의 한국 지역 적용 여부 및 지원 언어 범위는 근거에 명시되어 있지 않습니다.

</details>

### ✅ OpenAI, NGINX 취약점 실증 '동적 기이한 기계 프로그래밍' 공개
- 후보 `4474ad40f155` · 원문 [OpenAI](https://openai.com/index/dynamic-weird-machine-programming) · 발표 2026-12-15 · 유형 STANDARD (근거 기준 최대 STANDARD) · 본문 541자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2792/690 · $0.0000
- 수정 필요 사항: 자동 점검 항목 없음

<details><summary>초안 본문 보기</summary>

**OpenAI, NGINX 취약점 실증 '동적 기이한 기계 프로그래밍' 공개**

**핵심 요약** OpenAI가 GPT-6 Cyber 모델을 활용해 대상에 따라 페이로드를 실시간으로 변경하는 새로운 취약점 분석 기법을 발표했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- OpenAI는 GPT-6 Cyber와 동적 기이한 기계 프로그래밍 기술을 활용해 NGINX HTTP/2 취약점을 평가했습니다. `E0`
- 기존의 고정된 익스플로잇 로직과 달리, GPT-6 Cyber가 직접 검사 대상과 해석 결과에 따라 다음 동작을 결정하는 방식으로 변경되었습니다. `E9,E10`
- 실험 결과, 기존 방식의 익스플로잇이 실패하는 조건에서도 GPT-6 Cyber는 매번 코드 실행에 성공했습니다. `E3`

**왜 중요한가** (AI마중의 해석) 기존 취약점 분석은 실시간으로 변화하는 서버 환경에 대응하기 어려웠으나, AI가 실시간으로 메모리 상태를 파악해 익스플로잇을 조정함으로써 분석의 신뢰성을 높일 수 있음을 시사합니다.

공격자가 모든 설정 환경에 대응하는 단일 익스플로잇을 미리 생성할 필요 없이, 대상 환경에 맞춰 실시간으로 공격 기법을 최적화할 수 있게 되었습니다.

**독자가 확인할 사항**
- 현재 이 기술에 대한 영향력 제한 방안을 연구 중이며, 추후 관련 지침 제공이나 오픈소스 도구 배포 계획이 있습니다.

**아직 확인되지 않은 부분**
- 일반 사용자의 접근 권한 및 사용 가능 여부
- 서비스 제공 범위 및 구체적인 공개 일정

</details>

### ⛔ Anthropic, 프런티어 AI 기업 내 독립적 평가자 배치 정책 원칙 제시
- 후보 `a8710bda1c0d` · 원문 [Anthropic](https://www.anthropic.com/news/policy-principles-embedded-evaluators) · 발표 2026-12-15 · 유형 SHORT (근거 기준 최대 SHORT) · 본문 610자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2589/682 · $0.0000
- 수정 필요 사항: 
  - [STRUCTURE/REVIEW] 본문 610자 — SHORT 기준 약 150~350자 (정보 밀도 확인)
  - [FACT/FAIL] 근거에 없는 수치 '15' — "…가지 정책 원칙을 2026년 12월 15일에 발표했습니다." · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[0])

<details><summary>초안 본문 보기</summary>

**Anthropic, 프런티어 AI 기업 내 독립적 평가자 배치 정책 원칙 제시**

**핵심 요약** Anthropic이 프런티어 AI 기업 내 독립적인 외부 평가자를 배치하기 위한 7가지 정책 원칙을 발표했습니다. AI 모델의 안전성을 객관적으로 검증하고 정책 입안자들에게 근거를 제공하는 것을 목적으로 합니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- Anthropic은 프런티어 AI 기업 내부에 독립적인 외부 평가자를 배치하도록 의무화하는 7가지 정책 원칙을 2026년 12월 15일에 발표했습니다. `E0,E1`
- Anthropic은 METR 소속 팀을 내부에 배치했으며, 향후 정책 입안자들이 2027년에 관련 법안을 통과시키기를 촉구하고 있습니다. `E4,E5,E12`
- 내부 평가 의무화 대상은 특정 AI 매출 또는 개발 비용 기준을 넘는 프런티어 모델 개발사와 10²⁵ FLOPs 이상으로 훈련된 모델입니다. `E10`

**왜 중요한가** (AI마중의 해석) AI 모델이 고도화됨에 따라 기업의 자체적인 안전성 주장만으로는 신뢰를 얻기 어려우며, 정부가 기술 개발을 지연시키지 않으면서도 실증적 근거에 기반해 위험을 관리하기 위해 외부 평가가 필요하기 때문입니다.

기업이 내부 안전성 검증을 외부 기관에 상시 개방하게 되면, 정부와 외부 전문가가 AI 시스템의 위험 관리 수준을 더욱 명확히 파악할 수 있게 됩니다.

**독자가 확인할 사항**
- 정책 입안자의 법제화 여부와 실제 구체적인 의무화 기준이 적용되는 시점을 확인해야 합니다.

**아직 확인되지 않은 부분**
- 해당 정책 원칙을 실제로 반영한 정부 입법안의 세부 내용이나 통과 여부
- 다른 프런티어 AI 기업들의 구체적인 참여 계획이나 시기

</details>

### ⛔ 구글, 음악 생성 모델 'Lyria 4' 공개…스튜디오 협업 기능 강화
- 후보 `c061f56dae5c` · 원문 [Google (The Keyword · AI)](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) · 발표 2026-12-15 · 유형 SHORT (근거 기준 최대 SHORT) · 본문 678자
- 생성: gemini · gemini-3.1-flash-lite · 이전 초안 재사용(추가 호출 없음) · 토큰 2559/684 · $0.0000
- 수정 필요 사항: 
  - [STRUCTURE/REVIEW] 본문 678자 — SHORT 기준 약 150~350자 (정보 밀도 확인)
  - [FACT/FAIL] 근거에 없는 수치 '15' — "구글이 2026년 12월 15일 공개한 Lyria 4는 음악적 이해도와 스튜디오…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) (facts[0])

<details><summary>초안 본문 보기</summary>

**구글, 음악 생성 모델 'Lyria 4' 공개…스튜디오 협업 기능 강화**

**핵심 요약** 구글이 음악 생성과 공동 제작을 지원하는 최신 모델 'Lyria 4'를 공개했습니다. 곡의 구조를 미리 설계하고 특정 구간을 수정할 수 있는 기능을 갖췄습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 구글이 2026년 12월 15일 공개한 Lyria 4는 음악적 이해도와 스튜디오급 사운드를 바탕으로 음악 생성 및 공동 제작을 지원하는 모델입니다. `E0,E1,E6`
- Lyria 4는 음악 생성 전 BPM, 악기 구성, 전환 구간, 가사가 포함된 시간 기반의 곡 계획을 먼저 수립하며, 이를 통해 곡 전체를 다시 생성하지 않고도 특정 구간을 수정할 수 있습니다. `E10,E11`
- 현재 Google Flow Music, Google AI Studio, Gemini API, Gemini 앱에서 이용할 수 있으며, Gemini 앱에서는 Google AI Ultra 구독자를 대상으로 초기 미리보기 형태로 제공됩니다. `E7,E12`

**왜 중요한가** (AI마중의 해석) 기존의 전반적인 음악 생성 방식을 넘어, 사용자가 시간 축을 기준으로 세부 사항을 편집할 수 있는 공동 작업 방식의 도구로 진화했다는 점이 특징입니다.

사용자는 생성된 음악의 특정 구간을 정밀하게 수정하는 작업이 가능해지며, Gemini 앱을 통해 음악 업로드와 편집 기능을 단계적으로 사용할 수 있게 됩니다.

**독자가 확인할 사항**
- Gemini 앱 내 오디오 업로드 및 편집 기능은 Google AI Ultra 구독자에게 우선 제공되며, 광범위한 접근 권한은 추후 몇 달 내에 제공될 예정입니다.

**아직 확인되지 않은 부분**
- 대한민국 등 특정 국가의 서비스 제공 여부
- Google AI Ultra 외 일반 요금제 사용자의 구체적인 이용 가능 시점

</details>

## 보류 (380)

- **Samsung and KDDI Deepen Strategic Partnership To Advance AI-Driven Network Evolution** (Samsung Newsroom, 2026-12-16) — 근거 부족 (원문 TIMEOUT, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **선제 대응 3년 차 - 네이버가 양자내성암호로 전환해 온 과정** (NAVER D2, 2026-12-15) — 사건 신호 PRODUCT_LAUNCH·REGULATION (우선순위 9) · 근거 확인 통과 (확인 사실 6개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 날짜 '2026년 1월' · 근거에 없는 지역 '미국' · 확인 필요: 없음
- **Policy principles for embedding independent evaluators in frontier AI companies** (Anthropic, 2026-12-15) — 사건 신호 REGULATION (우선순위 6) · 근거 확인 통과 (확인 사실 12개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 수치 '15' — "…가지 정책 원칙을 2026년 12월 15일에 발표했습니다." · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 확인 필요: 숫자가 근거에 그대로 없음, length_out_of_range
- **Lyria 4: Evolving music generation into co-production** (Google (The Keyword · AI), 2026-12-15) — 사건 신호 MODEL (우선순위 6) · 근거 확인 통과 (확인 사실 9개, SUFFICIENT_STANDARD) · 초안 QA FAIL: 근거에 없는 수치 '15' — "구글이 2026년 12월 15일 공개한 Lyria 4는 음악적 이해도와 스튜디오…" · 근거에 직접 나온 숫자만 씁니다 (이름을 세거나 계산해 만든 수인지 확인, 아니면 이름을 나열) · 확인 필요: length_out_of_range
- **How Meesho lets AI clear low-risk pull requests** (OpenAI, 2026-12-15) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Ollive AI keeps agents in check with the Decisions API and Codex** (OpenAI, 2026-12-14) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Making Claude Science easier to use and share** (Claude (claude.com articles), 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Salesforce in Claude** (Claude (claude.com articles), 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Gemini Decision 2: A frontier decision model** (Google (The Keyword · AI), 2026-12-15) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Introducing Lyria 4 in Google Flow Music** (Google (The Keyword · AI), 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Introducing Diffusers.js: local image, video and music generation in your browser** (Hugging Face Blog, 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **How Churchill Downs prepared Paddock PRO for Derby scale on Amazon Bedrock** (AWS Machine Learning Blog, 2026-12-15) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **GitHub Copilot now supports computer use in cloud sessions** (GitHub Changelog, 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Copilot Automations: easier sharing and new tools** (GitHub Changelog, 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **New ways to build and test with Copilot in the cloud** (GitHub Changelog, 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **Simplify and manage Google Antigravity usage for Google Workspace accounts and explore Google AI in the new AI discovery hub** (Google Workspace Updates, 2026-12-15) — 사건 신호 PRODUCT_LAUNCH (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **What’s New for Game Developers: DirectX Shader Model 6.10 and RTX Mega Geometry** (NVIDIA Technical Blog, 2026-12-15) — 사건 신호 API_PLATFORM (우선순위 5) · 근거는 있으나 우선순위 5 < 발행 추천 기준 6 · 확인 필요: 없음
- **A more helpful creative agent in Google Flow** (Google (The Keyword · AI), 2026-12-15) — 사건 신호 PREVIEW (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **What Should Companies Invest in When AI Models Keep Getting Better?** (NVIDIA Blog, 2026-12-14) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **NVIDIA Kumo-Labs Tabular Language Prediction Model Brings Tabular In-Context Learning to LLMs** (Hugging Face Blog, 2026-12-15) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **From pilot to production: What it takes to deploy AWS Quick at enterprise scale** (AWS Machine Learning Blog, 2026-12-14) — 사건 신호 SECURITY_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **Pull request artifacts are now in public preview** (GitHub Changelog, 2026-12-15) — 사건 신호 PREVIEW (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **GitHub Noodles is in technical preview** (GitHub Changelog, 2026-12-15) — 사건 신호 PREVIEW (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **[CES Innovation Awards® 2027 Honoree] UFS 5.0: The Industry’s First Next-Generation Storage Solution Optimized for On-Device AI** (Samsung Newsroom, 2026-12-15) — 근거 부족 (원문 TIMEOUT, 확인 사실 0개) — 발행하지 않음 · 확인 필요: 원문을 읽지 못함, 근거 부족
- **Small model edits can remove AI refusal behavior, but a training-based defense persists** (Microsoft Research Blog, 2026-12-14) — 사건 신호 SECURITY_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- **NVIDIA TensorRT LLM Delivers Fastest MLPerf v6.1 RL Training on NVIDIA Vera Rubin** (NVIDIA Technical Blog, 2026-12-14) — 사건 신호 MODEL_MENTION (우선순위 4) · 근거는 있으나 우선순위 4 < 발행 추천 기준 6 · 확인 필요: 없음
- Is insurance the answer? (OpenAI, 2026-12-14) — 2026-12-15 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- AWS Ops Agent for FinOps (preview): Analyze costs across your organization in AWS Organizations and ask cost questions from AWS Ops Agent (AWS News Blog, 2026-12-14) — 2026-12-15 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- 실사 느낌 광고 영상 제작을 위한 harness MCP 기반 프롬프팅 (NAVER D2, 2026-12-14) — 2026-12-14 DAILY에서 이미 추천함 — 그날 승인 대기열 확인
- 구글, 맥용 제미나이 '컴퓨터 유즈' 무료 제공...한국도 포함 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·PRICING)
- 메타, 개인용 AI 에이전트 '뮤즈' 윈도우 앱 출시...PC 직접 조작 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 엔비디아, 0.018초 만에 판단 내리는 에이전트용 오픈 모델 공개 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 오픈AI 'GPT-6 사이버', 기존 공격 실패하자 실시간으로 공격 방식 변경 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 SECURITY_MENTION·PRODUCT_LAUNCH·SECURITY)
- 배경훈 부총리 "모두의 AI, 피클과 연동 고민…미팅 요청 중" (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION)
- 구글, AI 활용 실태 공개..."과학자 주 8시간 절약·대화 90%는 업무와 무관" (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 구글 '플로우 에이전트', 60초 영상 기획부터 최종 편집까지 자동화 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 오픈AI, 미국·국제 AI 감독기구 신설 제안...정부 개입 요구 수위 높여 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 REGULATION)
- 플랜티넷, 성착취·도박 불법사이트 추적 AI 개발 사업 참여 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PARTNERSHIP·REGULATION)
- "새해엔 닷츠와 갓생 살자"...오픈AI, 성수서 체험 팝업 개소 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 딥시크도 'RSI' 개발 선언...중국 AI 자기개선 경쟁 본격화 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- [AI 모델 신작] 단백질 접힘 시뮬레이션 AI·30억 매개변수 코딩 모델 등 4종 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- 옴디아 "D램 가격 2028년부터 하락...공급이 수요 추월" (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRICING·INFRA)
- 구글, 음악 AI '리리아 4' 공개...곡 전체 먼저 설계하고 부분 수정 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 API_PLATFORM·PRODUCT_LAUNCH·MODEL_MENTION)
- 테슬라 'FSD', EU 27개국 출시 길 열려...내년 1월 최종 승인 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- "곰플레이어가 AI를 입었다."...AI 자동 더빙, 영상 업스케일링 탑재 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH)
- 투모로 로보틱스, 피지컬 AI 통합 플랫폼 '하빌리스 콘솔' 공개 (AI타임스, 2026-12-16) — 언론 보도(2차 출처) — 공식 발표로 확인되면 다시 검토 (사건 신호 PRODUCT_LAUNCH·MODEL_MENTION)
- … 외 334건 (run.json)

## 제외 (269)

- 중복 4건: Lyria 4: Evolving music generation into co-product · Gemini Decision 2: A frontier decision model · How Gemini 4 is helping scientists accelerate thei · Ramp limits → `xai-api-context-compaction-websocket`
- 가치 낮음 265건: The judgement bubble · AI use is accelerating. So is the gap between comp · OpenAI and NORAD bring more holiday magic to “NORA · Meet Skydive · Preserving human understanding in the age of super · At CodeRabbit, a designer turns ideas into softwar · How teams across MIXI build software with Codex · Disrupting a deceptive recruitment operation …

## 소스 상태 (정상 20, 그중 기간 안 새 글 0건 1 · 경고 7 · 저하 4 · 실패 0 · 비활성 9)

| 소스 | 상태 | HTTP | 글 주소(형식 일치/전체) | 기간 안 | 연속 0건 | 최근 정상 수집 | 이유 |
|---|---|---|---|---|---|---|---|
| Anthropic (모델 발표 페이지) | **DEGRADED** | 200 | 2/209 | 0 | 61 | 2026-12-16 | 발행일을 확인하지 못한 글 1건 (후보에서 제외) · 기간 안 새 글 0건 61회 연속 (마지막 수집 기록 없음) |
| Mistral AI | **DEGRADED** | 200 | 99/99 | 0 | 10 | 2026-12-16 | 기간 안 새 글 0건 10회 연속 (마지막 수집 2026-12-06) |
| Microsoft 365 Blog | **DEGRADED** | 200 ↪ | 10/10 | 0 | 47 | 2026-12-16 | 리다이렉트 → https://www.microsoft.com/en-us/copilot/blog/feed/ · 기간 안 새 글 0건 47회 연속 (마지막 수집 2026-10-30) |
| NVIDIA Newsroom (Press Releases) | **DEGRADED** | 200 | 20/20 | 0 | 11 | 2026-12-16 | 기간 안 새 글 0건 11회 연속 (마지막 수집 2026-12-05) |
| Anthropic | **WARNING** | 200 | 288/636 | 2 | 0 | 2026-12-16 | 발행일을 확인하지 못한 글 9건 (후보에서 제외) |
| Microsoft (Official Blog) | **WARNING** | 200 | 10/10 | 0 | 5 | 2026-12-16 | 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-11) |
| GitHub Blog | **WARNING** | 200 ↪ | 10/10 | 1 | 0 | 2026-12-16 | 리다이렉트 → https://blog.github.com/feed/ |
| xAI API Release Notes (docs.x.ai) | **WARNING** | 200 ↪ | 61/61 | 1 | 0 | 2026-12-16 | 리다이렉트 → https://docs.grok.com/developers/release-notes |
| GitHub Changelog | **WARNING** | 200 ↪ | 20/20 | 10 | 0 | 2026-12-16 | 리다이렉트 → https://blog.github.com/changelog/feed/ |
| Ars Technica | **WARNING** | 200 | 20/20 | 0 | 5 | 2026-12-16 | 기간 안 새 글 0건 5회 연속 (마지막 수집 2026-12-11) |
| Kakao Tech | **WARNING** | 200 ↪ | 10/10 | 2 | 0 | 2026-12-16 | 리다이렉트 → https://tech.kakao.com/feed |

발행일을 확인하지 못해 후보에서 뺀 글 (임의 날짜로 넣지 않음): Introducing Claude Opus 5.5 (Anthropic (모델 발표 페이지)) · Announcements (Anthropic) · Features (Anthropic) · Models (Anthropic) · Partnerships (Anthropic) · Physical AI (Anthropic)

## 처리 대기열 · 수집 범위

- 진행 상태: **미완료** · 이번 실행 근거 확인 3건 · 원고 작성 1건
- 지난 실행에서 넘어온 일: 근거 확인 60건 · 원고 작성 0건
- 남은 일 (다음 실행으로 이월): 근거 확인 대기 **60**건 · 원고 작성 대기 **0**건 · 아직 열지 못한 글 주소 0개 · 재시도할 소스 0곳
- 수집 범위가 기간 전체를 덮지 못한 소스 4곳 (놓쳤을 수 있음):
  - AI타임스: 피드의 가장 오래된 항목(2026-12-15)이 시작일(2026-12-13)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 지디넷코리아: 피드의 가장 오래된 항목(2026-12-16)이 시작일(2026-12-13)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - 전자신문: 피드의 가장 오래된 항목(2026-12-16)이 시작일(2026-12-13)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음
  - arXiv cs.AI (신규 논문): 피드의 가장 오래된 항목(2026-12-16)이 시작일(2026-12-13)보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음

## 선정 진단 (Selection Diagnostics)

**메타데이터 상위 10** (원문을 열기 전 점수 · 유형 · 사건 신호 → 결과)
- 12 · 소식 · KOREA·PRODUCT_LAUNCH — 실사 느낌 광고 영상 제작을 위한 harness MCP 기반 프롬프팅 → **HOLD**
- 11 · 소식 · PRODUCT_LAUNCH·AVAILABILITY·CONSUMER — Muse Is Now Available in India: The World’s First Personal … → **PUBLISH**
- 11 · 소식 · PARTNERSHIP·KOREA — Samsung and KDDI Deepen Strategic Partnership To Advance AI… → **HOLD**
- 11 · 소식 · MODEL·MODEL_MENTION·PRICING — The Fidelity-Resolution Principle: When Fine-Grained Credit… → **HOLD**
- 11 · 소식 · MODEL·PRICING·RESEARCH_RESULT·MODEL_MENTION — AMS-LayoutBench: Graded Physical Verification and Mismatch-… → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — 구글, 맥용 제미나이 '컴퓨터 유즈' 무료 제공...한국도 포함 → **HOLD**
- 10 · 소식 · MODEL·PREVIEW·ACQ_INVEST — MPMMine Leaderboard: a platform for systematic evaluation o… → **HOLD**
- 10 · 소식 · PRODUCT_LAUNCH·PRICING — Introducing usage-based pricing for Amazon SageMaker AI bid… → **HOLD**
- 10 · 소식 · PRICING·SECURITY_MENTION·API_PLATFORM — Run agents securely and efficiently with the next generatio… → **HOLD**
- 10 · 소식 · MODEL·PRODUCT_LAUNCH·API_PLATFORM — Introducing file slicing controls in the Gemini API → **HOLD**

**근거 확인 명단 31건** (원문 요청 상한 40, 최종 추천 상한 0)
- Muse Is Now Available in India: The World’s First Personal … — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Samsung and KDDI Deepen Strategic Partnership To Advance AI… — 원문 TIMEOUT · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- 선제 대응 3년 차 - 네이버가 양자내성암호로 전환해 온 과정 — 원문 OK · 확인 사실 6 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- On-demand secret scanning expands to VS Code Chat — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Kimi K3.1 Pro is now available in GitHub Copilot — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Copilot code review: Max, Adaptive, security scans generall… — 원문 OK · 확인 사실 8 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Dynamic Weird Machine Programming — 원문 OK · 확인 사실 8 · SUFFICIENT_STANDARD · 깊이 STANDARD → **PUBLISH**
- Policy principles for embedding independent evaluators in f… — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Lyria 4: Evolving music generation into co-production — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- How Meesho lets AI clear low-risk pull requests — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Ollive AI keeps agents in check with the Decisions API and … — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Making Claude Science easier to use and share — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Salesforce in Claude — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Gemini Decision 2: A frontier decision model — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Introducing Lyria 4 in Google Flow Music — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Introducing Diffusers.js: local image, video and music gene… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- How Churchill Downs prepared Paddock PRO for Derby scale on… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- GitHub Copilot now supports computer use in cloud sessions — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Copilot Automations: easier sharing and new tools — 원문 OK · 확인 사실 7 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- New ways to build and test with Copilot in the cloud — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- Simplify and manage Google Antigravity usage for Google Wor… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- What’s New for Game Developers: DirectX Shader Model 6.10 a… — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 STANDARD → **HOLD**
- A more helpful creative agent in Google Flow — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- What Should Companies Invest in When AI Models Keep Getting… — 원문 OK · 확인 사실 7 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- NVIDIA Kumo-Labs Tabular Language Prediction Model Brings T… — 원문 OK · 확인 사실 12 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- From pilot to production: What it takes to deploy AWS Quick… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- Pull request artifacts are now in public preview — 원문 OK · 확인 사실 6 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- GitHub Noodles is in technical preview — 원문 OK · 확인 사실 9 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- [CES Innovation Awards® 2027 Honoree] UFS 5.0: The Industry… — 원문 TIMEOUT · 확인 사실 0 · INSUFFICIENT · 깊이 - → **HOLD**
- Small model edits can remove AI refusal behavior, but a tra… — 원문 OK · 확인 사실 11 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**
- NVIDIA TensorRT LLM Delivers Fastest MLPerf v6.1 RL Trainin… — 원문 OK · 확인 사실 10 · SUFFICIENT_STANDARD · 깊이 SHORT → **HOLD**

**상한·다양성으로 빠진 후보 0건**
- 없음

**글 유형 감점 47건**: Meet Skydive (업계 이야기, EXCLUDE) · Building Robust and Domain-Adapted Tabu… (사용법, EXCLUDE) · Introducing support for new effects wit… (사용법, EXCLUDE) · Build human-in-the-loop multi-agent wor… (사용법, EXCLUDE) · re:Invent 2026 recap: control AI costs … (행사, EXCLUDE) · Tractable Fragments of Topological Temp… (논문, EXCLUDE) · Tractability of Multi-Scale Mereologica… (논문, EXCLUDE) · AI as Additional Intelligence: A Measur… (논문, EXCLUDE) · FormalEcon: A Multi-Agent System for Fo… (논문, EXCLUDE) · In-Context Skill Libraries (ICSL): A Fr… (논문, EXCLUDE) · Guidelines as Control Logic for Multimo… (논문, EXCLUDE) · WANDER: Bridging Human Workflow and Aut… (논문, EXCLUDE) …

**DEEP 판단**
- Muse Is Now Available in India: The World’s First Personal … → STANDARD (DEEP 아님: 중요도 4+, 배경 설명 필요, STANDARD로는 맥락 누락)
- 선제 대응 3년 차 - 네이버가 양자내성암호로 전환해 온 과정 → STANDARD (DEEP 아님: 중요도 4+, 사용자 영향, 근거 PASS)

**보류 이유 (380건)**: 언론 보도 290 · N-N-N DAILY에서 이미 추천함 63 · 근거는 있으나 우선순위 N < 발행 추천 기준 N 21 · 초안 QA FAIL: 근거에 없는 수치 'N' 2 · 근거 부족 2 · 초안 QA FAIL: 근거에 없는 날짜 'N년 N월' · 근거에 없는 지역 '미국' 1 · 우선순위 N 1

## 비용

원고 생성 gemini (gemini-3.1-flash-lite) · 호출 1/12 · 입력 2632 · 출력 649 토큰 · 예상 비용 $0.0000 / 상한 $0.5

<sub>실행 2026-12-16T09:48:28.110Z → 2026-12-16T09:50:50.985Z · 상세: run.json, candidates/*.json</sub>

## 편집 승인 대기 원고

| 상태 | 제목 | 사건일 | 공식 출처 | 초안 QA | 확인 필요 |
|---|---|---|---|---|---|
| ✅ 승인 대기 | 메타, 인도에서 개인용 AI 에이전트 '뮤즈' 출시 | 2026-12-16 | [Meta Newsroom](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) | PASS | 인도 외 지역의 출시 일정과 Android 버전의 구체적인 출시 날짜는 확인되지 않았습니다. · 뮤즈 서비스 이용에 따른 요금제나 비용 관련 정보는 확인되지 않았습니다. |
| ✏️ 수정·재검증 대기 | GitHub, VS Code Chat에 온디맨드 비밀 정보 스캔 기능 추가 | 2026-12-16 | [GitHub Changelog](https://blog.github.com/changelog/2026-12-15-on-demand-secret-scanning-expands-to-vs-code-chat/) | PASS | 확인 필요: rollout_uncertain · 한국 시장에서의 구체적인 지원 여부나 시점은 별도로 언급되지 않았습니다. |
| ✅ 승인 대기 | GitHub Copilot에서 Moonshot AI의 Kimi K3.1 Pro 이용 가능 | 2026-12-15 | [GitHub Changelog](https://blog.github.com/changelog/2026-12-15-kimi-k3-1-pro-is-now-available-in-github-copilot/) | PASS | 한국 내 정식 제공 여부와 구체적인 토큰당 단가 정보는 확인할 수 없습니다. |
| ✏️ 수정·재검증 대기 | GitHub Copilot 코드 리뷰, 'Adaptive' 등 5개 기능 정식 출시 및 할인 제공 | 2026-12-15 | [GitHub Changelog](https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/) | PASS | 확인 필요: numeric_claim, rollout_uncertain · 할인 적용 대상이 되는 특정 구독 요금제나 계정 유형에 대한 구체적인 정보는 근거에 없습니다. · 본 업데이트의 한국 지역 적용 여부 및 지원 언어 범위는 근거에 명시되어 있지 않습니다. |
| ✅ 승인 대기 | OpenAI, NGINX 취약점 실증 '동적 기이한 기계 프로그래밍' 공개 | 2026-12-15 | [OpenAI](https://openai.com/index/dynamic-weird-machine-programming) | PASS | 일반 사용자의 접근 권한 및 사용 가능 여부 · 서비스 제공 범위 및 구체적인 공개 일정 |

<details><summary>메타, 인도에서 개인용 AI 에이전트 '뮤즈' 출시 — 원고 펼치기</summary>

**핵심 요약** 메타가 인도에서 사용자를 대신해 업무를 수행하는 개인용 AI 에이전트 '뮤즈'를 공개했습니다. 사용자는 iOS와 왓츠앱을 통해 뮤즈를 이용할 수 있습니다.

**사실**
- 메타가 개인용 AI 에이전트 '뮤즈'를 인도 시장에 출시했습니다.
- 뮤즈는 질문에 답할 뿐 아니라 사용자를 대신해 작업을 수행할 수 있는 기능을 갖췄습니다.
- 뮤즈 출시와 함께 사용자의 개인화를 돕는 '스페이스' 기능도 인도에 도입되었습니다.
- 출시 시점에 Zomato, Blinkit, Swiggy, Instamart, Dineout, BookMyShow, District, MakeMyTrip, ixigo, Paytm Travel, Urban Company, Aditya Birla Lifestyle Brands 등 약 20곳의 브랜드 파트너와 협력합니다.

**왜 중요한가** 뮤즈는 단순한 정보 제공을 넘어 사용자를 대신해 실질적인 업무를 처리하도록 설계되었으며, 이를 통해 사용자가 중요한 일에 더 집중할 수 있도록 돕는 것을 목표로 합니다.

**그래서 나에게는** 사용자는 인도에서 iOS 기기와 왓츠앱을 통해 뮤즈를 활용해 일상적인 작업을 자동화하거나 개인화된 도움을 받을 수 있습니다.

**미확인** 인도 외 지역의 출시 일정과 Android 버전의 구체적인 출시 날짜는 확인되지 않았습니다. · 뮤즈 서비스 이용에 따른 요금제나 비용 관련 정보는 확인되지 않았습니다.

작성 gemini · gemini-3.1-flash-lite · 2026-12-16T09:50:50.707Z · 직접 사용하지 않음 (handsOn: false)

</details>

<details><summary>GitHub, VS Code Chat에 온디맨드 비밀 정보 스캔 기능 추가 — 원고 펼치기</summary>

**핵심 요약** GitHub가 VS Code Chat의 Copilot 세션에서 온디맨드 비밀 정보 스캔 기능을 제공하기 시작했습니다. 해당 기능은 2027년 1월 29일부터 기본값으로 설정될 예정입니다.

**사실**
- 온디맨드 비밀 정보 스캔 기능이 VS Code Chat의 Copilot 하네스 세션까지 확대되어 기존의 Copilot CLI, Copilot 앱, Copilot SDK 통합 환경과 함께 제공됩니다.
- VS Code 1.149 공개 프리미어 버전의 /security-review 명령어를 통해 비밀번호와 같이 형식을 식별하기 어려운 자격 증명을 탐지할 수 있습니다.
- 현재는 선택형(opt-in) 기능이나, 2027년 1월 29일부터는 온디맨드 보안 검토 시 기본으로 실행되는 정식 제공 버전으로 전환됩니다.
- 비밀 정보 스캔은 저장소 전체가 아닌 변경 사항만 검토하며, 관련 없는 채팅 요청에는 작동하지 않습니다.

**왜 중요한가** 개발자가 코드를 작성하거나 검토하는 과정에서 의도치 않게 노출될 수 있는 비밀 정보와 자격 증명을 실시간으로 탐지하여 보안 위협을 예방할 수 있습니다.

**그래서 나에게는** VS Code Chat 사용자는 별도의 과정 없이 보안 검토 기능을 활용해 자격 증명 유출을 방지할 수 있게 됩니다. 2027년 1월 29일 이후에는 자동으로 해당 기능이 적용됩니다.

**미확인** 한국 시장에서의 구체적인 지원 여부나 시점은 별도로 언급되지 않았습니다.

작성 gemini · gemini-3.1-flash-lite · 2026-12-16T04:47:13.904Z · 직접 사용하지 않음 (handsOn: false)

</details>

<details><summary>GitHub Copilot에서 Moonshot AI의 Kimi K3.1 Pro 이용 가능 — 원고 펼치기</summary>

**핵심 요약** GitHub Copilot이 다단계 코딩 작업에 특화된 Moonshot AI의 오픈 웨이트 모델 'Kimi K3.1 Pro'를 정식 출시했습니다. Fireworks AI를 통해 호스팅되며, 요금제별로 순차 제공됩니다.

**사실**
- Moonshot AI의 오픈 웨이트 모델인 Kimi K3.1 Pro가 GitHub Copilot에서 정식으로 제공됩니다.
- 해당 모델은 Fireworks AI를 통해 호스팅되며, GitHub Copilot 내에서 Moonshot AI의 토큰당 가격 체계에 따라 GitHub AI 크레딧으로 과금됩니다.
- Copilot Pro, Copilot Pro+, Copilot Max, Copilot Business, Copilot Enterprise 요금제 사용자를 대상으로 순차 출시됩니다.
- Copilot Business 및 Copilot Enterprise 요금제에서는 해당 모델이 기본적으로 비활성화되어 있으며, 관리자가 Copilot 정책 설정에서 직접 활성화해야 합니다.

**왜 중요한가** 다단계 코딩 작업에 최적화된 오픈 웨이트 모델이 도입되면서, 사용자는 작업 성격에 맞춰 더 다양한 모델을 선택해 코딩 환경에서 활용할 수 있게 되었습니다.

**그래서 나에게는** 기존에 Copilot Business와 Copilot Enterprise를 이용하던 팀은 관리자의 설정 변경 없이는 Kimi K3.1 Pro 모델을 사용할 수 없습니다.

**미확인** 한국 내 정식 제공 여부와 구체적인 토큰당 단가 정보는 확인할 수 없습니다.

작성 gemini · gemini-3.1-flash-lite · 2026-12-16T04:47:33.455Z · 직접 사용하지 않음 (handsOn: false)

</details>

<details><summary>GitHub Copilot 코드 리뷰, 'Adaptive' 등 5개 기능 정식 출시 및 할인 제공 — 원고 펼치기</summary>

**핵심 요약** GitHub Copilot 코드 리뷰의 Adaptive 및 Max 검토 수준과 Secret Protection AI 스캔을 포함한 5개 기능이 정식 출시되었습니다. 2026년 12월 31일까지 Adaptive 수준으로 자동 코드 리뷰를 실행하면 30% 할인 혜택을 받을 수 있습니다.

**사실**
- Adaptive 및 Max 검토 수준과 Secret Protection AI 스캔을 포함한 5개 기능이 정식 출시되었습니다.
- Adaptive 검토 수준은 풀 리퀘스트의 복잡도와 위험도를 고려해 Lite, Balanced, Max 중 적절한 수준을 자동으로 선택하여 리뷰를 수행합니다.
- 이전에 미리보기 상태에서 저장된 Max, Adaptive, 스캔 설정은 미리보기 기능이 꺼져 있던 조직에도 동일하게 적용됩니다.
- 2026년 12월 15일부터 12월 31일(태평양 표준시)까지 Adaptive 수준으로 자동 코드 리뷰를 설정하면 이용 비용의 30%가 할인됩니다.

**왜 중요한가** 자동화된 코드 리뷰에서 상황별로 검토 수준을 선택할 수 있는 기능을 정식으로 제공하여, 사용자에게 더욱 유연한 개발 환경을 지원합니다.

**그래서 나에게는** 사용자는 설정 변경을 통해 보안 검토 기능을 강화하고, 정식 출시된 Adaptive 옵션을 선택하여 할인 혜택과 함께 프로젝트별 맞춤형 코드 리뷰를 수행할 수 있습니다.

**미확인** 할인 적용 대상이 되는 특정 구독 요금제나 계정 유형에 대한 구체적인 정보는 근거에 없습니다. · 본 업데이트의 한국 지역 적용 여부 및 지원 언어 범위는 근거에 명시되어 있지 않습니다.

작성 gemini · gemini-3.1-flash-lite · 2026-12-15T16:03:01.183Z · 직접 사용하지 않음 (handsOn: false)

</details>

<details><summary>OpenAI, NGINX 취약점 실증 '동적 기이한 기계 프로그래밍' 공개 — 원고 펼치기</summary>

**핵심 요약** OpenAI가 GPT-6 Cyber 모델을 활용해 대상에 따라 페이로드를 실시간으로 변경하는 새로운 취약점 분석 기법을 발표했습니다.

**사실**
- OpenAI는 GPT-6 Cyber와 동적 기이한 기계 프로그래밍 기술을 활용해 NGINX HTTP/2 취약점을 평가했습니다.
- 기존의 고정된 익스플로잇 로직과 달리, GPT-6 Cyber가 직접 검사 대상과 해석 결과에 따라 다음 동작을 결정하는 방식으로 변경되었습니다.
- 실험 결과, 기존 방식의 익스플로잇이 실패하는 조건에서도 GPT-6 Cyber는 매번 코드 실행에 성공했습니다.

**왜 중요한가** 기존 취약점 분석은 실시간으로 변화하는 서버 환경에 대응하기 어려웠으나, AI가 실시간으로 메모리 상태를 파악해 익스플로잇을 조정함으로써 분석의 신뢰성을 높일 수 있음을 시사합니다.

**그래서 나에게는** 공격자가 모든 설정 환경에 대응하는 단일 익스플로잇을 미리 생성할 필요 없이, 대상 환경에 맞춰 실시간으로 공격 기법을 최적화할 수 있게 되었습니다.

**미확인** 일반 사용자의 접근 권한 및 사용 가능 여부 · 서비스 제공 범위 및 구체적인 공개 일정

작성 gemini · gemini-3.1-flash-lite · 2026-12-16T04:47:51.702Z · 직접 사용하지 않음 (handsOn: false)

</details>

> PR을 승인·병합해도 사이트에 공개되지 않습니다. 발행은 Actions → **AI마중 기사 발행** (production-publish 승인) 에서만:
> drafts_ref `automation/daily-2026-12-16` · drafts_path `site/ingest/daily/2026-12-16/drafts/editorial-drafts.json` · (일부만) only=slug,slug
