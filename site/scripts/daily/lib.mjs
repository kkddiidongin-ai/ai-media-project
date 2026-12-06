/**
 * AI마중 DAILY 자동 편집 파이프라인 (Phase 7.1) — 공통 로직
 *
 * 수집 → 중복 판정 → 편집 점수·판정 → 근거 수집 → 원고 생성 → 검증 → 승인 대기열 → 보고서
 * 자동으로 content/에 발행하지 않는다. 승인(daily:approve)은 사람이 명시적으로 실행한다.
 *
 * 원칙: AI, 해본 만큼만 말합니다.
 *  - 수집한 공식 자료(피드 설명·원문 본문 일부)만 근거로 쓴다. 근거가 부족하면 HOLD.
 *  - 원문 HTML 전문을 저장하지 않는다. 근거 문장(짧은 발췌)만 승인 검토용으로 남긴다.
 *  - 실패한 수집을 성공처럼 처리하지 않는다 (source 상태를 그대로 보고).
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { collectors } from "../ingest/collectors.mjs";
import {
  CATEGORIES,
  ROOT,
  bodyText,
  canonicalUrl,
  candidateId,
  isAiRelevant,
  isoDate,
  loadAllCandidates,
  politeFetch,
  readJson,
  robotsAllowed,
  stripHtml,
} from "../ingest/lib.mjs";

// ---------- 설정 · 비용 상한 ----------

/**
 * 기본값. 환경변수로 바꿀 수 있지만 HARD_CAPS를 넘길 수는 없다.
 * Phase 7.2: 기사 '건수' 상한은 없앴다. 아래 값은 한 실행에서 처리하는 '배치 크기'(요청 수·시간 보호)이며,
 * 배치를 넘는 항목은 버리지 않고 처리 대기열(queue)로 넘겨 다음 실행에서 이어서 처리한다.
 */
export const DEFAULTS = {
  windowDays: 3, // 기준일 포함 최근 4일(72시간 이상)을 다시 본다 — 늦게 올라온 발표·피드 지연 대비
  maxItemsPerSource: 60, // 소스당 한 실행에서 새로 여는 글 페이지 수(배치). 남은 주소는 다음 실행으로 이월
  maxPublishPerDay: 0, // 0 = 발행 추천 총량 상한 없음 (Phase 7.2). 양수로 주면 예전처럼 상한 + 회사 다양성 규칙
  maxEvidenceFetches: 40, // 한 실행의 근거 확인 배치. 남은 후보는 대기열로 이월 (버리지 않음)
  draftMaxAgeDays: 4, // 자동 원고는 원문 발표일이 실행일로부터 4일 이내인 후보만. 2일은 출처 게시 지연·주말 때문에 새 기사가 0건이 되어 4일로 (2026-12-07). 발행 게이트는 하루 여유를 둔 5일
  maxLlmCalls: 12, // 한 실행의 원고 생성 배치 (2026-12-06: 6 → 12, 하루 2회 실행 = 최대 24건). 남은 추천은 '작성 대기'로 이월
  timeBudgetMs: 20 * 60_000, // 한 실행의 처리 시간 예산. 넘으면 남은 작업을 대기열에 두고 멈춘다 (Actions 시간 제한 대비)
  maxOutputTokens: 3000, // 사고(thinking) 토큰도 여기에 포함된다
  llmTimeoutMs: 60_000,
  llmRetries: 1, // 실패 시 다시 시도 횟수 (총 시도 = 1 + retries)
  maxCostUsd: 0.5, // 하루 LLM 예상 비용 상한 (USD) — 호출 전 최악 비용으로 확인
};
export const HARD_CAPS = { maxPublishPerDay: 1000, maxLlmCalls: 200, maxOutputTokens: 4000, llmRetries: 2, maxEvidenceFetches: 200, maxItemsPerSource: 200, maxCostUsd: 3 };

/**
 * 실행 모드 (DAILY_MODE)
 *   shadow  (기본) 수집·중복·선정·근거·보고서까지만. LLM을 부르지 않는다
 *   draft   검증된 PUBLISH 후보에 AI 초안 + 초안 QA. 명시적으로 draft라고 적은 수동 실행에서만
 *   publish Phase 7.2 전까지 사용 금지 — 아무것도 하지 않고 멈춘다
 * 값이 없거나 모르는 값이면 shadow (환경변수 누락으로 draft가 켜지지 않게).
 * GitHub Actions에서는 수동 실행(workflow_dispatch)일 때만 draft를 허용한다 (예약 실행은 언제나 shadow).
 */
