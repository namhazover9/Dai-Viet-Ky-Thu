# 02. Kiến trúc Hệ thống & Lựa chọn Công nghệ — Đại Việt Kỳ Thư

## 1. Lựa chọn Công nghệ (Tech Stack) & Lý giải Kiến trúc

Với một trang web bách khoa lịch sử quy mô lớn, ba bài toán kỹ thuật quan trọng nhất là: **(1) SEO Google tuyệt đối**, **(2) Tốc độ đọc & tra cứu tức thì khi dữ liệu lên tới hàng chục ngàn bài**, và **(3) Khả năng tích hợp AI xử lý văn bản / tìm kiếm ngữ nghĩa mượt mà**.

Bộ công nghệ được lựa chọn tối ưu cho cả 3 mục tiêu trên:

| Tầng kỹ thuật | Công nghệ lựa chọn | Lý do lựa chọn cho Đại Việt Kỳ Thư |
| :--- | :--- | :--- |
| **Core Framework** | **Next.js (App Router) + TypeScript** | Chuẩn vàng cho các nền tảng nội dung lớn cần SEO (SSR & ISR — tạo sẵn HTML siêu tốc cho Google Bot nhưng cập nhật lại tức thì khi Admin sửa bài). Gộp chung Public Web, Admin Dashboard và Backend API trong một kiến trúc đồng nhất, kiểm soát kiểu dữ liệu chặt chẽ bằng TypeScript. |
| **Giao diện (UI/Styling)** | **Tailwind CSS + shadcn/ui + Lucide Icons** | Dễ dàng xây dựng hệ thống thiết kế (Design System) mang bản sắc sử Việt riêng biệt, nhẹ, hỗ trợ chế độ Sáng / Tối (Light/Dark Mode) và tối ưu trải nghiệm đọc văn bản dài. |
| **Cơ sở dữ liệu (DB)** | **PostgreSQL + Prisma ORM** | PostgreSQL đủ sức gánh hàng triệu bản ghi, hỗ trợ kiểu `JSONB` (lưu `Infobox` linh hoạt cho từng loại thực thể), hỗ trợ tìm kiếm tiếng Việt không dấu (`unaccent` + `pg_trgm`), và cắm sẵn được extension **`pgvector`** cho AI hỏi đáp (RAG) sau này mà không cần cài thêm Vector DB rời. |
| **Xác thực (Auth)** | **Auth.js (NextAuth v5)** | Tích hợp chuẩn xác đăng nhập OAuth qua **Facebook**, **Google** và **Email Magic Link / OTP**, quản lý phiên đăng nhập và phân quyền `USER` / `ADMIN` an toàn. |
| **Wiki & Markdown Engine** | **Unified (`remark` / `rehype`)** | Hệ sinh thái xử lý văn bản Markdown mạnh mẽ, cho phép viết plugin tự động nhận diện từ khóa lịch sử để gắn Wiki-link và tự động trích xuất Mục lục (`Table of Contents`). |
| **Tầng AI (Mở rộng)** | **Gemini API / OpenAI SDK (Structured Outputs)** | Hỗ trợ đầu ra định dạng JSON có kiểm chứng schema (`Zod`) để đọc sử liệu thô và điền chính xác vào khung `Infobox` + bài viết Markdown nháp. |

---

## 2. Sơ đồ Kiến trúc Tổng thể

