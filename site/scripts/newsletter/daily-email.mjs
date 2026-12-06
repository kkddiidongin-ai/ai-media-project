/**
 * AI마중 데일리 브리핑 메일 (2026-12-06 개편 · 순살브리핑 구조 참고)
 *
 *   검은 헤더(날짜·한 줄 소개) → 훅 카드(오늘의 첫 소식 + 같은 주제 지난 기록 수) → 📊 AI 트래커(회사별 기록 수)
 *   → ☀️ AI 모닝(오늘 소식 한 줄 요약) → 📈 오늘의 차트(가장 최근 확인한 AI차트) → 본문 기사(분류 꼬리표 · 제목 · ■ 단락 · 출처)
 *   → 📋 헤드라인 라운드업(최근 다른 소식 · 출처) → 📚 오늘의 AI 용어(사전 뜻 + 오늘 기사 속 실제 문장) → 푸터(수신거부 · 운영자 정보)
 *
 * 원칙: 모든 문장·숫자는 기사·차트 데이터에 이미 있는 것만 쓴다 (새 사실·수치·인용을 만들지 않음).
 * HTML: 표 레이아웃 + 인라인 CSS, 폭 640px(모바일 100%), JavaScript·외부 이미지 없음.
 * 수신거부: 실제 발송(broadcast)은 Resend가 바꾸는 {{{RESEND_UNSUBSCRIBE_URL}}}, 미리보기·테스트는 안내 페이지.
 */
import fs from "node:fs";
import path from "node:path";
import { ROOT, esc, issueDateOf, koreanDate } from "./lib.mjs";

const FONT = `-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif`;
const T = `font-family:${FONT};word-break:keep-all;overflow-wrap:break-word;`;
const C = {
  black: "#111111",
  ink: "#1a1a1a",
  soft: "#3d3d3d",
  muted: "#8a8a8a",
  line: "#e8e6e1",
  paper: "#f7f6f3",
  accent: "#1f7a4d", // AI마중 초록
  accentSoft: "#e9f4ee",
  up: "#c0392b",
  pill: "#ecebe6",
  white: "#ffffff",
};

const CATEGORY_EMOJI = {
  MODEL_RELEASE: "🧠",
  PRODUCT_UPDATE: "🛠️",
  AI_AGENT: "🤖",
  AI_CODING: "💻",
  AI_SEARCH: "🔎",
  IMAGE: "🖼️",
  VIDEO: "🎬",
  VOICE: "🎙️",
  ROBOTICS: "🦾",
  CHIPS_INFRA: "🔌",
  BUSINESS: "💼",
  INVESTMENT: "💰",
  REGULATION: "⚖️",
  COPYRIGHT: "©️",
  RESEARCH: "🔬",
  BENCHMARK: "📏",
  SECURITY: "🛡️",
  WORK: "🗂️",
  CONSUMER: "📱",
};

/** AI 트래커에 올리는 회사 (기사 데이터의 companies 값 기준) */
export const TRACKED = [
  ["OpenAI", ["OpenAI"]],
  ["Anthropic", ["Anthropic"]],
  ["Google", ["Google", "Google DeepMind"]],
  ["Meta", ["Meta"]],
  ["Microsoft", ["Microsoft", "GitHub"]],
  ["NVIDIA", ["NVIDIA"]],
  ["Amazon", ["Amazon", "Amazon Web Services"]],
  ["삼성전자", ["Samsung Electronics"]],
];

const fmtDot = (d) => String(d).slice(0, 10).replace(/-/g, ".");
const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);

function loadTopics() {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, "content/topics.json"), "utf8"));
  } catch {
    return [];
  }
}

export function loadGlossary(file = path.join(ROOT, "content/glossary.json")) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return [];
  }
}

const isAscii = (w) => /^[\x20-\x7e]+$/.test(w);
const reEsc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** 용어 하나가 문장에 나오는지 (영문은 단어 경계, 한글은 그대로) → 처음 나온 위치·표기 */
function findForm(text, forms) {
  let best = null;
  for (const f of forms) {
    const re = isAscii(f) ? new RegExp(`(^|[^A-Za-z0-9])(${reEsc(f)})(?![A-Za-z0-9])`, "i") : new RegExp(`(${reEsc(f)})`);
    const m = re.exec(text);
    if (!m) continue;
    const at = m.index + (isAscii(f) ? m[1].length : 0);
    if (!best || at < best.at) best = { at, form: isAscii(f) ? m[2] : m[1] };
  }
  return best;
}
const sentencesOf = (s) => [s.summary, ...(s.facts ?? []), s.whyItMatters, s.whatChanges].filter(Boolean).flatMap((t) => String(t).split(/(?<=[.!?])\s+/));

