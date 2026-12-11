"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import {
  CharacterBackAura,
  NguyenDuForegroundPetals,
  LyCongUanForegroundClouds,
  LeLoiForegroundMist,
  TranHungDaoBattleEmbers,
  QuangTrungForegroundShockwave,
  LeThanhTongStarlightForeground,
} from "./CharacterBackAura";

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

const CUTOUT_SLUGS = new Set([
  "le-thanh-tong",
  "quang-trung-nguyen-hue",
  "tran-hung-dao",
  "nguyen-du",
  "ly-cong-uan",
  "le-loi",
]);

export function HeroCharacterDeck({ cards }: { cards: HeroCardItem[] }) {
  const router = useRouter();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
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

  // Độ cao vòng cung nhẹ nhàng tạo nhịp điệu thị giác cân đối cho 6 thẻ
  const archOffsets = [18, 8, 0, 0, 8, 18];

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
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl w-full space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#1F4429] border border-gold/60 text-[11px] font-semibold tracking-wider uppercase text-gold">
            <Sparkles className="w-3 h-3" /> Bách Khoa Sử Việt Số Hóa • Di Chuột Vào Thẻ Để Khám Phá 3D
          </span>

          <h1 className="font-serif font-bold text-2xl sm:text-4xl tracking-tight text-[#F8F8F4]">
            Ngàn Năm Hào Kiệt — Một Cõi Đại Việt
          </h1>

          {/* Sleek Centered Autocomplete Search (chỉ nâng z-50 khi đang mở gợi ý để không đè lên hiệu ứng 3D của thẻ) */}
          <div
            className={`relative max-w-xl mx-auto pt-1 ${
              focused && suggestions.length > 0 ? "z-50" : "z-20"
            }`}
          >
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
              <div className="absolute left-0 right-0 mt-1.5 bg-card text-ink-primary border border-border-strong rounded-md shadow-floating z-50 overflow-hidden text-left divide-y divide-border-default">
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

        {/* =====================================================================
            DÀN 6 THẺ BÀI 3D POP-OUT PARALLAX (4 LỚP CHIỀU SÂU Z)
            ===================================================================== */}
        <div className="w-full pt-16 sm:pt-[74px] pb-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 items-start">
            {cards.slice(0, 6).map((card, idx) => {
              const isHovered = hoveredIdx === idx;
              const isOtherHovered = hoveredIdx !== null && !isHovered;
              const baseOffset = archOffsets[idx % archOffsets.length];
              const hasCutout = CUTOUT_SLUGS.has(card.slug);
              const shortName = card.title.replace(/\s*\([^)]*\)/, "");

              return (
                <motion.div
                  key={card.slug}
                  initial={{ opacity: 0, y: 38 }}
                  animate={{ opacity: 1, y: baseOffset }}
                  transition={{
                    delay: idx * 0.075,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`relative ${isHovered ? "z-30" : "z-10"}`}
                >
                  <Link
                    href={`/nhan-vat/${card.slug}`}
                    className={`block relative select-none transition-opacity duration-300 ${
                      isOtherHovered ? "opacity-70" : "opacity-100"
                    }`}
                    style={{
                      perspective: "920px",
                    }}
                  >
                    <div
                      className="relative w-full"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      {/* -------------------------------------------------------
                          LỚP 1: PHÔNG NỀN THẺ BÀI (NGẢ PHẲNG ~42 ĐỘ KHI HOVER)
                          ------------------------------------------------------- */}
                      <div
                        className={`rounded-xl overflow-hidden bg-[#183320] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isHovered
                            ? "border-2 border-gold/90 shadow-[0_28px_44px_rgba(0,0,0,0.72),0_0_24px_rgba(212,168,75,0.25)]"
                            : "border border-[#4B6B53]/80 shadow-floating"
                        }`}
                        style={{
                          transformOrigin: "50% 86%",
                          transform: isHovered
                            ? "rotateX(42deg) translateY(6px) scale(0.98)"
                            : "rotateX(0deg) translateY(0px) scale(1)",
                        }}
                      >
                        <div className="relative aspect-[2/2.85] w-full overflow-hidden bg-[#223B28]">
                          <img
                            src={card.cardImageUrl || "/images/lethanhtong.jpg"}
                            alt={card.title}
                            draggable={false}
                            className={`w-full h-full object-cover object-top transition-all duration-500 ${
                              isHovered && hasCutout
                                ? "blur-[2px] scale-105 brightness-50"
                                : "brightness-100"
                            }`}
                          />

                          {/* Phủ ánh kim & bệ tối trầm lên mặt phẳng nền khi ngả xuống để tôn nhân vật đứng thẳng */}
                          <div
                            className={`absolute inset-0 transition-opacity duration-500 ${
                              isHovered
                                ? "opacity-95 bg-gradient-to-b from-[#0E1E13]/85 via-[#18301F]/65 to-[#0D1C12]/90"
                                : "opacity-45 bg-gradient-to-t from-[#0F2114]/75 via-transparent to-transparent"
                            }`}
                          />

                          {/* Viền hoa văn mặt sàn 3D phát sáng nhẹ trên bệ thẻ */}
                          <div
                            className={`absolute inset-2.5 rounded-lg border border-gold/45 pointer-events-none transition-opacity duration-500 ${
                              isHovered ? "opacity-100" : "opacity-0"
                            }`}
                          />
                        </div>

                        {/* Chân thẻ ở trạng thái phẳng mặc định */}
                        <div
                          className={`px-2.5 py-2.5 text-center bg-[#122618] transition-opacity duration-300 ${
                            isHovered ? "opacity-25" : "opacity-100"
                          }`}
                        >
                          <div className="text-[11px] font-medium text-[#C9D8CD] truncate">
                            {card.eraName}
                            {card.displayDate ? ` • ${card.displayDate}` : ""}
                          </div>
                          <div className="mt-0.5 inline-flex items-center justify-center gap-1 text-xs font-serif font-bold text-[#F8F8F4]">
                            <span className="truncate">{shortName}</span>
                            <ArrowRight className="w-3 h-3 shrink-0 opacity-80" />
                          </div>
                        </div>
                      </div>

                      {/* -------------------------------------------------------
                          LỚP 2: HỌA TIẾT HÀO QUANG RIÊNG TỎA RA SAU LƯNG (HƯỚNG B)
                          ------------------------------------------------------- */}
                      <CharacterBackAura slug={card.slug} active={isHovered} />

                      {/* -------------------------------------------------------
                          LỚP 3: NHÂN VẬT TÁCH NỀN ĐỨNG THẲNG & NHÔ CAO KHỎI THẺ
                          ------------------------------------------------------- */}
                      {hasCutout && (
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-x-0 top-0 aspect-[2/2.85] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isHovered ? "opacity-100" : "opacity-0"
                          }`}
                          style={{
                            transformOrigin: "50% 90%",
                            transform: isHovered
                              ? "translateZ(56px) translateY(-28px) scale(1.13)"
                              : "translateZ(0px) translateY(0px) scale(1)",
                          }}
                        >
                          <img
                            src={`/images/cutouts/${card.slug}.webp`}
                            alt=""
                            draggable={false}
                            className="w-full h-full object-cover object-top drop-shadow-[0_18px_20px_rgba(0,0,0,0.78)]"
                          />
                        </div>
                      )}

                      {/* -------------------------------------------------------
                          LỚP 4: TIỀN CẢNH SỐNG ĐỘNG (HOA ĐÀO / MÂY VÀNG) & BẢNG TÊN NỔI
                          ------------------------------------------------------- */}
                      {card.slug === "nguyen-du" ? (
                        <NguyenDuForegroundPetals active={isHovered} />
                      ) : card.slug === "ly-cong-uan" ? (
                        <LyCongUanForegroundClouds active={isHovered} />
                      ) : card.slug === "le-loi" ? (
                        <LeLoiForegroundMist active={isHovered} />
                      ) : card.slug === "tran-hung-dao" ? (
                        <TranHungDaoBattleEmbers active={isHovered} />
                      ) : card.slug === "quang-trung-nguyen-hue" ? (
                        <QuangTrungForegroundShockwave active={isHovered} />
                      ) : card.slug === "le-thanh-tong" ? (
                        <LeThanhTongStarlightForeground active={isHovered} />
                      ) : (
                        isHovered && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 overflow-visible"
                            style={{ transform: "translateZ(68px)" }}
                          >
                            <span className="absolute left-[14%] top-[28%] w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_8px_#F7CE68] animate-ping" />
                            <span className="absolute right-[16%] top-[18%] w-1 h-1 rounded-full bg-[#FFE8A3] shadow-[0_0_8px_#FFE8A3] animate-pulse" />
                            <span className="absolute left-[22%] bottom-[26%] w-1 h-1 rounded-full bg-gold/90 animate-pulse" />
                          </div>
                        )
                      )}

                      <div
                        className={`pointer-events-none absolute inset-x-1.5 bottom-1 rounded-lg px-2.5 py-2 text-center bg-[#173621]/95 border border-gold shadow-[0_10px_24px_rgba(0,0,0,0.65)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isHovered
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2"
                        }`}
                        style={{
                          transform: isHovered
                            ? "translateZ(72px) translateY(-2px)"
                            : "translateZ(0px) translateY(6px)",
                        }}
                      >
                        <div className="text-[10px] font-semibold text-gold truncate">
                          {card.eraName}
                          {card.displayDate ? ` • ${card.displayDate}` : ""}
                        </div>
                        <div className="mt-0.5 inline-flex items-center justify-center gap-1 text-xs font-serif font-bold text-[#F8F8F4]">
                          <span className="truncate">{shortName}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-gold" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-1 flex items-center gap-4 text-xs text-gold/95">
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
