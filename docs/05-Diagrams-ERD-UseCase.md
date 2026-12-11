# 05. Sơ đồ Tổng quan Hệ thống: Use-Case & ERD — Đại Việt Kỳ Thư

> **Bảng Vẽ Trực Quan FigJam (Chứa cả ERD & Use-Case có thể kéo thả / chỉnh sửa / bình luận):**
> https://www.figma.com/board/YqsKMQ3fOXCUehSSXvwQKP

Tài liệu này tổng hợp 2 góc nhìn cốt lõi nhất để nắm bắt toàn cảnh hệ thống **Đại Việt Kỳ Thư** trước khi bắt tay vào xây dựng mã nguồn:
1. **Sơ đồ Use-Case (Tác nhân & Chức năng):** Ai dùng hệ thống và mỗi vai trò (`Guest`, `User`, `Admin`) tương tác với các phân hệ cũng như dịch vụ ngoài (`Shopee`, `OAuth`, `AI LLM`) như thế nào.
2. **Sơ đồ Quan hệ Thực thể — ERD (Cấu trúc Dữ liệu):** 13 bảng dữ liệu kết nối với nhau ra sao để vận hành toàn bộ các tính năng trên.

---

## 1. Sơ đồ Use-Case Tổng thể Hệ thống

Hệ thống được chia thành **4 phân hệ nghiệp vụ** phục vụ **3 nhóm vai trò** (`User` kế thừa toàn bộ quyền tra cứu mở của `Guest`):

```mermaid
flowchart LR
    actorGuest(["Guest (Độc giả)"])
    actorUser(["User (Thành viên)"])
    actorAdmin(["Admin (Quản trị viên)"])

    subgraph wikiPublic ["1. Tra cứu Bách khoa Sử Việt"]
        ucHeroCards("Xem Thẻ bài Nhân vật")
        ucTimeline("Duyệt Niên đại 9 thời kỳ")
        ucSearch("Tìm kiếm & Lọc sử liệu")
        ucReadWiki("Đọc bài Wiki 3 cột & Infobox")
        ucHoverLink("Rê chuột xem nhanh Wiki-link")
    end

    subgraph commerceShopee ["2. Tủ sách & Ấn phẩm"]
        ucBrowseBooks("Xem Tủ sách & Sách theo bài")
        ucClickShopee("Mở link mua sản phẩm")
    end

    subgraph communityUser ["3. Tài khoản & Cộng đồng"]
        ucLogin("Đăng nhập 1-click")
        ucComment("Bình luận dưới bài viết")
        ucContribute("Báo lỗi & Đóng góp sử liệu")
        ucBookmark("Lưu bài viết yêu thích")
    end

    subgraph adminStudio ["4. Quản trị & AI Ingestion"]
        ucManageWiki("Quản lý Bài viết & Bí danh")
        ucAiIngest("Nạp sách sử cho AI đọc")
        ucReviewAi("Đối chiếu & Duyệt bài nháp AI")
        ucManageShop("Quản lý Sách & Thống kê Click")
        ucModerate("Kiểm duyệt Bình luận & Góp ý")
    end

    extShopee[["Sàn Shopee"]]
    extOAuth[["Google / Facebook / Email"]]
    extAi[["AI LLM Engine"]]

    actorUser -.->|"Kế thừa quyền đọc"| actorGuest

    actorGuest --> ucHeroCards
    actorGuest --> ucTimeline
    actorGuest --> ucSearch
    actorGuest --> ucReadWiki
    ucReadWiki --> ucHoverLink
    actorGuest --> ucBrowseBooks
    ucBrowseBooks --> ucClickShopee
    ucClickShopee -->|"Ghi log & Chuyển hướng"| extShopee

    actorUser --> ucLogin
    ucLogin -->|"Xác thực"| extOAuth
    actorUser --> ucComment
    actorUser --> ucContribute
    actorUser --> ucBookmark

    actorAdmin --> ucManageWiki
    actorAdmin --> ucAiIngest
    ucAiIngest -->|"Bóc tách JSON & Markdown"| extAi
    extAi -->|"Trả bản nháp chờ duyệt"| ucReviewAi
    actorAdmin --> ucReviewAi
    actorAdmin --> ucManageShop
    actorAdmin --> ucModerate
```

### Tóm tắt Luồng Nghiệp vụ theo Vai trò
- **`Guest` (Chiếm ~90–95% lưu lượng):** Vào thẳng trang chủ ngắm dàn **Thẻ bài Nhân vật**, lọc theo **Dòng chảy Niên đại 9 thời kỳ** (từ *Hồng Bàng* tới *Việt Nam Hiện Đại*), đọc bài khảo cứu 3 cột, rê chuột xem nhanh từ khóa `Wiki-link`, và bấm mua sách/ấn phẩm lịch sử qua **Shopee** mà không gặp bất kỳ rào cản đăng nhập nào.
- **`User` (Thành viên tương tác):** Chỉ khi muốn để lại bình luận trao đổi sử học, lưu bài viết hoặc gửi phiếu *"Báo lỗi / Bổ sung tư liệu"*, người đọc mới bấm đăng nhập nhanh 1-click qua **Google, Facebook hoặc Email**.
- **`Admin` (Quản trị & Kiểm chứng sử liệu):** Quản lý toàn bộ kho bài viết, từ điển bí danh `Wiki-link`, kệ sách Shopee (xem thống kê bài viết nào mang lại nhiều lượt click Shopee nhất), kiểm duyệt cộng đồng và vận hành **AI Ingestion Studio** (nạp tư liệu thô -> AI dựng bài nháp + `Infobox` -> Admin duyệt xuất bản).

---

## 2. Sơ đồ Cơ sở Dữ liệu Chi tiết (ERD — 13 Bảng Cốt lõi)

