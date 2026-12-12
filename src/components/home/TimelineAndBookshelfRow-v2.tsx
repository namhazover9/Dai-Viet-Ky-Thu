"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, BookOpen, Compass } from "lucide-react";

interface EraNode {
  id: string;
  code: string;
  slug: string;
  name: string;
  displayPeriod: string;
  nationName: string | null;
  capital: string | null;
  shortDesc: string;
  bannerImage: string | null;
  articleCount: number;
}

interface ShelfProduct {
  id: string;
  slug: string;
  title: string;
  category: string;
  authorBrand: string | null;
  priceDisplay: string;
  badgeText: string | null;
  imageUrl: string | null;
}

export function TimelineAndBookshelfRow({
  eras,
  products,
}: {
  eras: EraNode[];
  products: ShelfProduct[];
}) {
  // Mặc định chọn Mốc 06 (Hậu Lê • Mạc)
  const defaultEra = eras.find((e) => e.code === "06") || eras[0];
  const [selectedEra, setSelectedEra] = useState<EraNode>(defaultEra);
  const [activeTab, setActiveTab] = useState<string>("ALL");

  const filteredProducts = products
    .filter((p) => (activeTab === "ALL" ? true : p.category === activeTab))
    .slice(0, 3);

  // Chia 9 thời kỳ thành 3 hàng × 3 cột để vẽ Line nối tuyến tính rõ ràng
  const rows: EraNode[][] = [
    eras.slice(0, 3),
    eras.slice(3, 6),
    eras.slice(6, 9),
  ];

  return (
    <section
      id="dong-chay-nien-dai"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* items-stretch đảm bảo 2 cột Niên đại & Tủ sách luôn bằng chiều cao nhau 100% */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* ================================================================
            KHỐI TRÁI (7 CỘT): DÒNG CHẢY NIÊN ĐẠI 9 THỜI KỲ NỐI LINE TUYẾN TÍNH
            ================================================================ */}
        <div className="lg:col-span-7 bg-surface border border-border-default rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-brand dark:text-gold" />
                <h2 className="font-serif font-bold text-xl text-ink-primary">
                  Dòng Chảy Niên Đại Sử Việt
                </h2>
              </div>
              <Link
                href="/trieu-dai"
                className="text-xs font-semibold text-wiki-link hover:underline inline-flex items-center gap-1"
              >
                <span>9 thời kỳ xuyên suốt đến Hiện đại</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Sơ đồ 9 Mốc Niên đại nối Line & Mũi tên tuyến tính 01 -> 09 */}
            <div className="space-y-1.5">
              {rows.map((rowItems, rIdx) => (
                <React.Fragment key={rIdx}>
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2 items-center">
                    {rowItems.map((era, cIdx) => {
                      const isActive = selectedEra?.id === era.id;
                      const isModern = era.code === "09";

                      return (
                        <React.Fragment key={era.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedEra(era)}
                            className={`text-left p-3 rounded-md border transition-all ${
                              isActive
                                ? "bg-brand text-ink-inverse border-2 border-gold shadow-card"
                                : isModern
                                ? "bg-wiki-bg text-ink-primary border-wiki-link/50 hover:border-brand"
                                : "bg-card text-ink-primary border-border-default hover:border-border-strong"
                            }`}
                          >
                            <div className="flex items-center justify-between text-[11px] font-semibold">
                              <span
                                className={
                                  isActive ? "text-gold" : "text-wiki-link"
                                }
                              >
                                MỐC {era.code}
                              </span>
                              {isActive && (
                                <span className="text-[10px] text-ink-inverse">
                                  ● Đang xem
                                </span>
                              )}
                              {!isActive && isModern && (
                                <span className="text-[10px] text-wiki-link">
                                  ★ Hiện đại
                                </span>
                              )}
                            </div>
                            <div className="font-semibold text-sm mt-0.5 truncate">
                              {era.name}
                            </div>
                            <div
                              className={`font-mono text-xs mt-0.5 ${
                                isActive
                                  ? "text-[#E2EAE4]"
                                  : "text-ink-secondary"
                              }`}
                            >
                              {era.displayPeriod}
                            </div>
                          </button>

                          {/* Mũi tên nối ngang giữa các mốc cùng hàng */}
                          {cIdx < rowItems.length - 1 && (
                            <div
                              className="hidden sm:flex items-center justify-center text-wiki-link"
                              aria-hidden="true"
                            >
                              <svg
                                width="22"
                                height="14"
                                viewBox="0 0 22 14"
                                fill="none"
                              >
                                <path
                                  d="M1 7H19M14 2L19.5 7L14 12"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Đường Line nét đứt dẫn chuyển dòng từ cuối hàng trên xuống đầu hàng dưới */}
                  {rIdx < rows.length - 1 && (
                    <div className="hidden sm:block py-0.5 text-wiki-link/80">
                      <svg
                        className="w-full h-5"
                        viewBox="0 0 700 20"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M600 1V10H95V18"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeDasharray="5 4"
                          strokeLinecap="round"
                        />
                        <circle cx="600" cy="2" r="2.5" fill="currentColor" />
                        <path
                          d="M90 14L95 19L100 14"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Thẻ Minh Họa Trực Quan Thời Kỳ Đang Chọn (Hiệu ứng chuyển cảnh mượt) */}
          {selectedEra && (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedEra.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="bg-card border border-border-strong rounded-md p-3.5 flex flex-col sm:flex-row items-center gap-4"
              >
                <div className="w-full sm:w-44 h-28 rounded-sm overflow-hidden shrink-0 bg-surface">
                  <img
                    src={selectedEra.bannerImage || "/images/background1.jpg"}
                    alt={selectedEra.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif font-bold text-base text-brand dark:text-gold">
                      {selectedEra.name} ({selectedEra.displayPeriod})
                    </h3>
                  </div>
                  <div className="text-xs text-ink-secondary font-medium">
                    Quốc hiệu: {selectedEra.nationName || "Đại Việt"} • Kinh đô:{" "}
                    {selectedEra.capital || "Thăng Long"}
                  </div>
                  <p className="text-xs text-ink-secondary line-clamp-2">
                    {selectedEra.shortDesc}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={`/nhan-vat?era=${selectedEra.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-wiki-bg text-wiki-link text-xs font-semibold hover:opacity-90 transition"
                    >
                      <span>Khám phá mục từ thời kỳ này</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* ================================================================
            KHỐI PHẢI (5 CỘT): KỆ TỦ SÁCH & ẤN PHẨM ĐẠI VIỆT (SHOPEE)
            ================================================================ */}
        <div className="lg:col-span-5 bg-surface border border-border-strong rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-shopee" />
                <h2 className="font-serif font-bold text-xl text-ink-primary">
                  Tủ Sách & Ấn Phẩm
                </h2>
              </div>
              <Link
                href="/tu-sach"
                className="text-xs font-semibold text-shopee hover:underline inline-flex items-center gap-1"
              >
                <span>Tất cả ({products.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: "ALL", label: "Nổi bật" },
                { key: "SACH_CHINH_SU", label: "Chính sử" },
                { key: "TIEU_THUYET_SU", label: "Tiểu thuyết" },
                { key: "CO_PHUC_QUA_TANG", label: "Ấn phẩm" },
              ].map((t) => {
                const active = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key)}
                    className={`px-2.5 py-1 rounded-sm text-xs font-medium transition ${
                      active
                        ? "bg-brand text-ink-inverse"
                        : "bg-card text-ink-secondary border border-border-default hover:text-ink-primary"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Danh sách Thẻ Sách Shopee */}
            <div className="space-y-3">
              {filteredProducts.map((book) => (
                <div
                  key={book.id}
                  className="bg-card border border-border-default hover:border-border-strong rounded-md p-3 shadow-card flex items-center justify-between gap-3 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-20 rounded-sm overflow-hidden shrink-0 bg-brand border border-border-default">
                      {book.imageUrl ? (
                        <img
                          src={book.imageUrl}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-ink-inverse text-center px-1">
                          SỬ VIỆT
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 space-y-1">
                      {book.badgeText && (
                        <span className="inline-block px-2 py-0.5 rounded-sm bg-shopee-bg text-shopee text-[11px] font-semibold">
                          {book.badgeText}
                        </span>
                      )}
                      <h3 className="font-semibold text-sm text-ink-primary line-clamp-2 leading-snug">
                        {book.title}
                      </h3>
                      {book.authorBrand && (
                        <p className="text-xs text-ink-secondary truncate">
                          {book.authorBrand}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col items-end gap-2">
                    <span className="font-mono font-bold text-sm text-shopee">
                      {book.priceDisplay}
                    </span>
                    <a
                      href={`/out/product/${book.slug}?src=HOME_SHELF`}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-shopee text-white text-xs font-semibold hover:opacity-90 transition"
                    >
                      <span>Mua Shopee</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-ink-secondary pt-1 border-t border-border-default">
            Mỗi ấn phẩm liên kết trực tiếp tới gian hàng đối tác trên Shopee (mở trong tab mới).
          </p>
        </div>
      </div>
    </section>
  );
}
