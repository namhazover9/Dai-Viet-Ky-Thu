import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getEntityHref, getEntityTypeLabel } from "@/types/wiki";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();

  if (!q) {
    const featured = await prisma.article.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { viewCount: "desc" },
      take: 6,
      include: { era: true },
    });
    return NextResponse.json({
      results: featured.map((a) => ({
        slug: a.slug,
        title: a.title,
        entityType: a.entityType,
        typeLabel: getEntityTypeLabel(a.entityType),
        eraName: a.era.name,
        displayDate: a.displayDate,
        href: getEntityHref(a.entityType, a.slug),
      })),
    });
  }

  const articles = await prisma.article.findMany({
    where: {
      status: "PUBLISHED",
      OR: [
        { title: { contains: q } },
        { subtitle: { contains: q } },
        { summary: { contains: q } },
        { aliases: { some: { aliasText: { contains: q } } } },
      ],
    },
    include: { era: true, aliases: true },
    take: 8,
  });

  return NextResponse.json({
    results: articles.map((a) => ({
      slug: a.slug,
      title: a.title,
      entityType: a.entityType,
      typeLabel: getEntityTypeLabel(a.entityType),
      eraName: a.era.name,
      displayDate: a.displayDate,
      matchedAliases: a.aliases.map((al) => al.aliasText).slice(0, 2),
      href: getEntityHref(a.entityType, a.slug),
    })),
  });
}
