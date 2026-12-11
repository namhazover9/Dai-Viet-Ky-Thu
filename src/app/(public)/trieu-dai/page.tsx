import React from "react";
import { getArticlesByCategory } from "@/lib/wiki-service";
import { CategoryExplorer } from "@/components/wiki/CategoryExplorer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Các Triều Đại & Phân Kỳ Lịch Sử Việt Nam",
};

export default async function TrieuDaiListPage({
  searchParams,
}: {
  searchParams?: { era?: string; q?: string };
}) {
  const { eras, articles } = await getArticlesByCategory({
    entityType: "DYNASTY",
  });

  return (
    <CategoryExplorer
      heading="Các Triều Đại Sử Việt"
      description="Khảo cứu hệ thống các vương triều, quốc hiệu, kinh đô và thiết chế nhà nước trong dòng chảy ngàn năm."
      breadcrumbLabel="Triều đại"
      eras={eras}
      initialEra={searchParams?.era || ""}
      initialQuery={searchParams?.q || ""}
      articles={articles.map((a) => ({
        id: a.id,
        slug: a.slug,
        entityType: a.entityType,
        subCategory: a.subCategory,
        title: a.title,
        subtitle: a.subtitle,
        summary: a.summary,
        displayDate: a.displayDate,
        startYear: a.startYear,
        thumbnailUrl: a.thumbnailUrl,
        cardImageUrl: a.cardImageUrl,
        eraName: a.era.name,
        eraSlug: a.era.slug,
      }))}
    />
  );
}