```mermaid
flowchart TD
    subgraph Clients["Người dùng & Quản trị"]
        G["Guest (Độc giả tra cứu)"]
        U["User (Bình luận / Đóng góp)"]
        A["Admin (Biên tập & Quản trị)"]
    end

    subgraph NextApp["Ứng dụng Next.js (Full-stack App Router)"]
        PublicUI["Public Wiki UI (SSR / ISR Cache)\n- Trang chủ & Tủ sách Above-the-Fold\n- Danh mục Card & Timeline\n- Trang Chi tiết 3 cột & Hover Preview"]
        AdminUI["Admin Dashboard (/admin)\n- Quản lý Sử liệu & Bí danh\n- Quản lý Tủ sách Shopee\n- AI Ingestion Studio"]
        API["Route Handlers & Server Actions\n- Search & Wiki Preview API\n- Shopee Click Tracker\n- Comments & Contributions\n- Auth.js (Facebook / Google / Email)"]
        WikiEngine["Wiki Engine\n- Markdown Parser\n- Auto Wiki-Linker (Alias Trie)\n- TOC Generator"]
    end

    subgraph DataLayer["Tầng Lưu trữ & Dịch vụ Ngoài"]
        PG[("PostgreSQL\n- Dữ liệu quan hệ (Articles, Products...)\n- Full-Text Search Tiếng Việt\n- pgvector (AI Embeddings)")]
        Storage["Cloud Object Storage\n(Lưu ảnh nhân vật, bản đồ, bìa sách)"]
        Shopee["Sàn Shopee\n(Đích đến liên kết sản phẩm)"]
        LLM["AI / LLM Provider\n(Bóc tách sử liệu & Trợ lý RAG)"]
    end

    G --> PublicUI
    U --> PublicUI
    A --> AdminUI

    PublicUI --> WikiEngine
    PublicUI --> API
    AdminUI --> API

    WikiEngine --> PG
    API --> PG
    API --> Storage
    API --> LLM
    PublicUI -. "Mở tab mua hàng (kèm log click)" .-> Shopee
```

---

## 3. Thiết kế Chi tiết Các Cơ chế Kỹ thuật Trọng tâm

### 3.1. Cơ chế Tự động gắn Liên kết Từ khóa (`Auto Wiki-Linker`) & `Hover Preview`
Để các bài viết kết nối với nhau chặt chẽ như Wikipedia mà không bắt Admin phải gõ tay từng đường dẫn và không làm chậm tốc độ tải trang khi có hàng chục ngàn từ khóa:

1. **Hỗ trợ song song 2 cách gắn link:**
   - *Gắn chủ động trong Markdown:* Cú pháp `[[Trần Hưng Đạo]]` hoặc `[[tran-hung-dao|Hưng Đạo Đại Vương]]`.
   - *Tự động nhận diện từ khóa (`Auto-link` khi lưu/hiển thị bài):* Hệ thống duy trì một bộ **Từ điển Thực thể (`Entity Alias Dictionary`)** được cache trên bộ nhớ đệm, ánh xạ toàn bộ *Tên chính* và *Bí danh* (VD: `"Trần Quốc Tuấn"`, `"Hưng Đạo Vương"`, `"Nhà Trần"`) về đúng `slug` và `entity_type`.
2. **Quy tắc gắn link chuẩn Bách khoa (Tránh rác giao diện):**
   - Khớp ưu tiên cụm từ dài nhất trước (*Longest-Match-First*: gặp `"Trần Hưng Đạo"` sẽ khớp trọn cụm thay vì chỉ khớp chữ `"Trần"` của nhà Trần).
   - **Chỉ tự động gắn link ở lần xuất hiện đầu tiên** của mỗi thực thể trong phần thân bài viết.
   - Không tự động gắn link bên trong các thẻ Tiêu đề (`H1`–`H6`), trích dẫn code, hoặc link có sẵn, và không tự gắn link trỏ về chính bài viết đang đọc.
3. **Thẻ Xem nhanh (`Hover Preview`):**
   - Mỗi Wiki-link được render thành component `<WikiLink slug="..." type="...">`.
   - Khi độc giả rê chuột giữ `250ms`, client gọi API siêu nhẹ `/api/wiki/preview/[slug]` (được cache CDN/Edge) trả về đúng 4 trường: `title`, `thumbnail`, `era_badge`, `short_summary` để hiển thị thẻ popup mượt mà tức thì.

---

### 3.2. Cơ chế Liên kết & Thống kê Click Tủ sách Shopee
- Các thẻ sản phẩm trên **Kệ Tủ sách đầu Trang chủ**, trang **Tủ sách** và **Cột phải bài viết** đều giữ đường dẫn sạch hoặc đi qua cổng chuyển hướng nội bộ `/out/product/[id]?src=home_shelf` (`302 Redirect` sang link Shopee trong tab mới `target="_blank" rel="noopener sponsored"`).
- Ghi nhận bất đồng bộ vào bảng `product_clicks` gồm: sản phẩm nào được bấm, bấm từ vị trí nào (*Trang chủ*, *Tủ sách*, hay *Bài viết lịch sử nào*). Nhờ đó Admin biết chính xác bài viết lịch sử nào đang mang lại hiệu quả chuyển đổi sang Shopee tốt nhất.

