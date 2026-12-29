# AWS, Amazon Bedrock Managed Agents for OpenAI 프리뷰 공개

> 🤖 **AI 초안 — 편집자 검토 전, 발행 승인 아님.** 자동 QA ✅ **PASS** · 유형 STANDARD (근거 기준 최대 STANDARD) · 후보 `eb2ba05f71bc`

**핵심 요약** AWS가 OpenAI 모델을 활용한 상태 유지 에이전트를 구축 및 실행할 수 있는 'Amazon Bedrock Managed Agents for OpenAI'를 프리뷰로 출시했습니다.

**무엇이 달라졌나** (공식 발표로 확인된 사실)
- AWS는 OpenAI의 Codex 에이전트 루프를 Amazon Bedrock의 관리형 기능으로 실행하는 Amazon Bedrock Managed Agents for OpenAI를 프리뷰로 발표했습니다. `E0,E1,E6`
- 이 서비스는 OpenAI의 에이전트 API를 따르므로 기존에 OpenAI 방식으로 에이전트를 개발하던 팀이 동일한 패턴을 적용할 수 있습니다. `E5`
- 사용자는 Amazon Bedrock에서 추론과 세션 상태를 유지하면서, 도구 실행은 직접 제어하는 컴퓨팅 환경에서 관리할 수 있습니다. `E0`

**왜 중요한가** (AI마중의 해석)
OpenAI의 Codex 에이전트 루프를 AWS가 직접 관리형 서비스로 제공함으로써, 개발자는 자체 에이전트 개발 과정에서 인프라 구성보다 에이전트 고유 기능 구현에 더 집중할 수 있게 되었습니다. `E0,E11`

기존 OpenAI 에이전트 개발 패턴을 유지하면서 Amazon Bedrock 환경으로 확장하여 서비스 구축이 가능해졌으며, Python 3.12 이상과 AWS CLI 버전 2 등이 필요합니다. `E5,E8`

**독자가 확인할 사항**
- 개발 환경에는 Python 3.12 이상, AWS CLI 버전 2, 그리고 openai[bedrock]와 boto3 패키지가 필요합니다. `E8`
- 세션 생성 및 메시지 제출은 리전별 Amazon Bedrock 엔드포인트(bedrock.<region>.amazonaws.com/openai/v1)를 통해 요청할 수 있습니다. `E7`
- Amazon Bedrock 및 Amazon Bedrock AgentCore 가격 페이지에서 관련 비용을 확인할 수 있습니다. `E10`

**아직 확인되지 않은 부분**
- 서비스가 제공되는 구체적인 리전 정보
- 한국 내 정식 출시 여부
- 구체적인 요금 체계

**출처 및 확인 범위**
- 원문: [AWS Machine Learning Blog — Introducing Amazon Bedrock Managed Agents for OpenAI (preview)](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/) · 발표 2026-12-28
- 확인 범위: 원문 OK · 근거 문장 13개(원문 발췌 12) · 확인 2026-12-28 20:47 UTC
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
- `E0` (feed) Amazon Bedrock Managed Agents for OpenAI (BMA) runs OpenAI's Codex agent loop as a managed capability on Amazon Bedrock, so you can build and run stateful, long-running agents while keeping inference and session state on Amazon Bedrock and tool execution on compute you control. Learn what an agent i
- `E1` (body) Introducing Amazon Bedrock Managed Agents for OpenAI (preview) | Artificial Intelligence
- `E2` (body) Introducing Amazon Bedrock Managed Agents for OpenAI (preview)
- `E3` (body) With Amazon Bedrock Managed Agents for OpenAI (BMA), you can build and run stateful, long-running agents with OpenAI models.
- `E4` (body) BMA provides that loop as a managed offering, running OpenAI’s Codex harness on Amazon Bedrock.
- `E5` (body) The API follows OpenAI’s Agents API, so teams that already build with OpenAI can bring their existing patterns.
- `E6` (body) BMA runs the Codex harness, the agent loop behind OpenAI’s Codex products, as a managed capability on Amazon Bedrock.
- `E7` (body) Your application signs a request to the regional Amazon Bedrock endpoint ( bedrock. .amazonaws.com/openai/v1 ) to create a session or submit a message.
- `E8` (body) Python 3.12 or later, the AWS Command Line Interface (AWS CLI) version 2, and the openai[bedrock] and boto3 packages.
- `E9` (body) To build one, see Get started with Amazon Bedrock Managed Agents on AgentCore runtime .
- `E10` (body) See Amazon Bedrock pricing and Amazon Bedrock AgentCore pricing .
- `E11` (body) With Amazon Bedrock Managed Agents for OpenAI, you can focus on what makes your agent yours.
- `E12` (body) To continue building, and for more details, see the Amazon Bedrock Managed Agents for OpenAI documentation and the sample repository .

### 생성 정보
- gemini · 모델 gemini-3.1-flash-lite · 프롬프트 draft-v4 · 이전 생성 재사용(추가 호출 없음)
- 토큰 입력 2567 · 출력 719 · 예상 비용 $0.0000 · 생성 2026-12-28T20:47:39.863Z
- 승인: 편집자가 확인 후 `npm run daily:approve`
