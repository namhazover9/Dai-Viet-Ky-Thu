# Đại Việt Kỳ Thư (Đại Việt Kỳ Thư — Bách Khoa Toàn Thư Lịch Sử Việt Nam)

> **Tầm nhìn:** Xây dựng nền tảng Bách khoa toàn thư Lịch sử Việt Nam quy mô lớn theo mô hình Wikipedia hiện đại, trực quan hóa dòng chảy niên đại sử Việt, kết hợp thương mại hóa văn hóa phẩm lịch sử (Tủ sách Shopee Affiliate) và tích hợp Trí tuệ Nhân tạo (AI tổng hợp sử liệu & AI trợ lý hỏi đáp sử Việt).

---

## 1. Mục lục Bộ Tài liệu Nền tảng (`docs/`)

Bộ tài liệu này là "bản thiết kế gốc" định hình toàn bộ kiến trúc, dữ liệu và giao diện của **Đại Việt Kỳ Thư** trước và trong quá trình phát triển mã nguồn:

| STT | Tài liệu | Nội dung cốt lõi | Trạng thái |
| :-: | :--- | :--- | :-: |
| 01 | [`01-PRD.md`](./01-PRD.md) | Đặc tả yêu cầu sản phẩm, phân quyền (`Guest`, `User`, `Admin`), chi tiết tính năng từng trang & luồng nghiệp vụ. | Hoàn thành |
| 02 | [`02-System-Architecture.md`](./02-System-Architecture.md) | Lựa chọn công nghệ (Tech Stack), kiến trúc SEO Wiki, cơ chế tự động gắn Wiki-link & kiến trúc mở cho AI. | Hoàn thành |
| 03 | [`03-Database-Schema.md`](./03-Database-Schema.md) | Thiết kế Cơ sở dữ liệu quan hệ (ERD), chuẩn hóa niên đại TCN/SCN, cấu trúc `Infobox` động và bảng chờ cho AI RAG. | Hoàn thành |
| 04 | [`04-UI-UX-Design.md`](./04-UI-UX-Design.md) | Hệ thống thiết kế **Sơn Lâm Thư Viện** (Màu sắc, Typography), Wireframe chi tiết từng màn hình & File Figma. | Hoàn thành |
| 05 | [`05-Diagrams-ERD-UseCase.md`](./05-Diagrams-ERD-UseCase.md) | Sơ đồ tổng quan **Use-Case** (3 Roles & 4 Phân hệ) và **ERD** (13 bảng dữ liệu) đồng bộ trên **FigJam**. | Hoàn thành |

---

## 2. Các Nguyên tắc Thiết kế Cốt lõi

1. **Mở hoàn toàn cho người đọc (`Guest-First`):** 100% nội dung tra cứu, bài viết, dòng thời gian và Tủ sách đều truy cập tự do không cần đăng nhập để tối đa hóa lưu lượng từ Google Search (SEO).
2. **Thương mại hóa tinh tế & hiệu quả ngay màn hình đầu (`Above-the-Fold Bookshelf`):** Khu vực **Tủ sách & Ấn phẩm Đại Việt** (liên kết Shopee) được đặt ngay trong khung nhìn đầu tiên (`100vh`) của Trang chủ mà không cần cuộn trang, đồng thời gợi ý đúng ngữ cảnh bên cạnh từng bài viết lịch sử.
3. **Cấu trúc Bách khoa chuẩn xác (`Structured Wiki`):** Mỗi bài viết kết hợp **Khung thông tin chuẩn hóa (`Infobox`)** theo từng loại thực thể (*Triều đại, Nhân vật, Sự kiện...*) với **Nội dung Markdown linh hoạt**, có trích dẫn nguồn sử liệu rõ ràng và tự động liên kết chéo từ khóa (`Wiki-link`).
4. **Sẵn sàng cho quy mô lớn bằng AI (`AI-Assisted, Human-Verified`):** Không nhập liệu thủ công đơn thuần cho hàng ngàn mục từ; hệ thống tích hợp pipeline để AI đọc tư liệu gốc, bóc tách thành bài nháp có cấu trúc chuẩn, và Admin là người kiểm duyệt cuối cùng trước khi xuất bản.

---

## 3. Lộ trình Phát triển Tổng thể (Master Roadmap)

- **Giai đoạn 1 — Tài liệu & Thiết kế UI/UX (Hiện tại):**
  - Bước 1: Hoàn thiện bộ tài liệu đặc tả sản phẩm, kiến trúc và cơ sở dữ liệu (`01` -> `03`).
  - Bước 2: Thiết kế UI/UX Design System, Wireframe và dựng bản mẫu giao diện (Prototype) để duyệt trực quan.
- **Giai đoạn 2 — Xây dựng Nền tảng Web Wiki & Tủ sách (Core MVP):**
  - Khởi tạo dự án Next.js + TypeScript + Tailwind CSS + PostgreSQL (Prisma).
  - Xây dựng Trang chủ (Hero Tra cứu + Kệ Tủ sách Shopee ngay màn hình đầu + Dòng thời gian sử Việt).
  - Xây dựng Trang Danh mục (Triều đại, Nhân vật, Sự kiện) và Trang Chi tiết bài viết 3 cột (Mục lục + Nội dung Wiki-link + Infobox & Gợi ý sách).
  - Xây dựng trang Tủ sách chuyên biệt & bộ đếm lượt click sang Shopee.
- **Giai đoạn 3 — Cộng đồng & Hệ thống Quản trị (`User` & `Admin Dashboard`):**
  - Đăng nhập nhanh qua Google / Facebook / Email.
  - Bình luận thảo luận dưới bài viết & Tính năng "Báo lỗi / Đóng góp sử liệu".
  - Admin Dashboard quản lý bài viết, bí danh từ khóa, sản phẩm Shopee và kiểm duyệt cộng đồng.
- **Giai đoạn 4 — Tích hợp AI Sử Việt (`AI Pipeline & RAG`):**
  - Công cụ Admin AI Ingestion: Nạp tư liệu sử học -> AI tự tổng hợp thành bài viết nháp + Infobox chuẩn -> Admin đối chiếu và xuất bản.
  - Trợ lý AI Hỏi đáp Sử Việt (RAG): Cho phép độc giả đặt câu hỏi lịch sử và nhận câu trả lời trích dẫn trực tiếp từ kho bài viết của Đại Việt Kỳ Thư.