---

### 3.3. Kiến trúc Luồng AI Nhập liệu Bán tự động (`AI Ingestion Pipeline`)
Đảm bảo tốc độ mở rộng dữ liệu nhanh gấp hàng chục lần thủ công nhưng vẫn **kiểm soát 100% độ chính xác lịch sử**:

```mermaid
sequenceDiagram
    actor Admin
    participant Studio as Admin AI Studio
    participant Parser as Document Chunker
    participant LLM as AI Extractor (Structured JSON)
    participant DB as PostgreSQL

    Admin->>Studio: 1. Nạp tư liệu gốc (Văn bản / File sách sử / Chủ đề)
    Studio->>Parser: 2. Làm sạch & chia đoạn tư liệu theo ngữ cảnh
    Parser->>DB: 3. Tra cứu danh sách Triều đại & Thực thể đã có (tránh trùng lặp)
    Parser->>LLM: 4. Gửi Prompt + Tư liệu gốc + Schema chuẩn (Zod)
    LLM-->>Studio: 5. Trả về JSON chuẩn: Infobox + Nội dung Markdown + Aliases + Nguồn trích dẫn
    Studio->>DB: 6. Lưu bài viết ở trạng thái PENDING_REVIEW (Chờ duyệt)
    Admin->>Studio: 7. Đối chiếu 2 cột (Tư liệu gốc vs Bản nháp AI), tinh chỉnh & Bấm Xuất bản
    Studio->>DB: 8. Chuyển trạng thái PUBLISHED + Cập nhật Từ điển Wiki-link + Làm mới Cache ISR
```

### 3.4. Thiết kế Cổng chờ cho AI Trợ lý Sử Việt (`RAG Ready`)
Ngay từ thiết kế ban đầu, mỗi bài viết sau khi đạt trạng thái `PUBLISHED` đều có thể được tách theo từng đề mục `H2/H3` lưu vào bảng `article_chunks` (cột vector `embedding`). Khi phát triển tính năng **Hỏi đáp AI Sử Việt** ở giai đoạn sau:
- Độc giả đặt câu hỏi -> Hệ thống tìm các đoạn `article_chunks` sát nghĩa nhất trong PostgreSQL (`pgvector`) -> Đưa cho AI tổng hợp câu trả lời **chỉ dựa trên dữ liệu đã kiểm duyệt của Đại Việt Kỳ Thư** và đính kèm thẻ bài viết nguồn bên dưới.

---

## 4. Cấu trúc Thư mục Dự án Dự kiến (Clean Modular Structure)

```text
DaiVietKyThu/
├── docs/                       # Bộ tài liệu nền tảng & thiết kế của dự án
├── prisma/                     # Schema CSDL PostgreSQL, Migrations & Dữ liệu mẫu (Seed)
├── public/                     # Tài nguyên tĩnh (Logo, họa tiết sử Việt, ảnh mặc định)
└── src/
    ├── app/                    # Next.js App Router
    │   ├── (public)/           # Nhóm trang độc giả (Homepage, Triều đại, Nhân vật, Sự kiện, Tủ sách)
    │   ├── (auth)/             # Trang / Modal đăng nhập
    │   ├── admin/              # Hệ thống Admin Dashboard & AI Studio (Bảo vệ quyền ADMIN)
    │   ├── out/                # Cổng chuyển hướng & đếm click Shopee
    │   └── api/                # REST / Route Handlers (Search, Wiki Preview, AI, Auth)
    ├── components/
    │   ├── ui/                 # Base Design System Components
    │   ├── home/               # Hero Search, Above-the-fold Bookshelf, Era Timeline
    │   ├── wiki/               # Article Layout 3 cột, Infobox, TOC, WikiLink HoverCard, Comments
    │   ├── bookshelf/          # Shopee Product Cards & Filters
    │   └── admin/              # Trình soạn thảo, Bảng quản trị, Màn hình đối chiếu AI
    ├── lib/                    # Kết nối Prisma, Auth config, Wiki-Linker Engine, AI Services
    └── types/                  # Định nghĩa kiểu TypeScript & Schema Infobox cho từng loại thực thể
```
