# 기사 날짜 정정 기록 (2026-12-06)

원문 페이지 게시일과 사이트 발표일을 전수 비교한 결과(`scripts/qa/audit-source-dates.mjs`)로 정정했습니다.

- 원인: 시각 없는 원문 날짜(예: claude.com의 `2026-03-13`)를 수집한 컴퓨터의 시간대(한국)로 읽어 UTC로 바꾸면서 하루 앞당겨짐 → `isoDate` 수정
- OpenAI 199건: 자동 검수가 관련 글 날짜를 읽어 불일치로 나왔으나, 원문 8건을 직접 확인한 결과 모두 사이트 날짜와 일치 (정정 없음)
- 본문에 날짜를 쓴 16건은 "N월 D일 Anthropic이 …" 문장도 함께 정정

| 기사 | 이전 | 정정 | 원문 |
|---|---|---|---|
| anthropic-security-ai-accelerated-offense | 2026-04-09 | 2026-04-10 | https://claude.com/blog/preparing-your-security-program-for-ai-accelerated-offense |
| bain-claude-global-premier-partner | 2026-08-24 | 2026-08-25 | https://claude.com/blog/bain-company-joins-the-claude-partner-network-as-a-global-premier-partner |
| claude-1m-context-ga | 2026-03-12 | 2026-03-13 | https://claude.com/blog/1m-context-ga |
| claude-advisor-strategy-opus-sonnet | 2026-04-08 | 2026-04-09 | https://claude.com/blog/the-advisor-strategy |
| claude-api-skill-coderabbit-jetbrains-warp | 2026-04-28 | 2026-04-29 | https://claude.com/blog/claude-api-skill |
| claude-apple-foundation-models-swift | 2026-06-07 | 2026-06-08 | https://claude.com/blog/claude-for-foundation-models |
| claude-apps-gateway-bedrock-gcp | 2026-06-28 | 2026-06-29 | https://claude.com/blog/introducing-the-claude-apps-gateway |
| claude-code-agent-view | 2026-05-10 | 2026-05-11 | https://claude.com/blog/agent-view-in-claude-code |
| claude-code-auto-mode-default | 2026-08-06 | 2026-08-07 | https://claude.com/blog/auto-mode-default-in-claude-code |
| claude-code-cowork-government | 2026-07-06 | 2026-07-07 | https://claude.com/blog/bringing-claude-code-and-claude-cowork-to-government |
| claude-code-dynamic-workflows | 2026-05-27 | 2026-05-28 | https://claude.com/blog/introducing-dynamic-workflows-in-claude-code |
| claude-code-review-agents | 2026-03-08 | 2026-03-09 | https://claude.com/blog/code-review |
| claude-code-routines | 2026-04-13 | 2026-04-14 | https://claude.com/blog/introducing-routines-in-claude-code |
| claude-computer-use-dispatch | 2026-03-22 | 2026-03-23 | https://claude.com/blog/dispatch-and-computer-use |
| claude-computer-use-skills-files-api-ga | 2026-08-19 | 2026-08-20 | https://claude.com/blog/computer-use-skills-api-files-api |
| claude-cowork-and-chat-merged | 2026-09-15 | 2026-09-16 | https://claude.com/blog/cowork-is-now-claude |
| claude-cowork-built-in-browser | 2026-08-25 | 2026-08-26 | https://claude.com/blog/cowork-built-in-browser |
| claude-cowork-ga-all-paid-plans | 2026-04-08 | 2026-04-09 | https://claude.com/blog/cowork-for-enterprise |
| claude-cowork-plugins-enterprise | 2026-02-23 | 2026-02-24 | https://claude.com/blog/cowork-plugins-across-enterprise |
| claude-cowork-web-mobile | 2026-07-06 | 2026-07-07 | https://claude.com/blog/cowork-web-mobile |
| claude-design-on-brand-daily-work | 2026-06-16 | 2026-06-17 | https://claude.com/blog/claude-design-stays-on-brand-for-daily-work |
| claude-enterprise-analytics-cost-controls | 2026-07-01 | 2026-07-02 | https://claude.com/blog/giving-admins-more-visibility-and-control-over-claude-usage-and-spend |
| claude-enterprise-inference-hooks-dlp | 2026-08-04 | 2026-08-05 | https://claude.com/blog/claude-enterprise-inference-hooks |
| claude-enterprise-self-serve | 2026-02-11 | 2026-02-12 | https://claude.com/blog/self-serve-enterprise |
| claude-excel-powerpoint-shared-context | 2026-03-10 | 2026-03-11 | https://claude.com/blog/claude-excel-powerpoint-updates |
| claude-for-legal-industry | 2026-05-11 | 2026-05-12 | https://claude.com/blog/claude-for-the-legal-industry |
| claude-in-chrome-ga | 2026-08-25 | 2026-08-26 | https://claude.com/blog/claude-in-chrome-generally-available |
| claude-interactive-visuals-inline | 2026-03-11 | 2026-03-12 | https://claude.com/blog/claude-builds-visuals |
| claude-managed-agents | 2026-04-07 | 2026-04-08 | https://claude.com/blog/claude-managed-agents |
| claude-managed-agents-dreaming-outcomes | 2026-05-18 | 2026-05-19 | https://claude.com/blog/new-in-claude-managed-agents |
| claude-marketplace | 2026-09-22 | 2026-09-23 | https://claude.com/blog/claude-marketplace |
| claude-mcp-apps-interactive-connectors | 2026-01-25 | 2026-01-26 | https://claude.com/blog/interactive-tools-in-claude |
| claude-memory-everywhere | 2026-08-24 | 2026-08-25 | https://claude.com/blog/claudes-memory-works-everywhere-and-you-decide-whats-in-it |
| claude-mythos-5-cyber-defenders | 2026-08-20 | 2026-08-21 | https://claude.com/blog/bringing-claude-mythos-5-to-more-defenders |
| claude-office-ga-outlook-beta | 2026-05-06 | 2026-05-07 | https://claude.com/blog/collaborate-with-claude-across-excel-powerpoint-word-and-outlook |
| claude-opus-5-5 | 2026-09-22 | 2026-09-24 | https://claude.com/blog/claude-opus-5-5-built-for-coding-sessions-that-use-more-context |
| claude-platform-on-aws-ga | 2026-05-10 | 2026-05-11 | https://claude.com/blog/claude-platform-on-aws |
| claude-platform-workload-identity-federation | 2026-06-16 | 2026-06-17 | https://claude.com/blog/workload-identity-federation |
| claude-projects-redesigned | 2026-09-16 | 2026-09-17 | https://claude.com/blog/projects-redesigned |
| claude-security-compliance-integrations | 2026-05-20 | 2026-05-21 | https://claude.com/blog/compliance-api-security-partners |
| claude-security-public-beta | 2026-04-29 | 2026-04-30 | https://claude.com/blog/claude-security-public-beta |
| claude-voice-mode-opus-tools | 2026-07-22 | 2026-07-23 | https://claude.com/blog/think-through-hard-problems-in-voice-mode |
| claude-web-search-dynamic-filtering | 2026-02-16 | 2026-02-17 | https://claude.com/blog/improved-web-search-with-dynamic-filtering |
| mcp-2026-07-28-spec | 2026-07-27 | 2026-07-28 | https://claude.com/blog/bringing-mcp-2026-07-28-to-claude |
| nvidia-open-agent-safety-platform-anthropic | 2026-09-27 | 2026-09-28 | https://claude.com/blog/giving-companies-more-control-over-their-ai-agents-with-nvidia |
| pegasus-1-5-twelvelabs-available-amazon-bedrock | 2026-10-09 | 2026-10-19 | https://aws.amazon.com/blogs/machine-learning/pegasus-1-5-from-twelvelabs-is-now-available-in-amazon-bedrock/ |
| project-genie-street-view | 2026-05-17 | 2026-05-19 | https://deepmind.google/blog/simulate-real-world-places-with-project-genie-and-street-view/ |

