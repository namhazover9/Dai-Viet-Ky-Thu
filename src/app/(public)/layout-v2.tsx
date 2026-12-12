import React from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LyTranDragonBackdrop } from "@/components/layout/LyTranDragonBackdrop";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex flex-col bg-page">
      <TopHeader />
      <main className="relative z-10 flex-1">{children}</main>
      <div className="relative z-10">
        <SiteFooter />
      </div>
      {/* Lớp nét vẽ rỗng Rồng thời Lý phủ toàn trang (z-30: trên nội dung, dưới header z-40 & modal z-50) */}
      <LyTranDragonBackdrop />
    </div>
  );
}
