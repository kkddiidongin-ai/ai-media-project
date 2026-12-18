# GitHub, 모바일용 GitHub Copilot 정책 분리 발표

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ✅ **PASS** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `dbcf50ad338d`

**핵심 요약** GitHub가 엔터프라이즈 환경에서 GitHub Copilot의 모바일 앱 사용 여부를 별도로 설정할 수 있는 기능을 정식 출시했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 엔터프라이즈 설정에서 GitHub Mobile의 GitHub Copilot 사용 여부를 개별적으로 제어할 수 있는 정책이 정식 출시되었습니다. `E0,E4`
- 이전에는 클라우드 정책이 GitHub.com과 GitHub Mobile의 접근 권한을 동시에 관리했으나, 이제 모바일 전용 설정이 별도로 분리되었습니다. `E5,E6`
- 관리자는 GitHub.com에서의 GitHub Copilot 기능을 유지하면서 모바일 앱에서만 기능을 끄는 것이 가능해졌습니다. `E6`

**왜 중요한가** (AI마중의 해석)
조직 내 보안 및 정책 관리 효율성을 높이기 위해 환경별로 AI 기능을 세밀하게 통제할 수 있도록 개선된 것으로 풀이됩니다. `E4,E6`

Copilot Business 또는 Copilot Enterprise를 관리하는 사용자는 엔터프라이즈 AI 제어 설정에서 모바일 전용 정책을 확인해 운영 환경에 적용할 수 있습니다. `E7`

**독자가 확인할 사항**
- 해당 기능은 Copilot Business 또는 Copilot Enterprise 관리자를 대상으로 제공되며, 엔터프라이즈 내 AI 제어 메뉴를 통해 확인 가능합니다. `E7,E8`

**아직 확인되지 않은 부분**
- 한국 내 서비스 적용 범위 및 시점은 근거에 명시되지 않았습니다.

**출처 및 확인 범위**
- 원문: [GitHub Changelog — Separate policy for Copilot in GitHub Mobile](https://blog.github.com/changelog/2026-12-18-standalone-policy-for-copilot-in-github-mobile-ga/) · 발표 2026-12-18
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-18 16:14 UTC
- 직접 사용 여부: AI마중은 이 기능을 직접 써 보지 않았습니다 (공식 발표 기준)

---

## 자동 QA: ✅ PASS

| 항목 | 결과 | 내용 |
|---|---|---|
| FACT | ✅ PASS | - |
| EVIDENCE | ✅ PASS | - |
| EDITORIAL | ✅ PASS | - |
| STRUCTURE | ✅ PASS | - |
| DUPLICATE | ✅ PASS | - |
| SAFETY | ✅ PASS | - |

### 수정 필요 사항
- 자동 점검에서 찾은 항목 없음 — 그래도 사람이 원문과 대조해 확인

### 근거 장부
- `E0` (feed) You can now control whether your teams can use GitHub Copilot in GitHub Mobile from an enterprise setting. The policy is generally available. The post Separate policy for Copilot in GitHub Mobile appeared first on The GitHub Blog .
- `E1` (body) Separate policy for Copilot in GitHub Mobile - GitHub Changelog • • • • • • • • • • • • • Back to changelog
- `E2` (body) Improvement December 18, 2026 • 1 minute read
- `E3` (body) Separate policy for Copilot in GitHub Mobile
- `E4` (body) You can now control whether your teams can use GitHub Copilot in GitHub Mobile from an enterprise setting.
- `E5` (body) Previously, the Copilot in the cloud policy governed access on GitHub.com and in GitHub Mobile together.
- `E6` (body) The mobile setting now sits under that broader policy, so you can turn off Copilot in the mobile app while keeping it available on GitHub.com.
- `E7` (body) If you manage Copilot Business or Copilot Enterprise, review the mobile setting in your enterprise's AI controls .
- `E8` (body) Follow the steps to find the Copilot in the cloud policy .
- `E9` (body) GitHub Copilot app versions now available in the usage metrics API
- `E10` (body) GitHub Copilot is now generally available in Xcode
- `E11` (body) GitHub Copilot models deprecated on December 14, 2026
- `E12` (body) Kimi K3.1 Pro is now available in GitHub Copilot

### 생성 정보
- gemini · 모델 gemini-3.1-flash-lite · 프롬프트 draft-v4
- 토큰 입력 2485 · 출력 563 · 예상 비용 $0.0000 · 생성 2026-12-18T16:14:40.891Z
- 승인: 편집자가 확인 후 `npm run daily:approve`
