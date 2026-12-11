# 03. Thiết kế Cơ sở Dữ liệu (Database Schema) — Đại Việt Kỳ Thư

Tài liệu này quy định cấu trúc Cơ sở dữ liệu **PostgreSQL** cho **Đại Việt Kỳ Thư**, được thiết kế để đảm bảo 3 yếu tố:
1. **Chuẩn xác về mặt Sử học:** Xử lý được niên đại Trước Công Nguyên (TCN) và Sau Công Nguyên (SCN), ngày âm/dương ước lệ, tính năng *"Ngày này năm xưa"* và hệ thống nhiều tên gọi (Tên húy, Niên hiệu, Miếu hiệu) của nhân vật lịch sử.
2. **Mở rộng quy mô lớn không cần sửa bảng:** Gom các thực thể lịch sử vào kiến trúc lõi thống nhất kết hợp `JSONB` có kiểm chứng Schema cho `Infobox`.
3. **Sẵn sàng cho Thương mại hóa (Shopee) & Trí tuệ Nhân tạo (AI Ingestion + Vector RAG).**

---

## 1. Sơ đồ Quan hệ Thực thể (ERD Tổng quan)

```mermaid
erDiagram
    USERS ||--o{ ACCOUNTS : "đăng nhập OAuth"
    USERS ||--o{ COMMENTS : "bình luận"
    USERS ||--o{ CONTRIBUTIONS : "đóng góp / báo lỗi"
    USERS ||--o{ BOOKMARKS : "lưu bài"
    USERS ||--o{ AI_INGESTION_JOBS : "tạo tác vụ AI"

    ERAS ||--o{ ARTICLES : "phân kỳ lớn"
    ARTICLES ||--o{ ARTICLE_ALIASES : "có bí danh Wiki-link"
    ARTICLES ||--o{ ARTICLE_RELATIONS : "liên kết chéo"
    ARTICLES ||--o{ COMMENTS : "có thảo luận"
    ARTICLES ||--o{ CONTRIBUTIONS : "nhận góp ý"
    ARTICLES ||--o{ ARTICLE_CHUNKS : "vector hóa cho AI RAG"

    PRODUCTS ||--o{ ARTICLE_PRODUCTS : "gắn theo ngữ cảnh"
    ARTICLES ||--o{ ARTICLE_PRODUCTS : "gợi ý ấn phẩm"
    PRODUCTS ||--o{ PRODUCT_CLICKS : "ghi nhận click Shopee"
```

---

## 2. Giải pháp Kỹ thuật cho Bài toán Niên đại Sử Việt

Trong lịch sử Việt Nam (từ thời Hồng Bàng, Âu Lạc, Hai Bà Trưng tới Hiện đại), kiểu `DATE / TIMESTAMP` thông thường của SQL không thể biểu diễn tốt các mốc Trước Công Nguyên (`257 TCN`) hoặc các mốc chỉ biết năm/mùa (`"Mùa đông năm 938"`).

Do đó, mọi bảng gắn với thời gian lịch sử (`eras`, `articles`) đều dùng **Bộ 4 trường Niên đại chuẩn**:
- `start_year` (`INTEGER`, có đánh Index): Số nguyên âm cho năm TCN (VD: `-257` = năm 257 TCN), số nguyên dương cho năm SCN (VD: `938` = năm 938). Dùng để **sắp xếp và lọc chính xác tuyệt đối trên Trục thời gian (Timeline)**.
- `end_year` (`INTEGER`, nullable): Năm kết thúc (năm mất của nhân vật, năm kết thúc triều đại hoặc chiến dịch).
- `event_day` (`SMALLINT`, 1–31, nullable) & `event_month` (`SMALLINT`, 1–12, nullable): Phục vụ truy vấn tức thì tính năng **"Ngày này năm xưa"** trên Trang chủ.
- `display_date` (`VARCHAR`): Chuỗi hiển thị giàu ngữ nghĩa sử học cho người đọc (VD: `"Khoảng thế kỷ III TCN"`, `"Tháng 11 năm Mậu Tuất (938)"`, `"02/09/1945"`).

