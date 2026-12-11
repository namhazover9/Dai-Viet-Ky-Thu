import React from "react";
import Link from "next/link";
import { ExternalLink, BookMarked, CheckCircle, Eye } from "lucide-react";
import {
  ContentBlock,
  getEntityHref,
  getEntityRoutePrefix,
  getEntityTypeLabel,
  INFOBOX_LABELS,
  InlineSegment,
  TocHeading,
  WikiAliasEntry,
} from "@/types/wiki";
import { WikiLinkHover } from "./WikiLinkHover";
import { ArticleDiscussion } from "./ArticleDiscussion";

function renderSegments(segments: InlineSegment[]) {
  return segments.map((seg, i) => {
    if (seg.type === "wikilink") {
      return (
        <WikiLinkHover key={`${seg.slug}-${i}`} slug={seg.slug} href={seg.href}>
          {seg.displayText}
        </WikiLinkHover>
      );
    }
    return <React.Fragment key={i}>{seg.content}</React.Fragment>;
  });
}

export function WikiArticleView({
  article,
  infobox,
  sources,
  blocks,
  toc,
  linkedEntities,
  contextualProducts,
  relatedArticles,
}: {
  article: {
    id: string;
    slug: string;
    entityType: string;
    title: string;
    subtitle: string | null;
    summary: string;
    thumbnailUrl: string | null;
    cardImageUrl: string | null;
    viewCount: number;
    era: { name: string; slug: string };
    comments: Array<{
      id: string;
      authorName: string;
      content: string;
      createdAt: Date;
    }>;
  };
  infobox: Record<string, unknown>;
  sources: string[];
  blocks: ContentBlock[];
  toc: TocHeading[];
  linkedEntities: WikiAliasEntry[];
  contextualProducts: Array<{
    id: string;
    slug: string;
    title: string;
    priceDisplay: string;
    badgeText: string | null;
  }>;
  relatedArticles: Array<{
    id: string;
    slug: string;
    entityType: string;
    title: string;
    displayDate: string | null;
  }>;
}) {
  const typeLabel = getEntityTypeLabel(article.entityType);
  const routePrefix = getEntityRoutePrefix(article.entityType);
  const portrait =
    article.cardImageUrl || article.thumbnailUrl || "/images/background1.jpg";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* ================================================================
            CỘT TRÁI (2 CỘT ~210px): MỤC LỤC BÀI VIẾT TỰ ĐỘNG (STICKY TOC)
            ================================================================ */}
        <aside className="hidden lg:block lg:col-span-2 sticky top-24">
          <div className="bg-surface border border-border-default rounded-md p-4 space-y-2.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-brand dark:text-gold">
              Mục lục bài viết
            </div>
            <nav className="space-y-1 text-xs">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block py-1.5 px-2 rounded-sm hover:bg-card hover:text-brand dark:hover:text-gold transition ${
                    item.level === 3
                      ? "pl-4 text-ink-secondary"
                      : "font-medium text-ink-primary"
                  }`}
                >
                  {item.text}
                </a>
              ))}
              {sources.length > 0 && (
                <a
                  href="#nguon-su-lieu"
                  className="block py-1.5 px-2 rounded-sm font-medium text-ink-secondary hover:bg-card hover:text-brand transition"
                >
                  Nguồn sử liệu
                </a>
              )}
              <a
                href="#thao-luan"
                className="block py-1.5 px-2 rounded-sm font-medium text-ink-secondary hover:bg-card hover:text-brand transition"
              >
                Thảo luận ({article.comments.length})
              </a>
            </nav>
          </div>
        </aside>

        {/* ================================================================
            CỘT GIỮA (7 CỘT ~680px): NỘI DUNG BÀI KHẢO CỨU & WIKI-LINK HOVER
            ================================================================ */}
        <article className="lg:col-span-7 min-w-0 space-y-6">
          {/* Breadcrumb & Verification Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
            <div>
              <Link href="/" className="hover:underline">
                Trang chủ
              </Link>{" "}
              /{" "}
              <Link href={routePrefix} className="hover:underline">
                {typeLabel}
              </Link>{" "}
              /{" "}
              <Link
                href={`${routePrefix}?era=${article.era.slug}`}
                className="hover:underline"
              >
                {article.era.name}
              </Link>
            </div>
            <div className="inline-flex items-center gap-3 text-wiki-link font-medium">
              <span className="inline-flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Đã đối chiếu chính sử
              </span>
              <span className="inline-flex items-center gap-1 text-ink-secondary">
                <Eye className="w-3.5 h-3.5" />{" "}
                {article.viewCount.toLocaleString("vi-VN")} lượt đọc
              </span>
            </div>
          </div>

          {/* Title & Sino-Vietnamese Subtitle */}
          <header className="space-y-2">
            <h1 className="font-serif font-bold text-3xl sm:text-4xl text-ink-primary leading-tight">
              {article.title}
            </h1>
            {article.subtitle && (
              <p className="font-serif text-base sm:text-lg text-ink-secondary">
                {article.subtitle}
              </p>
            )}
          </header>

          {/* Lead Summary Box */}
          <div className="bg-card border-l-4 border-l-brand border border-border-strong rounded-md p-4 sm:p-5 text-[15px] leading-7 text-ink-primary shadow-xs">
            {article.summary}
          </div>

          {/* Main Structured Wiki Blocks */}
          <div className="space-y-5 text-[16px] leading-[1.8] text-ink-primary">
            {blocks.map((b, idx) => {
              if (b.type === "h2") {
                return (
                  <h2
                    key={idx}
                    id={b.id}
                    className="scroll-mt-24 font-serif font-bold text-2xl text-ink-primary pt-4 pb-2 border-b border-border-default"
                  >
                    {b.text}
                  </h2>
                );
              }
              if (b.type === "h3") {
                return (
                  <h3
                    key={idx}
                    id={b.id}
                    className="scroll-mt-24 font-serif font-semibold text-lg text-ink-primary pt-2"
                  >
                    {b.text}
                  </h3>
                );
              }
              if (b.type === "quote") {
                return (
                  <blockquote
                    key={idx}
                    className="border-l-4 border-gold bg-surface px-4 py-3 rounded-r-sm font-serif italic text-ink-secondary"
                  >
                    {b.text}
                  </blockquote>
                );
              }
              if (b.type === "list") {
                return (
                  <ul key={idx} className="list-disc pl-6 space-y-2">
                    {b.items.map((it, li) => (
                      <li key={li}>{renderSegments(it)}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={idx}>{renderSegments(b.segments)}</p>;
            })}
          </div>

          {/* Auto Wiki-link Summary Strip */}
          {linkedEntities.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs text-ink-secondary">
                Từ khóa Wiki liên kết trong bài (rê chuột để xem nhanh):
              </span>
              {linkedEntities.map((le) => (
                <WikiLinkHover
                  key={le.slug}
                  slug={le.slug}
                  href={getEntityHref(le.entityType, le.slug)}
                >
                  <span className="inline-block px-2 py-0.5 rounded-sm bg-wiki-bg text-xs">
                    {le.title}
                  </span>
                </WikiLinkHover>
              ))}
            </div>
          )}

          {/* Citations & Historical Sources */}
          {sources.length > 0 && (
            <section
              id="nguon-su-lieu"
              className="scroll-mt-24 bg-surface border border-border-default rounded-md p-4 sm:p-5 space-y-2"
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-ink-primary">
                <BookMarked className="w-4 h-4 text-brand dark:text-gold" />
                <span>Nguồn sử liệu tham khảo</span>
              </div>
              <ol className="list-decimal pl-5 space-y-1 text-xs text-ink-secondary">
                {sources.map((src, i) => (
                  <li key={i}>{src}</li>
                ))}
              </ol>
            </section>
          )}

          {/* Related Historical Entities in Same Era */}
          {relatedArticles.length > 0 && (
            <section className="space-y-2.5 pt-2">
              <h3 className="font-serif font-bold text-base text-ink-primary">
                Mục từ cùng thời kỳ ({article.era.name})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedArticles.map((ra) => (
                  <Link
                    key={ra.id}
                    href={getEntityHref(ra.entityType, ra.slug)}
                    className="p-3 rounded-md bg-card border border-border-default hover:border-brand transition"
                  >
                    <div className="font-serif font-bold text-sm text-ink-primary truncate">
                      {ra.title}
                    </div>
                    {ra.displayDate && (
                      <div className="font-mono text-[11px] text-wiki-link mt-0.5">
                        {ra.displayDate}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Community Discussion & Error Reporting */}
          <ArticleDiscussion
            articleId={article.id}
            initialComments={article.comments.map((c) => ({
              id: c.id,
              authorName: c.authorName,
              content: c.content,
              createdAt: c.createdAt.toISOString(),
            }))}
          />
        </article>

        {/* ================================================================
            CỘT PHẢI (3 CỘT ~310px): KHUNG INFOBOX CỐ ĐỊNH & SÁCH SHOPEE LIÊN QUAN
            ================================================================ */}
        <aside className="lg:col-span-3 space-y-5 lg:sticky lg:top-24">
          {/* Fixed-Schema Historical Infobox */}
          <div className="bg-card border border-border-strong rounded-lg overflow-hidden shadow-card">
            <div className="bg-brand text-ink-inverse px-4 py-3 text-center">
              <div className="font-serif font-bold text-base">
                {article.title}
              </div>
              <div className="text-[11px] text-gold mt-0.5">
                {typeLabel} • {article.era.name}
              </div>
            </div>

            <div className="bg-surface p-3 border-b border-border-default flex justify-center">
              <img
                src={portrait}
                alt={article.title}
                className="max-h-56 w-auto rounded-sm object-contain border border-border-default"
              />
            </div>

            <dl className="p-4 divide-y divide-border-default text-xs">
              {Object.entries(infobox).map(([key, val]) => {
                if (!val) return null;
                const displayVal = Array.isArray(val)
                  ? val.join("; ")
                  : String(val);
                return (
                  <div
                    key={key}
                    className="py-2.5 first:pt-0 last:pb-0 grid grid-cols-12 gap-2"
                  >
                    <dt className="col-span-5 text-ink-secondary font-medium">
                      {INFOBOX_LABELS[key] || key}
                    </dt>
                    <dd className="col-span-7 text-ink-primary font-semibold">
                      {displayVal}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Contextual Shopee Bookshelf Recommendations */}
          {contextualProducts.length > 0 && (
            <div className="bg-surface border border-border-default rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-ink-primary">
                  Tủ Sách Liên Quan
                </span>
                <Link
                  href="/tu-sach"
                  className="text-[11px] font-semibold text-shopee hover:underline"
                >
                  Tủ sách →
                </Link>
              </div>

              {contextualProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-card border border-border-default rounded-md p-3 space-y-2"
                >
                  {p.badgeText && (
                    <span className="inline-block px-2 py-0.5 rounded-sm bg-shopee-bg text-shopee text-[10px] font-semibold">
                      {p.badgeText}
                    </span>
                  )}
                  <div className="font-semibold text-xs text-ink-primary leading-snug">
                    {p.title}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono font-bold text-xs text-shopee">
                      {p.priceDisplay}
                    </span>
                    <a
                      href={`/out/product/${p.slug}?src=ARTICLE_SIDEBAR&articleId=${article.id}`}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-shopee text-white text-[11px] font-semibold hover:opacity-90 transition"
                    >
                      <span>Mua Shopee</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
