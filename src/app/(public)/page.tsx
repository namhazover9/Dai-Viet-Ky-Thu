import React from "react";
import { getHomePageData } from "@/lib/wiki-service";
import { Home3DStage } from "@/components/home/Home3DStage";
import {
  CANONICAL_11_ERAS,
  CANONICAL_11_HEROES,
  Home3DBookItem,
} from "@/components/home/home-3d-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { heroCards, eras, homeProducts } = await getHomePageData();

  // Đồng bộ 11 mốc Biên niên sử từ CSDL (fallback chuẩn xác sang cấu hình 11 mốc chuẩn)
  const eraByCode = new Map(eras.map((e) => [e.code, e]));
  const stageEras = CANONICAL_11_ERAS.map((canon) => {
    const dbEra = eraByCode.get(canon.code);
    return {
      ...canon,
      slug: dbEra?.slug || canon.slug,
      name: dbEra?.name || canon.name,
      displayPeriod: dbEra?.displayPeriod || canon.displayPeriod,
      capital: dbEra?.capital || canon.capital,
      shortDesc: dbEra?.shortDesc || canon.shortDesc,
    };
  });

  // Đồng bộ 11 thẻ bài nhân vật đại diện theo từng thời kỳ
  const heroBySlug = new Map(heroCards.map((h) => [h.slug, h]));
  const stageHeroes = CANONICAL_11_HEROES.map((canon) => {
    const dbHero = heroBySlug.get(canon.slug);
    return {
      ...canon,
      imageUrl: dbHero?.cardImageUrl || dbHero?.thumbnailUrl || canon.imageUrl,
    };
  });

  // Đồng bộ Tủ sách & Ấn phẩm Shopee cùng liên kết ngữ cảnh nhân vật / thời kỳ
  const stageBooks: Home3DBookItem[] = homeProducts.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    authorBrand: p.authorBrand,
    priceDisplay: p.priceDisplay,
    badgeText: p.badgeText,
    imageUrl: p.imageUrl,
    linkedSlugs: p.articleProducts
      .map((ap) => ap.article?.slug)
      .filter((s): s is string => Boolean(s)),
    linkedEraCodes: p.articleProducts
      .map((ap) => ap.era?.code)
      .filter((c): c is string => Boolean(c)),
  }));

  return (
    <Home3DStage
      eras={stageEras}
      heroes={stageHeroes}
      books={stageBooks}
      totalProductCount={homeProducts.length}
    />
  );
}