export function resolveMode(env = process.env) {
  const raw = String(env.DAILY_MODE ?? "").trim().toLowerCase();
  if (raw === "publish") return { mode: null, error: "publish 모드는 Phase 7.2 전까지 사용할 수 없습니다 — 실행하지 않음" };
  if (raw === "draft") {
    const ev = String(env.GITHUB_EVENT_NAME ?? "").trim();
    const freeDraft = String(env.DAILY_LLM_PROVIDER ?? "").trim().toLowerCase() === "gemini" && String(env.DAILY_GEMINI_FREE_TIER_CONFIRMED ?? "").trim() === "true";
    if (ev === "schedule" && freeDraft) return { mode: "draft" }; // Phase 7.2: 무료 등급 생성만 예약 실행에서 허용
    if (ev === "schedule") return { mode: "shadow", warning: "예약 실행에서는 draft를 쓰지 않음 — shadow로 실행" };
    if (String(env.GITHUB_ACTIONS ?? "") === "true" && ev !== "workflow_dispatch") return { mode: "shadow", warning: `GitHub 이벤트 ${ev || "(없음)"}에서는 draft를 쓰지 않음 — shadow로 실행` };
    return { mode: "draft" };
  }
  if (raw && raw !== "shadow") return { mode: "shadow", warning: `알 수 없는 DAILY_MODE '${raw}' — shadow로 실행` };
  return { mode: "shadow" };
}

export function loadLimits(env = process.env) {
  // GitHub Actions의 `${{ vars.X }}`는 Variable이 없으면 빈 문자열을 넘긴다. Number("")은 0이므로
  // 빈 값·공백·숫자가 아닌 값은 '설정 안 함'으로 보고 기본값을 쓴다 (2026-10-11 첫 실행에서 상한이 0이 된 원인)
  const pick = (key, envName) => {
    const raw = env[envName];
    const v = typeof raw === "string" && raw.trim() !== "" && /^\d+$/.test(raw.trim()) ? Number(raw.trim()) : NaN;
    const base = Number.isFinite(v) ? v : DEFAULTS[key];
    return HARD_CAPS[key] !== undefined ? Math.min(base, HARD_CAPS[key]) : base;
  };
  return {
    ...DEFAULTS,
    // DAILY_MAX_CANDIDATES는 7.1 이름 (같은 뜻으로 받아 준다)
    maxPublishPerDay: pick("maxPublishPerDay", String(env.DAILY_MAX_PUBLISH ?? "").trim() !== "" ? "DAILY_MAX_PUBLISH" : "DAILY_MAX_CANDIDATES"),
    maxLlmCalls: pick("maxLlmCalls", "DAILY_MAX_LLM_CALLS"),
    maxOutputTokens: pick("maxOutputTokens", "DAILY_MAX_OUTPUT_TOKENS"),
    llmRetries: pick("llmRetries", "DAILY_LLM_RETRIES"),
    maxEvidenceFetches: pick("maxEvidenceFetches", "DAILY_MAX_EVIDENCE_FETCHES"),
    maxItemsPerSource: pick("maxItemsPerSource", "DAILY_MAX_ITEMS_PER_SOURCE"),
    // 처리 시간 예산(분). 넘으면 남은 근거 확인·원고 작성을 대기열에 두고 멈춘다
    timeBudgetMs: /^\d+$/.test(String(env.DAILY_TIME_BUDGET_MIN ?? "").trim()) ? Number(String(env.DAILY_TIME_BUDGET_MIN).trim()) * 60_000 : DEFAULTS.timeBudgetMs,
    maxCostUsd: (() => {
      const raw = String(env.DAILY_MAX_COST_USD ?? "").trim();
      const v = /^\d+(\.\d+)?$/.test(raw) ? Number(raw) : DEFAULTS.maxCostUsd;
      return Math.min(v, HARD_CAPS.maxCostUsd);
    })(),
  };
}

/** 킬 스위치: DAILY_AUTOMATION_ENABLED가 정확히 "true"일 때만 돈다 (없거나 다른 값이면 멈춤) */
export const automationEnabled = (env = process.env) => String(env.DAILY_AUTOMATION_ENABLED ?? "").trim().toLowerCase() === "true";

export const DAILY_DIR = path.join(ROOT, "ingest", "daily");
export const PROCESSED_FILE = process.env.DAILY_PROCESSED_FILE || path.join(ROOT, "ingest", "log", "daily-processed.json");

export const isDateStr = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
/** 한국 시간 기준 오늘 */
export const kstToday = (now = Date.now()) => new Date(now + 9 * 3600_000).toISOString().slice(0, 10);
const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86400_000).toISOString().slice(0, 10);

