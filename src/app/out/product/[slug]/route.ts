import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { searchParams } = new URL(req.url);
  const placement = searchParams.get("src") || "HOME_SHELF";
  const articleId = searchParams.get("articleId") || null;

  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!product) {
    return NextResponse.redirect(new URL("/tu-sach", req.url));
  }

  // Ghi nhận lượt click sang Shopee bất đồng bộ / an toàn
  await prisma
    .$transaction([
      prisma.product.update({
        where: { id: product.id },
        data: { clickCount: { increment: 1 } },
      }),
      prisma.productClick.create({
        data: {
          productId: product.id,
          placement,
          referrerArticleId: articleId,
        },
      }),
    ])
    .catch(() => null);

  return NextResponse.redirect(product.shopeeUrl, { status: 302 });
}
