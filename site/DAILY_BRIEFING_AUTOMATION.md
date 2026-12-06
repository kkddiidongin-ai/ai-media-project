# AI마중 매일 자동 발행 · 데일리 브리핑 메일 (2026-12)

2026-12-06 운영자 결정: **완전 자동 발행 · 평일 아침 메일 자동 발송 · 홈을 데일리 브리핑으로**.

## 흐름

```
매일 07:07·19:07 KST (예약, 실제로는 1~3시간 늦을 수 있음)
  AI마중 DAILY ── 수집 → 중복 판정 → 선정 → 근거 확인 → Gemini 무료 원고 → 자동 QA
        │
        └─ PUBLISHABLE 원고가 있으면 ─▶ AI마중 기사 발행 (mode=auto) ─▶ master 커밋 ─▶ Vercel Production 배포 ─▶ 운영 URL 확인

평일 08:37 KST (예약)
  AI마중 데일리 브리핑 메일 ── 최근 3일 안의 아직 안 보낸 최신 호 1개 → 구독자에게 발송 (하루 1통)
```

## 켜는 스위치 (GitHub → Settings → Secrets and variables → Actions → Variables)

| 변수 | 값 | 하는 일 |
|---|---|---|
| `DAILY_AUTOMATION_ENABLED` | `true` | DAILY 실행 (이미 켜져 있음) |
| `DAILY_FREE_DRAFT_ENABLED` | `true` | 예약 실행에서도 Gemini 무료 원고 생성 |
| `DAILY_GEMINI_FREE_TIER_CONFIRMED` | `true` | Gemini 무료 등급 확인 표시 (없으면 코드가 호출을 막음) |
| `DAILY_GEMINI_BILLING_TIER` | `free` | 결제 등급 확인 값 |
| `AUTO_PUBLISH_ENABLED` | `true` | DAILY가 발행 workflow를 자동 호출 |
| `AUTO_PUBLISH_AI_DRAFTS` | `true` | **Gemini가 쓴 원고도 자동 발행** (자동 QA 통과분만). 끄면 사람 승인 방식으로 돌아감 |
| `AUTO_PUBLISH_MAX_AGE_DAYS` | (기본 5) | 원문 발표일이 오늘로부터 이 일수 이내인 원고만 자동 발행 (원고 생성은 4일 이내). 기사는 원문 발표일 날짜로 실림 |
| `AUTO_DEPLOY_ENABLED` | `true` | 자동 발행 후 배포까지 |
| `VERCEL_DEPLOY_ENABLED` | `true` | 배포 단계 실제 실행 |
| `NEWSLETTER_DAILY_AUTO_ENABLED` | `true` | 평일 아침 메일 자동 발송 |
| `NEWSLETTER_REPLY_TO` | 실제 받은편지함 주소 | 없으면 메일을 보내지 않음 |
| `NEWSLETTER_DAILY_MAX_RECIPIENTS` | (선택, 기본 1000) | 저장된 연락처 한도. Resend 무료 요금제는 단체 발송 연락처 1,000명까지 무제한 (하루 100통 제한은 개별 발송에만) |

Secret: `GEMINI_API_KEY`(저장소), `VERCEL_TOKEN`·`VERCEL_ORG_ID`·`VERCEL_PROJECT_ID`(`production-publish` Environment), `RESEND_API_KEY`·`RESEND_AUDIENCE_ID`(`newsletter-send` Environment).

**Environment 승인 해제:** `production-publish`와 `newsletter-send` Environment에 Required reviewers가 걸려 있으면 매번 사람이 승인해야 진행된다. 완전 자동으로 하려면 해제한다.

## 끄는 방법 (문제가 생겼을 때)

- 자동 발행만 멈춤: `AUTO_PUBLISH_AI_DRAFTS` 삭제 → Gemini 원고는 PR로만 올라옴 (예전 방식)
- 메일만 멈춤: `NEWSLETTER_DAILY_AUTO_ENABLED` 삭제
- 전부 멈춤: `DAILY_AUTOMATION_ENABLED` 삭제

## 안전장치 (그대로 유지)

- 자동 QA에서 `PUBLISHABLE`인 원고만 발행 (근거 부족·숫자 불일치·확인 필요 항목이 있으면 `REVIEW`로 남고 PR에서 사람이 판단)
- Gemini 무료 등급만, 하루 24회 예산(실행당 원고 12건), 유료 API 호출 없음
- 자동 발행은 점검 PASS 원고와, 사유가 분량·맥락 권고뿐인 REVIEW 원고만 (숫자·근거·사실 수·제목 반복 문제는 제외, 한 단어 slug 제외)
- 글꼴 내려받기 실패로 빌드가 멈추면 30초 뒤 최대 2번 다시 빌드
- 2026-12-06부터 발행한 기사는 발행일 기준 호로 묶음 (이전 호 주소는 그대로)
- 같은 호 중복 발송 없음, 하루 1통, 3일 넘은 호는 보내지 않음, 수신거부 링크 없는 메일은 보내지 않음
