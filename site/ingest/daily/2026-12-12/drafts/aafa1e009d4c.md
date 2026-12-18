# 구글 드라이브에서 HTML 파일 미리보기 지원

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ✅ **PASS** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `aafa1e009d4c`

**핵심 요약** 구글 드라이브 웹상에서 HTML 파일을 코드 형태가 아닌 렌더링된 대화형 화면으로 직접 미리 볼 수 있게 되었습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- 구글 드라이브에서 HTML(.html) 파일을 직접 미리 볼 수 있는 기능이 추가되었습니다. `E0,E4`
- 기존에는 원시 코드 형태로 표시되던 HTML 파일이 이제 웹 드라이브 미리보기 창에서 렌더링된 대화형 버전으로 표시됩니다. `E5`
- HTML 파일은 안전하게 격리된 환경에서 미리보기로 표시되며, 드라이브의 기존 공유 및 접근 제어 설정을 그대로 적용받습니다. `E7,E8`
- 해당 기능은 모든 구글 워크스페이스 고객과 개인용 구글 계정 사용자에게 제공됩니다. `E10`

**왜 중요한가** (AI마중의 해석)
제미나이와 같은 AI 도구 사용이 늘어남에 따라 데이터, 프레젠테이션, 논리 구조가 하나의 파일에 포함된 대화형 대시보드나 프로토타입 같은 자체 포함형 HTML 파일의 활용도가 높아졌기 때문입니다. `E6`

사용자는 HTML 파일을 내려받지 않고도 드라이브 내에서 AI가 생성한 결과물을 직접 열람하고, 공유하거나 의견을 나누는 작업을 효율적으로 수행할 수 있습니다. `E7,E9`

**독자가 확인할 사항**
- 구글 워크스페이스 고객 및 개인용 구글 계정 사용자는 별도의 설정 없이 드라이브에서 HTML 파일을 열어 바로 미리보기를 확인할 수 있습니다. `E9,E10`

**아직 확인되지 않은 부분**
- 해당 기능의 구체적인 한국 지역 제공 여부는 근거에 명시되어 있지 않습니다.

**출처 및 확인 범위**
- 원문: [Google Workspace Updates — Preview HTML files natively in Google Drive](https://workspaceupdates.googleblog.com/2026/12/preview-html-files-natively-in-google-drive.html) · 발표 2026-12-10
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-12 03:17 UTC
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
- `E0` (feed) We’re introducing the ability to preview HTML (.html) files directly in Google Drive. Instead of a wall of raw code, you can now view a fully rendered, interactive version of HTML files right in the Drive file previewer on the web. With the rise of AI tools like Gemini, users are increasingly creati
- `E1` (body) Google Workspace Updates: Preview HTML files natively in Google Drive
- `E2` (body) This official feed from the Google Workspace team provides essential information about new features and improvements for Google Workspace customers.
- `E3` (body) Preview HTML files natively in Google Drive
- `E4` (body) We’re introducing the ability to preview HTML (.html) files directly in Google Drive.
- `E5` (body) Instead of a wall of raw code, you can now view a fully rendered, interactive version of HTML files right in the Drive file previewer on the web.
- `E6` (body) With the rise of AI tools like Gemini, users are increasingly creating self-contained HTML files, such as interactive dashboards, reports, and prototypes, that bundle data, presentation, and logic into a single file.
- `E7` (body) Now, when you open an HTML file in Drive, you can easily view, share, and comment on AI-generated artifacts, all while keeping it protected by Drive’s existing sharing and access controls.
- `E8` (body) HTML files are displayed in a secure, isolated preview.
- `E9` (body) Simply open an HTML file in Drive to preview it.
- `E10` (body) Available to all Google Workspace customers and users with personal Google accounts
- `E11` (body) On the “What’s new in Google Workspace?” Help Center page, learn about new products and features launching in Google Workspace, including smaller changes that haven’t been announced on the Google Workspace Updates blog.
- `E12` (body) Discover how a diverse range of organizations, from small businesses and nimble startups to globally recognized Fortune 500 corporations, leverage the collaborative power of Google Workspace.

### 생성 정보
- gemini · 모델 gemini-3.1-flash-lite · 프롬프트 draft-v4
- 토큰 입력 2569 · 출력 641 · 예상 비용 $0.0000 · 생성 2026-12-12T03:18:22.250Z
- 승인: 편집자가 확인 후 `npm run daily:approve`
