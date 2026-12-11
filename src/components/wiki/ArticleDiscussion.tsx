"use client";

import React, { useEffect, useState } from "react";
import { Flag, MessageSquare, Send, CheckCircle2 } from "lucide-react";

interface CommentItem {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export function ArticleDiscussion({
  articleId,
  initialComments,
}: {
  articleId: string;
  initialComments: CommentItem[];
}) {
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [mode, setMode] = useState<"comment" | "contribution">("comment");
  const [userName, setUserName] = useState<string>("");
  const [quotedText, setQuotedText] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const syncAuth = () => {
      setUserName(localStorage.getItem("dvkt_user") || "");
    };
    syncAuth();
    window.addEventListener("dvkt-auth-change", syncAuth);
    return () => window.removeEventListener("dvkt-auth-change", syncAuth);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const author = userName.trim() || "Độc giả Sử Việt";
    if (!content.trim()) return;

    setSubmitting(true);
    setNotice(null);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          articleId,
          authorName: author,
          quotedText,
          content,
        }),
      });
      const json = await res.json();
      if (res.ok) {
        if (mode === "comment" && json.comment) {
          setComments((prev) => [
            {
              id: json.comment.id,
              authorName: json.comment.authorName,
              content: json.comment.content,
              createdAt: new Date().toISOString(),
            },
            ...prev,
          ]);
          setNotice("Đã đăng bình luận của bạn vào mục thảo luận.");
        } else {
          setNotice(
            "Đã gửi phiếu Báo lỗi / Đóng góp sử liệu tới ban biên tập Admin!"
          );
        }
        setContent("");
        setQuotedText("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="thao-luan"
      className="bg-card border border-border-default rounded-lg p-5 sm:p-6 space-y-5 mt-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-brand dark:text-gold" />
          <h2 className="font-serif font-bold text-lg text-ink-primary">
            Thảo luận & Đóng góp Sử liệu ({comments.length})
          </h2>
        </div>

        <button
          type="button"
          onClick={() =>
            setMode((prev) => (prev === "comment" ? "contribution" : "comment"))
          }
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold transition ${
            mode === "contribution"
              ? "bg-brand text-ink-inverse"
              : "bg-wiki-bg text-wiki-link hover:opacity-90"
          }`}
        >
          <Flag className="w-3.5 h-3.5" />
          <span>
            {mode === "contribution"
              ? "Quay lại viết bình luận"
              : "Báo lỗi / Bổ sung tư liệu"}
          </span>
        </button>
      </div>

      {/* Form Bình luận hoặc Báo lỗi sử liệu */}
      <form
        onSubmit={handleSubmit}
        className="bg-surface border border-border-default rounded-md p-4 space-y-3"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="font-medium text-ink-secondary">
            {userName ? (
              <>
                Đang tham gia với tư cách:{" "}
                <strong className="text-ink-primary">{userName}</strong>
              </>
            ) : (
              "Bạn có thể bấm nút Đăng nhập trên thanh Header hoặc nhập tên hiển thị bên dưới:"
            )}
          </span>
          {!userName && (
            <input
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Tên hiển thị của bạn..."
              className="px-2.5 py-1 rounded-sm bg-card border border-border-default text-xs text-ink-primary focus:outline-none focus:border-brand"
            />
          )}
        </div>

        {mode === "contribution" && (
          <input
            value={quotedText}
            onChange={(e) => setQuotedText(e.target.value)}
            placeholder="Trích đoạn thông tin cần hiệu đính trong bài (tùy chọn)..."
            className="w-full px-3 py-2 rounded-sm bg-card border border-border-default text-xs text-ink-primary focus:outline-none focus:border-brand"
          />
        )}

        <textarea
          rows={3}
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={
            mode === "contribution"
              ? "Nhập nội dung hiệu đính kèm nguồn sách sử đối chiếu (Admin sẽ kiểm duyệt)..."
              : "Chia sẻ góc nhìn hoặc trao đổi học thuật lịch sử về mục từ này..."
          }
          className="w-full px-3 py-2 rounded-sm bg-card border border-border-default text-sm text-ink-primary focus:outline-none focus:border-brand"
        />

        <div className="flex items-center justify-between gap-3">
          {notice ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-wiki-link">
              <CheckCircle2 className="w-4 h-4" />
              <span>{notice}</span>
            </span>
          ) : (
            <span className="text-[11px] text-ink-secondary">
              Vui lòng giữ văn phong trao đổi học thuật và tôn trọng lịch sử.
            </span>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-brand hover:bg-brand-hover text-ink-inverse text-xs font-semibold transition disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {mode === "contribution" ? "Gửi phiếu đóng góp" : "Gửi bình luận"}
            </span>
          </button>
        </div>
      </form>

      {/* Danh sách Bình luận */}
      <div className="space-y-3">
        {comments.length === 0 ? (
          <p className="text-xs text-ink-secondary italic">
            Chưa có thảo luận nào cho mục từ này. Hãy là người đầu tiên đóng góp góc nhìn!
          </p>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              className="border border-border-default rounded-sm p-3.5 space-y-1 bg-page/60"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-ink-primary">
                  {c.authorName}
                </span>
                <span className="text-ink-secondary font-mono text-[11px]">
                  {new Date(c.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {c.content}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
