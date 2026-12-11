import React from "react";
import { getArticlesByCategory } from "@/lib/wiki-service";
import { CategoryExplorer } from "@/components/wiki/CategoryExplorer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sự Kiện & Trận Đánh Lịch Sử Việt Nam",
};

export default async function SuKienListPage({
  searchParams,
}: {
  searchParams?: { era?: string; q?: string };
}) {
  const { eras, articles } = await getArticlesByCategory({
    entityType: "EVENT",
  });

  return (
    <CategoryExplorer
      heading="Sự Kiện & Trận Đánh Bước Ngoặt"
      description="Tổng hợp các chiến dịch giữ nước lẫy lừng và những bước ngoặt định hình lịch sử dân tộc từ cổ đại đến hiện đại."
      breadcrumbLabel="Sự kiện & Trận đánh"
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