/**
 * 오늘의 AI 용어 (순수 함수 — 테스트용): 오늘 본문 기사 문장에 실제로 나온 용어를 사전에서 찾아 최대 max개.
 * 기사 순서대로, 한 기사 안에서는 더 구체적인(긴) 용어를 먼저. 다른 용어에 포함되는 짧은 용어는 같은 문장에서 빼고 (예: '분산 추론'이 있으면 '추론' 제외).
 * 뜻은 사전(content/glossary.json), 예문은 그 기사에 실제로 있는 문장.
 */
export function pickTerms(stories, glossary, max = 3) {
  const out = [];
  const used = new Set();
  for (const s of stories) {
    const found = [];
    for (const sentence of sentencesOf(s)) {
      for (const g of glossary) {
        if (used.has(g.term) || found.some((f) => f.g.term === g.term)) continue;
        const hit = findForm(sentence, [g.term, ...(g.aliases ?? [])]);
        if (hit) found.push({ g, sentence, form: hit.form });
      }
    }
    const specific = found.filter((f) => !found.some((o) => o !== f && o.sentence === f.sentence && o.g.term.length > f.g.term.length && o.g.term.includes(f.g.term)));
    specific.sort((a, b) => b.g.term.length - a.g.term.length);
    for (const f of specific) {
      if (out.length >= max) return out;
      used.add(f.g.term);
      out.push({ term: f.g.term, en: f.g.en, meaning: f.g.meaning, form: f.form, sentence: f.sentence, story: s });
    }
  }
  return out;
}

/** 가장 최근에 확인한 막대형 차트 (항목 2개 이상) */
export function latestChart(dir = path.join(ROOT, "content/charts")) {
  let best = null;
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    if (!f.endsWith(".json")) continue;
    try {
      const c = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      if (c.type !== "bar" || !Array.isArray(c.items) || c.items.length < 2 || !c.items.every((i) => typeof i.value === "number")) continue;
      const k = c.checkedAt || c.publishedAt || "";
      if (!best || k > (best.checkedAt || best.publishedAt || "")) best = c;
    } catch {
      /* 읽을 수 없는 차트는 건너뜀 */
    }
  }
  return best;
}

/** 회사별 기록 수: 최근 30일 · 직전 30일 대비 (기사 발표일 기준) */
export function trackerRows(allStories, today) {
  const from30 = addDays(today, -29);
  const from60 = addDays(today, -59);
  return TRACKED.map(([label, names]) => {
    const mine = allStories.filter((s) => s.companies?.some((c) => names.includes(c)));
    const now = mine.filter((s) => s.eventDate >= from30 && s.eventDate <= today).length;
    const prev = mine.filter((s) => s.eventDate >= from60 && s.eventDate < from30).length;
    return { label, total: mine.length, now, diff: now - prev };
  }).sort((a, b) => b.total - a.total);
}

/**
 * 메일 내용 고르기 (순수 함수 — 테스트용)
 * - 본문: 이 호의 기사 최대 5건 (나머지는 라운드업 앞쪽)
 * - 라운드업: 이 호의 나머지 + 이 호 이전에 발행된 최근 기사, 합쳐 최대 6건
 */
export function composeDaily(issue, allStories, { mainMax = 5, roundupMax = 6 } = {}) {
  const main = issue.stories.slice(0, mainMax);
  const rest = issue.stories.slice(mainMax);
  const inIssue = new Set(issue.stories.map((s) => s.slug));
  const earlier = allStories
    .filter((s) => !inIssue.has(s.slug) && issueDateOf(s) < issue.date)
    .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || "") || b.eventDate.localeCompare(a.eventDate));
  const roundup = [...rest, ...earlier].slice(0, roundupMax);
  return { main, roundup };
}

