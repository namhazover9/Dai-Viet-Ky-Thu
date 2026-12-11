"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ArrowRight, Sparkles } from "lucide-react";

interface HeroCardItem {
  slug: string;
  title: string;
  displayDate: string | null;
  cardImageUrl: string | null;
  eraName: string;
}

interface QuickResult {
  slug: string;
  title: string;
  typeLabel: string;
  eraName: string;
  href: string;
}

export function HeroCharacterDeck({ cards }: { cards: HeroCardItem[] }) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(2); // Mặc định nổi bật Lê Thánh Tông ở trung tâm
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState<QuickResult[]>([]);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!searchText.trim()) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(searchText.trim())}`
        );
        const data = await res.json();
        setSuggestions(data.results || []);
      } catch {
        setSuggestions([]);
      }
    }, 140);
    return () => clearTimeout(timer);
  }, [searchText]);

  const verticalOffsets = [26, 12, 0, 10, 18, 28];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      router.push(suggestions[0].href);
    } else if (searchText.trim()) {
      router.push(`/nhan-vat?q=${encodeURIComponent(searchText.trim())}`);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#142B1B] text-[#F8F8F4] border-b border-gold/25">
      {/* Tranh Thuyền Rồng & Rùa Vàng lồng mờ nghệ thuật phía sau */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.14] pointer-events-none select-none"
        style={{ backgroundImage: "url('/images/background1.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#142B1B]/70 via-transparent to-[#102215]/95 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 flex flex-col items-center">
        {/* Khẩu hiệu tối giản + Thanh Tìm Kiếm Trung Tâm */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl w-full space-y-3.5"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#1F4429] border border-gold/60 text-[11px] font-semibold tracking-wider uppercase text-gold">
            <Sparkles className="w-3 h-3" /> Bách Khoa Sử Việt Số Hóa • Chạm Vào Thẻ Bài Để Khám Phá
          </span>

          <h1 className="font-serif font-bold text-2xl sm:text-4xl tracking-tight text-[#F8F8F4]">
            Ngàn Năm Hào Kiệt — Một Cõi Đại Việt
          </h1>

          {/* Sleek Centered Autocomplete Search */}
          <div className="relative max-w-xl mx-auto pt-1">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-[#F8F8F4] dark:bg-[#1D2B20] border-[1.5px] border-gold rounded-md p-1.5 shadow-floating"
            >
              <Search className="w-4 h-4 text-[#1F4429] dark:text-gold ml-2.5 mr-2 shrink-0" />
              <input
                value={searchText}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Tra cứu nhanh nhân vật, triều đại, trận đánh..."
                className="w-full bg-transparent text-sm text-[#19261B] dark:text-[#E8ECE7] placeholder:text-[#526353] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 px-4 py-2 rounded-sm bg-[#1F4429] hover:bg-[#16331E] text-[#F8F8F4] text-xs font-semibold transition"
              >
                Tra cứu
              </button>
            </form>

            {focused && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-card text-ink-primary border border-border-strong rounded-md shadow-floating z-30 overflow-hidden text-left divide-y divide-border-default">
                {suggestions.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    className="px-4 py-2.5 flex items-center justify-between hover:bg-surface transition text-xs"
                  >
                    <div>
                      <span className="font-serif font-bold text-sm text-ink-primary">
                        {s.title}
                      </span>
                      <span className="text-ink-secondary ml-2">
                        • {s.eraName}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-sm bg-wiki-bg text-wiki-link font-medium">
                      {s.typeLabel}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* SÂN KHẤU SHOW-UP 6 THẺ BÀI NHÂN VẬT LỊCH SỬ (2:3 COLLECTIBLE CARDS) */}
        <div className="w-full mt-7 overflow-x-auto pb-3 pt-3 no-scrollbar">
          <div className="min-w-[980px] lg:min-w-0 grid grid-cols-6 gap-3.5 lg:gap-4 items-start">
            {cards.map((card, idx) => {
              const isSelected = activeIndex === idx;
              const baseOffset = verticalOffsets[idx % verticalOffsets.length];

              return (
                <motion.div
                  key={card.slug}
                  initial={{ opacity: 0, y: 56, scale: 0.92 }}
                  animate={{
                    opacity: 1,
                    y: isSelected ? 0 : baseOffset,
                    scale: isSelected ? 1.03 : 1,
                  }}
                  transition={{
                    delay: idx * 0.075,
                    type: "spring",
                    stiffness: 220,
                    damping: 20,
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    rotateY: idx < 3 ? 4 : -4,
                    transition: { duration: 0.2 },
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  style={{ transformPerspective: 900 }}
                  className="group"
                >
                  <Link
                    href={`/nhan-vat/${card.slug}`}
                    className={`block rounded-lg overflow-hidden transition-shadow duration-200 ${
                      isSelected
                        ? "border-2 border-gold shadow-[0_14px_34px_rgba(212,168,75,0.28)]"
                        : "border border-[#4B6B53]/70 shadow-floating hover:border-gold"
                    } bg-[#183320]`}
                  >
                    {/* Khung tranh chân dung dọc 2:3 giữ trọn vẹn thư pháp gốc */}
                    <div className="relative aspect-[2/2.85] w-full overflow-hidden bg-[#223B28]">
                      <img
                        src={card.cardImageUrl || "/images/lethanhtong.jpg"}
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2114]/75 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                    </div>

                    {/* Thanh chân thẻ gọn gàng 1 dòng */}
                    <div
                      className={`px-2.5 py-2 text-center transition-colors ${
                        isSelected ? "bg-[#1F4429]" : "bg-[#122618]"
                      }`}
                    >
                      <div
                        className={`text-[11px] font-medium truncate ${
                          isSelected ? "text-gold" : "text-[#DCE6DF]"
                        }`}
                      >
                        {card.eraName} {card.displayDate ? `• ${card.displayDate}` : ""}
                      </div>
                      <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#F8F8F4] group-hover:text-gold transition-colors">
                        <span className="truncate">{card.title.replace(/\s*\([^)]*\)/, "")}</span>
                        <ArrowRight className="w-3 h-3 shrink-0 opacity-80 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-2 flex items-center gap-4 text-xs text-gold/90">
          <Link
            href="/nhan-vat"
            className="hover:underline inline-flex items-center gap-1.5 font-medium"
          >
            <span>Khám phá toàn bộ kho Nhân vật Sử Việt</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