---

## 3. Chi tiết Các Bảng Dữ liệu

### 3.1. Phân hệ Người dùng & Xác thực (`Auth & Roles`)

#### Bảng `users`
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PK` | Định danh người dùng |
| `name` | `VARCHAR(120)` | `NOT NULL` | Tên hiển thị |
| `email` | `VARCHAR(255)` | `UNIQUE` | Email đăng nhập / liên hệ |
| `avatar_url` | `TEXT` | `NULL` | Ảnh đại diện từ Facebook / Google |
| `role` | `ENUM` | `DEFAULT 'USER'` | `'USER'` hoặc `'ADMIN'` *(Khách vãng lai là Guest không lưu DB)* |
| `is_banned` | `BOOLEAN` | `DEFAULT FALSE` | Khóa bình luận nếu spam |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL` | Thời điểm tạo tài khoản |

*(Đi kèm các bảng chuẩn của Auth.js gồm `accounts`, `sessions`, `verification_tokens` để hỗ trợ đăng nhập qua **Facebook**, **Google** và **Email Magic Link/OTP**).*

---

### 3.2. Phân hệ Kho Sử liệu Lõi (`Wiki Core`)

#### Bảng `eras` (Các Thời kỳ Lịch sử lớn — Xương sống cho Thanh Timeline Trang chủ)
Lưu danh sách khoảng 10–12 phân kỳ lớn theo dòng chảy lịch sử (*Hồng Bàng & Âu Lạc, Bắc Thuộc, Ngô - Đinh - Tiền Lê, Lý, Trần, Hồ, Hậu Lê, Tây Sơn, Nguyễn, Hiện đại*).

| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PK` | Định danh thời kỳ |
| `slug` | `VARCHAR(120)` | `UNIQUE, INDEX` | Đường dẫn (VD: `nha-tran`, `bac-thuoc`) |
| `name` | `VARCHAR(150)` | `NOT NULL` | Tên hiển thị (VD: `Thời kỳ Nhà Trần`) |
| `start_year` | `INTEGER` | `NOT NULL, INDEX` | Năm bắt đầu (VD: `1225`, `-2879`) |
| `end_year` | `INTEGER` | `NULL` | Năm kết thúc (VD: `1400`) |
| `display_period`| `VARCHAR(100)` | `NOT NULL` | Chuỗi niên đại (VD: `1225 – 1400`) |
| `short_desc` | `TEXT` | `NULL` | Tóm tắt đặc trưng thời kỳ hiển thị trên Timeline |
| `color_accent` | `VARCHAR(30)` | `NULL` | Mã màu nhấn nhẹ trên sơ đồ Timeline |
| `sort_order` | `INTEGER` | `NOT NULL` | Thứ tự sắp xếp trên trục thời gian |

#### Bảng `articles` (Bảng trung tâm lưu mọi Bài viết / Thực thể Lịch sử)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PK` | Định danh bài viết |
| `slug` | `VARCHAR(200)` | `UNIQUE, INDEX` | Đường dẫn chuẩn SEO (VD: `tran-hung-dao`, `tran-bach-dang-938`) |
| `entity_type` | `ENUM` | `NOT NULL, INDEX` | `'DYNASTY'` (Triều đại), `'PERSON'` (Nhân vật), `'EVENT'` (Sự kiện) — mở rộng sẵn: `'PLACE'`, `'ARTIFACT'`, `'CONCEPT'` |
| `era_id` | `UUID` | `FK -> eras.id` | Thuộc thời kỳ lịch sử lớn nào |
| `sub_category` | `VARCHAR(80)` | `INDEX, NULL` | Phân nhóm phụ để lọc Card (VD Nhân vật: `'HOANG_DE'`, `'DANH_TUONG'`, `'VAN_THAN'`; Sự kiện: `'QUAN_SU'`, `'CHINH_TRI'`, `'VAN_HOA'`) |
| `title` | `VARCHAR(255)` | `NOT NULL` | Tiêu đề chính (VD: `Trần Hưng Đạo`) |
| `subtitle` | `VARCHAR(255)` | `NULL` | Chữ Hán / Tước hiệu phụ (VD: `陳興道 • Hưng Đạo Đại Vương`) |
| `summary` | `TEXT` | `NOT NULL` | Đoạn tóm tắt mở đầu (dùng cho Card, SEO Meta & Hover Preview) |
| `content_md` | `TEXT` | `NOT NULL` | Nội dung chi tiết định dạng Markdown |
| `infobox_data` | `JSONB` | `NOT NULL` | Dữ liệu Hộp thông tin cột phải theo chuẩn từng `entity_type` |
| `sources` | `JSONB` | `DEFAULT '[]'` | Danh sách sách sử / nguồn tham khảo cuối bài |
| `thumbnail_url`| `TEXT` | `NULL` | Ảnh đại diện / chân dung / bản đồ trận đánh |
| `start_year` | `INTEGER` | `INDEX, NULL` | Năm sinh / Năm bắt đầu triều đại / Năm diễn ra sự kiện |
| `end_year` | `INTEGER` | `NULL` | Năm mất / Năm kết thúc |
| `event_day` | `SMALLINT` | `NULL` | Ngày diễn ra (cho mục *Ngày này năm xưa*) |
| `event_month` | `SMALLINT` | `NULL` | Tháng diễn ra (cho mục *Ngày này năm xưa*) |
| `display_date` | `VARCHAR(120)` | `NULL` | Chuỗi niên đại hiển thị |
| `is_featured` | `BOOLEAN` | `DEFAULT FALSE` | Ghim tiêu điểm trên Trang chủ / Danh mục |
| `view_count` | `INTEGER` | `DEFAULT 0` | Lượt xem bài viết |
| `status` | `ENUM` | `DEFAULT 'DRAFT'` | `'DRAFT'`, `'PENDING_REVIEW'` (AI mới tạo), `'PUBLISHED'`, `'ARCHIVED'` |
| `ai_job_id` | `UUID` | `NULL` | Truy vết nếu bài được khởi tạo từ Tool AI |
| `author_id` | `UUID` | `FK -> users.id` | Admin biên tập / phê duyệt |
| `published_at` | `TIMESTAMPTZ` | `NULL` | Thời điểm xuất bản |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL` | Thời điểm cập nhật gần nhất |

#### Bảng `article_aliases` (Từ điển Bí danh phục vụ Tìm kiếm & Tự động gắn Wiki-link)
Giúp độc giả tìm `"Trần Quốc Tuấn"` vẫn ra bài `"Trần Hưng Đạo"`, và khi trong bài viết khác nhắc tới `"Hưng Đạo Vương"` hệ thống tự động gắn link về `/nhan-vat/tran-hung-dao`.

| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PK` | Định danh bí danh |
| `article_id` | `UUID` | `FK -> articles.id` | Trỏ về bài viết gốc |
| `alias_text` | `VARCHAR(200)` | `UNIQUE, INDEX` | Cụm từ bí danh (VD: `Trần Quốc Tuấn`, `Hưng Đạo Đại Vương`) |
| `alias_type` | `VARCHAR(50)` | `NULL` | Loại tên (`TEN_HUY`, `NIEN_HIEU`, `MIEU_HIEU`, `TEN_KHAC`) |
| `auto_link` | `BOOLEAN` | `DEFAULT TRUE` | Cho phép tự động gắn Wiki-link trong bài khác *(Tắt với các tên quá ngắn dễ nhầm lẫn)* |

