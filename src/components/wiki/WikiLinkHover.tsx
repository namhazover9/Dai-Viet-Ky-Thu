"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PreviewData {
  slug: string;
  title: string;
  entityTypeLabel: string;
  eraName: string;
  displayDate?: string;
  summary: string;
  imageUrl: string;
  href: string;
}

const previewCache = new Map<string, PreviewData>();

export function WikiLinkHover({
  slug,
  href,
  children,
}: {
  slug: string;
  href: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<PreviewData | null>(
    previewCache.get(slug) || null
  );
  const enterTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    enterTimer.current = setTimeout(async () => {
      setOpen(true);
      if (!previewCache.has(slug)) {
        try {
          const res = await fetch(`/api/wiki/preview/${slug}`);
          if (res.ok) {
            const json: PreviewData = await res.json();
            previewCache.set(slug, json);
            setData(json);
          }
        } catch {
          // Bỏ qua lỗi mạng tạm thời, link vẫn click bình thường
        }
      } else {
        setData(previewCache.get(slug)!);
      }
    }, 200);
  };

  const handleMouseLeave = () => {
    if (enterTimer.current) clearTimeout(enterTimer.current);
    leaveTimer.current = setTimeout(() => {
      setOpen(false);
    }, 180);
  };

  return (
    <span
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href={href}
        className="text-wiki-link font-medium underline decoration-dotted decoration-wiki-link/80 underline-offset-4 hover:bg-wiki-bg hover:decoration-solid rounded-xs px-0.5 transition-colors"
      >
        {children}
      </Link>

      {open && (
        <span
          role="tooltip"
          className="absolute left-0 top-full mt-2 w-80 sm:w-96 z-30 block bg-card border-[1.5px] border-brand rounded-md shadow-floating p-3.5 text-left"
        >
          {!data ? (
            <span className="block text-xs text-ink-secondary py-2">
              Đang tải tóm tắt sử liệu...
            </span>
          ) : (
            <span className="flex gap-3 items-start">
              <img
                src={data.imageUrl}
                alt={data.title}
                className="w-16 h-20 rounded-sm object-cover object-top shrink-0 border border-border-default bg-surface"
              />
              <span className="min-w-0 flex-1 space-y-1">
                <span className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-1.5 py-0.5 rounded-sm bg-wiki-bg text-wiki-link font-semibold">
                    {data.entityTypeLabel} • {data.eraName}
                  </span>
                </span>
                <span className="block font-serif font-bold text-sm text-ink-primary">
                  {data.title}
                </span>
                {data.displayDate && (
                  <span className="block font-mono text-[11px] text-ink-secondary">
                    {data.displayDate}
                  </span>
                )}
                <span className="block text-xs text-ink-secondary line-clamp-3 leading-relaxed">
                  {data.summary}
                </span>
                <Link
                  href={data.href}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand dark:text-gold pt-0.5 hover:underline"
                >
                  <span>Mở trang khảo cứu</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </span>
            </span>
          )}
        </span>
      )}
    </span>
  );
}
