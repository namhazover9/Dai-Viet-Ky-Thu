# 04. Hệ thống Thiết kế & Đặc tả Giao diện (UI/UX Design) — Đại Việt Kỳ Thư

> **Liên kết File Thiết kế Figma Chính thức:** https://www.figma.com/design/6whGcfno5keLBckJZh03VN
> - **Page 1 (`01. Design System — Sơn Lâm Thư Viện`):** Hệ thống Biến màu (`Color` & `Layout` Variables), Typography Styles (`Noto Serif`, `Be Vietnam Pro`, `JetBrains Mono`) và Main Components tái sử dụng (`Top Header`, `Shopee Book Card`, `Historical Entity Card`).
> - **Page 2 (`02. UI Screens — Đại Việt Kỳ Thư`):** 4 màn hình cốt lõi đặt song song (`01. Homepage`, `02. Danh mục Khám phá`, `03. Chi tiết Bài viết Wiki 3 cột`, `04. Admin Dashboard & AI Ingestion Studio`).

## 1. Định hướng Mỹ thuật Chủ đạo: **"Sơn Lâm Thư Viện"**

Thay vì đi vào lối mòn "nâu giấy cũ – vàng đồng – đỏ chói" thường thấy ở các trang web tạo tự động, **Đại Việt Kỳ Thư** lựa chọn ngôn ngữ thiết kế **Sơn Lâm Thư Viện (Forest Library Heritage)**:

- **Tinh thần chủ đạo:** Kết hợp sắc **Xanh rêu rừng sâu Đại Việt** (gợi nhớ núi rừng Lam Sơn, lũy tre làng, non nước ngàn năm) với sắc **Xanh bàn đọc thư viện học thuật cổ điển (Library Green)** đặt trên **nền giấy bản kem ngà sáng sạch (`#F8F8F4`)**.
- **Trải nghiệm thị giác:** Trang nhã, trí thức, tĩnh tại và đặc biệt tối ưu công thái học thị giác — giúp độc giả đọc các bài khảo cứu lịch sử dài hàng ngàn chữ mà không bị lóa hay mỏi mắt.
- **Điểm nhấn Thương mại & Cầu nối Logo Sắc phong:**
  - **Sắc Vàng Sắc Phong (`#D4A84B` / `--accent-gold`):** Trích xuất trực tiếp từ bức tranh Logo chính thức (`docs/images/logo.jpg`), chỉ dùng tinh tế làm viền mảnh (`1.5px`) cho Huy hiệu Logo trên Header, viền sáng khi hover vào Thẻ bài Nhân vật và điểm nối niên đại đang chọn — giúp Logo vàng ăn nhập hoàn hảo với nền Xanh rừng `#1F4429` mà không bị lạm dụng vàng đồng tràn lan.
  - **Sắc Đỏ Chu Sa / Đất Nung (`#B84A39` / `--shopee-cta`):** Đồng điệu với con dấu Ấn triện đỏ trong Logo, dành riêng cho giá và nút hành động **Shopee** để khu vực Tủ sách nổi bật tự nhiên.

---

## 2. Hệ thống Biến Màu sắc (Color Tokens — Light & Dark Mode)

