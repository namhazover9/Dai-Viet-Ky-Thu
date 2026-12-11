import React from "react";
import { notFound } from "next/navigation";
import { getWikiArticleDetail } from "@/lib/wiki-service";
import { WikiArticleView } from "@/components/wiki/WikiArticleView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const data = await getWikiArticleDetail(params.slug);
  if (!data) return { title: "Không tìm thấy bài viết" };
  return {
    title: data.article.title,
    description: data.article.summary,
  };
}

export default async function TrieuDaiDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = await getWikiArticleDetail(params.slug);
  if (!data) notFound();

  return <WikiArticleView {...data} />;
}
