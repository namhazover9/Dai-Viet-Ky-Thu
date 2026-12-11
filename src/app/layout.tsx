import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Đại Việt Kỳ Thư — Bách Khoa Toàn Thư Lịch Sử Việt Nam",
    template: "%s | Đại Việt Kỳ Thư",
  },
  description:
    "Kho tri thức Bách khoa Lịch sử Việt Nam mở từ thời Hồng Bàng đến Việt Nam Hiện Đại, kết nối từ khóa kiểu Wikipedia, tích hợp Tủ sách văn hóa sử học và AI sử liệu.",
  icons: {
    icon: "/images/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-page text-ink-primary transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
