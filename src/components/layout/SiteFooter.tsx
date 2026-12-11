import React from "react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-sidebar-dark text-[#E8ECE7] border-t border-gold/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-lg overflow-hidden border-[1.5px] border-gold shrink-0">
            <img
              src="/images/logo.jpg"
              alt="Logo Đại Việt Kỳ Thư"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="font-serif font-bold text-base text-[#F8F8F4]">
              ĐẠI VIỆT KỲ THƯ — Bách Khoa Toàn Thư Lịch Sử Việt Nam
            </div>
            <p className="text-xs text-[#A9BAAEC9] mt-0.5">
              Từ Hồng Bàng đến Việt Nam Hiện Đại • Kết nối tri thức mở, AI đối chiếu chính sử & Tủ sách văn hóa.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-gold">
          <Link href="/trieu-dai" className="hover:underline">
            Triều đại
          </Link>
          <Link href="/nhan-vat" className="hover:underline">
            Nhân vật
          </Link>
          <Link href="/su-kien" className="hover:underline">
            Sự kiện
          </Link>
          <Link href="/tu-sach" className="hover:underline">
            Tủ sách Shopee
          </Link>
          <Link href="/admin" className="hover:underline">
            Admin & AI Studio
          </Link>
        </div>
      </div>
    </footer>
  );
}
