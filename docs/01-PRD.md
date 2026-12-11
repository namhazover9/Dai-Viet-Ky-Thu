# 01. Tài liệu Đặc tả Yêu cầu Sản phẩm (PRD) — Đại Việt Kỳ Thư

## 1. Giới thiệu & Mục tiêu Sản phẩm

**Đại Việt Kỳ Thư** là nền tảng bách khoa toàn thư trực tuyến chuyên sâu về Lịch sử Việt Nam, được thiết kế với trải nghiệm đọc và kết nối tri thức mạch lạc như Wikipedia nhưng trực quan, hiện đại và giàu bản sắc sử Việt hơn.

### Mục tiêu cốt lõi
1. **Tra cứu & Học tập quy mô lớn:** Cung cấp kho dữ liệu lịch sử chuẩn hóa (Triều đại, Nhân vật, Sự kiện, và mở rộng sang Địa danh, Văn kiện, Khái niệm) dễ tìm kiếm trên Google (SEO) và liên kết chéo chặt chẽ.
2. **Thương mại hóa bền vững qua Tủ sách Lịch sử:** Trưng bày các ấn phẩm, sách sử, văn hóa phẩm liên kết trực tiếp tới **Shopee**, xuất hiện ngay ở vị trí vàng trên màn hình đầu tiên của Trang chủ và gợi ý theo đúng ngữ cảnh bài viết đang đọc.
3. **Tự động hóa mở rộng quy mô bằng AI:** Giải quyết bài toán khối lượng dữ liệu khổng lồ bằng công cụ AI hỗ trợ đọc tư liệu, tổng hợp và dựng bài viết nháp có cấu trúc để Admin kiểm duyệt.

---

## 2. Hệ thống Vai trò & Phân quyền (Roles & Permissions)

Hệ thống chia làm **3 nhóm vai trò** rõ ràng, tối ưu theo hành vi thực tế của người dùng web tra cứu:

| Tính năng / Quyền hạn | Guest (Khách) | User (Thành viên) | Admin (Quản trị) |
| :--- | :-: | :-: | :-: |
| Đọc toàn bộ bài viết, xem dòng thời gian, tra cứu | Có | Có | Có |
| Xem Tủ sách & bấm sang link mua hàng Shopee | Có | Có | Có |
| Hỏi đáp với Trợ lý AI Sử Việt *(giai đoạn AI)* | Có *(giới hạn lượt/ngày)* | Có *(ưu tiên)* | Có |
| Đăng nhập qua Email / Facebook / Google | - | Có | Có |
| Lưu bài viết yêu thích (Bookmark) | - | Có | Có |
| Bình luận, thảo luận dưới mỗi bài viết | Chỉ xem | Viết / Sửa / Xóa bình luận của mình | Toàn quyền kiểm duyệt |
| Báo lỗi sử liệu / Đề xuất đóng góp nội dung | - | Gửi đề xuất | Duyệt / Từ chối |
| Quản lý Bài viết, Triều đại, Bí danh từ khóa | - | - | Toàn quyền (CRUD) |
| Quản lý Sản phẩm Tủ sách Shopee & Xem thống kê Click | - | - | Toàn quyền |
| Sử dụng Tool AI đọc tài liệu & sinh bài viết hàng loạt | - | - | Toàn quyền |

### Chiến lược cho Role `User`
- Không ép buộc đăng nhập khi đọc bài để tránh tạo rào cản.
- Khi người đọc bấm vào ô *"Viết bình luận"*, *"Lưu bài viết"* hoặc *"Đóng góp / Báo sai sót sử liệu"*, một hộp thoại (Modal) gọn nhẹ bật lên cho phép đăng nhập **1-click bằng Facebook, Google hoặc nhận mã/link qua Email** (không bắt điền form đăng ký dài dòng).

---

## 3. Đặc tả Chi tiết Các Trang & Phân hệ Chức năng

### 3.1. Trang Chủ (Homepage — Trực quan, Giàu chuyển động & Tối giản chữ)

