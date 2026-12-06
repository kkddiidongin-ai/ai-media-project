#!/usr/bin/env node
/**
 * 매일 아침 데일리 브리핑 자동 발송 (2026-12 · AI순살식 평일 아침 메일)
 *
 *   node scripts/newsletter/daily-auto.mjs [--dry-run] [--today YYYY-MM-DD]
 *
 * 하는 일 (GitHub Actions newsletter-daily.yml이 평일 아침에 부른다):
 *   1) 켜기 스위치 NEWSLETTER_DAILY_AUTO_ENABLED=true 가 아니면 아무것도 하지 않는다.
 *   2) 보낼 호를 고른다: 아직 이 Segment에 보내지 않은 가장 최근 호(사건 날짜 기준) 중
 *      오늘(한국 시간)로부터 NEWSLETTER_DAILY_MAX_AGE_DAYS일(기본 5일) 이내인 것.
 *      없으면 "보낼 새 브리핑 없음"으로 정상 종료한다 (오래된 소식을 뒤늦게 보내지 않음).
 *   3) 같은 한국 날짜에 자동 브리핑을 이미 보냈으면 보내지 않는다 (하루 1통).
 *   4) 저장된 연락처 수(구독 해지자 포함)를 실제 목록으로 세고, NEWSLETTER_DAILY_MAX_RECIPIENTS(기본 1,000)를 넘으면 멈춘다
 *      — Resend 단체 발송(Broadcast)은 보낸 통수가 아니라 연락처 수로 요금이 정해진다. 무료 요금제는 연락처 1,000명까지 발송 무제한.
 *        (하루 100통 한도는 개별 발송 /emails API에만 해당 — 2026-12-06 정정). Pro Marketing으로 올리면 이 값을 올린다.
 *   5) Reply-To·수신거부 링크·발신 도메인 등 기존 발송 규칙(send.mjs와 같은 검사)을 모두 통과해야 보낸다.
 *   6) 보낸 기록은 NEWSLETTER_SENT_FILE(기본 ingest/newsletter-sent.json)에 kind: "daily-auto"로 남긴다 (이메일 주소 없음).
 *
 * --dry-run: 외부 호출 없이 무엇을 보낼지만 출력하고 미리보기 HTML을 만든다.
 */
import fs from "node:fs";
import path from "node:path";
import { Resend } from "resend";
import { renderDailyEmail } from "./daily-email.mjs";
import { ROOT, alreadySent, listSegmentMembers, loadConfig, loadEnvLocal, loadIssues, loadStories, parseArgs, resolveSegment, sendSettings } from "./lib.mjs";

class Stop extends Error {}
const stop = (msg) => {
  throw new Stop(msg);
};

