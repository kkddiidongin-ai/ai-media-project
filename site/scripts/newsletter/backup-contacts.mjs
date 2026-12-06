#!/usr/bin/env node
/**
 * 구독자 명단 주간 백업 (2026-12-06 운영자 요청)
 *
 *   node scripts/newsletter/backup-contacts.mjs [--dry-run]
 *
 * Resend에 저장된 AI마중 구독자(Segment 연락처 전체: 구독 중 + 해지)를 CSV로 만들어
 * 운영자 받은편지함(NEWSLETTER_BACKUP_TO)에 첨부 파일로 보낸다.
 *
 * - 명단은 공개 저장소·Actions 기록·로그에 남기지 않는다 (메일 첨부로만 전달, 로그에는 인원 수만)
 * - 개별 발송(/emails API) 1통 = 무료 한도(월 3,000통·하루 100통) 중 1통
 * - --dry-run: 명단을 받아 인원 수만 출력 (메일 보내지 않음)
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resend } from "resend";
import { listSegmentMembers, loadConfig, loadEnvLocal, parseArgs, resolveSegment, sendSettings } from "./lib.mjs";

/** CSV 한 칸 (쉼표·따옴표·줄바꿈 처리, 수식 주입 방지) */
export function csvCell(v) {
  let s = v === null || v === undefined ? "" : Array.isArray(v) ? v.join("|") : typeof v === "object" ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** 연락처 목록 → CSV (순수 함수 — 테스트용) */
export function contactsCsv(contacts) {
  const rows = [["email", "status", "created_at", "first_name", "last_name", "interests"]];
  for (const c of [...contacts].sort((a, b) => String(a.created_at ?? "").localeCompare(String(b.created_at ?? "")))) {
    rows.push([c.email, c.unsubscribed ? "unsubscribed" : "subscribed", c.created_at ?? "", c.first_name ?? "", c.last_name ?? "", c.properties?.interests ?? ""]);
  }
  return "﻿" + rows.map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n"; // BOM: 엑셀에서 한글 깨짐 방지
}

const kstDate = (d = new Date()) => new Date(d.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);

async function main() {
  loadEnvLocal();
  const args = parseArgs(process.argv.slice(2));
  const config = await loadConfig();
  const settings = sendSettings(process.env, config.newsletterConfig);
  if (!settings.apiKey) throw new Error("RESEND_API_KEY가 없습니다");
  const to = (process.env.NEWSLETTER_BACKUP_TO || "").trim();
  if (!args["dry-run"] && !config.normalizeEmail(to)) throw new Error("백업 받을 주소(NEWSLETTER_BACKUP_TO)가 없거나 형식이 맞지 않습니다");

  const resend = new Resend(settings.apiKey);
  const segment = await resolveSegment(resend, { fallbackId: settings.segmentId });
  const contacts = await listSegmentMembers(resend, segment.id);
  const active = contacts.filter((c) => !c.unsubscribed).length;
  const date = kstDate();
  console.log(`구독자 명단: 전체 ${contacts.length}명 (구독 중 ${active} · 해지 ${contacts.length - active})`);
  if (args["dry-run"]) return console.log("--dry-run: 메일을 보내지 않았습니다");

  const csv = contactsCsv(contacts);
  const r = await resend.emails.send({
    from: settings.from,
    to: [to],
    subject: `[AI마중] 구독자 명단 백업 ${date} · 구독 중 ${active}명`,
    text: [
      `AI마중 구독자 명단 주간 백업입니다 (${date}, 한국 시간).`,
      ``,
      `전체 연락처 ${contacts.length}명 · 구독 중 ${active}명 · 해지 ${contacts.length - active}명`,
      `Resend 무료 요금제 연락처 한도: 1,000명`,
      ``,
      `첨부한 CSV는 엑셀에서 바로 열 수 있습니다. 개인정보이므로 공유하지 말고 안전한 곳에 보관하세요.`,
      `이 메일은 GitHub Actions 'AI마중 구독자 백업'이 매주 월요일 자동으로 보냅니다.`,
    ].join("\n"),
    attachments: [{ filename: `aimajung-subscribers-${date}.csv`, content: Buffer.from(csv, "utf8").toString("base64") }],
  });
  if (r.error) throw new Error(`백업 메일 발송 실패: ${r.error.name}${r.error.statusCode ? ` (${r.error.statusCode})` : ""}`);
  console.log(`백업 메일 발송 완료 · id ${r.data.id}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await main();
  } catch (e) {
    console.error(e instanceof Error ? e.message : String(e));
    process.exitCode = 1;
  }
}
