"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { LayoutGrid, GitCommitVertical, ArrowRight, Search } from "lucide-react";
import { getEntityHref } from "@/types/wiki";

interface EraOption {
  slug: string;
  code: string;
  name: string;
  displayPeriod: string;
}

interface ArticleCardData {
  id: string;
  slug: string;
  entityType: string;
  subCategory: string | null;
  title: string;
  subtitle: string | null;
  summary: string;
  displayDate: string | null;
  startYear: number | null;
  thumbnailUrl: string | null;
  cardImageUrl: string | null;
  eraName: string;
  eraSlug: string;
}

const SUBCATEGORY_LABELS: Record<string, string> = {
  HOANG_DE: "Đế vương",
  DANH_TUONG: "Danh tướng",
  VAN_THAN: "Văn thần & Danh nhân",
  TRIEU_DAI: "Vương triều",
  QUAN_SU: "Quân sự & Trận đánh",
  CHINH_TRI: "Chính trị & Bước ngoặt",
};

export function CategoryExplorer({
  heading,
  description,
  breadcrumbLabel,
  eras,
  articles,
  initialEra = "",
  initialQuery = "",
}: {
  heading: string;
  description: string;
  breadcrumbLabel: string;
  eras: EraOption[];
  articles: ArticleCardData[];
  initialEra?: string;
  initialQuery?: string;
}) {
  const [viewMode, setViewMode] = useState<"card" | "timeline">("card");
  const [selectedEra, setSelectedEra] = useState(initialEra);
  const [selectedRole, setSelectedRole] = useState("");
  const [searchText, setSearchText] = useState(initialQuery);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const availableRoles = useMemo(() => {
    const set = new Set<string>();
    for (const a of articles) {
      if (a.subCategory) set.add(a.subCategory);
    }
    return Array.from(set);
  }, [articles]);

  const filtered = useMemo(() => {
    return articles
      .filter((a) => (selectedEra ? a.eraSlug === selectedEra : true))
      .filter((a) => (selectedRole ? a.subCategory === selectedRole : true))
      .filter((a) => {
        if (!searchText.trim()) return true;
        const q = searchText.toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          (a.subtitle && a.subtitle.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        const yA = a.startYear ?? 0;
        const yB = b.startYear ?? 0;
        return sortDir === "asc" ? yA - yB : yB - yA;
      });
  }, [articles, selectedEra, selectedRole, searchText, sortDir]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-7">
      {/* Header + View Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs text-ink-secondary">
            <Link href="/" className="hover:underline">
              Trang chủ
            </Link>{" "}
            / <span>Kho sử liệu</span> /{" "}
            <span className="text-ink-primary font-medium">{breadcrumbLabel}</span>
          </div>
          <h1 className="font-serif font-bold text-3xl text-ink-primary">
            {heading} ({filtered.length})
          </h1>
          <p className="text-sm text-ink-secondary">{description}</p>
        </div>

        {/* Switcher: Card Grid vs Chronological Timeline */}
        <div className="inline-flex p-1 rounded-md bg-surface border border-border-default self-start md:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("card")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-xs font-semibold transition ${
              viewMode === "card"
                ? "bg-brand text-ink-inverse shadow-xs"
                : "text-ink-secondary hover:text-ink-primary"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Chế độ Lưới Card</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("timeline")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm text-xs font-semibold transition ${
              viewMode === "timeline"
                ? "bg-brand text-ink-inverse shadow-xs"
                : "text-ink-secondary hover:text-ink-primary"
            }`}
          >
            <GitCommitVertical className="w-3.5 h-3.5" />
            <span>Chế độ Trục Niên Biểu</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-surface border border-border-default rounded-md p-4 space-y-3.5">
        {/* Era Filter Row */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-ink-primary mr-1">
            Thời kỳ:
          </span>
          <button
            type="button"
            onClick={() => setSelectedEra("")}
            className={`px-3 py-1 rounded-sm text-xs font-medium transition ${
              selectedEra === ""
                ? "bg-brand text-ink-inverse"
                : "bg-card text-ink-primary border border-border-default hover:border-border-strong"
            }`}
          >
            Tất cả
          </button>
          {eras.map((er) => (
            <button
              key={er.slug}
              type="button"
              onClick={() => setSelectedEra(er.slug)}
              className={`px-3 py-1 rounded-sm text-xs font-medium transition ${
                selectedEra === er.slug
                  ? "bg-brand text-ink-inverse"
                  : "bg-card text-ink-primary border border-border-default hover:border-border-strong"
              }`}
            >
              {er.name}
            </button>
          ))}
        </div>

        {/* Secondary Filter + Search & Chronological Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-border-default/70">
          <div className="flex flex-wrap items-center gap-2">
            {availableRoles.length > 1 && (
              <>
                <span className="text-xs font-semibold text-ink-primary mr-1">
                  Phân nhóm:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedRole("")}
                  className={`px-2.5 py-1 rounded-sm text-xs font-medium border transition ${
                    selectedRole === ""
                      ? "bg-wiki-bg text-wiki-link border-wiki-link/40"
                      : "bg-card text-ink-secondary border-border-default"
                  }`}
                >
                  Tất cả
                </button>
                {availableRoles.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`px-2.5 py-1 rounded-sm text-xs font-medium border transition ${
                      selectedRole === role
                        ? "bg-wiki-bg text-wiki-link border-wiki-link/40"
                        : "bg-card text-ink-secondary border-border-default"
                    }`}
                  >
                    {SUBCATEGORY_LABELS[role] || role}
                  </button>
                ))}
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-ink-secondary absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Lọc nhanh theo tên..."
                className="pl-8 pr-3 py-1.5 rounded-sm bg-card border border-border-default text-xs text-ink-primary focus:outline-none focus:border-brand"
              />
            </div>

            <select
              value={sortDir}
              onChange={(e) => setSortDir(e.target.value as "asc" | "desc")}
              className="px-3 py-1.5 rounded-sm bg-card border border-border-default text-xs font-medium text-ink-primary focus:outline-none focus:border-brand"
            >
              <option value="asc">Niên đại: Cổ → Kim</option>
              <option value="desc">Niên đại: Kim → Cổ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results View */}
      {filtered.length === 0 ? (
        <div className="bg-card border border-border-default rounded-lg p-12 text-center text-sm text-ink-secondary">
          Chưa có mục từ nào khớp với bộ lọc hiện tại.
        </div>
      ) : viewMode === "card" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={getEntityHref(item.entityType, item.slug)}
              className="group bg-card border border-border-default hover:border-brand rounded-md overflow-hidden shadow-card transition flex flex-col"
            >
              <div className="relative h-44 w-full bg-surface overflow-hidden">
                <img
                  src={
                    item.cardImageUrl ||
                    item.thumbnailUrl ||
                    "/images/background1.jpg"
                  }
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-sm bg-brand text-ink-inverse text-[11px] font-medium shadow-xs">
                    {item.eraName}
                  </span>
                  {item.subCategory && (
                    <span className="px-2 py-0.5 rounded-sm bg-wiki-bg/95 text-wiki-link text-[11px] font-medium">
                      {SUBCATEGORY_LABELS[item.subCategory] || item.subCategory}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  {item.displayDate && (
                    <div className="font-mono text-xs text-wiki-link font-medium">
                      {item.displayDate}
                    </div>
                  )}
                  <h2 className="font-serif font-bold text-lg text-ink-primary group-hover:text-brand dark:group-hover:text-gold transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-ink-secondary line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-wiki-link pt-1">
                  <span>Đọc bài khảo cứu</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Vertical Chronological Timeline Mode */
        <div className="relative pl-6 sm:pl-10 border-l-2 border-brand/40 space-y-6 py-2">
          {filtered.map((item) => (
            <div key={item.id} className="relative">
              <span className="absolute -left-[31px] sm:-left-[47px] top-4 w-3.5 h-3.5 rounded-full bg-brand border-2 border-gold" />
              <Link
                href={getEntityHref(item.entityType, item.slug)}
                className="block bg-card border border-border-default hover:border-brand rounded-md p-4 sm:p-5 shadow-card transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs px-2.5 py-0.5 rounded-sm bg-brand text-gold">
                      {item.displayDate || "Niên đại sử Việt"}
                    </span>
                    <span className="text-xs font-medium text-wiki-link">
                      {item.eraName}
                    </span>
                  </div>
                  {item.subCategory && (
                    <span className="text-xs text-ink-secondary">
                      {SUBCATEGORY_LABELS[item.subCategory] || item.subCategory}
                    </span>
                  )}
                </div>
                <h2 className="font-serif font-bold text-xl text-ink-primary">
                  {item.title}
                </h2>
                <p className="text-sm text-ink-secondary mt-1 leading-relaxed">
                  {item.summary}
                </p>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
