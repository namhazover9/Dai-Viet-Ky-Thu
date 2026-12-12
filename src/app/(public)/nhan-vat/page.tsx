import React from "react";
import { getArticlesByCategory } from "@/lib/wiki-service";
import { CategoryExplorer } from "@/components/wiki/CategoryExplorer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Danh Mục Nhân Vật Lịch Sử",
};

export default async function NhanVatListPage({
  searchParams,
}: {
  searchParams?: { era?: string; q?: string };
}) {
  const { eras, articles } = await getArticlesByCategory({
    entityType: "PERSON",
  });

  return (
    <CategoryExplorer
      heading="Danh Mục Nhân Vật Sử Việt"
      description="Tra cứu Đế vương, Danh tướng, Văn thần và Danh nhân văn hóa qua 11 thời kỳ lịch sử."
      breadcrumbLabel="Nhân vật Lịch sử"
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