#### Row 1 — Sân khấu Thị giác Thẻ bài Nhân vật & Tra cứu nhanh (`Above the Fold`)
- **Thanh Điều hướng (Header cố định):** Huy hiệu Logo vàng chính thức (`docs/images/logo.jpg` bo khung viền vàng sắc phong hài hòa với nền xanh rừng `#1F4429`) + Tên *Đại Việt Kỳ Thư*, menu nhanh (*Triều đại*, *Nhân vật*, *Sự kiện*, *Niên biểu*, *Tủ sách*), ô tìm kiếm nhanh và nút Đăng nhập.
- **Tâm điểm Tra cứu gọn:** Một câu tiêu đề ngắn hào hùng + **Ô Tìm kiếm Bách khoa trung tâm** có gợi ý tức thì (lược bỏ hoàn toàn các khối văn bản dài dòng ở đầu trang).
- **Dàn Thẻ bài Nhân vật Lịch sử (`Show-up Collectible Cards`):**
  - Trưng bày 5–6 thẻ bài chân dung dọc (`2:3`) giàu tính nghệ thuật (*Lý Thường Kiệt, Lê Lợi, Lê Thánh Tông, Mạc Đăng Dung, Nguyễn Du, Gia Long...*).
  - Tích hợp hiệu ứng **Show-up (trồi lên lệch nhịp khi mở trang)** và **3D Hover Tilt** khi rê chuột để tạo ấn tượng thị giác mạnh ngay giây đầu tiên.

#### Row 2 — Bố cục Song song `7 : 5` (`Dòng Chảy Niên Đại Tuyến Tính` & `Tủ Sách Shopee`)
- **Khối Trái (~60% chiều ngang) — Sơ đồ Dòng Chảy Niên Đại 9 Thời Kỳ:**
  - Bao phủ trọn vẹn lịch sử từ cổ đại tới đương đại:
    1. *Hồng Bàng & Âu Lạc (2879 – 179 TCN)* → 2. *Thời Bắc Thuộc (179 TCN – 938)* → 3. *Ngô • Đinh • Tiền Lê (939 – 1009)* → 4. *Nhà Lý (1009 – 1225)* → 5. *Nhà Trần – Hồ (1225 – 1407)* → 6. *Hậu Lê • Mạc • Trịnh – Nguyễn (1428 – 1789)* → 7. *Nhà Tây Sơn (1778 – 1802)* → 8. *Nhà Nguyễn (1802 – 1945)* → 9. ***Việt Nam Hiện Đại (1945 – Nay)***.
  - Các mốc thời kỳ được xếp xuống dòng thành lưới 3×3 gọn gàng và **nối với nhau bằng đường Line + Mũi tên dẫn hướng tuyến tính** thể hiện dòng chảy liên tục. Phía dưới đính kèm thẻ ảnh minh họa trực quan của thời kỳ đang chọn.
- **Khối Phải (~40% chiều ngang) — Kệ "Tủ Sách & Ấn Phẩm Đại Việt" (Shopee Spotlight):**
  - Đặt ngang hàng song song với khối Niên đại để người đọc thấy ngay khi lướt từ dàn thẻ bài xuống.
  - Bố cục tối giản chữ: tập trung vào ảnh bìa, tab lọc gọn, giá và nút **"Mua Shopee →"** mở trực tiếp đường dẫn sản phẩm trên Shopee.

#### Row 3 — Sự kiện & Trận đánh Bước ngoặt
- Lưới Card trực quan giới thiệu các trận đánh lớn, sự kiện lịch sử tiêu biểu và các mục từ mới biên tập (tách biệt với phần Nhân vật đã tỏa sáng ở Row 1).

---

### 3.2. Nhóm Trang Danh sách Khám phá (Listing Pages)
Áp dụng cho các phân mục chính: **Triều đại (`/trieu-dai`)**, **Nhân vật (`/nhan-vat`)**, **Sự kiện (`/su-kien`)** (và mở rộng tương lai cho *Địa danh*, *Văn kiện*), cùng trang **Tủ sách (`/tu-sach`)**.