#### Bảng `article_relations` (Liên kết thực thể có cấu trúc)
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PK` | Định danh quan hệ |
| `source_id` | `UUID` | `FK -> articles.id` | Thực thể nguồn |
| `target_id` | `UUID` | `FK -> articles.id` | Thực thể đích |
| `relation_type`| `VARCHAR(60)` | `NOT NULL` | VD: `'BELONGS_TO_DYNASTY'`, `'PARTICIPATED_IN_EVENT'`, `'RELATED_TO'` |

---

### 3.3. Quy chuẩn Cấu trúc `infobox_data` (`JSONB` Schemas)

Để giao diện Cột phải (`Infobox`) luôn đồng nhất ("fix cứng khung theo loại thực thể") và Tool AI điền dữ liệu không bị lệch trường, `infobox_data` tuân theo 3 mẫu chuẩn:

```json
// 1. Mẫu entity_type = "DYNASTY" (Triều đại)
{
  "quoc_hieu": "Đại Việt",
  "kinh_do": "Thăng Long",
  "thoi_gian": "1225 – 1400",
  "vua_sang_lap": "Trần Thái Tông (Trần Cảnh)",
  "vua_cuoi_cung": "Trần Thiếu Đế",
  "ton_giao_chinh": "Phật giáo, Nho giáo, Đạo giáo",
  "tien_nhiem": "Nhà Lý",
  "ke_nhiem": "Nhà Hồ"
}

// 2. Mẫu entity_type = "PERSON" (Nhân vật)
{
  "ten_that": "Trần Quốc Tuấn",
  "tuc_hieu": "Hưng Đạo Đại Vương",
  "trieu_dai": "Nhà Trần",
  "nam_sinh": "1228 (ước tính)",
  "nam_mat": "20 tháng 8 âm lịch, 1300",
  "que_quan": "Tức Mặc, Nam Định",
  "than_phu": "An Sinh Vương Trần Liễu",
  "chuc_vu": "Quốc công Tiết chế (Tổng chỉ huy quân đội)",
  "chien_cong_tieu_bieu": ["Kháng chiến chống Nguyên Mông lần 2 (1285)", "Kháng chiến chống Nguyên Mông lần 3 (1288)"],
  "tac_pham": ["Hịch Tướng Sĩ", "Binh Thư Yếu Lược", "Vạn Kiếp Tông Bí Truyền Thư"]
}

// 3. Mẫu entity_type = "EVENT" (Sự kiện / Trận đánh)
{
  "thoi_gian": "Tháng 4 năm 1288",
  "dia_diem": "Sông Bạch Đằng (Quảng Ninh - Hải Phòng)",
  "thuoc_cuoc_chien": "Kháng chiến chống Nguyên Mông lần thứ 3",
  "chi_huy_dai_viet": ["Trần Thánh Tông", "Trần Nhân Tông", "Trần Hưng Đạo"],
  "chi_huy_doi_phuong": ["Ô Mã Nhi", "Phàn Tiếp"],
  "luc_luong_dai_viet": "Quân chủ lực nhà Trần & dân binh địa phương",
  "luc_luong_doi_phuong": "Đoàn thuyền lương & thủy quân Nguyên Mông (~600 chiến thuyền)",
  "ket_qua": "Đại Việt toàn thắng, tiêu diệt và bắt sống toàn bộ thủy quân địch"
}
```

---

### 3.4. Phân hệ Tủ sách & Ấn phẩm Shopee (`Shopee Affiliate / Merch`)

#### Bảng `products`
| Tên cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PK` | Định danh sản phẩm |
| `slug` | `VARCHAR(200)` | `UNIQUE` | Mã định danh đường dẫn chuyển hướng |
| `title` | `VARCHAR(255)` | `NOT NULL` | Tên sách / ấn phẩm lịch sử |
| `category` | `ENUM` | `NOT NULL` | `'SACH_CHINH_SU'`, `'TIEU_THUYET_SU'`, `'TRUYEN_TRANH'`, `'BOARDGAME_MO_HINH'`, `'CO_PHUC_QUA_TANG'` |
| `short_desc` | `TEXT` | `NULL` | Mô tả ngắn hấp dẫn (1–2 câu) |
| `author_brand` | `VARCHAR(150)` | `NULL` | Tác giả / Nhà xuất bản / Thương hiệu |
| `price_display`| `VARCHAR(60)` | `NOT NULL` | Giá hiển thị (VD: `185.000đ`) |
| `original_price`| `VARCHAR(60)`| `NULL` | Giá gốc gạch ngang nếu đang giảm (VD: `240.000đ`) |
| `badge_text` | `VARCHAR(50)` | `NULL` | Nhãn nổi bật (VD: `Bán chạy`, `Khuyên đọc`) |
| `image_url` | `TEXT` | `NOT NULL` | Ảnh bìa sách / sản phẩm |
| `shopee_url` | `TEXT` | `NOT NULL` | Đường dẫn trực tiếp tới trang sản phẩm Shopee |
| `is_home_shelf`| `BOOLEAN` | `DEFAULT FALSE` | **Hiển thị ngay tại Kệ Tủ sách màn hình đầu tiên của Trang chủ** |
| `sort_order` | `INTEGER` | `DEFAULT 0` | Thứ tự ưu tiên xuất hiện trên kệ |
| `click_count` | `INTEGER` | `DEFAULT 0` | Tổng số lượt bấm sang Shopee (cache đếm nhanh) |
| `is_active` | `BOOLEAN` | `DEFAULT TRUE` | Bật / Ẩn sản phẩm |