// ---------- 기존 데이터 ----------

export function loadExisting(root = ROOT) {
  const stories = [];
  const storyDir = path.join(root, "content", "stories");
  for (const f of fs.existsSync(storyDir) ? fs.readdirSync(storyDir).filter((x) => x.endsWith(".json")) : []) stories.push(...readJson(path.join(storyDir, f), []));
  const editorialIds = new Set();
  const editorialSlugs = new Set();
  const edDir = path.join(root, "ingest", "editorial");
  for (const f of fs.existsSync(edDir) ? fs.readdirSync(edDir).filter((x) => x.endsWith(".json")) : [])
    for (const d of readJson(path.join(edDir, f), [])) {
      editorialIds.add(d.c);
      for (const x of d.secondary ?? []) editorialIds.add(x);
      editorialSlugs.add(d.slug);
    }
  const topics = readJson(path.join(root, "content", "topics.json"), []).map((t) => t.slug);
  return { stories, candidates: loadAllCandidates(), editorialIds, editorialSlugs, topics };
}

// ---------- 1) 수집 ----------

const BLOCK_RE = /robots\.txt disallow|HTTP 40[13]|HTTP 429/;

/**
 * 활성 소스를 돌며 기준일 창(date-windowDays ~ date) 안의 발표를 모은다.
 * ingest/candidates·state.json은 건드리지 않는다 (승인할 때만 후보로 들어간다).
 * @returns {{ items: object[], sources: object[] }}
 */
export async function collectDaily({ date, since: sinceArg = null, registry, limits, known, sourceSince = {}, pendingMeta = {} }) {
  // since를 넘기면 그날부터 (백필 --from · 예약 실행 따라잡기). 없으면 기본 창 date-windowDays
  const since = sinceArg ?? addDays(date, -limits.windowDays);
  if (since > date) throw new Error(`수집 시작일 ${since}이 종료일 ${date}보다 늦습니다`);
  const fetchedAt = new Date().toISOString();
  const items = [];
  const sources = [];
  const seen = new Set();
  for (const src of registry.sources) {
    if (!src.enabled || !collectors[src.fetchMode]) {
      sources.push({ id: src.id, name: src.name, status: "skipped", reason: src.enabled ? `수집 방식 없음 (${src.fetchMode})` : "비활성" });
      continue;
    }
    // 지난 실행에서 실패한 소스는 그때의 시작일부터 다시 본다 (재시도 보충, Phase 7.2)
    const srcSince = sourceSince[src.id] && sourceSince[src.id] < since ? sourceSince[src.id] : since;
    const stats = { id: src.id, since: srcSince, requests: 0, found: 0, inRange: 0, irrelevant: 0, new: 0, duplicate: 0, skippedKnown: 0, errors: [] };
    let got = [];
    try {
      got = await collectors[src.fetchMode](src, srcSince, stats, { maxPaged: 3, maxMeta: limits.maxItemsPerSource, known, pending: pendingMeta[src.id] ?? [] });
    } catch (e) {
      stats.errors.push(String(e.message ?? e));
    }
    const inWindow = [];
    const undated = [];
    for (const it of got) {
      const publishedAt = isoDate(it.date);
      // 발행일을 확인하지 못한 글은 임의 날짜로 넣지 않는다 — 후보에서 빼고 소스 상태에 남긴다
      if (!publishedAt) {
        undated.push({ title: stripHtml(it.title ?? "").slice(0, 160), url: it.url });
        continue;
      }
      if (publishedAt.slice(0, 10) < srcSince || publishedAt.slice(0, 10) > date) continue;
      if (src.relevance === "ai" && !isAiRelevant(it)) continue;
      const fp = candidateId(it.idKey ?? it.url);
      if (seen.has(fp)) continue;
      seen.add(fp);
      inWindow.push({
        id: fp,
        url: it.url,
        canonicalUrl: canonicalUrl(it.url),
        title: stripHtml(it.title ?? "").slice(0, 300),
        // 공식 피드·메타가 제공한 짧은 설명만 (전문 아님)
        excerpt: stripHtml(it.description ?? "").slice(0, 300),
        publishedAt,
        ...(it.datePrecision ? { datePrecision: it.datePrecision } : {}),
        ...(it.dateSource ? { dateSource: it.dateSource } : {}),
        sourceId: src.id,
        sourceName: src.name,
        sourceType: src.sourceType,
        tier: src.tier,
        fetchMode: src.fetchMode,
        discoveredVia: it.discoveredVia,
        fetchedAt,
      });
    }
    inWindow.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    // Phase 7.2: 기간 안 항목은 모두 넘긴다 (예전에는 소스당 상위 N건만 남기고 나머지를 조용히 버렸다)
    const kept = inWindow;
    items.push(...kept);
    // 수집 범위 확인: 피드가 시작일까지 닿았는지 · 배치를 넘겨 남긴 주소가 있는지 (누락 가능성을 숨기지 않는다)
    const dated = got.map((it) => isoDate(it.date)).filter(Boolean).sort();
    const pending = stats.pendingMeta ?? [];
    const feedLike = ["rss", "rss-paged", "listing-meta"].includes(src.fetchMode);
    const reachedSince = !dated.length || dated[0].slice(0, 10) < srcSince;
    const coverage = pending.length
      ? { complete: false, reason: `글 주소 ${pending.length}개를 다음 실행으로 이월 (배치 ${limits.maxItemsPerSource})` }
      : feedLike && got.length && !reachedSince
        ? { complete: false, reason: `피드의 가장 오래된 항목(${dated[0].slice(0, 10)})이 시작일(${srcSince})보다 늦음 — 피드 길이 밖의 발표는 놓쳤을 수 있음`, oldest: dated[0].slice(0, 10) }
        : { complete: true };
    const errs = stats.errors;
    const status = !errs.length ? "success" : got.length ? "partial" : errs.every((e) => BLOCK_RE.test(e)) ? "blocked" : "failed";
    sources.push({
      id: src.id,
      name: src.name,
      status,
      requests: stats.requests,
      http: stats.http ?? null,
      parsed: stats.parsed ?? null,
      matched: stats.matched ?? null,
      found: got.length,
      inWindow: inWindow.length,
      kept: kept.length,
      since: srcSince,
      coverage,
      ...(pending.length ? { pendingMeta: pending.map((e) => ({ ...e, since: srcSince })) } : {}),
      ...(stats.carriedMeta ? { carriedMeta: stats.carriedMeta } : {}),
      undated: undated.length,
      ...(undated.length ? { undatedItems: undated.slice(0, 5) } : {}),
      ...(errs.length ? { errors: errs.slice(0, 3).map((e) => e.slice(0, 200)) } : {}),
    });
  }
  return { items, sources, since };
}