1. **Hiển thị dạng Lưới Thẻ (Card Grid):**
   - **Card Nhân vật:** Ảnh chân dung/minh họa, Tên chính, Năm sinh – Năm mất, Huy hiệu Triều đại, Nhãn vai trò (*Hoàng đế, Danh tướng, Văn thần, Danh nhân...*), 2 dòng mô tả tóm tắt.
   - **Card Sự kiện:** Ảnh minh họa/bản đồ, Tên sự kiện, Thời gian diễn ra, Địa điểm, Kết quả/Ý nghĩa ngắn gọn.
   - **Card Triều đại:** Quốc hiệu, Niên đại tồn tại (VD: `1225 – 1400`), Kinh đô, Vị vua khai triều, số lượng bài viết Nhân vật & Sự kiện thuộc triều đại đó.
2. **Chế độ xem Niên biểu (Timeline View):**
   - Đặc biệt hữu ích cho trang **Triều đại** và **Sự kiện**: cho phép chuyển đổi giữa xem *Lưới Card* và xem *Trục thời gian dọc* theo thứ tự năm từ cổ chí kim.
3. **Bộ lọc & Sắp xếp đa chiều:**
   - Lọc theo Thời kỳ / Triều đại, Vai trò / Loại sự kiện, Bảng chữ cái (A–Z), hoặc sắp xếp theo Niên đại (Cổ → Kim / Kim → Cổ) và Lượt xem.

---

### 3.3. Trang Thông tin Chi tiết Bài viết (Wiki Article Detail Page)
Thiết kế theo triết lý **"Khung Layout cố định chuẩn hóa + Nội dung bài viết linh hoạt"**, bố cục **3 cột** tối ưu trải nghiệm đọc bách khoa trên màn hình máy tính (và tự động xếp chồng mượt mà trên điện thoại):

#### Cột Trái (Sticky Sidebar — ~20%)
- **Mục lục tự động (Table of Contents):** Tự động trích xuất từ các tiêu đề mục (`H2`, `H3`) trong bài viết; tự sáng mục đang đọc khi cuộn trang.

#### Cột Giữa (Main Content — ~55%)
1. **Đầu bài viết:** Đường dẫn phân cấp (Breadcrumb: *Trang chủ > Nhân vật > Nhà Trần*), Tiêu đề chính, Tên chữ Hán / Tên gọi khác (nếu có), Đoạn mở đầu tóm tắt (Lead Summary).
2. **Nội dung chi tiết (Structured Markdown):**
   - Trình bày theo các đề mục rõ ràng (VD với Nhân vật: *Thân thế → Sự nghiệp / Chiến công → Tác phẩm → Đánh giá & Di sản*; với Trận đánh: *Bối cảnh → Diễn biến → Kết quả & Ý nghĩa*).
   - **Liên kết Từ khóa tự động kiểu Wikipedia (Wiki-link):**
     - Các từ khóa trỏ tới Triều đại, Nhân vật, Sự kiện khác có sẵn trong hệ thống sẽ tự động được gắn link nổi bật (ưu tiên gắn ở lần xuất hiện đầu tiên trong bài để dễ đọc).
     - **Thẻ Xem nhanh (Hover Preview Card):** Khi rê chuột lên một từ khóa có link, hiển thị popup nhỏ gồm Ảnh + Tên + Niên đại + 3 dòng tóm tắt mà không cần rời khỏi bài đang đọc.
3. **Nguồn Sử liệu Tham khảo (Citations & References):** Liệt kê rõ các bộ chính sử / tài liệu tham khảo ở cuối bài (*Đại Việt Sử Ký Toàn Thư*, *Việt Sử Lược*...) để đảm bảo tính học thuật.
4. **Thực thể Liên quan:** Gợi ý các Nhân vật / Sự kiện cùng thời kỳ.
5. **Khu vực Thảo luận & Đóng góp (ở cuối trang):**
   - Danh sách bình luận trao đổi của độc giả (hỗ trợ trả lời bình luận lồng nhau).
   - Nút **"Báo lỗi / Đóng góp tư liệu"** để người đọc gửi phản hồi chỉnh sửa cho Admin.

#### Cột Phải (Sticky Infobox & Contextual Bookshelf — ~25%)
1. **Hộp Thông tin Tóm tắt (`Infobox` cố định theo từng loại thực thể):**
   - Tự động hiển thị các trường chuẩn hóa tùy theo bài viết đó là *Triều đại*, *Nhân vật* hay *Sự kiện* (VD: Ảnh đại diện, Triều đại, Năm sinh/mất, Niên hiệu, Thân phụ/Thân mẫu, Chức vụ; hoặc Thời gian, Địa điểm, Chỉ huy, Binh lực, Kết quả).
