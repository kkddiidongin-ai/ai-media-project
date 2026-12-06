import Link from "next/link";
import { SubscribeCta } from "@/components/newsletter/SubscribeCta";
import { SubscriberCountCard } from "@/components/newsletter/SubscriberCountCard";
import { subscriberCountForDisplay } from "@/config/subscribers";
import { ChartVisual } from "@/components/news/ChartView";
import { StoryBody, StoryBrief, StoryRow } from "@/components/news/Story";
import { DarkCard, PaperCard, SectionLabel, WideLink, Wrap } from "@/components/ui";
import { chartCategoryLabels } from "@/config/labels";
import { siteConfig } from "@/config/site";
import { getCharts, getIssues, topicCounts } from "@/lib/news";
import { chartHref, formatDate, formatLongDate, formatShortDate, issueHref, storyHref, topicHref } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

// 홈 설명은 검색 결과용으로 80자 이내 (네이버 서치어드바이저 권장). 다른 페이지 기본 설명은 siteConfig.description 그대로
export const metadata = pageMetadata({
  path: "/",
  description: "AI마중은 OpenAI, 구글, 앤트로픽 등 주요 AI 기업의 최신 뉴스와 기술 변화를 공식 발표를 바탕으로 쉽고 정확하게 전합니다.",
});

/**
 * 홈 (2026-12 데일리 브리핑 개편): 오늘의 AI마중(날짜 → AI 모닝 한 줄 요약·목차 → 메일 구독 → 브리핑 전문 → MORE)
 * → AI차트 → 최근 AI 뉴스 → 지난 브리핑 → 주요 Topic.
 */
