import React from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-page">
      <TopHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