2. **Sách & Ấn phẩm Liên quan (Contextual Shopee Widget):**
   - Hiển thị 1–3 cuốn sách / sản phẩm Shopee gắn đúng với nhân vật hoặc triều đại của bài viết đang đọc (tối ưu tỷ lệ chuyển đổi mua hàng).

---

### 3.4. Hệ thống Quản trị (`Admin Dashboard`) & Tool AI Nhập liệu

Trang quản trị tách biệt tại `/admin` (chỉ tài khoản có role `ADMIN` mới truy cập được), gồm các phân hệ:

1. **Tổng quan (Overview):** Thống kê tổng số bài viết theo từng loại, bài nháp chờ duyệt, lượt xem bài viết, tổng lượt click sang Shopee (chi tiết sản phẩm nào được bấm nhiều nhất), bình luận/đóng góp mới.
2. **Quản lý Kho Sử liệu (Articles & Entities):**
   - Danh sách bài viết có bộ lọc theo loại (*Triều đại, Nhân vật, Sự kiện*), trạng thái (*Bản nháp, Chờ duyệt, Đã xuất bản*).
   - Trình soạn thảo bài viết chuyên dụng: Form nhập `Infobox` chuẩn hóa theo loại thực thể + Trình viết Markdown có xem trước trực tiếp (Live Preview) + Quản lý `Bí danh (Aliases)` để phục vụ tự động gắn Wiki-link.
3. **Công cụ AI Đọc & Tổng hợp Dữ liệu (AI Ingestion Studio):**
   - Cho phép Admin dán văn bản thô, tải lên tệp tài liệu (`.txt`, `.md`, `.pdf`) hoặc nhập danh sách chủ đề cần biên soạn.
   - AI tự động đọc hiểu, đối chiếu với danh sách thực thể hiện có trong DB để:
     - Trích xuất dữ liệu có cấu trúc điền sẵn vào các trường `Infobox`.
     - Viết nội dung bài viết theo chuẩn bố cục bách khoa Markdown.
     - Tự động đánh dấu các từ khóa liên kết `[[Tên thực thể]]` và gợi ý danh sách `Aliases`.
     - Đính kèm nguồn trích dẫn.
   - Toàn bộ kết quả AI sinh ra được lưu ở trạng thái **`Chờ duyệt (PENDING_REVIEW)`**. Admin mở màn hình đối chiếu 2 cột (*Tư liệu gốc* vs *Bài AI tổng hợp*), chỉnh sửa nếu cần và bấm **Xuất bản** (hoặc duyệt hàng loạt).
4. **Quản lý Tủ sách Shopee (Shopee Catalog):**
   - Thêm / Sửa / Ẩn sản phẩm (Tên, Ảnh, Giá hiển thị, Danh mục, Đường dẫn Shopee Affiliate/Shop, bật/tắt ghim lên Kệ Tủ sách đầu Trang chủ, gắn sản phẩm vào Triều đại / Bài viết liên quan).
5. **Quản lý Cộng đồng:** Kiểm duyệt bình luận vi phạm, xem và xử lý các phiếu *"Báo lỗi / Đóng góp sử liệu"* từ độc giả.

---

## 4. Yêu cầu Phi Chức năng (Non-Functional Requirements)

- **Chuẩn SEO tối đa:** URL thân thiện tiếng Việt không dấu (VD: `/nhan-vat/tran-hung-dao`, `/su-kien/tran-bach-dang-938`), tự động sinh thẻ Meta OpenGraph, Schema.org (`Article`, `HistoricalEntities`, `BreadcrumbList`) và `sitemap.xml` động cho hàng chục ngàn trang.
- **Tốc độ tải trang:** Các bài viết đã xuất bản được cache tĩnh thông minh (ISR / On-demand Revalidation) giúp thời gian phản hồi dưới `200ms`, làm mới tức thì ngay khi Admin bấm cập nhật.
- **Trải nghiệm Đọc đa thiết bị (Responsive):** Thoải mái khi đọc văn bản dài trên cả màn hình máy tính rộng lẫn điện thoại di động.
