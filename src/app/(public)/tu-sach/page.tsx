import React from "react";
import Link from "next/link";
import { ExternalLink, BookOpen } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tủ Sách & Ấn Phẩm Lịch Sử Đại Việt",
};

const CAT_NAMES: Record<string, string> = {
  SACH_CHINH_SU: "Sách Chính sử & Khảo cứu",
  TIEU_THUYET_SU: "Tiểu thuyết Lịch sử",
  TRUYEN_TRANH: "Truyện tranh Sử Việt",
  CO_PHUC_QUA_TANG: "Ấn phẩm Văn hóa & Sưu tầm",
};

export default async function TuSachPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-7">
      <div className="space-y-1.5">
        <div className="text-xs text-ink-secondary">
          <Link href="/" className="hover:underline">
            Trang chủ
          </Link>{" "}
          / <span className="text-ink-primary font-medium">Tủ sách Đại Việt</span>
        </div>
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-7 h-7 text-shopee" />
          <h1 className="font-serif font-bold text-3xl text-ink-primary">
            Tủ Sách & Ấn Phẩm Lịch Sử Đại Việt
          </h1>
        </div>
        <p className="text-sm text-ink-secondary max-w-2xl">
          Tuyển chọn các bộ chính sử, tiểu thuyết lịch sử và ấn phẩm văn hóa tiêu biểu. Mỗi sản phẩm kết nối trực tiếp tới gian hàng đối tác trên Shopee.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-card border border-border-default hover:border-border-strong rounded-lg overflow-hidden shadow-card flex flex-col justify-between transition"
          >
            <div className="flex gap-4 p-4">
              <div className="w-24 h-36 rounded-sm overflow-hidden shrink-0 bg-surface border border-border-default">
                <img
                  src={p.imageUrl || "/images/logo.jpg"}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {p.badgeText && (
                    <span className="px-2 py-0.5 rounded-sm bg-shopee-bg text-shopee text-[11px] font-semibold">
                      {p.badgeText}
                    </span>
                  )}
                  <span className="text-[11px] text-ink-secondary">
                    {CAT_NAMES[p.category] || p.category}
                  </span>
                </div>

                <h2 className="font-serif font-bold text-base text-ink-primary leading-snug">
                  {p.title}
                </h2>
                {p.authorBrand && (
                  <div className="text-xs text-ink-secondary font-medium">
                    {p.authorBrand}
                  </div>
                )}
                {p.shortDesc && (
                  <p className="text-xs text-ink-secondary line-clamp-3 leading-relaxed">
                    {p.shortDesc}
                  </p>
                )}
              </div>
            </div>

            <div className="px-4 py-3 bg-surface border-t border-border-default flex items-center justify-between gap-3">
              <div>
                <span className="font-mono font-bold text-base text-shopee">
                  {p.priceDisplay}
                </span>
                {p.originalPrice && (
                  <span className="font-mono text-xs text-ink-secondary line-through ml-2">
                    {p.originalPrice}
                  </span>
                )}
              </div>

              <a
                href={`/out/product/${p.slug}?src=BOOKSHELF_PAGE`}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-shopee text-white text-xs font-semibold hover:opacity-90 transition"
              >
                <span>Xem trên Shopee</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
