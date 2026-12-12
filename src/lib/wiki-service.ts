import { prisma } from "@/lib/prisma";
import { parseWikiMarkdown } from "@/lib/wiki-linker";
import { EntityType, WikiAliasEntry } from "@/types/wiki";

export async function getWikiDictionary(): Promise<WikiAliasEntry[]> {
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    select: {
      slug: true,
      title: true,
      entityType: true,
      aliases: {
        where: { autoLink: true },
        select: { aliasText: true },
      },
    },
  });

  const entries: WikiAliasEntry[] = [];
  for (const art of articles) {
    const et = art.entityType as EntityType;
    // Clean main title (strip parenthetical alternate name if present, plus keep full title)
    entries.push({
      aliasText: art.title,
      slug: art.slug,
      entityType: et,
      title: art.title,
    });
    const baseName = art.title.replace(/\s*\([^)]*\)\s*/g, "").trim();
    if (baseName.length >= 4 && baseName !== art.title) {
      entries.push({
        aliasText: baseName,
        slug: art.slug,
        entityType: et,
        title: art.title,
      });
    }
    for (const al of art.aliases) {
      entries.push({
        aliasText: al.aliasText,
        slug: art.slug,
        entityType: et,
        title: art.title,
      });
    }
  }
  return entries;
}

export async function getHomePageData() {
  const [heroCards, eras, homeProducts, featuredEvents, totalArticles] =
    await Promise.all([
      prisma.article.findMany({
        where: {
          status: "PUBLISHED",
          entityType: "PERSON",
          isHeroCard: true,
        },
        include: { era: true },
        orderBy: { heroOrder: "asc" },
      }),
      prisma.era.findMany({
        orderBy: { sortOrder: "asc" },
        include: {
          _count: {
            select: { articles: { where: { status: "PUBLISHED" } } },
          },
        },
      }),
      prisma.product.findMany({
        where: { isActive: true },
        include: {
          articleProducts: {
            include: {
              article: { select: { slug: true } },
              era: { select: { code: true, slug: true } },
            },
          },
        },
        orderBy: [{ isHomeShelf: "desc" }, { sortOrder: "asc" }],
      }),
      prisma.article.findMany({
        where: { status: "PUBLISHED", entityType: "EVENT" },
        include: { era: true },
        orderBy: { startYear: "asc" },
        take: 4,
      }),
      prisma.article.count({ where: { status: "PUBLISHED" } }),
    ]);

  return {
    heroCards,
    eras,
    homeProducts,
    featuredEvents,
    totalArticles,
  };
}

export async function getArticlesByCategory(params: {
  entityType?: EntityType;
  eraSlug?: string;
  subCategory?: string;
  q?: string;
  sort?: "asc" | "desc";
}) {
  const { entityType, eraSlug, subCategory, q, sort = "asc" } = params;

  const [eras, articles] = await Promise.all([
    prisma.era.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.article.findMany({
      where: {
        status: "PUBLISHED",
        ...(entityType ? { entityType } : {}),
        ...(eraSlug ? { era: { slug: eraSlug } } : {}),
        ...(subCategory ? { subCategory } : {}),
        ...(q
          ? {
              OR: [
                { title: { contains: q } },
                { summary: { contains: q } },
                { subtitle: { contains: q } },
                { aliases: { some: { aliasText: { contains: q } } } },
              ],
            }
          : {}),
      },
      include: {
        era: true,
        aliases: true,
      },
      orderBy: [{ startYear: sort }, { title: "asc" }],
    }),
  ]);

  return { eras, articles };
}

export async function getWikiArticleDetail(slug: string) {
  const article = await prisma.article.findUnique({
    where: { slug },
    include: {
      era: true,
      aliases: true,
      comments: {
        where: { status: "VISIBLE", parentId: null },
        orderBy: { createdAt: "desc" },
        include: {
          replies: {
            where: { status: "VISIBLE" },
            orderBy: { createdAt: "asc" },
          },
        },
      },
      articleProducts: {
        include: { product: true },
      },
    },
  });

  if (!article || article.status === "ARCHIVED") {
    return null;
  }

  // Increment view count non-critically
  await prisma.article
    .update({
      where: { id: article.id },
      data: { viewCount: { increment: 1 } },
    })
    .catch(() => null);

  const dictionary = await getWikiDictionary();
  const { blocks, toc, linkedEntities } = parseWikiMarkdown(
    article.contentMd,
    dictionary,
    article.slug
  );

  let infobox: Record<string, unknown> = {};
  let sources: string[] = [];
  try {
    infobox = JSON.parse(article.infoboxJson || "{}");
  } catch {
    infobox = {};
  }
  try {
    sources = JSON.parse(article.sourcesJson || "[]");
  } catch {
    sources = [];
  }

  // Contextual Shopee recommendations (direct article links -> same era links -> fallback top books)
  let contextualProducts = article.articleProducts
    .map((ap) => ap.product)
    .filter((p) => p.isActive);

  if (contextualProducts.length < 2) {
    const fallback = await prisma.product.findMany({
      where: {
        isActive: true,
        id: { notIn: contextualProducts.map((p) => p.id) },
      },
      orderBy: [{ isHomeShelf: "desc" }, { sortOrder: "asc" }],
      take: 2 - contextualProducts.length,
    });
    contextualProducts = [...contextualProducts, ...fallback];
  }

  const relatedArticles = await prisma.article.findMany({
    where: {
      status: "PUBLISHED",
      id: { not: article.id },
      eraId: article.eraId,
    },
    include: { era: true },
    take: 3,
  });

  return {
    article,
    infobox,
    sources,
    blocks,
    toc,
    linkedEntities,
    contextualProducts,
    relatedArticles,
  };
}