export default function HomePage() {
  const issues = getIssues();
  const latest = issues[0];
  const charts = getCharts();
  const leadChart = charts.find((c) => c.type === "bar") ?? charts[0];
  const shownSlugs = new Set(latest?.stories.map((s) => s.slug));
  // 기사가 많은 날(6건 이상)은 상위 5건을 '오늘의 꼭지'로 전문을 싣고, 나머지는 MORE로 짧게 (뉴스레터 상세와 같은 기준)
  const all = latest?.stories ?? [];
  const main = all.length >= 6 ? all.slice(0, 5) : all;
  const more = all.length >= 6 ? all.slice(5) : [];
  const recent = issues
    .slice(1)
    .flatMap((i) => i.stories)
    .filter((s) => !shownSlugs.has(s.slug))
    .slice(0, siteConfig.home.recentStories);
  const past = issues.slice(1, 1 + siteConfig.home.pastIssues);
  const topics = topicCounts().filter((t) => t.count > 0);

  return (
    <>
      <h1 className="sr-only">{siteConfig.name} — 오늘의 AI 데일리 브리핑</h1>

      {/* 브랜드 소개 한 줄: 왜 '마중'인지 (헤더의 브랜드명·메시지 바로 아래) */}
      <Wrap className="pt-[22px]">
        <p className="text-[14px] leading-[1.7] text-night-muted">
          <strong className="font-bold text-night-text">{siteConfig.descriptor}</strong> {siteConfig.intro}
        </p>
      </Wrap>

      {latest ? (
        <Wrap className="pt-[26px]">
          {/* 오늘의 AI마중 — 하루 한 편 데일리 브리핑 (2026-12: AI순살식 홈. 목차 → 구독 → 브리핑 전문) */}
          <PaperCard>
            <header className="bg-ink px-6 py-7 text-paper sm:px-9">
              <p className="text-[12px] font-extrabold tracking-[0.12em] text-night-accent">오늘의 AI마중 · DAILY BRIEFING</p>
              <h2 className="mt-1 text-[24px] font-bold tracking-[-0.02em] text-white sm:text-[28px]">
                <time dateTime={latest.date}>{formatLongDate(latest.date)}</time>
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-night-muted">
                매일 아침 5분, 꼭 알아야 할 AI 소식만 공식 발표로 확인해 정리합니다 · 오늘 {latest.stories.length}건
              </p>
            </header>

            {/* AI 모닝: 한 줄 요약 = 목차 (누르면 아래 본문으로) */}
            <nav aria-labelledby="home-morning" className="border-b border-line bg-surface px-6 py-5 sm:px-9">
              <h3 id="home-morning" className="mb-3 text-[11px] font-extrabold tracking-[0.1em] text-accent">
                AI 모닝 · 오늘의 {main.length}꼭지
              </h3>
              <ol className="space-y-3">
                {main.map((s, i) => (
                  <li key={s.slug} className="grid grid-cols-[1.75rem_minmax(0,1fr)] text-[14px] leading-[1.65]">
                    <span className="font-mono text-[12px] leading-[23px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <p>
                      <a href={`#${s.slug}`} className="font-bold text-ink hover:underline hover:underline-offset-4">
                        {s.title}
                      </a>
                      <span className="mt-0.5 block text-[13px] text-ink-soft">{s.summary}</span>
                    </p>
                  </li>
                ))}
              </ol>
              {more.length > 0 ? (
                <p className="mt-3 text-[12.5px] text-ink-soft">
                  <a href="#home-more" className="font-semibold hover:underline hover:underline-offset-4">
                    + 같은 날 다른 소식 {more.length}건 →
                  </a>
                </p>
              ) : null}
              {latest.backfilled ? (
                <p className="mt-3 text-[11.5px] leading-[18px] text-muted">이 호는 {formatDate(latest.compiledAt)}에 공식 원문을 확인해 정리했습니다.</p>
              ) : null}
            </nav>

            <div className="border-b border-line px-6 py-5 sm:px-9">
              <Link
                href="/newsletter/subscribe/"
                className="flex items-center justify-between gap-3 rounded-[8px] bg-ink px-5 py-4 text-paper hover:opacity-90"
              >
                <span>
                  <span className="block text-[15px] font-extrabold">매일 아침 메일로 받기</span>
                  <span className="mt-0.5 block text-[12.5px] text-night-muted">평일 아침, 이 브리핑을 그대로 보내드립니다 · 무료</span>
                </span>
                <span aria-hidden className="text-[18px]">→</span>
              </Link>
            </div>

            {/* 브리핑 전문 */}
            <p className="px-6 pt-6 text-[11px] font-extrabold tracking-[0.12em] text-accent sm:px-9">브리핑 전문</p>
            <div className="divide-y divide-line">
              {main.map((s, i) => (
                <StoryBody key={s.slug} s={s} number={i + 1} linkTitle preview />
              ))}
            </div>
            {more.length > 0 ? (
              <section aria-labelledby="home-more" className="border-t-4 border-line bg-surface">
                <h3 id="home-more" className="scroll-mt-28 px-6 pt-6 text-[11px] font-extrabold tracking-[0.12em] text-accent sm:px-9">
                  MORE <span className="font-semibold tracking-normal text-muted">· 같은 날 나온 다른 소식 {more.length}건</span>
                </h3>
                <div className="divide-y divide-line">
                  {more.map((s, i) => (
                    <StoryBrief key={s.slug} s={s} number={main.length + i + 1} />
                  ))}
                </div>
              </section>
            ) : null}
          </PaperCard>
          <WideLink href={issueHref(latest.date)}>이 브리핑 따로 보기 · 공유하기</WideLink>
          {/* 구독 영역: 구독자 수 카드는 표시할 수 있을 때만(확인된 값 · 개발 미리보기) 옆에 둔다. 모바일은 아래로 */}
          {subscriberCountForDisplay() !== null ? (
            <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-stretch">
              <SubscribeCta />
              <SubscriberCountCard />
            </div>
          ) : (
            <SubscribeCta className="mt-6" />
          )}
        </Wrap>
      ) : null}

      <Wrap className="mt-14 space-y-14">
        {/* AI차트 */}
        {leadChart ? (
          <section aria-labelledby="home-chart">
            <SectionLabel href="/chart/" more="AI차트 전체">
              <span id="home-chart">AI차트</span>
            </SectionLabel>
            <PaperCard>
              <div className="px-6 py-6 sm:px-9">
                <p className="text-[11px] font-extrabold tracking-[0.08em] text-accent">
                  {chartCategoryLabels[leadChart.category] ?? leadChart.category} · CHECKED {formatDate(leadChart.checkedAt)}
                </p>
                <h3 className="mt-1.5 text-[19px] font-bold leading-snug text-ink">
                  <Link href={chartHref(leadChart.slug)} className="hover:underline hover:underline-offset-4">
                    {leadChart.title}
                  </Link>
                </h3>
                <div className="mt-4">
                  <ChartVisual chart={leadChart} />
                </div>
              </div>
            </PaperCard>
            {charts.length > 1 ? <WideLink href="/chart/">{charts.length - 1}개 차트 더 보기</WideLink> : null}
          </section>
        ) : null}

        {/* 최근 AI 뉴스 */}
        {recent.length > 0 ? (
          <section aria-labelledby="home-recent">
            <SectionLabel href="/newsletters/" more="뉴스레터 전체">
              <span id="home-recent">최근 AI 뉴스</span>
            </SectionLabel>
            <DarkCard className="divide-y divide-night-line px-5">
              {recent.map((s) => (
                <StoryRow key={s.slug} s={s} />
              ))}
            </DarkCard>
          </section>
        ) : null}

        {/* 지난 뉴스레터 */}
        {past.length > 0 ? (
          <section aria-labelledby="home-past">
            <SectionLabel href="/newsletters/" more="전체 보기">
              <span id="home-past">지난 브리핑</span>
            </SectionLabel>
            <DarkCard className="divide-y divide-night-line">
              {past.map((issue) => (
                <div key={issue.date} className="px-5 py-4">
                  <Link href={issueHref(issue.date)} className="font-mono text-[12.5px] font-semibold text-night-muted hover:text-night-text">
                    {formatShortDate(issue.date)}
                  </Link>
                  <ul className="mt-2 space-y-1.5 border-l border-night-line pl-3">
                    {issue.stories.slice(0, 5).map((s) => (
                      <li key={s.slug} className="text-[14px] leading-snug">
                        <Link href={storyHref(s.slug)} className="text-night-text hover:underline hover:underline-offset-4">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </DarkCard>
          </section>
        ) : null}

        {/* 주요 Topic */}
        <section aria-labelledby="home-topics">
          <SectionLabel href="/topics/" more="주제별 전체">
            <span id="home-topics">주요 Topic</span>
          </SectionLabel>
          <ul className="flex flex-wrap gap-2">
            {topics.slice(0, 20).map(({ topic, count }) => (
              <li key={topic.slug}>
                <Link
                  href={topicHref(topic.slug)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-night-line bg-night-raise px-3 py-1.5 text-[13px] font-semibold text-night-text hover:border-night-muted"
                >
                  {topic.name}
                  <span className="font-mono text-[12px] text-night-accent">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Wrap>
    </>
  );
}