| Nhóm | Tên Token (CSS / Figma Variable) | Chế độ Sáng (Light) | Chế độ Tối (Dark) | Vai trò sử dụng |
| :--- | :--- | :---: | :---: | :--- |
| **Nền (Surfaces)** | `color/bg/page` (`--bg-page`) | `#F8F8F4` | `#101812` | Nền tổng thể toàn trang (kem giấy bản ấm / xanh đen rừng đêm) |
| | `color/bg/surface` (`--bg-surface`) | `#ECEFE7` | `#18241A` | Nền khối phụ: Kệ Tủ sách, Hộp Mục lục, Header Infobox phụ, Tag |
| | `color/bg/card` (`--bg-card`) | `#FFFFFF` | `#1D2B20` | Bề mặt thẻ Card nhân vật, thẻ sách Shopee, khung bài viết nổi |
| **Viền (Borders)** | `color/border/default` (`--border-default`) | `#D4DCCB` | `#2D4231` | Đường viền chia khối, viền Card, viền bảng Infobox |
| | `color/border/strong` (`--border-strong`) | `#AEBEA3` | `#3F5C45` | Viền khi hover hoặc ô tìm kiếm đang focus |
| **Chữ (Typography)** | `color/text/primary` (`--text-primary`) | `#19261B` | `#E8ECE7` | Chữ tiêu đề và nội dung chính (tương phản chuẩn AAA > 12:1) |
| | `color/text/secondary` (`--text-secondary`) | `#526353` | `#A1B2A3` | Chữ chú thích, niên đại phụ, breadcrumb, metadata |
| | `color/text/inverse` (`--text-inverse`) | `#F8F8F4` | `#0B120C` | Chữ đặt trên nền nút chính hoặc Header xanh đậm |
| **Thương hiệu & Wiki**| `color/brand/primary` (`--brand-primary`) | `#1F4429` | `#488B58` | Màu chủ đạo: Thanh Header, Nút chính, Đỉnh hộp Infobox |
| | `color/brand/hover` (`--brand-hover`) | `#16331E` | `#5BA36C` | Trạng thái hover của nút chính |
| | `color/accent/gold` (`--accent-gold`) | `#D4A84B` | `#E0B861` | Viền mảnh Huy hiệu Logo & Hiệu ứng viền sáng Thẻ bài Nhân vật |
| | `color/wiki/link` (`--wiki-link`) | `#2B6A3C` | `#74C686` | **Màu từ khóa liên kết `Wiki-link`** trong bài viết |
| | `color/wiki/link-bg` (`--wiki-link-bg`) | `#E3ECE5` | `#213826` | Nền highlight nhẹ khi rê chuột lên từ khóa `Wiki-link` |
| **Tủ sách Shopee** | `color/commerce/shopee` (`--shopee-cta`) | `#B84A39` | `#D15B49` | **Nút "Xem trên Shopee"**, giá bán nổi bật & nhãn khuyến mãi |
| | `color/commerce/shopee-bg`(`--shopee-bg`) | `#F9ECE9` | `#331D1A` | Nền nhãn tag nhỏ trong Tủ sách (VD: *"Khuyên đọc"*, *"Bán chạy"*) |

---

## 3. Hệ thống Chữ viết (Typography Scale)

Kết hợp cặp Font hỗ trợ hoàn hảo tiếng Việt có dấu để vừa giữ khí chất sử học trang trọng, vừa sắc nét trên màn hình số:

1. **Font Tiêu đề Học thuật (`Font Serif`):** **`Noto Serif`** *(hoặc `Merriweather`)*
   - Dùng cho: Tên thương hiệu *Đại Việt Kỳ Thư*, Tiêu đề bài viết (`H1`), Tiêu đề mục lớn (`H2`), Tiêu đề Kệ Tủ sách, Trích dẫn sử liệu.
2. **Font Nội dung & Giao diện (`Font Sans`):** **`Inter`** *(hoặc `Be Vietnam Pro` khi lên code web)*
   - Dùng cho: Toàn bộ văn bản bài viết dài, dữ liệu trong bảng `Infobox`, Menu, Nút bấm, Bộ lọc và Bình luận.
3. **Font Niên đại & Số liệu (`Font Mono`):** **`JetBrains Mono`** *(bật `tabular-nums`)*
   - Dùng cho: Các con số năm trên Trục thời gian (`938`, `1010`, `1288`), giá sản phẩm và số liệu thống kê Admin.

| Cấp độ chữ | Font | Kích thước / Dòng | Độ đậm | Ứng dụng |
| :--- | :--- | :---: | :---: | :--- |
| `Display Hero` | Noto Serif | `36px / 46px` | Bold (700) | Tiêu đề chính khu vực Tra cứu Trang chủ |
| `Article H1` | Noto Serif | `32px / 42px` | Bold (700) | Tên Nhân vật / Triều đại / Sự kiện ở trang chi tiết |
| `Section H2` | Noto Serif | `22px / 32px` | Bold (700) | Đề mục lớn trong bài viết (có đường kẻ mảnh bên dưới kiểu Wiki) |
| `Subsection H3`| Inter | `18px / 26px` | Semi Bold (600)| Đề mục con trong bài viết & Tiêu đề Card lớn |
| `Body Reading` | Inter | `16px / 28px` | Regular (400) | Nội dung bài viết bách khoa (dòng thoáng `1.75` đọc dài êm mắt) |
| `UI / Infobox` | Inter | `14px / 20px` | Regular / Med | Trường thông tin Infobox, Mục lục, Bình luận, Nút bấm |
| `Caption / Tag`| Inter | `12px / 16px` | Medium (500) | Huy hiệu Triều đại, Nhãn phân loại, Nguồn chú thích nhỏ |

---

## 4. Lưới Bố cục, Khoảng cách & Bo góc (Layout & Geometry)

