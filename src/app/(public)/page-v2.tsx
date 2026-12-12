import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getHomePageData } from "@/lib/wiki-service";
import { HeroCharacterDeck } from "@/components/home/HeroCharacterDeck-v2";
import { TimelineAndBookshelfRow } from "@/components/home/TimelineAndBookshelfRow-v2";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { heroCards, eras, homeProducts, featuredEvents } =
    await getHomePageData();

  return (
    <div>
      {/* ROW 1: Sân khấu Show-up 6 Thẻ bài Nhân vật Lịch sử */}
      <HeroCharacterDeck
        cards={heroCards.map((c) => ({
          slug: c.slug,
          title: c.title,
          displayDate: c.displayDate,
          cardImageUrl: c.cardImageUrl || c.thumbnailUrl,
          eraName: c.era.name,
        }))}
      />

      {/* ROW 2: Song song 7:5 — Dòng chảy Niên đại 9 thời kỳ nối Line & Kệ Tủ sách Shopee */}
      <TimelineAndBookshelfRow
        eras={eras.map((e) => ({
          id: e.id,
          code: e.code,
          slug: e.slug,
          name: e.name,
          displayPeriod: e.displayPeriod,
          nationName: e.nationName,
          capital: e.capital,
          shortDesc: e.shortDesc,
          bannerImage: e.bannerImage,
          articleCount: e._count.articles,
        }))}
        products={homeProducts}
      />

      {/* ROW 3: Sự kiện & Bước ngoặt Lịch sử */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 pt-2 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif font-bold text-2xl text-ink-primary">
            Sự Kiện & Bước Ngoặt Lịch Sử
          </h2>
          <Link
            href="/su-kien"
            className="text-sm font-semibold text-wiki-link hover:underline inline-flex items-center gap-1"
          >
            <span>Xem toàn bộ sự kiện</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredEvents.map((ev) => (
            <Link
              key={ev.id}
              href={`/su-kien/${ev.slug}`}
              className="group bg-card border border-border-default hover:border-brand rounded-lg overflow-hidden shadow-card transition flex flex-col"
            >
              <div className="h-36 w-full overflow-hidden bg-surface">
                <img
                  src={ev.thumbnailUrl || "/images/background1.jpg"}
                  alt={ev.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-sm bg-wiki-bg text-wiki-link font-medium">
                      {ev.era.name}
                    </span>
                    <span className="font-mono text-ink-secondary">
                      {ev.displayDate}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-base text-ink-primary group-hover:text-brand dark:group-hover:text-gold transition-colors line-clamp-2">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-ink-secondary line-clamp-2 leading-relaxed">
                    {ev.summary}
                  </p>
                </div>
                <span className="text-xs font-semibold text-wiki-link inline-flex items-center gap-1 pt-1">
                  <span>Đọc bài khảo cứu</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
