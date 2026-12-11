import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getEntityHref, getEntityTypeLabel } from "@/types/wiki";

export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const article = await prisma.article.findUnique({
    where: { slug: params.slug },
    select: {
      slug: true,
      title: true,
      subtitle: true,
      entityType: true,
      summary: true,
      displayDate: true,
      thumbnailUrl: true,
      cardImageUrl: true,
      status: true,
      era: {
        select: { name: true },
      },
    },
  });

  if (!article || article.status !== "PUBLISHED") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({
    slug: article.slug,
    title: article.title,
    subtitle: article.subtitle,
    entityType: article.entityType,
    entityTypeLabel: getEntityTypeLabel(article.entityType),
    eraName: article.era.name,
    displayDate: article.displayDate,
    summary: article.summary,
    imageUrl: article.cardImageUrl || article.thumbnailUrl || "/images/logo.jpg",
    href: getEntityHref(article.entityType, article.slug),
  });
}