- **Khung màn hình thiết kế chuẩn (Desktop Frame):** `1440px` chiều ngang; vùng nội dung trung tâm (`Container`) rộng tối đa `1280px` (`padding` hai bên `80px`).
- **Lưới 12 cột (`12-Column Grid`):** Khoảng cách giữa các cột `24px`.
- **Độ bo góc điềm đạm:**
  - `6px` (`radius/sm`): Nút bấm, Ô nhập liệu, Nhãn Tag triều đại.
  - `10px` (`radius/md`): Card nhân vật, Card sách Shopee, Hộp Preview từ khóa.
  - `12px` (`radius/lg`): Khung Kệ Tủ sách Trang chủ, Khung Infobox cột phải.

---

## 5. Đặc tả Bố cục Chi tiết Các Màn hình Chính (Trên Figma & Web)

### 5.1. Màn hình Trang chủ (`01. Homepage — Visual-First & Interactive Motion`)
> **Triết lý mới:** Tối giản tối đa chữ viết ở màn hình đầu, lấy **Thẻ bài Minh họa Nhân vật (`2:3`)** làm điểm nhấn thị giác ngay khi mở trang, sau đó đặt **Dòng chảy Niên đại 9 thời kỳ (có đường line nối tuyến tính)** song song ngang hàng với **Kệ Tủ sách Shopee** ở tầng thứ hai.

```text
+-----------------------------------------------------------------------------------+
| [HEADER 72px - #1F4429] [Logo Ấn Vàng 48x48] ĐẠI VIỆT KỲ THƯ | Menu... | Đăng nhập|
+-----------------------------------------------------------------------------------+
|  ROW 1: SÂN KHẤU THẺ BÀI NHÂN VẬT LỊCH SỬ (SHOW-UP HERO STAGE - ÍT CHỮ)           |
|  • Khẩu hiệu ngắn (1 dòng) + [ Ô Tìm Kiếm Bách Khoa Trung Tâm Gọn Gàng ]          |
|  • Dàn 6 Thẻ bài dọc 2:3 xếp giật cấp cánh quạt (Show-up Animation + 3D Tilt):    |
|    [Lý Thường Kiệt]  [Lê Lợi]  [★ LÊ THÁNH TÔNG ★]  [Mạc Đăng Dung]  [Nguyễn Du]  |
|                                (Viền vàng #D4A84B)                   [Gia Long]   |
+-----------------------------------------------------------------------------------+
|  ROW 2: BỐ CỤC SONG SONG 7 : 5 (NIÊN ĐẠI TUYẾN TÍNH  ||  TỦ SÁCH SHOPEE)          |
|  +---------------------------------------------+  +----------------------------+  |
|  | [7 CỘT TRÁI - DÒNG CHẢY NIÊN ĐẠI 9 THỜI KỲ] |  | [5 CỘT PHẢI - TỦ SÁCH]     |  |
|  | Sơ đồ Node nối Line tuyến tính 3 hàng:      |  | Kệ ấn phẩm ít chữ, nổi bìa |  |
|  | (1.Hồng Bàng) ──> (2.Bắc Thuộc) ──> (3.Ngô) |  | +------------------------+ |  |
|  |       ┌──────────────────────────────┘      |  | | [Bìa] Đại Việt Sử Ký   | |  |
|  |       ▼                                     |  | |       285.000đ [Shopee]| |  |
|  | (4.Nhà Lý) ──> [● 5.Trần-Hồ] ──> (6.Hậu Lê) |  | +------------------------+ |  |
|  |       ┌──────────────────────────────┘      |  | | [Bìa] Binh Thư Yếu Lược| |  |
|  |       ▼                                     |  | |       145.000đ [Shopee]| |  |
|  | (7.Tây Sơn) ──> (8.Nhà Nguyễn) ──> (9.Hiện  |  | +------------------------+ |  |
|  |                                    Đại 1945+)|  | | [Bìa] Bão Táp TriềuTrần| |  |
|  | + [Thẻ Ảnh Minh Họa Thời Kỳ Đang Chọn]      |  | +------------------------+ |  |
|  +---------------------------------------------+  +----------------------------+  |
+-----------------------------------------------------------------------------------+
|  ROW 3: SỰ KIỆN & TRẬN ĐÁNH BƯỚC NGOẶT (Lưới Card Sự kiện ít chữ, giàu hình ảnh)  |
+-----------------------------------------------------------------------------------+
```