/** 한국 시간 오늘 날짜 (YYYY-MM-DD) */
export function kstToday(now = new Date()) {
  return new Date(now.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

const dayDiff = (a, b) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86400000);

/**
 * 보낼 호 고르기 (순수 함수 — 테스트용)
 * @returns {{ issue: object|null, reason: string }}
 */
export function pickDailyIssue({ issues, sent, segmentId, today, maxAgeDays = 5 }) {
  if (sent.some((r) => r.status === "sent" && r.kind === "daily-auto" && r.segmentId === segmentId && kstToday(new Date(r.at)) === today)) {
    return { issue: null, reason: `오늘(${today}) 자동 브리핑을 이미 보냈습니다` };
  }
  for (const issue of issues) {
    const age = dayDiff(today, issue.date);
    if (age < 0) continue; // 미래 날짜 호는 건너뜀
    if (age > maxAgeDays) break; // 날짜순(최신 먼저)이라 이후는 더 오래됨
    if (alreadySent(sent, issue.date, segmentId)) return { issue: null, reason: `가장 최근 호(${issue.date})는 이미 보냈습니다 — 새 기사가 발행되면 다음 날 보냅니다` };
    return { issue, reason: "ok" };
  }
  return { issue: null, reason: `최근 ${maxAgeDays}일 안에 발행된 새 브리핑이 없습니다` };
}

async function main() {
  loadEnvLocal();
  const args = parseArgs(process.argv.slice(2));
  const dry = Boolean(args["dry-run"]);
  if (process.env.NEWSLETTER_DAILY_AUTO_ENABLED !== "true" && !dry) {
    console.log("자동 브리핑 발송이 꺼져 있습니다 (NEWSLETTER_DAILY_AUTO_ENABLED=true 아님). 아무것도 하지 않습니다.");
    return;
  }
  const config = await loadConfig();
  const SENT = process.env.NEWSLETTER_SENT_FILE || path.join(ROOT, "ingest/newsletter-sent.json");
  const sent = fs.existsSync(SENT) ? JSON.parse(fs.readFileSync(SENT, "utf8")) : [];
  const settings = sendSettings(process.env, config.newsletterConfig);
  const today = typeof args.today === "string" ? args.today : kstToday();
  const maxAge = Number(process.env.NEWSLETTER_DAILY_MAX_AGE_DAYS || 5);
  const maxRecipients = Number(process.env.NEWSLETTER_DAILY_MAX_RECIPIENTS || 1000);

  const stories = loadStories();
  const { issue, reason } = pickDailyIssue({ issues: loadIssues(stories), sent, segmentId: settings.segmentId, today, maxAgeDays: maxAge });
  if (!issue) {
    console.log(`보낼 새 브리핑 없음: ${reason}`);
    return;
  }
  const mail = renderDailyEmail(issue, { mode: "broadcast", allStories: stories, config, today });
  const outDir = path.join(ROOT, "ingest/log/newsletter-preview");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, `daily-${issue.date}.html`), mail.html);
  console.log(`보낼 호: ${issue.date} · 기사 ${issue.stories.length}건`);
  console.log(`제목: ${mail.subject}`);
  console.log(`미리보기: ingest/log/newsletter-preview/daily-${issue.date}.html`);

  if (!mail.html.includes("{{{RESEND_UNSUBSCRIBE_URL}}}") || !mail.text.includes("{{{RESEND_UNSUBSCRIBE_URL}}}")) stop("수신거부 링크가 메일에 없습니다. 보내지 않습니다.");
  if (dry) {
    console.log("\n--dry-run: 외부 호출 없이 끝냈습니다.");
    return;
  }
  if (settings.problems.length) stop("설정이 빠져 보낼 수 없습니다:\n- " + settings.problems.join("\n- "));
  if (!settings.replyTo) stop("Reply-To 주소(NEWSLETTER_REPLY_TO)가 없습니다. 실제로 받아 볼 수 있는 받은편지함을 넣어야 보냅니다.");

  const resend = new Resend(settings.apiKey);
  const segment = await resolveSegment(resend, { fallbackId: settings.segmentId });
  const allContacts = await listSegmentMembers(resend, segment.id);
  const members = allContacts.filter((m) => !m.unsubscribed);
  if (members.length === 0) {
    console.log("구독 중인 받는 사람이 없어 보내지 않습니다.");
    return;
  }
  // 요금 기준은 저장된 연락처 수 (구독 해지자도 연락처로 남아 있으면 셈)
  if (allContacts.length > maxRecipients) stop(`저장된 연락처 ${allContacts.length}명이 한도 ${maxRecipients}명을 넘습니다 (Resend 무료 요금제: 연락처 1,000명). Pro Marketing으로 올린 뒤 NEWSLETTER_DAILY_MAX_RECIPIENTS를 늘리세요.`);

  const r = await resend.broadcasts.create({
    name: `AI마중 데일리 ${issue.date}`,
    segmentId: segment.id,
    from: settings.from,
    replyTo: settings.replyTo,
    subject: mail.subject,
    previewText: mail.preheader,
    html: mail.html,
    text: mail.text,
    send: true,
  });
  if (r.error) stop(`Resend 발송 실패: ${r.error.name}${r.error.statusCode ? ` (${r.error.statusCode})` : ""}`);
  const record = { date: issue.date, edition: null, kind: "daily-auto", subject: mail.subject, broadcastId: r.data.id, status: "sent", at: new Date().toISOString(), segmentId: segment.id, recipients: members.length };
  fs.mkdirSync(path.dirname(SENT), { recursive: true });
  fs.writeFileSync(SENT, JSON.stringify([...sent, record], null, 2) + "\n");
  console.log(`\n발송 완료 · broadcast ${r.data.id} · ${members.length}명`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  try {
    await main();
  } catch (e) {
    console.error(e instanceof Error ? e.message : String(e));
    process.exitCode = 1;
  }
}