export function renderDailyEmail(issue, opts) {
  const { siteConfig, categoryLabels, newsletterConfig } = opts.config;
  const site = siteConfig.url.replace(/\/$/, "");
  const all = opts.allStories;
  const today = opts.today || issue.date;
  const storyUrl = (s) => `${site}/stories/${s.slug}/`;
  const webUrl = `${site}/newsletters/${issue.date}/`;
  const archiveUrl = `${site}/newsletters/`;
  const unsubscribeUrl = opts.mode === "broadcast" ? "{{{RESEND_UNSUBSCRIBE_URL}}}" : `${site}/newsletter/unsubscribe/`;
  const operatorInfo = opts.operatorInfo !== undefined ? opts.operatorInfo : process.env.NEWSLETTER_OPERATOR_INFO || newsletterConfig?.newsletterOperatorInfo || null;
  const { main, roundup } = composeDaily(issue, all);
  const lead = main[0];

  // 훅: 오늘 첫 소식이 속한 주제의 지난 기록 수 (실제 기사 수)
  const topics = loadTopics();
  let hookTopic = null;
  for (const t of lead.topics ?? []) {
    const n = all.filter((s) => s.topics?.includes(t)).length;
    const meta = topics.find((x) => x.slug === t);
    if (meta && n > 1 && (!hookTopic || n > hookTopic.n)) hookTopic = { slug: t, name: meta.name, n };
  }

  const subject = opts.subject || `${CATEGORY_EMOJI[lead.category] ?? "🤖"} ${lead.title}${issue.stories.length > 1 ? ` 외 ${issue.stories.length - 1}건` : ""} — AI마중 브리핑`;
  const preheader = opts.preheader || lead.summary;

  // ---------- HTML 조각 ----------
  const a = (href, label, style = "") => `<a href="${esc(href)}" style="color:inherit;text-decoration:underline;${style}">${label}</a>`;
  const p = (html, style = "") => `<p style="${T}margin:0;${style}">${html}</p>`;
  const box = (inner, { bg = C.white, border = C.line, pad = "22px 24px", radius = "12px", mt = "16px" } = {}) =>
    `<tr><td style="padding:${mt} 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:${pad};background:${bg};border:1px solid ${border};border-radius:${radius};">${inner}</td></tr></table></td></tr>`;
  const label = (t) => p(esc(t), `font-size:12px;font-weight:800;letter-spacing:1px;color:${C.muted};margin:0 0 12px;`);
  const bullet = (html, size = "15px") =>
    `<tr><td valign="top" style="${T}width:22px;padding:2px 0 12px;font-size:10px;line-height:${size === "15px" ? "26px" : "24px"};color:${C.ink};">■</td><td style="${T}padding:0 0 12px;font-size:${size};line-height:1.75;color:${C.soft};">${html}</td></tr>`;
  const bullets = (rows, size) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows.map((r) => bullet(r, size)).join("")}</table>`;

  const parts = [];

  // 1) 헤더
  parts.push(
    `<tr><td style="padding:30px 28px 26px;background:${C.black};">` +
      p(`🤝 AI마중 브리핑`, `font-size:24px;font-weight:800;color:${C.white};letter-spacing:-0.4px;`) +
      p(esc(koreanDate(issue.date)), `margin-top:12px;font-size:14px;color:#cfcfcf;`) +
      p(esc(siteConfig.tagline || "AI의 변화를 먼저 마중 나갑니다."), `margin-top:8px;font-size:13.5px;color:#a8a8a8;`) +
      `</td></tr>`,
  );

  // 2) 훅 카드
  parts.push(
    box(
      p(`${a(webUrl, "웹에서 보기 ↗")} · ${a(archiveUrl, "지난 호 ↗")}`, `text-align:right;font-size:12px;font-weight:700;color:${C.muted};margin:0 0 14px;`) +
        p(esc(lead.title), `text-align:center;font-size:19px;line-height:1.5;font-weight:800;color:${C.ink};`) +
        (hookTopic
          ? `<div style="border-top:1px solid ${C.line};margin:18px 0 0;padding:14px 0 0;">` +
            p(`${esc(hookTopic.name)} 이야기, 오늘이 처음 아님 → ${a(`${site}/topics/${hookTopic.slug}/`, `AI마중이 다룬 ${esc(hookTopic.name)} ${hookTopic.n}건`, `color:${C.accent};font-weight:800;text-decoration:none;`)}`, `text-align:center;font-size:13.5px;color:${C.muted};`) +
            `</div>`
          : ""),
      { mt: "0", radius: "0 0 12px 12px" },
    ),
  );

  // 3) AI 트래커 (순살 MARKETS 자리)
  const rows = trackerRows(all, today);
  parts.push(
    box(
      label("📊 AI 트래커") +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">` +
        `<tr><td style="${T}padding:0 0 8px;font-size:11.5px;color:${C.muted};">회사</td><td align="right" style="${T}padding:0 0 8px;font-size:11.5px;color:${C.muted};">누적 기록</td><td align="right" style="${T}padding:0 0 8px;font-size:11.5px;color:${C.muted};">최근 30일</td><td align="right" style="${T}padding:0 0 8px;font-size:11.5px;color:${C.muted};">직전 30일 대비</td></tr>` +
        rows
          .map(
            (r) =>
              `<tr><td style="${T}padding:8px 0;border-top:1px solid ${C.line};font-size:14px;font-weight:700;color:${C.ink};">${esc(r.label)}</td>` +
              `<td align="right" style="${T}padding:8px 0;border-top:1px solid ${C.line};font-size:14px;color:${C.soft};">${r.total.toLocaleString("en-US")}건</td>` +
              `<td align="right" style="${T}padding:8px 0;border-top:1px solid ${C.line};font-size:14px;color:${C.soft};">${r.now}건</td>` +
              `<td align="right" style="${T}padding:8px 0;border-top:1px solid ${C.line};font-size:14px;font-weight:700;color:${r.diff > 0 ? C.up : r.diff < 0 ? "#2b6cb0" : C.muted};">${r.diff > 0 ? `▲ +${r.diff}` : r.diff < 0 ? `▼ ${r.diff}` : "–"}</td></tr>`,
          )
          .join("") +
        `</table>` +
        p(`AI마중이 공식 원문으로 확인해 기록한 발표 수 · 발표일 기준 · ${fmtDot(today)} 현재`, `margin-top:10px;font-size:11.5px;line-height:1.6;color:${C.muted};`),
      { bg: C.paper, border: C.paper, radius: "0" },
    ),
  );

  // 4) AI 모닝
  parts.push(
    box(
      p(`☀️ AI 모닝! 어제 오늘 무슨 일들이?`, `font-size:17px;font-weight:800;color:${C.ink};padding:0 0 14px;margin:0 0 16px;border-bottom:1px solid ${C.line};`) +
        bullets(main.map((s) => `<b style="color:${C.ink};">${esc(s.title)}.</b> ${esc(s.summary)}`)),
      { bg: "#fafaf6", border: C.line },
    ),
  );

  // 5) 오늘의 차트
  const chart = latestChart(opts.chartsDir);
  if (chart) {
    const items = chart.items.slice(0, 6);
    const max = Math.max(...items.map((i) => i.value));
    parts.push(
      box(
        `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px;"><tr><td style="${T}padding:4px 10px;background:${C.accent};border-radius:4px;font-size:11.5px;font-weight:800;color:${C.white};">📈 오늘의 차트</td></tr></table>` +
          p(esc(chart.title), `font-size:16px;line-height:1.5;font-weight:800;color:${C.ink};margin:0 0 4px;`) +
          (chart.unit ? p(`(단위: ${esc(chart.unit)})`, `font-size:12px;color:${C.muted};margin:0 0 14px;`) : "") +
          `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">` +
          items
            .map((i) => {
              const w = Math.max(4, Math.round((i.value / max) * 100));
              return (
                `<tr><td style="${T}padding:0 0 2px;font-size:13px;font-weight:700;color:${C.ink};">${esc(i.label)}</td></tr>` +
                `<tr><td style="padding:0 0 12px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>` +
                `<td width="${w}%" style="height:14px;background:${C.accent};border-radius:3px;font-size:0;line-height:0;">&nbsp;</td>` +
                `<td style="${T}padding:0 0 0 8px;font-size:13px;font-weight:800;color:${C.accent};white-space:nowrap;">${esc(i.display ?? String(i.value))}</td>` +
                `</tr></table></td></tr>`
              );
            })
            .join("") +
          `</table>` +
          (chart.point ? p(esc(chart.point), `font-size:14px;line-height:1.7;color:${C.soft};margin:6px 0 0;`) : "") +
          p(`${esc(chart.basis ? "기준: " + chart.basis.split(".")[0] : "")}${chart.basis ? " · " : ""}${a(`${site}/charts/${chart.slug}/`, "차트 전체 보기 ↗")}`, `font-size:11.5px;line-height:1.6;color:${C.muted};margin:10px 0 0;`),
        { border: C.line },
      ),
    );
  }

  // 6) 본문 기사
  for (const s of main) {
    const cat = categoryLabels[s.category];
    const rowsHtml = [];
    rowsHtml.push(esc(s.summary));
    for (const f of (s.facts ?? []).slice(0, 4)) rowsHtml.push(esc(f));
    if (s.whyItMatters) rowsHtml.push(`<b style="color:${C.ink};">왜 중요한가.</b> ${esc(s.whyItMatters)}`);
    if (s.whatChanges) rowsHtml.push(`<b style="color:${C.ink};">그래서 나한테는?</b> ${esc(s.whatChanges)}`);
    parts.push(
      `<tr><td style="padding:34px 4px 6px;border-top:1px solid ${C.line};">` +
        (cat ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px;"><tr><td style="${T}padding:3px 8px;background:${C.pill};font-size:11px;font-weight:800;letter-spacing:1px;color:#6b6b6b;">${esc(cat.en)}</td></tr></table>` : "") +
        p(`${CATEGORY_EMOJI[s.category] ?? "🤖"} ${a(storyUrl(s), esc(s.title), `color:${C.ink};text-decoration:none;`)}`, `font-size:20px;line-height:1.45;font-weight:800;color:${C.ink};margin:0 0 14px;`) +
        bullets(rowsHtml) +
        p(
          `출처: ${a(s.sourceUrl, `${esc(s.sourceName)} ↗`)} · 발표 ${fmtDot(s.eventDate)} · ${a(storyUrl(s), "AI마중에서 읽기")}`,
          `font-size:12px;line-height:1.6;color:${C.muted};margin:2px 0 0;`,
        ) +
        p(`공식 발표 기준 정리 · 해석은 '왜 중요한가'에만`, `font-size:11.5px;color:#b0b0b0;margin:4px 0 0;`) +
        `</td></tr>`,
    );
  }

  // 7) 헤드라인 라운드업
  if (roundup.length) {
    parts.push(
      box(
        label("📋 헤드라인 라운드업") +
          roundup
            .map((s) =>
              p(
                `· ${a(storyUrl(s), esc(s.title), `color:${C.ink};text-decoration:none;border-bottom:1px solid #cfcfcf;`)} — ${esc(firstSentence(s.summary))} — ${esc(s.sourceName)}`,
                `font-size:14px;line-height:1.7;color:${C.soft};margin:0 0 10px;`,
              ),
            )
            .join(""),
        { bg: C.paper, border: C.paper, radius: "0", mt: "28px" },
      ),
    );
  }

  // 8) 오늘의 AI 용어 (순살 '오늘의 금융 영어' 자리)
  const terms = pickTerms(main, opts.glossary ?? loadGlossary());
  if (terms.length) {
    parts.push(
      box(
        p(`📚 오늘의 AI 용어`, `font-size:15px;font-weight:800;color:${C.muted};margin:0 0 16px;`) +
          terms
            .map(
              (t) =>
                p(`<i>${esc(t.term)}</i>${t.en && t.en !== t.term ? ` <span style="font-weight:600;color:${C.muted};font-size:14px;">${esc(t.en)}</span>` : ""}`, `font-size:18px;font-weight:800;color:${C.ink};margin:0 0 4px;`) +
                p(esc(t.meaning), `font-size:13.5px;line-height:1.65;color:${C.soft};margin:0 0 8px;`) +
                `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;"><tr><td style="padding:2px 0 2px 12px;border-left:3px solid #d6d4ce;">` +
                p(a(storyUrl(t.story), esc(t.story.title), `color:${C.soft};text-decoration:none;`), `font-size:13px;line-height:1.6;color:${C.soft};margin:0 0 6px;`) +
                p(`“${esc(t.sentence).replace(esc(t.form), `<b style="color:${C.ink};">${esc(t.form)}</b>`)}”`, `font-size:13.5px;line-height:1.7;font-style:italic;color:${C.soft};`) +
                `</td></tr></table>`,
            )
            .join(""),
        { bg: C.paper, border: C.paper, radius: "0", mt: "2px" },
      ),
    );
  }

  // 9) 푸터
  parts.push(
    `<tr><td style="padding:28px 8px 8px;border-top:2px solid ${C.black};margin-top:20px;">` +
      p(`매일 아침, 공식 발표로 확인한 AI 소식만 쉽게 정리해 보내드립니다. 이 메일에 답장하면 운영자에게 바로 전달됩니다.`, `font-size:12.5px;line-height:1.7;color:${C.muted};`) +
      p(`${a(site + "/", "AI마중 웹사이트")} · ${a(archiveUrl, "지난 브리핑")} · ${a(unsubscribeUrl, "수신 거부")}`, `font-size:12.5px;color:${C.muted};margin-top:10px;`) +
      (operatorInfo ? p(esc(operatorInfo), `font-size:11.5px;line-height:1.6;color:#a0a0a0;margin-top:10px;`) : "") +
      `</td></tr>`,
  );

  const html =
    `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title>` +
    `<style>@media (max-width:640px){.wrap{width:100%!important}}</style></head>` +
    `<body style="margin:0;padding:0;background:#ffffff;">` +
    `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:16px 10px 40px;">` +
    `<table role="presentation" class="wrap" width="640" cellpadding="0" cellspacing="0" border="0" style="width:640px;max-width:640px;">${parts.join("")}</table>` +
    `</td></tr></table></body></html>`;

  // ---------- 텍스트 버전 ----------
  const L = [];
  L.push(`AI마중 브리핑 · ${koreanDate(issue.date)}`, `웹에서 보기: ${webUrl}`, "", lead.title);
  if (hookTopic) L.push(`${hookTopic.name} 이야기, AI마중이 다룬 ${hookTopic.n}건: ${site}/topics/${hookTopic.slug}/`);
  L.push("", "📊 AI 트래커 (누적 기록 · 최근 30일 · 직전 30일 대비)");
  for (const r of rows) L.push(`- ${r.label}: 누적 ${r.total}건 · 최근 30일 ${r.now}건 (${r.diff > 0 ? "+" + r.diff : r.diff})`);
  L.push("", "☀️ AI 모닝");
  for (const s of main) L.push(`▪ ${s.title}. ${s.summary}`);
  if (chart) {
    L.push("", `📈 오늘의 차트: ${chart.title}`);
    for (const i of chart.items.slice(0, 6)) L.push(`- ${i.label}: ${i.display ?? i.value}`);
    L.push(`${site}/charts/${chart.slug}/`);
  }
  for (const s of main) {
    L.push("", `[${categoryLabels[s.category]?.en ?? ""}] ${s.title}`, `▪ ${s.summary}`);
    for (const f of (s.facts ?? []).slice(0, 4)) L.push(`▪ ${f}`);
    if (s.whyItMatters) L.push(`▪ 왜 중요한가. ${s.whyItMatters}`);
    if (s.whatChanges) L.push(`▪ 그래서 나한테는? ${s.whatChanges}`);
    L.push(`출처: ${s.sourceName} ${s.sourceUrl} · 발표 ${fmtDot(s.eventDate)}`, `AI마중에서 읽기: ${storyUrl(s)}`);
  }
  if (roundup.length) {
    L.push("", "📋 헤드라인 라운드업");
    for (const s of roundup) L.push(`· ${s.title} — ${firstSentence(s.summary)} — ${s.sourceName} ${storyUrl(s)}`);
  }
  if (terms.length) {
    L.push("", "📚 오늘의 AI 용어");
    for (const t of terms) L.push(`${t.term} (${t.en}) — ${t.meaning}`, `  “${t.sentence}” — ${t.story.title}`);
  }
  L.push("", "—", "AI마중", `웹사이트: ${site}/`, `지난 브리핑: ${archiveUrl}`, `수신 거부: ${unsubscribeUrl}`);
  if (operatorInfo) L.push(operatorInfo);

  return { subject, preheader, html, text: L.join("\n") };
}

function firstSentence(t, max = 90) {
  const s = String(t ?? "").split(/(?<=[.!?。])\s/)[0];
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}
