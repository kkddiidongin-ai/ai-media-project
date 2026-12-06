#!/usr/bin/env node
/**
 * 기사 날짜 검수 (2026-12-06 운영자 요청): 사이트에 표시한 발표일(eventDate)이 원문 페이지의 실제 게시일과 맞는지
 *
 *   node scripts/qa/audit-source-dates.mjs [--only slug1,slug2] [--limit N] [--out ingest/log/date-audit]
 *
 * 원문 페이지를 한 번씩 열어 게시일을 읽는다 (JSON-LD datePublished → article:published_time 등 meta → <time datetime>).
 * 판정 (원문 게시일을 한국 시간·UTC·표기 그대로 세 가지로 보고 가장 가까운 것):
 *   MATCH    : 발표일과 같은 날
 *   NEAR     : 하루 차이 (시간대 차이로 설명 가능)
 *   MISMATCH : 이틀 이상 차이 → 수정 후보
 *   CHECK    : <time> 태그로만 찾은 날짜가 2일 이상 차이 — 관련 글 날짜일 수 있어 사람이 확인
 *   UNKNOWN  : 원문을 못 열었거나(403·404 등) 게시일 표기를 찾지 못함 — 우회하지 않는다
 * 원칙: 정직한 User-Agent, 403·robots·유료벽 우회 없음, 본문 저장 없음 (날짜만 기록).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const UA = "AI-Majung-DateAudit/1.0 (+https://aimajung.com; date check only)";

export const kstDate = (iso) => new Date(Date.parse(iso) + 9 * 3600 * 1000).toISOString().slice(0, 10);
export const utcDate = (iso) => new Date(Date.parse(iso)).toISOString().slice(0, 10);
const dayDiff = (a, b) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86400000);

/** HTML에서 게시일 찾기 (순수 함수 — 테스트용) */
export function extractPublished(html) {
  const tries = [];
  // 1) JSON-LD
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (o) => {
        if (!o || typeof o !== "object") return;
        if (Array.isArray(o)) return o.forEach(walk);
        if (typeof o.datePublished === "string") tries.push({ value: o.datePublished, method: "json-ld datePublished" });
        if (o["@graph"]) walk(o["@graph"]);
      };
      walk(JSON.parse(m[1].trim()));
    } catch {
      /* 깨진 JSON-LD는 건너뜀 */
    }
  }
  // 2) meta
  const metaNames = ["article:published_time", "og:article:published_time", "datePublished", "date", "pubdate", "publishdate", "publish-date", "publish_date", "dc.date.issued", "dc.date", "parsely-pub-date", "sailthru.date", "citation_publication_date", "published_time"];
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0];
    const key = (/\b(?:property|name|itemprop)=["']([^"']+)["']/i.exec(tag)?.[1] ?? "").toLowerCase();
    const content = /\bcontent=["']([^"']+)["']/i.exec(tag)?.[1];
    if (content && metaNames.includes(key)) tries.push({ value: content, method: `meta ${key}` });
  }
  // 2.5) 페이지에 실린 데이터(JSON)의 게시일 필드 (Next.js 등 — openai.com은 JSON-LD·meta가 없음)
  for (const key of ["datePublished", "publishedAt", "publicationDate", "publishDate", "published_at", "publishedDate", "firstPublishedAt"]) {
    const m = new RegExp(`\\\\?"${key}\\\\?"\\s*:\\s*\\\\?"(\\d{4}-\\d{2}-\\d{2}[^"\\\\]*)`).exec(html);
    if (m) tries.push({ value: m[1], method: `data ${key}` });
  }
  // 3) <time datetime>
  const t = /<time\b[^>]*\bdatetime=["']([^"']+)["']/i.exec(html);
  if (t) tries.push({ value: t[1], method: "time datetime" });
  for (const x of tries) {
    const v = x.value.trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(v) && !Number.isNaN(Date.parse(v))) return { iso: v, method: x.method };
  }
  return null;
}

/** 판정 (순수 함수 — 테스트용) */
export function judge(eventDate, iso) {
  if (!iso) return { verdict: "UNKNOWN", diff: null };
  const raw = iso.slice(0, 10);
  const hasTime = /T\d{2}:\d{2}/.test(iso);
  const cands = hasTime ? [kstDate(iso), utcDate(iso), raw] : [raw];
  const diffs = cands.map((d) => dayDiff(eventDate, d));
  const best = diffs.reduce((a, b) => (Math.abs(b) < Math.abs(a) ? b : a));
  return { verdict: best === 0 ? "MATCH" : Math.abs(best) === 1 ? "NEAR" : "MISMATCH", diff: best, sourceDateKst: hasTime ? kstDate(iso) : raw };
}

