# Đại Việt Kỳ Thư — Bách Khoa Toàn Thư Lịch Sử Việt Nam

Nền tảng Bách khoa Lịch sử Việt Nam mở theo mô hình Wikipedia hiện đại, thiết kế theo ngôn ngữ mỹ thuật **Sơn Lâm Thư Viện**, tích hợp **Tủ sách & Ấn phẩm Shopee** và **Admin AI Ingestion Studio**.

## Liên kết Thiết kế & Tài liệu Dự án
- **Bộ Tài liệu Kiến trúc & Đặc tả:** [`./docs/README.md`](./docs/README.md) (`01-PRD`, `02-Architecture`, `03-Database-Schema`, `04-UI-UX-Design`, `05-Diagrams-ERD-UseCase`)
- **Thiết kế Giao diện Figma:** https://www.figma.com/design/6whGcfno5keLBckJZh03VN
- **Sơ đồ ERD & Use-Case trên FigJam:** https://www.figma.com/board/YqsKMQ3fOXCUehSSXvwQKP

---

## Hướng dẫn Chạy Dự án (Local Development)

> **Phiên bản Node.js chuẩn:** Dự án sử dụng **Node.js `22.14.0` (LTS)** (đã cấu hình trong `.nvmrc`).
> - Khi làm việc với **Đại Việt Kỳ Thư**: `nvm use 22.14.0`
> - Khi chuyển về dự án **OneBSS**: `nvm use 16.20.2`

1. **Tạo file biến môi trường & Cài đặt thư viện (khi mới clone về):**
   ```powershell
   Copy-Item .env.example .env
   npm install
   ```
2. **Khởi tạo / đồng bộ Database (13 bảng) & Nạp dữ liệu mẫu:**
   ```powershell
   npm run db:push
   npm run db:seed
   ```
3. **Chạy máy chủ phát triển (Dev Server tại `http://localhost:3000`):**
   ```powershell
   npm run dev
   ```

---

## Các Phân hệ Đã Khởi tạo trong Bước 3
- **`/` (Homepage chuyển động 3 tầng):**
  - *Row 1:* Sân khấu **Show-up 6 Thẻ bài Nhân vật (`2:3`)** với hiệu ứng Framer Motion & 3D Tilt + Ô tra cứu Autocomplete tức thì.
  - *Row 2:* **Sơ đồ Dòng chảy Niên đại 9 thời kỳ nối Line tuyến tính** (từ *Hồng Bàng* đến *Việt Nam Hiện Đại 1945–Nay*) đặt song song cân bằng chiều cao với **Kệ Tủ Sách & Ấn Phẩm Shopee**.
  - *Row 3:* Thẻ **Sự kiện & Bước ngoặt lịch sử**.
- **`/nhan-vat`, `/trieu-dai`, `/su-kien`:** Trang khám phá đa chiều hỗ trợ chuyển đổi trực tiếp giữa **Chế độ Lưới Card** và **Chế độ Trục Niên Biểu (Timeline)**.
- **`/nhan-vat/[slug]`, `/trieu-dai/[slug]`, `/su-kien/[slug]`:** Trang bài viết Wiki **3 cột** (*Mục lục tự động* | *Nội dung tự gắn `Wiki-link` kèm popup `Hover Preview` + Nguồn sử liệu + Thảo luận/Báo lỗi* | *Khung `Infobox` cố định + Tủ sách Shopee theo ngữ cảnh*).
- **`/tu-sach` & `/out/product/[slug]`:** Chuyên trang Tủ sách Đại Việt và cổng chuyển hướng ghi nhận thống kê lượt click sang Shopee.
- **`/admin`:** Hệ thống Quản trị & **AI Ingestion Studio** (đối chiếu 2 cột: nạp tư liệu gốc -> AI bóc tách `Infobox` & `[[Wiki-link]]` -> Admin bấm duyệt xuất bản).
