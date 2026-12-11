import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminStudioClient } from "@/components/admin/AdminStudioClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard & AI Ingestion Studio",
};

export default async function AdminPage() {
  const [eras, pendingDrafts, publishedArticles, products, contributions] =
    await Promise.all([
      prisma.era.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.article.findMany({
        where: { status: "PENDING_REVIEW" },
        include: { era: true },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.article.findMany({
        where: { status: "PUBLISHED" },
        include: { era: true },
        orderBy: { viewCount: "desc" },
      }),
      prisma.product.findMany({
        orderBy: [{ isHomeShelf: "desc" }, { clickCount: "desc" }],
      }),
      prisma.contribution.findMany({
        include: { article: { select: { title: true } } },
        orderBy: { createdAt: "desc" },
      }),
    ]);

  const totalShopeeClicks = products.reduce((sum, p) => sum + p.clickCount, 0);

  return (
    <AdminStudioClient
      stats={{
        publishedCount: publishedArticles.length,
        pendingCount: pendingDrafts.length,
        totalShopeeClicks,
        openContributions: contributions.length,
      }}
      eras={eras.map((e) => ({
        id: e.id,
        name: e.name,
        displayPeriod: e.displayPeriod,
      }))}
      pendingDrafts={pendingDrafts.map((d) => ({
        id: d.id,
        slug: d.slug,
        title: d.title,
        entityType: d.entityType,
        status: d.status,
        summary: d.summary,
        contentMd: d.contentMd,
        infoboxJson: d.infoboxJson,
        eraName: d.era.name,
        viewCount: d.viewCount,
      }))}
      publishedArticles={publishedArticles.map((a) => ({
        id: a.id,
        slug: a.slug,
        title: a.title,
        entityType: a.entityType,
        status: a.status,
        summary: a.summary,
        contentMd: a.contentMd,
        infoboxJson: a.infoboxJson,
        eraName: a.era.name,
        viewCount: a.viewCount,
      }))}
      products={products.map((p) => ({
        id: p.id,
        title: p.title,
        priceDisplay: p.priceDisplay,
        clickCount: p.clickCount,
        isHomeShelf: p.isHomeShelf,
        shopeeUrl: p.shopeeUrl,
      }))}
      contributions={contributions.map((c) => ({
        id: c.id,
        contributorName: c.contributorName,
        articleTitle: c.article.title,
        quotedText: c.quotedText,
        suggestionNote: c.suggestionNote,
        status: c.status,
      }))}
    />
  );
}