```mermaid
erDiagram
    USERS ||--o{ ACCOUNTS : authenticates
    USERS ||--o{ COMMENTS : writes
    USERS ||--o{ CONTRIBUTIONS : submits
    USERS ||--o{ AI_INGESTION_JOBS : runs
    ERAS ||--o{ ARTICLES : categorizes
    ARTICLES ||--o{ ARTICLE_ALIASES : has_alias
    ARTICLES ||--o{ ARTICLE_RELATIONS : links_to
    ARTICLES ||--o{ COMMENTS : discusses
    ARTICLES ||--o{ CONTRIBUTIONS : reviews
    ARTICLES ||--o{ ARTICLE_CHUNKS : chunks_for_rag
    AI_INGESTION_JOBS ||..o{ ARTICLES : creates_draft
    ARTICLES ||--o{ ARTICLE_PRODUCTS : recommends
    PRODUCTS ||--o{ ARTICLE_PRODUCTS : attached_to
    PRODUCTS ||--o{ PRODUCT_CLICKS : logs_click

    USERS {
        uuid id PK
        string name
        string email UK
        string role "USER | ADMIN"
        bool isBanned
        datetime createdAt
    }
    ACCOUNTS {
        uuid id PK
        uuid userId FK
        string provider "google | facebook | email"
        string providerAccountId
    }
    ERAS {
        uuid id PK
        string slug UK
        string name "9 thoi ky den Hien Dai"
        int startYear "So am cho TCN"
        int endYear
        int sortOrder
    }
    ARTICLES {
        uuid id PK
        string slug UK
        string entityType "DYNASTY | PERSON | EVENT"
        uuid eraId FK
        string title
        json infoboxData "Khung Infobox theo loai"
        text contentMd
        int startYear
        string status "DRAFT | PENDING | PUBLISHED"
    }
    ARTICLE_ALIASES {
        uuid id PK
        uuid articleId FK
        string aliasText UK "Ten huy hoac Nien hieu"
        bool autoLink
    }
    ARTICLE_RELATIONS {
        uuid id PK
        uuid sourceId FK
        uuid targetId FK
        string relationType
    }
    PRODUCTS {
        uuid id PK
        string slug UK
        string title
        string category
        string priceDisplay
        string shopeeUrl "Link Shopee"
        bool isHomeShelf
        int clickCount
    }
    ARTICLE_PRODUCTS {
        uuid articleId PK, FK
        uuid productId PK, FK
        uuid eraId FK
    }
    PRODUCT_CLICKS {
        uuid id PK
        uuid productId FK
        uuid referrerArticleId FK
        string placement "HOME | SIDEBAR | SHELF"
        datetime clickedAt
    }
    COMMENTS {
        uuid id PK
        uuid articleId FK
        uuid userId FK
        uuid parentId FK
        text content
        string status
    }
    CONTRIBUTIONS {
        uuid id PK
        uuid articleId FK
        uuid userId FK
        text quotedText
        text suggestionNote
        string status "OPEN | APPROVED | REJECTED"
    }
    AI_INGESTION_JOBS {
        uuid id PK
        uuid createdBy FK
        text rawInputText
        string sourceCitation
        json extractedJson
        string status
    }
    ARTICLE_CHUNKS {
        uuid id PK
        uuid articleId FK
        string sectionHeading
        text chunkText
        string embedding "pgvector RAG"
    }
```

### Giải thích 4 Nhóm Bảng Trọng tâm trên ERD
1. **Nhóm Lõi Sử liệu (`ERAS`, `ARTICLES`, `ARTICLE_ALIASES`, `ARTICLE_RELATIONS`):**
   - `ERAS` giữ 9 mốc thời kỳ chuẩn từ Hồng Bàng đến Việt Nam Hiện Đại.
   - `ARTICLES` lưu chung cả *Triều đại, Nhân vật, Sự kiện* (và mở rộng được sang *Địa danh, Văn kiện*) nhờ trường `entityType` và cột `infoboxData` (JSON cấu trúc riêng cho từng loại).
   - `ARTICLE_ALIASES` là "trái tim" của tính năng tự động gắn `Wiki-link` kiểu Wikipedia (ánh xạ các tên húy, niên hiệu, tước hiệu về đúng bài gốc).
2. **Nhóm Thương mại Shopee (`PRODUCTS`, `ARTICLE_PRODUCTS`, `PRODUCT_CLICKS`):**
   - Tách bạch sản phẩm trưng bày ngoài Kệ Trang chủ (`isHomeShelf = true`) và sản phẩm gắn theo ngữ cảnh từng bài viết/thời kỳ (`ARTICLE_PRODUCTS`), đồng thời đo lường chính xác lượt click sang Shopee qua `PRODUCT_CLICKS`.
3. **Nhóm Tài khoản & Cộng đồng (`USERS`, `ACCOUNTS`, `COMMENTS`, `CONTRIBUTIONS`):**
   - Hỗ trợ đăng nhập không mật khẩu rườm rà qua OAuth/Email (`ACCOUNTS`), thảo luận phân cấp (`parentId`) và tiếp nhận đóng góp/báo lỗi có trích đoạn (`quotedText`).
4. **Nhóm Trí tuệ Nhân tạo (`AI_INGESTION_JOBS`, `ARTICLE_CHUNKS`):**
   - `AI_INGESTION_JOBS` lưu lịch sử các lần Admin nạp sách sử cho AI đọc và liên kết với bài nháp sinh ra (`ARTICLES.status = PENDING_REVIEW`).
   - `ARTICLE_CHUNKS` là cổng chờ sẵn để lưu Vector Embeddings (`pgvector`) phục vụ Chatbot AI hỏi đáp sử Việt chuẩn xác về sau.