#### Quy chuẩn Hiệu ứng Chuyển động (UI Motion & Micro-interactions — Framer Motion / CSS)
1. **Hero Card Show-up (`Row 1`):** Khi tải trang, 6 lá bài nhân vật trồi từ dưới lên theo nhịp nối tiếp (`staggerChildren: 0.08s`, `spring stiffness: 220`), xòe nhẹ theo góc nghiêng tinh tế (`-6deg` → `+6deg`).
2. **Interactive 3D Card Hover:** Khi rê chuột lên một lá bài, lá bài nhô cao (`translateY(-14px) scale(1.04)`), sáng viền vàng sắc phong `#D4A84B` và hiện thanh tên + niên đại gọn ở chân thẻ.
3. **Timeline Path Pulse (`Row 2`):** Đường line nối 9 mốc thời kỳ có hiệu ứng chạy sáng nhẹ từ cổ chí kim; khi bấm đổi thời kỳ, thẻ minh họa bên dưới chuyển cảnh mượt (`AnimatePresence crossfade 250ms`).
4. **Scroll Reveal & Wiki Hover Preview:** Các khối dưới cuộn tới đâu hiện êm tới đó (`fade-up 16px`), popup xem nhanh từ khóa `Wiki-link` mở mượt với độ trễ `200ms`.

### 5.2. Màn hình Danh mục Khám phá (`02. Category Listing — Nhân vật / Triều đại / Sự kiện`)
- **Thanh đầu trang:** Tiêu đề phân mục + Mô tả ngắn + Công tắc chuyển đổi **`[Dạng Thẻ Card]` / `[Dạng Niên Biểu Timeline]`**.
- **Thanh Bộ lọc ngang:** Lọc theo *Thời kỳ / Triều đại*, *Phân nhóm vai trò* (*Đế vương, Danh tướng, Văn thần, Danh nhân*), ô lọc nhanh theo tên và sắp xếp theo niên đại.
- **Lưới Card 4 cột (hoặc 3 cột kèm Sidebar lọc):** Mỗi Card hiển thị chân dung/minh họa tỷ lệ chuẩn, huy hiệu Triều đại màu xanh nhạt `#ECEFE7`, Tên Serif nổi bật, Niên đại Mono và 2 dòng tóm tắt.

### 5.3. Màn hình Chi tiết Bài viết Wiki 3 Cột (`03. Wiki Article Detail`)
- **Cột Trái (`240px` - Sticky):** Hộp *Mục lục bài viết* nền `#ECEFE7` nhẹ nhàng, đánh dấu vạch dọc xanh `#1F4429` tại mục đang đọc.
- **Cột Giữa (`680px` - Khổ đọc vàng):**
  - Breadcrumb → Tiêu đề `H1` + Tên chữ Hán / Tước hiệu → Đoạn mở đầu tóm tắt.
  - Các đề mục `H2` có gạch chân mảnh phân cách đúng chất bách khoa.
  - Các từ khóa **`Wiki-link`** tô màu `#2B6A3C` kèm gạch chân chấm mảnh (`dotted underline`); khi rê chuột bật thẻ **`Hover Preview Card`** (có đổ bóng nhẹ, ảnh thu nhỏ, niên đại và 3 dòng giới thiệu).
  - Cuối bài: Khối **Nguồn sử liệu tham khảo** + Khối **Thảo luận độc giả & Nút Báo lỗi sử liệu**.
- **Cột Phải (`312px` - Sticky):**
  - **Hộp `Infobox` chuẩn hóa:** Đỉnh hộp nền xanh rừng `#1F4429` chữ kem sáng, bên dưới là ảnh minh họa và bảng thông tin 2 cột (*Nhãn xám lục – Giá trị rõ nét*).
  - **Khối "Ấn phẩm liên quan":** Đặt ngay dưới `Infobox`, gợi ý 1–2 đầu sách Shopee gắn đúng với nhân vật/thời kỳ đang đọc.

### 5.4. Màn hình Quản trị & Công cụ AI (`04. Admin Dashboard & AI Ingestion Studio`)
- **Thanh điều hướng dọc bên trái (`240px`):** Nền xanh rừng sâu `#162E1D`, gồm các mục: *Tổng quan*, *Bài viết Sử liệu*, *AI Tổng hợp Sử liệu*, *Từ điển Bí danh*, *Tủ sách Shopee*, *Thảo luận & Góp ý*.
- **Vùng làm việc chính (AI Studio):** Giao diện chia 2 nửa trực quan — *Cột trái* để nạp văn bản sử liệu gốc & chọn loại thực thể; *Cột phải* hiển thị bản nháp bài viết + các trường `Infobox` mà AI vừa tự động bóc tách kèm trạng thái `Chờ duyệt` và nút **Phê duyệt & Xuất bản**.