// ---------- 2) 중복 판정 ----------

const STOP = new Set(["the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "with", "at", "by", "from", "is", "are", "our", "your", "new", "now", "how", "we", "its", "it", "as", "into", "about", "this", "that"]);
export function normalizeTitle(t) {
  return String(t ?? "")
    .toLowerCase()
    .replace(/\s+[|–—-]\s+[^|–—-]{2,40}$/, "") // " | OpenAI" 같은 꼬리
    .replace(/[^\p{L}\p{N}\s.-]/gu, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((w) => w.length > 1 && !STOP.has(w));
}
export function titleSimilarity(a, b) {
  const A = new Set(normalizeTitle(a));
  const B = new Set(normalizeTitle(b));
  if (!A.size || !B.size) return 0;
  const inter = [...A].filter((w) => B.has(w)).length;
  return inter / (A.size + B.size - inter);
}
const UPDATE_RE = /\b(now (generally )?available|generally available|\bGA\b|expand(s|ed|ing)?|rolling out|rolls out|update[sd]?|coming to|arrives? (in|on)|launch(es|ed)? in|now in|adds?|extends?)\b/i;
/**
 * 버전이 붙은 구체적 제품만: 'GPT-5.5', 'Claude Sonnet 5', 'Gemini 3.5'.
 * 'Amazon Bedrock'·'Claude Code'·'Google Docs' 같은 플랫폼 이름은 그 위의 글마다 걸려 같은 사안 판정에 쓰지 않는다
 * (2026-10-07 dry-run에서 오탐 8건 확인)
 */
const specificProducts = (s) => (s.products ?? []).filter((p) => p.length >= 4 && /\d/.test(p));
const daysBetween = (a, b) => Math.abs(Date.parse(a) - Date.parse(b)) / 86400_000;
/**
 * 제품 이름이 '그 버전 그대로' 나오는지. 'Claude Sonnet 5'는 'Claude Sonnet 5.5' 안에서 찾지 않는다
 * (2026-10-07 백테스트에서 접두어 일치로 UNCERTAIN 오판 확인)
 */
export function mentionsProduct(text, product) {
  const esc = product.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\w.])${esc}(?![\\w]|\\.\\d)`, "i").test(text);
}

/**
 * 출처가 주소를 옮긴 경우 같은 글로 본다 (옛 주소가 새 주소로 리다이렉트되는 것을 2026-10-12 확인)
 *   claude.com/blog/<slug> → claude.com/resources/articles/<slug> (308)
 */
export const URL_ALIASES = [[/^https:\/\/claude\.com\/blog\//, "https://claude.com/resources/articles/"]];
export const aliasUrl = (u) => URL_ALIASES.reduce((acc, [re, to]) => acc.replace(re, to), String(u ?? ""));

/**
 * NEW · UPDATE_EXISTING · DUPLICATE · UNCERTAIN
 * UNCERTAIN은 자동 발행 대상이 아니다 (사람이 판단).
 */
export function dedupeItem(item, existing) {
  const url = aliasUrl(item.canonicalUrl);
  for (const s of existing.stories) {
    if (aliasUrl(canonicalUrl(s.sourceUrl)) === url) return { result: "DUPLICATE", reason: "같은 원문으로 쓴 기사가 있음", matchSlug: s.slug };
    if ((s.secondarySources ?? []).some((x) => aliasUrl(canonicalUrl(x.sourceUrl)) === url)) return { result: "DUPLICATE", reason: "기존 기사의 추가 출처", matchSlug: s.slug };
  }
  if (existing.editorialIds.has(item.id)) return { result: "DUPLICATE", reason: "편집 원고에 이미 쓰인 후보" };
  const near = existing.stories.filter((s) => s.eventDate && item.publishedAt && daysBetween(s.eventDate, item.publishedAt) <= 45);
  let best = null;
  for (const s of near) {
    const sim = titleSimilarity(item.title, s.sourceTitle);
    if (!best || sim > best.sim) best = { sim, slug: s.slug };
  }
  if (best && best.sim >= 0.75) return { result: "DUPLICATE", reason: `원문 제목이 기존 기사와 거의 같음 (${best.sim.toFixed(2)})`, matchSlug: best.slug };
  const text = `${item.title} ${item.excerpt}`;
  for (const s of existing.stories.filter((x) => x.eventDate && daysBetween(x.eventDate, item.publishedAt) <= 120)) {
    // 발췌에 지나가듯 나온 모델(예: 'Using GPT-6 Astra in Codex')은 주제가 아니다 (2026-10-11 Asana 오판).
    // 이 글 제목과 기존 기사 제목(원문 제목 또는 한국어 제목)에 모두 나올 때만 같은 제품으로 본다
    const hit = specificProducts(s).find((p) => mentionsProduct(item.title, p) && (mentionsProduct(s.sourceTitle ?? "", p) || mentionsProduct(s.title ?? "", p)));
    if (!hit) continue;
    if (UPDATE_RE.test(text) && s.sourceName === item.sourceName) return { result: "UPDATE_EXISTING", reason: `기존 기사(${hit})의 후속 발표로 보임`, matchSlug: s.slug };
    return { result: "UNCERTAIN", reason: `기존 기사와 같은 제품(${hit}) — 같은 사안인지 사람이 판단`, matchSlug: s.slug };
  }
  if (best && best.sim >= 0.45) return { result: "UNCERTAIN", reason: `원문 제목이 기존 기사와 비슷함 (${best.sim.toFixed(2)})`, matchSlug: best.slug };
  if (existing.candidates.has(item.id)) return { result: "NEW", reason: "후보 기록에는 있으나 기사로 쓰이지 않음" };
  return { result: "NEW", reason: "기존 기사·후보와 겹치지 않음" };
}

// ---------- 3) 편집 점수 · 판정: select.mjs (Phase 7.1.1) ----------

const KOREA_RE = /\b(korea|korean|seoul|samsung|naver|kakao|lg|sk hynix|sk telecom)\b/i;

// ---------- 4) 근거 수집 (Evidence Ledger) ----------

const SENT_SPLIT = /(?<=[.!?])\s+(?=[A-Z0-9"“(])/;
/** 원문 본문에서 근거 문장만 고른다 (숫자·제품명·제목 단어가 있는 문장 우선, 최대 n개 × 280자) */
export function pickEvidenceSentences(text, title, n = 12) {
  const words = new Set(normalizeTitle(title));
  const sentences = [];
  for (const line of text.split("\n")) for (const s of line.split(SENT_SPLIT)) {
    const t = s.replace(/^•\s*/, "").trim();
    if (t.length >= 40 && t.length <= 600) sentences.push(t);
  }
  const ranked = sentences
    .map((s, i) => ({ s, i, w: (/\d/.test(s) ? 2 : 0) + normalizeTitle(s).filter((w) => words.has(w)).length + (/\b(available|launch|price|preview|beta|general availability|rolling|countries|regions|users|plan)\b/i.test(s) ? 1 : 0) }))
    .sort((a, b) => b.w - a.w || a.i - b.i)
    .slice(0, n)
    .sort((a, b) => a.i - b.i);
  return ranked.map((x) => (x.s.length > 280 ? `${x.s.slice(0, 277)}…` : x.s));
}

/** 근거 판정 (source-gate 기준과 같은 글자 수 기준) */
export function evidenceGrade(officialChars, best) {
  if (officialChars >= 2500 && best >= 1200) return "PASS";
  if (officialChars >= 600) return "LIMITED";
  return "FAIL";
}

/**
 * 원문이 봇 차단(403 등)일 때 볼 수 있는 같은 회사의 '공식' 대체 문서.
 * robots.txt가 허용하고 실제로 열리는 곳만 (2026-10-08 조사: openai.com 기사·help.openai.com은 Cloudflare 챌린지 403,
 * platform.openai.com/docs/changelog는 열림, github.com 릴리스 피드는 robots가 막음).
 * 대체 문서는 날짜를 안정적으로 분리하지 못하므로, 제목의 '버전 붙은 이름'(GPT-6.1 등)이 그대로 나오는 줄만 쓰고
 * 언제나 사람이 날짜·대응을 확인하도록 alternate_evidence로 표시한다. 맞는 줄이 없으면 근거로 쓰지 않는다 (HOLD).
 */
export const ALTERNATE_EVIDENCE = {
  openai: [{ url: "https://platform.openai.com/docs/changelog", name: "OpenAI API Changelog" }],
};
/** 제목에서 대체 문서와 맞춰 볼 고유한 이름: 숫자가 붙은 이름만 (GPT-6.1 Sol, Codex 2 …) */
export const distinctiveNames = (title) => [...new Set(String(title).match(/\b[A-Z][A-Za-z]*(?:[- ][A-Za-z]*\d[A-Za-z0-9.]*)+(?: [A-Z][a-z]+)?/g) ?? [])].filter((n) => /\d/.test(n) && n.length >= 4);

export async function gatherAlternate(item, { hostFails }) {
  const alts = ALTERNATE_EVIDENCE[item.sourceId] ?? [];
  const names = distinctiveNames(item.title);
  const out = [];
  if (!alts.length || !names.length) return { ledger: out, tried: alts.map((a) => a.url), reason: names.length ? "대체 문서 없음" : "제목에 버전 붙은 이름 없음" };
  const checkedAt = new Date().toISOString();
  for (const alt of alts) {
    const host = new URL(alt.url).host;
    if ((hostFails.get(host) ?? 0) >= 2 || !(await robotsAllowed(alt.url))) continue;
    try {
      const r = await politeFetch(alt.url, { delay: 1500, accept: "text/html" });
      if (!r.ok) {
        await r.body?.cancel();
        continue;
      }
      const lines = bodyText(await r.text()).split("\n").map((l) => l.replace(/^•\s*/, "").trim()).filter((l) => l.length >= 40);
      for (const l of lines) if (names.some((n) => l.toLowerCase().includes(n.toLowerCase())) && out.length < 6) out.push({ kind: "alternate", text: l.length > 280 ? `${l.slice(0, 277)}…` : l, sourceUrl: alt.url, source: alt.name, publishedAt: null, checkedAt });
    } catch {
      hostFails.set(host, (hostFails.get(host) ?? 0) + 1);
    }
  }
  return { ledger: out, tried: alts.map((a) => a.url), reason: out.length ? "" : "대체 문서에 맞는 줄 없음" };
}

/**
 * 후보의 공식 원문을 읽어 근거 장부를 만든다. robots·403·429·시간 초과는 우회하지 않는다.
 * 본문 전문은 저장하지 않고 고른 문장만 남긴다.
 */
export async function gatherEvidence(item, { hostFails }) {
  const checkedAt = new Date().toISOString();
  const ledger = [];
  if (item.excerpt) ledger.push({ id: "E0", kind: "feed", text: item.excerpt, sourceUrl: item.url, source: item.sourceName, publishedAt: item.publishedAt, checkedAt });
  const host = new URL(item.url).host;
  const out = { status: "", chars: 0, grade: "FAIL", ledger, pageDate: null };
  if ((hostFails.get(host) ?? 0) >= 2) out.status = "SKIPPED_HOST_BLOCKED";
  else if (!(await robotsAllowed(item.url))) out.status = "ROBOTS_BLOCKED";
  else {
    try {
      const r = await politeFetch(item.url.split("#")[0], { delay: 1200, accept: "text/html" });
      if (!r.ok) {
        out.status = `HTTP_${r.status}`;
        await r.body?.cancel();
        if (r.status === 403 || r.status === 429) hostFails.set(host, (hostFails.get(host) ?? 0) + 1);
      } else {
        const html = await r.text();
        const m = html.match(/<meta[^>]+(?:property|name)=["']article:published_time["'][^>]+content=["']([^"']+)["']/i);
        out.pageDate = m ? isoDate(m[1]) : null;
        const text = bodyText(html);
        out.chars = text.replace(/\s/g, "").length;
        out.status = "OK";
        pickEvidenceSentences(text, item.title).forEach((t, i) => ledger.push({ id: `E${i + 1}`, kind: "body", text: t, sourceUrl: item.url, source: item.sourceName, publishedAt: item.publishedAt, checkedAt }));
      }
    } catch (e) {
      out.status = e?.name === "TimeoutError" ? "TIMEOUT" : "NETWORK";
      hostFails.set(host, (hostFails.get(host) ?? 0) + 1);
    }
  }
  out.grade = item.sourceType === "official" ? evidenceGrade(out.chars, out.chars) : "FAIL";
  // 원문이 막혔으면 같은 회사의 공식 대체 문서에서 '버전 붙은 이름'이 그대로 나오는 줄만 근거로 (사람 확인 필수)
  if (out.status !== "OK" && ALTERNATE_EVIDENCE[item.sourceId]) {
    const alt = await gatherAlternate(item, { hostFails });
    out.alternate = { tried: alt.tried, matched: alt.ledger.length, reason: alt.reason };
    alt.ledger.forEach((e, i) => ledger.push({ id: `A${i + 1}`, ...e }));
  }
  return out;
}

// 깊이 판단: select.mjs assessDepth (페이지 길이·문장 수는 근거 충분성에만 쓴다)

// ---------- 5) 원고 검증 ----------

const RELATIVE_RE = /(오늘|어제|내일|그저께|이번 주|지난주|다음 주|이번 달|지난달|최근|곧|조만간|\btoday\b|\byesterday\b|\btomorrow\b|\bthis week\b|\blast week\b|\brecently\b|\bsoon\b)/i;
const SUPERLATIVE_RE = /(최고|최초|가장|획기적|압도적|혁신적|업계 최고|세계 최초|state-of-the-art|best-in-class|world'?s first)/i;
const ATTRIB_RE = /(밝혔|설명했|주장했|에 따르면|발표했|소개했|강조했|라고 했|이라고 했|말했|자체 평가|자체 실험)/;
const GA_RE = /(정식 (출시|제공|버전)|일반 제공|GA\b|전면 (출시|제공)|정식으로)/;
const PREVIEW_RE = /\b(preview|beta|early access|limited|waitlist|experimental|research preview|pilot)\b/i;
const PRICE_RE = /(\$\s?\d|\d[\d,.]*\s?(달러|원|유로|엔|USD|KRW|EUR)\b)/;
const NUM_RE = /\d+(?:[.,]\d+)*/g;
// 제품·모델 이름: 'GPT-5.5', 'Widget 3X', 'Gemini 3.5 Pro', 'ReviewBench' (숫자가 붙은 이름·낙타 표기)
const LATIN_NAME_RE = /\b[A-Z][A-Za-z]*(?:[ -][A-Za-z]*\d[A-Za-z0-9.]*)+|\b[A-Za-z][A-Za-z0-9.+-]*\d[A-Za-z0-9.+-]*\b|\b[A-Z][a-z]+[A-Z][A-Za-z]+\b/g;

const normNum = (n) => n.replace(/,/g, "").replace(/\.0+$/, "").replace(/^0+(?=\d)/, "");
const draftTexts = (d) => [d.title, d.summary, ...(d.facts ?? []).map((f) => f.text), d.why?.text, d.change?.text].filter(Boolean);

/**
 * 생성 원고를 근거와 대조한다.
 * errors: 승인 불가 (형식 오류·근거 없는 문장)
 * needsReview: 사람이 확인해야 할 신호 (승인 시 --ack로 확인 표시)
 */
export function validateDraft(draft, { item, evidence, existing, dup }) {
  const errors = [];
  const flags = new Set();
  const ids = new Set(evidence.ledger.map((e) => e.id));
  const evText = evidence.ledger.map((e) => e.text).join("\n");
  const evNums = new Set((evText.match(NUM_RE) ?? []).map(normNum));
  // 'October 7, 2026'의 월(10)과 원문 발표일(메타데이터로 확인)은 근거 숫자로 본다
  const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  for (const m of evText.matchAll(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d/gi)) evNums.add(String(MON[m[1].toLowerCase()]));
  if (item.publishedAt) for (const x of item.publishedAt.slice(0, 10).split("-")) evNums.add(normNum(x));
  const evLower = evText.toLowerCase();

  for (const k of ["title", "summary", "category"]) if (!draft[k]) errors.push(`${k} 없음`);
  if (!Array.isArray(draft.facts) || draft.facts.length < 1 || draft.facts.length > 5) errors.push("facts는 1~5개");
  if (!draft.why?.text || !draft.change?.text) errors.push("why·change 필요");
  if (draft.category && !CATEGORIES.includes(draft.category)) errors.push(`category ${draft.category} 없음`);
  for (const t of draft.topics ?? []) if (!existing.topics.includes(t)) errors.push(`topic ${t} 없음`);
  if (!["SHORT", "STANDARD"].includes(draft.editorialDepth)) errors.push(`자동 원고 깊이는 SHORT·STANDARD만 (${draft.editorialDepth})`);
  if (draft.insufficient) flags.add("insufficient_evidence");

  // 문장마다 근거 id
  for (const [i, f] of (draft.facts ?? []).entries()) {
    const ev = f.evidence ?? [];
    if (!ev.length || ev.some((x) => !ids.has(x))) errors.push(`facts[${i}] 근거(evidence id) 없음·잘못됨`);
  }
  for (const k of ["why", "change"]) if (draft[k] && !(draft[k].evidence ?? []).every((x) => ids.has(x))) errors.push(`${k} 근거 id 잘못됨`);

  const all = draftTexts(draft).join("\n");
  for (const n of all.match(NUM_RE) ?? []) if (!evNums.has(normNum(n))) {
    flags.add("numeric_claim");
    break;
  }
  if (PRICE_RE.test(all) && !PRICE_RE.test(evText)) flags.add("price_unsupported");
  for (const name of new Set(all.match(LATIN_NAME_RE) ?? [])) if (!evLower.includes(name.toLowerCase())) {
    flags.add("unsupported_name");
    break;
  }
  if (GA_RE.test(all) && PREVIEW_RE.test(evText)) flags.add("rollout_uncertain");
  if (/한국/.test(all) && /(출시|제공|사용할 수|이용할 수)/.test(all) && !KOREA_RE.test(evText) && !/한국.{0,20}(아니|않|없|미정|제시되지)/.test(all)) flags.add("korea_claim_unsupported");
  for (const sentence of all.split(/(?<=[.!?다])\s+/)) if (SUPERLATIVE_RE.test(sentence) && !ATTRIB_RE.test(sentence)) {
    flags.add("company_claim_unattributed");
    break;
  }
  if (RELATIVE_RE.test(all)) flags.add("relative_date");
  const sents = all.split(/(?<=[.!?다])\s+/).map((s) => s.trim()).filter((s) => s.length > 15);
  if (new Set(sents).size !== sents.length) flags.add("duplicate_sentence");
  if (!item.publishedAt) errors.push("발표일 없음");
  if (evidence.status !== "OK") flags.add("source_blocked");
  if (evidence.pageDate && item.publishedAt && daysBetween(evidence.pageDate, item.publishedAt) > 1.5) flags.add("date_conflict");
  if (dup.result === "UNCERTAIN") flags.add("duplicate_uncertain");
  for (const s of existing.stories) if (titleSimilarity(draft.title, s.title) >= 0.6) {
    flags.add("duplicate_uncertain");
    break;
  }
  return { errors, needsReview: [...flags] };
}

// ---------- 6) 슬러그 ----------

export function proposeSlug(title, taken) {
  const base =
    String(title)
      .toLowerCase()
      .replace(/\s+[|–—-]\s+[^|–—-]{2,40}$/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .split("-")
      .filter((w) => w && !STOP.has(w))
      .slice(0, 7)
      .join("-") || "daily-story";
  let slug = base.slice(0, 60).replace(/-+$/, "");
  for (let i = 2; taken.has(slug); i++) slug = `${base.slice(0, 56)}-${i}`;
  return slug;
}

// ---------- 처리 기록 (같은 URL 재처리 방지) ----------

export function loadProcessed(file = PROCESSED_FILE) {
  return readJson(file, {});
}
export function saveProcessed(map, file = PROCESSED_FILE) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(map, null, 2) + "\n");
}

export const sha = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 12);