function loadStories() {
  const dir = path.join(ROOT, "content/stories");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));
}

async function audit(s) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(s.sourceUrl, { headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml" }, redirect: "follow", signal: ctrl.signal });
    if (!res.ok) return { status: res.status, found: null, ...judge(s.eventDate, null), reason: `HTTP ${res.status}` };
    const html = (await res.text()).slice(0, 600_000);
    const found = extractPublished(html);
    const j = judge(s.eventDate, found?.iso ?? null);
    // <time> 태그만으로 찾은 날짜는 '관련 글'·'업데이트' 날짜일 수 있어 (openai.com 실측) 불일치 대신 '확인 필요'로 둔다
    if (found?.method === "time datetime" && j.verdict === "MISMATCH") return { status: res.status, found, ...j, verdict: "CHECK", reason: "<time> 태그 날짜 — 관련 글 날짜일 수 있음" };
    return { status: res.status, found, ...j, reason: found ? null : "게시일 표기 없음" };
  } catch (e) {
    return { status: 0, found: null, ...judge(s.eventDate, null), reason: e.name === "AbortError" ? "시간 초과" : "연결 실패" };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = (k) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : null);
  const only = arg("--only")?.split(",").map((x) => x.trim());
  const limit = Number(arg("--limit") || 0);
  const out = path.join(ROOT, arg("--out") || "ingest/log/date-audit");
  let stories = loadStories();
  if (only) stories = stories.filter((s) => only.includes(s.slug));
  if (limit) stories = stories.slice(0, limit);

  const results = [];
  let i = 0;
  const lastHit = new Map(); // 같은 사이트는 1초 간격
  const worker = async () => {
    while (i < stories.length) {
      const s = stories[i++];
      const host = new URL(s.sourceUrl).host;
      const wait = (lastHit.get(host) ?? 0) + 1000 - Date.now();
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      lastHit.set(host, Date.now());
      const r = await audit(s);
      results.push({ slug: s.slug, title: s.title, eventDate: s.eventDate, sourcePublishedAt: s.sourcePublishedAt, publishedAt: s.publishedAt, sourceName: s.sourceName, sourceUrl: s.sourceUrl, ...r });
      if (results.length % 50 === 0) console.log(`… ${results.length}/${stories.length}`);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  results.sort((a, b) => a.slug.localeCompare(b.slug));

  const count = (v) => results.filter((r) => r.verdict === v).length;
  const summary = { checkedAt: new Date().toISOString(), total: results.length, MATCH: count("MATCH"), NEAR: count("NEAR"), MISMATCH: count("MISMATCH"), CHECK: count("CHECK"), UNKNOWN: count("UNKNOWN") };
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(`${out}.json`, JSON.stringify({ summary, results }, null, 1) + "\n");
  const L = [`# 기사 날짜 검수 (${summary.checkedAt.slice(0, 16)} UTC)`, "", `전체 ${summary.total} · 일치 ${summary.MATCH} · 하루 차이 ${summary.NEAR} · **불일치 ${summary.MISMATCH}** · 확인 필요(<time> 태그) ${summary.CHECK} · 확인 불가 ${summary.UNKNOWN}`, ""];
  const table = (v, title) => {
    const rows = results.filter((r) => r.verdict === v);
    if (!rows.length) return;
    L.push(`## ${title} (${rows.length})`, "", "| 기사 | 사이트 발표일 | 원문 게시일(KST) | 차이 | 근거 |", "|---|---|---|---|---|");
    for (const r of rows) L.push(`| [${r.slug}](${r.sourceUrl}) | ${r.eventDate} | ${r.sourceDateKst ?? "-"} | ${r.diff ?? "-"} | ${r.found?.method ?? r.reason ?? ""} |`);
    L.push("");
  };
  table("MISMATCH", "불일치 — 수정 후보");
  table("NEAR", "하루 차이 — 시간대 확인");
  table("CHECK", "확인 필요 — <time> 태그로만 찾은 날짜");
  table("UNKNOWN", "확인 불가");
  fs.writeFileSync(`${out}.md`, L.join("\n") + "\n");
  console.log(JSON.stringify(summary));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