## 본문 날짜 수동 확인 필요 (정정하지 않음)

- `claude-opus-5-5`: 발표일은 원문 게시일(9/24)로 정정. 본문 "9월 22일 나왔고(같은 날 GitHub Copilot 추가)"는 다른 출처의 출시일일 수 있어 그대로 둠
- `nvidia-open-agent-safety-platform-anthropic`: 발표일은 원문 게시일(9/28)로 정정. 본문 "9월 27일 엔비디아가 …"는 엔비디아 발표일일 수 있어 그대로 둠
- `pegasus-1-5-twelvelabs-available-amazon-bedrock`: 발표일을 AWS 원문 게시일(10/19)로 정정. 본문은 이미 "10월 9일 처음 알렸고, 10월 19일 사용 방법…"으로 두 날짜를 구분해 둠

## 추가 정정: Google DeepMind 12건 (페이지 데이터의 게시일로 확인, 3건은 원문 화면 표기도 직접 확인)

| 기사 | 이전 | 정정 | 원문 |
|---|---|---|---|
| alphaevolve-impact-across-fields | 2026-05-06 | 2026-05-07 | https://deepmind.google/blog/alphaevolve-impact/ |
| alphago-10-years | 2026-03-09 | 2026-03-10 | https://deepmind.google/blog/10-years-of-alphago/ |
| deepmind-ai-mouse-pointer | 2026-03-29 | 2026-05-12 | https://deepmind.google/blog/ai-pointer/ |
| deepmind-co-scientist | 2026-05-12 | 2026-05-19 | https://deepmind.google/blog/co-scientist-a-multi-agent-ai-partner-to-accelerate-research/ |
| deepmind-d4rt-4d-reconstruction | 2026-01-16 | 2026-01-22 | https://deepmind.google/blog/d4rt-teaching-ai-to-see-the-world-in-four-dimensions/ |
| deepmind-decoupled-diloco | 2026-04-22 | 2026-04-23 | https://deepmind.google/blog/decoupled-diloco/ |
| deepmind-harmful-manipulation-research | 2026-03-25 | 2026-03-26 | https://deepmind.google/blog/protecting-people-from-harmful-manipulation/ |
| deepmind-multi-agent-safety-10m | 2026-06-10 | 2026-06-11 | https://deepmind.google/blog/investing-in-multi-agent-ai-safety-research/ |
| deepmind-singapore-national-partnership | 2026-05-16 | 2026-05-20 | https://deepmind.google/blog/strengthening-singapores-ai-future-a-new-national-partnership/ |
| gemini-robotics-2 | 2026-07-28 | 2026-07-30 | https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/ |
| gemini-robotics-er-1-6 | 2026-04-13 | 2026-04-14 | https://deepmind.google/blog/gemini-robotics-er-1-6/ |
| google-atl-saathi-india | 2026-07-13 | 2026-07-14 | https://deepmind.google/blog/empowering-indias-next-generation-of-innovators-with-atl-saathi/ |

- `deepmind-co-scientist`: 발표일은 원문 게시일(5/19)로 정정. 본문 "5월 12일 … Nature에 발표"는 논문 게재일일 수 있어 그대로 둠 (수동 확인 필요)

## 자동 검수로 확인하지 못한 기사

- OpenAI 191건: 페이지에 게시일 데이터가 없어 자동 대조 불가. 원문 8건을 직접 확인한 결과 모두 사이트 날짜와 일치
- Samsung Newsroom 30건(응답 시간 초과), Google Workspace Updates 16건·xAI 문서 11건(게시일 표기 없음) 등 66건: 자동 확인 불가