#### Bảng `article_products` & `product_clicks`
- `article_products` (`article_id`, `product_id`, `era_id`): Gắn sản phẩm với một bài viết cụ thể hoặc cả một Triều đại (VD: Gắn cuốn *"Đại Việt Sử Ký Toàn Thư"* hoặc *"Bão Táp Triều Trần"* với toàn bộ bài viết thuộc `Nhà Trần`).
- `product_clicks` (`id`, `product_id`, `placement` [`'HOME_ABOVE_FOLD'`, `'BOOKSHELF_PAGE'`, `'ARTICLE_SIDEBAR'`], `referrer_article_id`, `clicked_at`): Thống kê hiệu quả chuyển đổi chi tiết cho Admin.

---

### 3.5. Phân hệ Cộng đồng (`Discussion & Contributions`)

1. **`comments`**:
   - `id`, `article_id`, `user_id`, `parent_id` *(hỗ trợ trả lời bình luận 2 cấp)*, `content`, `status` (`'VISIBLE'`, `'HIDDEN'`, `'FLAGGED'`), `created_at`.
2. **`contributions`** *(Độc giả báo lỗi hoặc đóng góp bổ sung sử liệu)*:
   - `id`, `article_id`, `user_id`, `quoted_text` *(đoạn văn bản trong bài cần góp ý)*, `suggestion_note` *(nội dung góp ý & nguồn dẫn chứng)*, `status` (`'OPEN'`, `'APPROVED'`, `'REJECTED'`), `admin_reply`, `created_at`.
3. **`bookmarks`**:
   - `user_id`, `article_id`, `created_at` (Khóa chính kép).

---

### 3.6. Phân hệ AI Nhập liệu & Cổng chờ AI RAG (`AI Infrastructure`)

1. **`ai_ingestion_jobs`** *(Quản lý các phiên dùng Tool AI đọc tư liệu sinh bài viết)*:
   - `id` (`UUID`), `created_by` (`FK -> users.id`), `job_title`, `raw_input_text` (`TEXT` — nội dung sách/tài liệu nạp vào), `source_citation` (`VARCHAR` — tên nguồn sách gốc), `target_entity_type`, `extracted_json` (`JSONB` — kết quả thô AI bóc tách ra), `model_name`, `status` (`'PROCESSING'`, `'COMPLETED'`, `'FAILED'`), `created_at`.
2. **`article_chunks`** *(Cổng chờ cho Trợ lý AI Hỏi đáp RAG giai đoạn sau)*:
   - `id` (`UUID`), `article_id` (`FK -> articles.id`), `section_heading` (`VARCHAR`), `chunk_text` (`TEXT`), `embedding` (` vector(768) / vector(1536) ` — kích hoạt khi bật extension `pgvector`), `updated_at`.
