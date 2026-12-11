"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  BookOpen,
  FileText,
  ShoppingBag,
  MessageSquareWarning,
  CheckCircle2,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { getEntityHref, getEntityTypeLabel, INFOBOX_LABELS } from "@/types/wiki";

interface EraItem {
  id: string;
  name: string;
  displayPeriod: string;
}

interface DraftOrPublishedArticle {
  id: string;
  slug: string;
  title: string;
  entityType: string;
  status: string;
  summary: string;
  contentMd: string;
  infoboxJson: string;
  eraName: string;
  viewCount: number;
}

interface ProductStat {
  id: string;
  title: string;
  priceDisplay: string;
  clickCount: number;
  isHomeShelf: boolean;
  shopeeUrl: string;
}

interface ContributionItem {
  id: string;
  contributorName: string;
  articleTitle: string;
  quotedText: string | null;
  suggestionNote: string;
  status: string;
}

export function AdminStudioClient({
  stats,
  eras,
  pendingDrafts,
  publishedArticles,
  products,
  contributions,
}: {
  stats: {
    publishedCount: number;
    pendingCount: number;
    totalShopeeClicks: number;
    openContributions: number;
  };
  eras: EraItem[];
  pendingDrafts: DraftOrPublishedArticle[];
  publishedArticles: DraftOrPublishedArticle[];
  products: ProductStat[];
  contributions: ContributionItem[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "ai_studio" | "articles" | "shopee" | "community"
  >("ai_studio");
  const [drafts, setDrafts] = useState(pendingDrafts);
  const [selectedDraftId, setSelectedDraftId] = useState<string>(
    pendingDrafts[0]?.id || ""
  );

  // AI Extraction Form State
  const [entityType, setEntityType] = useState("EVENT");
  const [eraId, setEraId] = useState(eras[4]?.id || eras[0]?.id || "");
  const [rawText, setRawText] = useState(
    "Mùa xuân năm Mậu Tý (1288), Hưng Đạo Vương Trần Hưng Đạo biết thuyền lương Trương Văn Hổ đã bị đánh chìm ở Vân Đồn, quân Nguyên định rút qua sông Bạch Đằng. Ông cho đóng cọc gỗ lim bịt sắt dưới lòng sông, nhử Ô Mã Nhi vào trận địa khi thủy triều rút, bắt sống hơn 400 chiến thuyền."
  );
  const [sourceCitation, setSourceCitation] = useState(
    "Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển V, tờ 42a"
  );
  const [runningAi, setRunningAi] = useState(false);
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const selectedDraft =
    drafts.find((d) => d.id === selectedDraftId) || drafts[0] || null;

  const handleRunAiExtract = async (e: React.FormEvent) => {
    e.preventDefault();
    setRunningAi(true);
    setToast(null);
    try {
      const res = await fetch("/api/admin/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "ai_extract",
          rawText,
          sourceCitation,
          entityType,
          eraId,
        }),
      });
      const json = await res.json();
      if (res.ok && json.draftArticle) {
        const newDraft: DraftOrPublishedArticle = {
          id: json.draftArticle.id,
          slug: json.draftArticle.slug,
          title: json.draftArticle.title,
          entityType: json.draftArticle.entityType,
          status: json.draftArticle.status,
          summary: json.draftArticle.summary,
          contentMd: json.draftArticle.contentMd,
          infoboxJson: json.draftArticle.infoboxJson,
          eraName: json.draftArticle.era?.name || "Sử Việt",
          viewCount: 0,
        };
        setDrafts((prev) => [newDraft, ...prev]);
        setSelectedDraftId(newDraft.id);
        setToast(
          `AI đã bóc tách xong bản nháp và tự gắn ${json.detectedLinks?.length || 0} liên kết Wiki!`
        );
        router.refresh();
      }
    } finally {
      setRunningAi(false);
    }
  };

  const handleApproveDraft = async (articleId: string) => {
    setApprovingId(articleId);
    try {
      const res = await fetch("/api/admin/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "approve", articleId }),
      });
      if (res.ok) {
        setDrafts((prev) => prev.filter((d) => d.id !== articleId));
        setToast("Đã phê duyệt & xuất bản mục từ lên trang Wiki công khai!");
        router.refresh();
      }
    } finally {
      setApprovingId(null);
    }
  };

  let parsedDraftInfobox: Record<string, unknown> = {};
  if (selectedDraft) {
    try {
      parsedDraftInfobox = JSON.parse(selectedDraft.infoboxJson || "{}");
    } catch {
      parsedDraftInfobox = {};
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-page">
      {/* LEFT DARK FOREST SIDEBAR */}
      <aside className="w-full lg:w-64 bg-[#162E1D] text-[#F8F8F4] p-5 flex flex-col justify-between gap-6 shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <img
              src="/images/logo.jpg"
              alt="Logo"
              className="w-10 h-10 rounded-md border border-gold object-cover"
            />
            <div>
              <div className="font-serif font-bold text-base leading-tight">
                ĐẠI VIỆT KỲ THƯ
              </div>
              <div className="text-[11px] text-gold font-medium">
                HỆ THỐNG QUẢN TRỊ & AI
              </div>
            </div>
          </div>

          <nav className="space-y-1.5 text-sm">
            <button
              onClick={() => setActiveTab("ai_studio")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-sm font-medium transition ${
                activeTab === "ai_studio"
                  ? "bg-[#1F4429] text-gold border border-gold/50"
                  : "text-[#DCE6DF] hover:bg-[#1F4429]/50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4" />
                <span>AI Tổng hợp Sử liệu</span>
              </span>
              <span className="px-1.5 py-0.5 rounded bg-shopee text-white text-[11px] font-mono">
                {drafts.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("articles")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-sm font-medium transition ${
                activeTab === "articles"
                  ? "bg-[#1F4429] text-gold border border-gold/50"
                  : "text-[#DCE6DF] hover:bg-[#1F4429]/50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <FileText className="w-4 h-4" />
                <span>Kho Sử liệu Xuất bản</span>
              </span>
              <span className="text-xs opacity-75">{stats.publishedCount}</span>
            </button>

            <button
              onClick={() => setActiveTab("shopee")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-sm font-medium transition ${
                activeTab === "shopee"
                  ? "bg-[#1F4429] text-gold border border-gold/50"
                  : "text-[#DCE6DF] hover:bg-[#1F4429]/50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4" />
                <span>Tủ sách Shopee</span>
              </span>
              <span className="text-xs opacity-75">{products.length}</span>
            </button>

            <button
              onClick={() => setActiveTab("community")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-sm font-medium transition ${
                activeTab === "community"
                  ? "bg-[#1F4429] text-gold border border-gold/50"
                  : "text-[#DCE6DF] hover:bg-[#1F4429]/50"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MessageSquareWarning className="w-4 h-4" />
                <span>Đóng góp & Báo lỗi</span>
              </span>
              <span className="text-xs opacity-75">
                {stats.openContributions}
              </span>
            </button>
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t border-white/10">
          <div className="p-3 rounded-sm bg-[#1F4429] text-xs">
            <div className="font-semibold text-[#F8F8F4]">Tổ Phạm Thái</div>
            <div className="text-gold text-[11px]">Role: ADMIN • Toàn quyền</div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-[#C8D6CB] hover:text-gold transition px-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay về Trang chủ Wiki</span>
          </Link>
        </div>
      </aside>

      {/* MAIN ADMIN WORKSPACE */}
      <div className="flex-1 p-5 sm:p-8 space-y-6 min-w-0">
        {/* Top Title + Toast */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl text-ink-primary">
              AI Ingestion Studio & Quản Trị Hệ Thống
            </h1>
            <p className="text-xs text-ink-secondary mt-1">
              Nạp văn bản sách sử để AI tự động bóc tách Infobox, gắn từ khóa Wiki-link và đưa vào hàng đợi kiểm duyệt.
            </p>
          </div>
          {toast && (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-wiki-bg border border-wiki-link text-wiki-link text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>{toast}</span>
            </div>
          )}
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card border border-border-default rounded-md p-4">
            <div className="text-xs text-ink-secondary">
              Tổng Bài Viết Xuất Bản
            </div>
            <div className="font-serif font-bold text-3xl text-brand dark:text-gold mt-1">
              {stats.publishedCount}
            </div>
            <div className="text-[11px] text-ink-secondary mt-1">
              Đã kích hoạt tự động gắn Wiki-link
            </div>
          </div>

          <div className="bg-card border border-border-default rounded-md p-4">
            <div className="text-xs text-ink-secondary">
              Bản Nháp AI Chờ Duyệt
            </div>
            <div className="font-serif font-bold text-3xl text-wiki-link mt-1">
              {drafts.length}
            </div>
            <div className="text-[11px] text-ink-secondary mt-1">
              Human-in-the-loop kiểm chứng sử liệu
            </div>
          </div>

          <div className="bg-card border border-border-default rounded-md p-4">
            <div className="text-xs text-ink-secondary">
              Tổng Lượt Click Shopee
            </div>
            <div className="font-serif font-bold text-3xl text-shopee mt-1">
              {stats.totalShopeeClicks.toLocaleString("vi-VN")}
            </div>
            <div className="text-[11px] text-ink-secondary mt-1">
              Ghi nhận qua cổng /out/product
            </div>
          </div>

          <div className="bg-card border border-border-default rounded-md p-4">
            <div className="text-xs text-ink-secondary">
              Phiếu Đóng Góp Độc Giả
            </div>
            <div className="font-serif font-bold text-3xl text-ink-primary mt-1">
              {stats.openContributions}
            </div>
            <div className="text-[11px] text-ink-secondary mt-1">
              Báo lỗi & bổ sung nguồn trích dẫn
            </div>
          </div>
        </div>

        {/* TAB 1: AI INGESTION SPLIT STUDIO */}
        {activeTab === "ai_studio" && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Left: Input Source Document */}
            <form
              onSubmit={handleRunAiExtract}
              className="xl:col-span-6 bg-card border border-border-default rounded-lg p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-bold text-lg text-ink-primary">
                  1. Tư Liệu Gốc Đầu Vào
                </h2>
                <span className="text-xs font-medium text-wiki-link">
                  Pipeline Bóc Tách Cấu Trúc
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Loại thực thể đích
                  </label>
                  <select
                    value={entityType}
                    onChange={(e) => setEntityType(e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-surface border border-border-default text-xs font-medium text-ink-primary"
                  >
                    <option value="EVENT">Sự kiện / Trận đánh</option>
                    <option value="PERSON">Nhân vật Lịch sử</option>
                    <option value="DYNASTY">Triều đại</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Thuộc thời kỳ niên đại
                  </label>
                  <select
                    value={eraId}
                    onChange={(e) => setEraId(e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-surface border border-border-default text-xs font-medium text-ink-primary"
                  >
                    {eras.map((er) => (
                      <option key={er.id} value={er.id}>
                        {er.name} ({er.displayPeriod})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Văn bản sử liệu thô (dán đoạn trích sách sử / khảo cứu)
                </label>
                <textarea
                  rows={6}
                  required
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  className="w-full p-3 rounded-md bg-surface border border-border-default text-sm text-ink-primary leading-relaxed focus:outline-none focus:border-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Nguồn trích dẫn chính sử bắt buộc
                </label>
                <input
                  required
                  value={sourceCitation}
                  onChange={(e) => setSourceCitation(e.target.value)}
                  className="w-full px-3 py-2 rounded-sm bg-page border border-border-default text-xs text-ink-primary"
                />
              </div>

              <button
                type="submit"
                disabled={runningAi}
                className="w-full py-2.5 px-4 rounded-sm bg-brand hover:bg-brand-hover text-ink-inverse text-sm font-semibold transition disabled:opacity-60"
              >
                {runningAi
                  ? "Đang bóc tách Infobox & quét từ điển Wiki-link..."
                  : "Chạy AI Tổng Hợp Bài Nháp & Bóc Tách Infobox →"}
              </button>
            </form>

            {/* Right: Pending Drafts Verification & One-Click Publish */}
            <div className="xl:col-span-6 bg-card border-[1.5px] border-brand rounded-lg p-5 space-y-4 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif font-bold text-lg text-brand dark:text-gold">
                  2. Bản Nháp AI Tạo ({drafts.length} chờ duyệt)
                </h2>
                <span className="px-2.5 py-0.5 rounded-sm bg-shopee-bg text-shopee text-xs font-semibold">
                  Chờ duyệt
                </span>
              </div>

              {drafts.length === 0 ? (
                <div className="p-8 text-center text-sm text-ink-secondary bg-surface rounded-md">
                  Tất cả bản nháp AI đã được duyệt xuất bản! Bạn có thể chạy thử bộ bóc tách ở cột bên trái để sinh bản nháp mới.
                </div>
              ) : (
                <>
                  {/* Draft Selector Pills */}
                  {drafts.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                      {drafts.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setSelectedDraftId(d.id)}
                          className={`px-2.5 py-1 rounded-sm text-xs font-medium transition ${
                            selectedDraft?.id === d.id
                              ? "bg-brand text-ink-inverse"
                              : "bg-surface text-ink-secondary"
                          }`}
                        >
                          {d.title.slice(0, 32)}
                        </button>
                      ))}
                    </div>
                  )}

                  {selectedDraft && (
                    <div className="space-y-3.5">
                      <div className="bg-surface rounded-md p-3.5 space-y-2 text-xs">
                        <div className="font-semibold text-brand dark:text-gold">
                          Infobox chuẩn hóa được AI bóc tách:
                        </div>
                        <div className="grid grid-cols-12 gap-y-1.5">
                          <span className="col-span-4 text-ink-secondary">
                            Tiêu đề & Loại:
                          </span>
                          <span className="col-span-8 font-semibold text-ink-primary">
                            {selectedDraft.title} (
                            {getEntityTypeLabel(selectedDraft.entityType)} •{" "}
                            {selectedDraft.eraName})
                          </span>
                          {Object.entries(parsedDraftInfobox).map(([k, v]) => (
                            <React.Fragment key={k}>
                              <span className="col-span-4 text-ink-secondary">
                                {INFOBOX_LABELS[k] || k}:
                              </span>
                              <span className="col-span-8 text-ink-primary font-medium">
                                {Array.isArray(v) ? v.join(", ") : String(v)}
                              </span>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      <div className="bg-page border border-border-default rounded-md p-3.5 space-y-1.5">
                        <div className="text-xs font-semibold text-ink-primary">
                          Nội dung Markdown & Liên kết [[Wiki-link]]:
                        </div>
                        <pre className="text-xs text-ink-secondary whitespace-pre-wrap font-sans leading-relaxed max-h-48 overflow-y-auto">
                          {selectedDraft.contentMd}
                        </pre>
                      </div>

                      <div className="flex items-center justify-end gap-3 pt-1">
                        <button
                          type="button"
                          disabled={approvingId === selectedDraft.id}
                          onClick={() => handleApproveDraft(selectedDraft.id)}
                          className="px-5 py-2.5 rounded-sm bg-brand hover:bg-brand-hover text-ink-inverse text-xs font-semibold transition disabled:opacity-60"
                        >
                          {approvingId === selectedDraft.id
                            ? "Đang xuất bản..."
                            : "✓ Phê Duyệt & Xuất Bản Lên Web"}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PUBLISHED ARTICLES TABLE */}
        {activeTab === "articles" && (
          <div className="bg-card border border-border-default rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border-default flex items-center justify-between">
              <h2 className="font-serif font-bold text-lg text-ink-primary">
                Danh Sách Mục Từ Đã Xuất Bản ({publishedArticles.length})
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface text-ink-secondary uppercase">
                  <tr>
                    <th className="px-4 py-3">Tiêu đề</th>
                    <th className="px-4 py-3">Phân loại</th>
                    <th className="px-4 py-3">Thời kỳ</th>
                    <th className="px-4 py-3">Lượt đọc</th>
                    <th className="px-4 py-3 text-right">Xem bài</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default">
                  {publishedArticles.map((art) => (
                    <tr key={art.id} className="hover:bg-surface/60">
                      <td className="px-4 py-3 font-serif font-bold text-sm text-ink-primary">
                        {art.title}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-sm bg-wiki-bg text-wiki-link font-medium">
                          {getEntityTypeLabel(art.entityType)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-ink-secondary">
                        {art.eraName}
                      </td>
                      <td className="px-4 py-3 font-mono">
                        {art.viewCount.toLocaleString("vi-VN")}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          href={getEntityHref(art.entityType, art.slug)}
                          className="text-wiki-link font-semibold hover:underline"
                        >
                          Mở trang →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: SHOPEE CATALOG & CLICK ANALYTICS */}
        {activeTab === "shopee" && (
          <div className="bg-card border border-border-default rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-border-default flex items-center justify-between">
              <h2 className="font-serif font-bold text-lg text-ink-primary">
                Quản Lý Tủ Sách Shopee & Hiệu Quả Click
              </h2>
              <BookOpen className="w-5 h-5 text-shopee" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface text-ink-secondary uppercase">
                  <tr>
                    <th className="px-4 py-3">Ấn phẩm</th>
                    <th className="px-4 py-3">Giá hiển thị</th>
                    <th className="px-4 py-3">Kệ Trang chủ</th>
                    <th className="px-4 py-3">Tổng lượt Click Shopee</th>
                    <th className="px-4 py-3 text-right">Đích Shopee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-surface/60">
                      <td className="px-4 py-3 font-semibold text-sm text-ink-primary">
                        {p.title}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-shopee">
                        {p.priceDisplay}
                      </td>
                      <td className="px-4 py-3">
                        {p.isHomeShelf ? (
                          <span className="px-2 py-0.5 rounded-sm bg-wiki-bg text-wiki-link font-medium">
                            Đang ghim Row 2
                          </span>
                        ) : (
                          <span className="text-ink-secondary">Trang Tủ sách</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold">
                        {p.clickCount.toLocaleString("vi-VN")} clicks
                      </td>
                      <td className="px-4 py-3 text-right">
                        <a
                          href={p.shopeeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-shopee font-semibold hover:underline"
                        >
                          <span>Link Shopee</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: READER CONTRIBUTIONS & ERROR REPORTS */}
        {activeTab === "community" && (
          <div className="bg-card border border-border-default rounded-lg p-5 space-y-4">
            <h2 className="font-serif font-bold text-lg text-ink-primary">
              Phiếu Đóng Góp & Báo Lỗi Sử Liệu Từ Độc Giả
            </h2>
            {contributions.length === 0 ? (
              <p className="text-xs text-ink-secondary">
                Chưa có phiếu đóng góp nào đang chờ xử lý.
              </p>
            ) : (
              <div className="space-y-3">
                {contributions.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-md bg-surface border border-border-default space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-ink-primary">
                        {c.contributorName} → Bài viết:{" "}
                        <strong className="text-brand dark:text-gold">
                          {c.articleTitle}
                        </strong>
                      </span>
                      <span className="px-2 py-0.5 rounded-sm bg-shopee-bg text-shopee font-semibold">
                        {c.status}
                      </span>
                    </div>
                    {c.quotedText && (
                      <div className="italic text-ink-secondary">
                        Đoạn trích: &ldquo;{c.quotedText}&rdquo;
                      </div>
                    )}
                    <p className="text-sm text-ink-primary">{c.suggestionNote}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
