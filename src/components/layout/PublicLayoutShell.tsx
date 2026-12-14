"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { TopHeader } from "@/components/layout/TopHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LyTranDragonBackdrop } from "@/components/layout/LyTranDragonBackdrop";

export function PublicLayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome3D = pathname === "/";

  if (isHome3D) {
    return (
      <div className="relative h-dvh w-full overflow-hidden flex flex-col bg-[#13291A] text-[#F8F8F4]">
        {/* Tranh nền rồng phủ toàn màn hình (kể cả phía sau thanh menu lúc mở màn) */}
        <div
          className="pointer-events-none fixed inset-0 z-[1] bg-cover bg-center opacity-[0.19] select-none"
          style={{ backgroundImage: "url('/images/background1.jpg')" }}
        />
        <div className="pointer-events-none fixed inset-0 z-[2] bg-gradient-to-b from-[#13291A]/50 via-transparent to-[#0B1A10]/92" />
        <TopHeader />
        <main className="relative z-10 flex-1 min-h-0 overflow-hidden">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-page">
      <TopHeader />
      <main className="relative z-10 flex-1">{children}</main>
      <div className="relative z-10">
        <SiteFooter />
      </div>
      <LyTranDragonBackdrop />
    </div>
  );
}
