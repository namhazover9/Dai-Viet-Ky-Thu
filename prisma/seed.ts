import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Bắt đầu khởi tạo dữ liệu mẫu cho Đại Việt Kỳ Thư...");

  // Xóa dữ liệu cũ theo thứ tự khóa ngoại để seed idempotent
  await prisma.productClick.deleteMany();
  await prisma.articleProduct.deleteMany();
  await prisma.bookmark.deleteMany();
  await prisma.contribution.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.articleChunk.deleteMany();
  await prisma.articleRelation.deleteMany();
  await prisma.articleAlias.deleteMany();
  await prisma.article.deleteMany();
  await prisma.aiIngestionJob.deleteMany();
  await prisma.product.deleteMany();
  await prisma.era.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // 1. Tạo Users (Admin & Thành viên mẫu)
  const admin = await prisma.user.create({
    data: {
      name: "Tổ Phạm Thái",
      email: "phamthaito2611@gmail.com",
      role: "ADMIN",
      avatarUrl: "/images/logo.jpg",
    },
  });

  const reader = await prisma.user.create({
    data: {
      name: "Nguyễn Minh Hoàng",
      email: "minhhoang.suviet@example.com",
      role: "USER",
      accounts: {
        create: {
          provider: "google",
          providerAccountId: "google-demo-001",
        },
      },
    },
  });

  // 2. Tạo đầy đủ 11 Thời kỳ Niên đại (Từ Thời Hồng Bàng và Âu Lạc tới Việt Nam Hiện Đại)
  const erasInput = [
    {
      code: "01",
      slug: "hong-bang-au-lac",
      name: "Thời Hồng Bàng và Âu Lạc",
      startYear: -700,
      endYear: -179,
      displayPeriod: "Thế kỷ VII TCN – 179 TCN",
      nationName: "Văn Lang • Âu Lạc",
      capital: "Phong Châu • Cổ Loa",
      shortDesc: "Thời đại dựng nước của các Vua Hùng và An Dương Vương, rực rỡ nền văn minh sông Hồng, trống đồng Đông Sơn và huyền sử Phù Đổng Thiên Vương.",
      bannerImage: "/images/phudongthienvuong.jpg",
      sortOrder: 1,
    },
    {
      code: "02",
      slug: "thoi-bac-thuoc",
      name: "Thời Bắc thuộc",
      startYear: -179,
      endYear: 938,
      displayPeriod: "179 TCN – 938",
      nationName: "Giao Chỉ • Vạn Xuân",
      capital: "Mê Linh • Long Biên",
      shortDesc: "Hơn một thiên niên kỷ bền bỉ giữ gìn bản sắc Việt với các cuộc khởi nghĩa Hai Bà Trưng, Bà Triệu, Lý Bí, Mai Thúc Loan, Phùng Hưng.",
      bannerImage: "/images/trieuthitrinh.jpg",
      sortOrder: 2,
    },
    {
      code: "03",
      slug: "ngo-dinh-tien-le",
      name: "Ngô – Đinh – Tiền Lê",
      startYear: 939,
      endYear: 1009,
      displayPeriod: "939 – 1009",
      nationName: "Đại Cồ Việt",
      capital: "Cổ Loa • Hoa Lư",
      shortDesc: "Kỷ nguyên mở nền độc lập tự chủ sau chiến thắng Bạch Đằng 938, thống nhất 12 sứ quân, lập quốc Đại Cồ Việt và phá Tống năm 981.",
      bannerImage: "/images/duongvannga.jpg",
      sortOrder: 3,
    },
    {
      code: "04",
      slug: "nha-ly",
      name: "Nhà Lý",
      startYear: 1009,
      endYear: 1225,
      displayPeriod: "1009 – 1225",
      nationName: "Đại Việt",
      capital: "Thăng Long",
      shortDesc: "Vua Lý Thái Tổ dời đô về Thăng Long, mở mang văn hiến, xây Văn Miếu Quốc Tử Giám và đại thắng quân Tống trên sông Như Nguyệt.",
      bannerImage: "/images/lyconguan.jpg",
      sortOrder: 4,
    },
    {
      code: "05",
      slug: "nha-tran",
      name: "Nhà Trần",
      startYear: 1225,
      endYear: 1400,
      displayPeriod: "1225 – 1400",
      nationName: "Đại Việt",
      capital: "Thăng Long",
      shortDesc: "Đỉnh cao hào khí Đông A ba lần đánh tan đế quốc Nguyên Mông dưới quyền Quốc công Tiết chế Trần Hưng Đạo và phát triển Thiền phái Trúc Lâm.",
      bannerImage: "/images/tranhungdao.jpg",
      sortOrder: 5,
    },
    {
      code: "06",
      slug: "nha-ho-thuoc-minh",
      name: "Nhà Hồ & Thuộc Minh",
      startYear: 1400,
      endYear: 1427,
      displayPeriod: "1400 – 1427",
      nationName: "Đại Ngu",
      capital: "Tây Đô",
      shortDesc: "Những cải cách táo bạo của Hồ Quý Ly với thành đá Tây Đô, tiền giấy Thông Bảo Hội Sao và 10 năm khởi nghĩa Lam Sơn quét sạch quân Minh.",
      bannerImage: "/images/hoquyly.jpg",
      sortOrder: 6,
    },
    {
      code: "07",
      slug: "nha-le-so",
      name: "Nhà Lê Sơ",
      startYear: 1428,
      endYear: 1527,
      displayPeriod: "1428 – 1527",
      nationName: "Đại Việt",
      capital: "Đông Kinh",
      shortDesc: "Khởi đầu từ thắng lợi Lam Sơn của Lê Thái Tổ và đạt cực thịnh văn trị võ công dưới triều Hoàng đế Lê Thánh Tông với Bộ luật Hồng Đức.",
      bannerImage: "/images/lethanhtong.jpg",
      sortOrder: 7,
    },
    {
      code: "08",
      slug: "thoi-ky-phan-tranh",
      name: "Thời kỳ Phân tranh",
      startYear: 1527,
      endYear: 1789,
      displayPeriod: "1527 – 1789",
      nationName: "Nam – Bắc Triều • Đàng Trong – Đàng Ngoài",
      capital: "Đông Kinh • Phú Xuân",
      shortDesc: "Cục diện Nam – Bắc triều, Trịnh – Nguyễn phân tranh mở mang bờ cõi phương Nam và sự kết tinh rực rỡ của văn học chữ Nôm với Đại thi hào Nguyễn Du.",
      bannerImage: "/images/nguyendu.jpg",
      sortOrder: 8,
    },
    {
      code: "09",
      slug: "nha-tay-son",
      name: "Nhà Tây Sơn",
      startYear: 1778,
      endYear: 1802,
      displayPeriod: "1778 – 1802",
      nationName: "Đại Việt",
      capital: "Phú Xuân",
      shortDesc: "Phong trào Tây Sơn xóa bỏ chia cắt Đàng Trong – Đàng Ngoài, đại phá quân Xiêm và 29 vạn quân Thanh mùa xuân Kỷ Dậu 1789 dưới cờ Hoàng đế Quang Trung.",
      bannerImage: "/images/quangtrung.jpg",
      sortOrder: 9,
    },
    {
      code: "10",
      slug: "nha-nguyen",
      name: "Nhà Nguyễn",
      startYear: 1802,
      endYear: 1858,
      displayPeriod: "1802 – 1858",
      nationName: "Việt Nam • Đại Nam",
      capital: "Phú Xuân (Huế)",
      shortDesc: "Vua Gia Long thống nhất sơn hà từ ải Nam Quan tới mũi Cà Mau, định quốc hiệu Việt Nam (1804), kiến thiết Kinh thành Huế và thực thi chủ quyền Hoàng Sa.",
      bannerImage: "/images/gialong.jpg",
      sortOrder: 10,
    },
    {
      code: "11",
      slug: "viet-nam-hien-dai",
      name: "Việt Nam Hiện Đại",
      startYear: 1945,
      endYear: 2026,
      displayPeriod: "1945 - Nay",
      nationName: "Việt Nam",
      capital: "Hà Nội",
      shortDesc: "Từ Cách mạng Tháng Tám 1945, chiến thắng Điện Biên Phủ lừng lẫy năm châu 1954, đại thắng mùa Xuân 1975 đến kỷ nguyên Đổi mới & vươn mình hội nhập.",
      bannerImage: "/images/vonguyengiap.jpg",
      sortOrder: 11,
    },
  ];

  const eraBySlug: Record<string, { id: string; name: string }> = {};
  for (const e of erasInput) {
    const created = await prisma.era.create({ data: e });
    eraBySlug[e.slug] = { id: created.id, name: created.name };
  }

  // 3. Tạo các Bài viết Lõi (6 Nhân vật Thẻ bài Hero + Trần Hưng Đạo + Ngô Quyền + Triều đại + Sự kiện)
  const articlesData = [
    // --- TRIỀU ĐẠI (DYNASTY) ---
    {
      slug: "nha-ly",
      entityType: "DYNASTY",
      eraSlug: "nha-ly",
      subCategory: "TRIEU_DAI",
      title: "Nhà Lý",
      subtitle: "李朝 • Kỷ nguyên khai mở văn hiến Thăng Long (1009 – 1225)",
      summary: "Nhà Lý là triều đại mở đầu thời kỳ hưng thịnh lâu dài của quốc gia Đại Việt, gắn liền với Chiếu dời đô năm 1010, việc đổi quốc hiệu thành Đại Việt năm 1054 và thắng lợi chống Tống năm 1077.",
      displayDate: "1009 – 1225",
      startYear: 1009,
      endYear: 1225,
      thumbnailUrl: "/images/lyconguan.jpg",
      infobox: {
        quoc_hieu: "Đại Cồ Việt (1009–1054), Đại Việt (1054–1225)",
        kinh_do: "Thăng Long",
        thoi_gian: "1009 – 1225 (216 năm)",
        vua_sang_lap: "Lý Thái Tổ (Lý Công Uẩn)",
        vua_cuoi_cung: "Lý Chiêu Hoàng",
        ton_giao_chinh: "Phật giáo cực thịnh, Tam giáo đồng nguyên",
        tien_nhiem: "Nhà Tiền Lê",
        ke_nhiem: "Nhà Trần",
      },
      sources: [
        "Ngô Sĩ Liên (1697), Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển II & III.",
        "Khuyết danh (thế kỷ XIV), Việt Sử Lược.",
      ],
      aliases: ["Triều Lý", "Vương triều Lý"],
      contentMd: `## 1. Thành lập vương triều và Chiếu dời đô
Cuối năm 1009, sau khi vua Lê Long Đĩnh băng hà, triều thần tôn Điện tiền Chỉ huy sứ Lý Công Uẩn lên ngôi hoàng đế, tức Lý Thái Tổ. Mùa thu năm 1010, nhà vua ban Chiếu dời đô chuyển kinh sư từ Hoa Lư ra thành Đại La và đổi tên thành Thăng Long.

## 2. Xây dựng quốc gia Đại Việt văn hiến
Năm 1054, vua Lý Thánh Tông chính thức đặt quốc hiệu là Đại Việt. Nhà Lý cho dựng Văn Miếu (1070), mở khoa thi Nho học đầu tiên (1075), ban hành bộ luật Hình Thư (1042) — bộ luật thành văn đầu tiên trong lịch sử dân tộc.

## 3. Quân sự và bảo vệ biên cương
Dưới sự chỉ huy của Thái úy [[Lý Thường Kiệt]], quân dân Đại Việt đã chủ động bẻ gãy âm mưu xâm lược của nhà Tống và giành thắng lợi quyết định tại [[Phòng tuyến sông Như Nguyệt (1077)]]. Cuối năm 1225, Lý Chiêu Hoàng nhường ngôi cho Trần Cảnh, mở ra thời kỳ [[Nhà Trần]].`,
    },
    {
      slug: "nha-tran",
      entityType: "DYNASTY",
      eraSlug: "nha-tran",
      subCategory: "TRIEU_DAI",
      title: "Nhà Trần",
      subtitle: "陳朝 • Đỉnh cao hào khí Đông A (1225 – 1400)",
      summary: "Nhà Trần trị vì Đại Việt suốt 175 năm, nổi tiếng bậc nhất trong lịch sử thế giới thời trung đại khi ba lần đánh bại quân xâm lược Nguyên Mông và khai sinh Thiền phái Trúc Lâm Yên Tử.",
      displayDate: "1225 – 1400",
      startYear: 1225,
      endYear: 1400,
      thumbnailUrl: "/images/background1.jpg",
      infobox: {
        quoc_hieu: "Đại Việt",
        kinh_do: "Thăng Long (phụ đô Thiên Trường)",
        thoi_gian: "1225 – 1400 (175 năm)",
        vua_sang_lap: "Trần Thái Tông (Trần Cảnh)",
        vua_cuoi_cung: "Trần Thiếu Đế",
        ton_giao_chinh: "Phật giáo Trúc Lâm, Nho giáo phát triển",
        tien_nhiem: "Nhà Lý",
        ke_nhiem: "Nhà Hồ",
      },
      sources: [
        "Ngô Sĩ Liên (1697), Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển V, VI, VII.",
      ],
      aliases: ["Triều Trần", "Hào khí Đông A", "Vương triều Trần"],
      contentMd: `## 1. Chuyển giao quyền lực từ Nhà Lý
Tháng 12 năm Ất Dậu (1225), nữ hoàng Lý Chiêu Hoàng nhường ngôi cho chồng là Trần Cảnh (tức Trần Thái Tông), chuyển giao vương quyền một cách hòa bình từ [[Nhà Lý]] sang họ Trần.

## 2. Ba lần đại thắng đế quốc Nguyên Mông
Nhà Trần áp dụng chính sách "Ngụ binh ư nông", xây dựng khối đoàn kết quân dân qua Hội nghị Bình Than và Hội nghị Diên Hồng. Dưới quyền thống lĩnh của Quốc công Tiết chế [[Trần Hưng Đạo]], quân dân Đại Việt đã ba lần đánh tan quân Nguyên Mông vào các năm 1258, 1285 và đỉnh cao là [[Trận Bạch Đằng (1288)]].

## 3. Di sản văn hóa và học thuật
Thời Trần chứng kiến sự ra đời của Quốc sử viện do Lê Văn Hưu đứng đầu với bộ Đại Việt Sử Ký (1272), chữ Nôm phát triển mạnh mẽ và Phật hoàng Trần Nhân Tông sáng lập Thiền phái Trúc Lâm Yên Tử.`,
    },
    {
      slug: "nha-hau-le",
      entityType: "DYNASTY",
      eraSlug: "nha-le-so",
      subCategory: "TRIEU_DAI",
      title: "Nhà Hậu Lê",
      subtitle: "後黎朝 • Triều đại tồn tại lâu dài nhất lịch sử quân chủ Việt Nam (1428 – 1789)",
      summary: "Nhà Hậu Lê do Lê Thái Tổ (Lê Lợi) sáng lập sau thắng lợi của khởi nghĩa Lam Sơn, đạt tới đỉnh cao thịnh trị dưới thời vua Lê Thánh Tông với Quốc triều Hình luật và bản đồ Hồng Đức.",
      displayDate: "1428 – 1789",
      startYear: 1428,
      endYear: 1789,
      thumbnailUrl: "/images/background1.jpg",
      infobox: {
        quoc_hieu: "Đại Việt",
        kinh_do: "Đông Kinh (Thăng Long)",
        thoi_gian: "1428 – 1527 (Lê Sơ) & 1533 – 1789 (Lê Trung Hưng)",
        vua_sang_lap: "Lê Thái Tổ (Lê Lợi)",
        vua_cuoi_cung: "Lê Chiêu Thống",
        ton_giao_chinh: "Nho giáo giữ vị trí độc tôn trong triều chính",
        tien_nhiem: "Thời thuộc Minh / Nhà Hồ",
        ke_nhiem: "Nhà Mạc (1527) / Nhà Tây Sơn (1789)",
      },
      sources: [
        "Ngô Sĩ Liên & Quốc Sử Viện, Đại Việt Sử Ký Toàn Thư — Bản Kỷ Thực Lục.",
        "Phan Huy Chú, Lịch Triều Hiến Chương Loại Chí.",
      ],
      aliases: ["Triều Hậu Lê", "Nhà Lê Sơ", "Lê Trung Hưng"],
      contentMd: `## 1. Khai quốc sau Khởi nghĩa Lam Sơn
Sau 10 năm nằm gai nếm mật từ núi rừng Thanh Hóa, Bình Định Vương [[Lê Lợi]] đánh đuổi hoàn toàn quân Minh xâm lược, lên ngôi Hoàng đế tại Đông Kinh năm 1428 và giao Nguyễn Trãi tuyên đọc [[Khởi nghĩa Lam Sơn & Bình Ngô Đại Cáo]].

## 2. Thời kỳ Hồng Đức thịnh trị
Dưới triều vua [[Lê Thánh Tông]] (1460–1497), Đại Việt đạt tới đỉnh cao toàn diện về thể chế hành chính, khoa cử Nho học, luật pháp (Bộ luật Hồng Đức) và biên soạn bộ chính sử Đại Việt Sử Ký Toàn Thư.

## 3. Biến động Nam – Bắc triều và Lê Trung Hưng
Năm 1527, [[Mạc Đăng Dung]] lập ra vương triều Mạc tại Đông Kinh, dẫn tới cục diện Nam – Bắc triều, tiếp nối bởi hơn hai thế kỷ vua Lê – chúa Trịnh ở Đàng Ngoài và chúa Nguyễn mở cõi phương Nam.`,
    },

    // --- 3 NHÂN VẬT ĐẠI DIỆN MỚI CHO 11 THỜI KỲ (THÁNH GIÓNG, TRIỆU THỊ TRINH, VÕ NGUYÊN GIÁP) ---
    {
      slug: "thanh-giong",
      entityType: "PERSON",
      eraSlug: "hong-bang-au-lac",
      subCategory: "DANH_TUONG",
      title: "Thánh Gióng (Phù Đổng Thiên Vương)",
      subtitle: "扶董天王 • Tứ Bất Tử Việt Nam • Biểu tượng quật cường chống ngoại xâm thời Hùng Vương",
      summary: "Vị thánh đứng đầu về hào khí chống giặc ngoại xâm trong Tứ Bất Tử Việt Nam; truyền thuyết kể cậu bé làng Gióng vươn vai thành tráng sĩ cưỡi ngựa sắt, nhổ tre ngà đánh tan giặc Ân thời Hùng Vương thứ sáu rồi bay về trời tại núi Sóc.",
      displayDate: "Thời Hùng Vương VI",
      startYear: -680,
      endYear: -650,
      thumbnailUrl: "/images/phudongthienvuong.jpg",
      cardImageUrl: "/images/phudongthienvuong.jpg",
      isHeroCard: true,
      heroOrder: 1,
      isFeatured: true,
      infobox: {
        tuc_hieu: "Phù Đổng Thiên Vương • Xung Thiên Thần Vương",
        thoi_ky: "Thời Hồng Bàng và Âu Lạc (Đời Hùng Vương thứ VI)",
        que_quan: "Làng Phù Đổng (Gia Lâm, Hà Nội)",
        bieu_tuong: "Ngựa sắt phun lửa • Roi sắt • Rặng tre đằng ngà",
        di_san: "Hội Gióng đền Phù Đổng & đền Sóc (UNESCO công nhận Di sản Văn hóa Phi vật thể năm 2010)",
      },
      sources: [
        "Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư — Ngoại Kỷ Quyển I (Kỷ Hồng Bàng Thị).",
        "Lĩnh Nam Chích Quái — Truyện Đổng Thiên Vương.",
      ],
      aliases: ["Thánh Gióng", "Phù Đổng Thiên Vương", "Ông Gióng"],
      contentMd: `## 1. Huyền sử làng Phù Đổng thời dựng nước
Theo truyền thuyết được chép trong *Lĩnh Nam Chích Quái* và *Đại Việt Sử Ký Toàn Thư*, vào đời Hùng Vương thứ sáu thuộc thời kỳ Hồng Bàng, giặc Ân tràn xuống xâm phạm bờ cõi Văn Lang. Cậu bé làng Gióng lên ba tuổi chưa biết nói cười, nghe tiếng sứ giả rao tìm người tài cứu nước bèn cất tiếng xin vua đúc ngựa sắt, roi sắt và áo giáp sắt.

## 2. Vươn vai cưỡi ngựa sắt và nhổ tre ngà phá giặc
Nhờ bà con dân làng góp gạo thổi cơm nuôi dưỡng, Gióng vươn vai đứng dậy thành bậc tráng sĩ uy dũng, thúc ngựa sắt phun lửa lao thẳng vào trận địa giặc Ân. Khi roi sắt gãy giữa vòng vây, tráng sĩ nhổ từng cụm tre bên đường quật tan tác quân thù, giữ yên bờ cõi Văn Lang rồi một mình một ngựa lên đỉnh núi Sóc Sơn cởi giáp sắt bay về trời.

## 3. Biểu tượng sức mạnh đoàn kết dân tộc
Đến thời [[Nhà Lý]], vua [[Lý Thái Tổ (Lý Công Uẩn)]] sắc phong ngài là Xung Thiên Thần Vương và cho lập đền thờ trang nghiêm tại làng Phù Đổng. Hội Gióng ngày nay là Di sản Văn hóa Phi vật thể đại diện của nhân loại, kết tinh ý chí quật khởi của người Việt ngay từ buổi bình minh dựng nước.`,
    },
    {
      slug: "trieu-thi-trinh",
      entityType: "PERSON",
      eraSlug: "thoi-bac-thuoc",
      subCategory: "DANH_TUONG",
      title: "Triệu Thị Trinh (Bà Triệu)",
      subtitle: "趙氏貞 • Nhụy Kiều Tướng Quân • Khí phách cưỡi đầu voi đạp luồng sóng dữ (226 – 248)",
      summary: "Nữ anh hùng dân tộc kiệt xuất thời Bắc thuộc, năm 248 cùng anh trai Triệu Quốc Đạt dấy binh khởi nghĩa ở núi Nưa (Cửu Chân), mặc giáp vàng cưỡi voi trắng đánh tan quân Đông Ngô khắp vùng Giao Châu.",
      displayDate: "226 – 248",
      startYear: 226,
      endYear: 248,
      thumbnailUrl: "/images/trieuthitrinh.jpg",
      cardImageUrl: "/images/trieuthitrinh.jpg",
      isHeroCard: true,
      heroOrder: 2,
      isFeatured: true,
      infobox: {
        ten_that: "Triệu Thị Trinh (Triệu Ẩu)",
        tuc_hieu: "Nhụy Kiều Tướng Quân • Lệ Hải Bà Vương",
        thoi_ky: "Thời Bắc thuộc (Khởi nghĩa chống Đông Ngô năm 248)",
        nam_sinh: "2 tháng 10 năm 226 (Quan Yên, Yên Định, Thanh Hóa)",
        nam_mat: "22 tháng 2 âm lịch năm 248 (Núi Tùng, Hậu Lộc, Thanh Hóa)",
        cau_noi_bat_hu: "Tôi chỉ muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ, chém cá kình ở biển Đông, đánh đuổi quân Ngô giành lại giang sơn, cởi ách nô lệ, chứ không chịu khom lưng làm tì thiếp cho người!",
      },
      sources: [
        "Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư — Ngoại Kỷ Quyển IV.",
        "Quốc Sử Quán Triều Nguyễn, Khâm Định Việt Sử Thông Giám Cương Mục.",
      ],
      aliases: ["Triệu Thị Trinh", "Bà Triệu", "Triệu Ẩu", "Nhụy Kiều Tướng Quân"],
      contentMd: `## 1. Chí lớn từ vùng núi Quan Yên – Cửu Chân
Triệu Thị Trinh sinh năm 226 tại miền núi Quan Yên, quận Cửu Chân (nay thuộc tỉnh Thanh Hóa) dưới ách cai trị hà khắc của nhà Đông Ngô. Ngay từ tuổi đôi mươi, bà đã nổi tiếng võ nghệ siêu quần và tuyên bố câu nói lưu danh muôn thuở: *"Tôi chỉ muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ, chém cá kình ở biển Đông..."*

## 2. Mặc giáp vàng cưỡi voi xung trận năm 248
Năm Mậu Thìn (248), Bà Triệu cùng anh trai là Triệu Quốc Đạt phất cờ khởi nghĩa tại căn cứ núi Nưa. Mỗi khi ra trận, bà mặc áo giáp vàng, đi guốc ngà, cài trâm vàng, cưỡi voi một ngà uy phong lẫm liệt khiến thứ sử Giao Châu của Đông Ngô khiếp sợ truyền tụng: *"Hoành qua đương hổ dị, đối diện Bà Vương nan"* (Múa giáo chống cọp dễ, đối mặt Vua Bà khó).

## 3. Khí tiết bất tử tại núi Tùng
Nhà Đông Ngô phải điều danh tướng Lục Dận đem tám nghìn tinh binh sang đàn áp ròng rã nhiều tháng. Sau những trận huyết chiến bảo vệ căn cứ Bồ Điền, Bà Triệu tuẫn tiết trên đỉnh núi Tùng năm 248 khi mới 23 tuổi, để lại tấm gương bất khuất soi sáng suốt ngàn năm Bắc thuộc tới ngày [[Ngô Quyền]] đại thắng Bạch Đằng.`,
    },
    {
      slug: "vo-nguyen-giap",
      entityType: "PERSON",
      eraSlug: "viet-nam-hien-dai",
      subCategory: "DANH_TUONG",
      title: "Đại tướng Võ Nguyên Giáp",
      subtitle: "武元甲 • Tổng Tư lệnh Quân đội Nhân dân Việt Nam • Huyền thoại Điện Biên Phủ (1911 – 2013)",
      summary: "Vị Đại tướng đầu tiên và Tổng Tư lệnh tối cao của Quân đội Nhân dân Việt Nam, nhà quân sự kiệt xuất thế kỷ XX gắn liền với quyết định 'Đánh chắc, tiến chắc' làm nên chiến thắng Điện Biên Phủ năm 1954 và Đại thắng mùa Xuân năm 1975.",
      displayDate: "1911 – 2013",
      startYear: 1911,
      endYear: 2013,
      thumbnailUrl: "/images/vonguyengiap.jpg",
      cardImageUrl: "/images/vonguyengiap.jpg",
      isHeroCard: true,
      heroOrder: 11,
      isFeatured: true,
      infobox: {
        ten_that: "Võ Nguyên Giáp (Bí danh: Văn)",
        tuc_hieu: "Đại tướng Tổng Tư lệnh • Anh Cả của Quân đội Nhân dân Việt Nam",
        thoi_ky: "Việt Nam Hiện Đại (1945 – Nay)",
        nam_sinh: "25 tháng 8 năm 1911 (Lộc Thủy, Lệ Thủy, Quảng Bình)",
        nam_mat: "4 tháng 10 năm 2013 (Hà Nội)",
        chuc_vu: "Đại tướng Tổng Tư lệnh, Bộ trưởng Bộ Quốc phòng, Phó Thủ tướng Chính phủ",
        chien_cong_tieu_bieu: ["Chiến dịch Biên giới Thu Đông (1950)", "Chiến dịch Điện Biên Phủ (1954)", "Tổng tiến công và nổi dậy mùa Xuân (1975)"],
        tac_pham: ["Điện Biên Phủ — Điểm hẹn lịch sử", "Tổng hành dinh trong mùa Xuân toàn thắng"],
      },
      sources: [
        "Võ Nguyên Giáp (2000), Điện Biên Phủ — Điểm hẹn lịch sử, NXB Quân đội Nhân dân.",
        "Viện Lịch sử Quân sự Việt Nam, Lịch sử Quân đội Nhân dân Việt Nam.",
      ],
      aliases: ["Võ Nguyên Giáp", "Đại tướng Võ Nguyên Giáp", "Tướng Giáp"],
      contentMd: `## 1. Từ thầy giáo dạy Sử đến vị Đại tướng đầu tiên
Sinh năm 1911 bên dòng sông Kiến Giang (Lệ Thủy, Quảng Bình), Võ Nguyên Giáp từng là cử nhân Luật và thầy giáo dạy Lịch sử tại trường Thăng Long (Hà Nội) trước khi dấn thân trọn vẹn vào sự nghiệp cách mạng giải phóng dân tộc. Tháng 12/1944, theo chỉ thị của [[Chủ tịch Hồ Chí Minh]], ông thành lập Đội Việt Nam Tuyên truyền Giải phóng quân tại rừng Trần Hưng Đạo (Cao Bằng) và được phong quân hàm Đại tướng đầu tiên năm 1948.

## 2. Quyết định lịch sử tại Chiến dịch Điện Biên Phủ (1954)
Trên cương vị Tổng Tư lệnh kiêm Bí thư Đảng ủy Chiến dịch Điện Biên Phủ mùa xuân năm 1954, ông đã đưa ra quyết định khó khăn nhất đời chỉ huy: chuyển phương châm từ *"Đánh nhanh, thắng nhanh"* sang *"Đánh chắc, tiến chắc"*. Sau 56 ngày đêm khoét núi ngủ hầm, quân dân Việt Nam làm nên chiến thắng Điện Biên Phủ ngày 7/5/1954 *"lừng lẫy năm châu, chấn động địa cầu"*.

## 3. Mệnh lệnh "Thần tốc" mùa Xuân năm 1975
Trong cuộc Tổng tiến công mùa Xuân năm 1975, bức điện lịch sử của Đại tướng Võ Nguyên Giáp: *"Thần tốc, thần tốc hơn nữa; táo bạo, táo bạo hơn nữa..."* đã tiếp nối hào khí hành quân thần tốc của [[Quang Trung (Nguyễn Huệ)]] năm xưa, đưa đất nước tới ngày thống nhất trọn vẹn 30/4/1975.`,
    },

    // --- CÁC NHÂN VẬT LỊCH SỬ TIÊU BIỂU ---
    {
      slug: "ho-chi-minh",
      entityType: "PERSON",
      eraSlug: "viet-nam-hien-dai",
      subCategory: "HOANG_DE",
      title: "Chủ tịch Hồ Chí Minh",
      subtitle: "Nguyễn Ái Quốc • Anh hùng Giải phóng Dân tộc • Danh nhân Văn hóa Thế giới (1890 – 1969)",
      summary: "Vị lãnh tụ vĩ đại của dân tộc Việt Nam, người sáng lập nước Việt Nam Dân chủ Cộng hòa, đọc bản Tuyên ngôn Độc lập ngày 2/9/1945 mở ra kỷ nguyên độc lập, tự do cho Việt Nam hiện đại.",
      displayDate: "1890 – 1969",
      startYear: 1890,
      endYear: 1969,
      thumbnailUrl: "/images/background1.jpg",
      cardImageUrl: "/images/background1.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        ten_that: "Nguyễn Sinh Cung (Nguyễn Tất Thành)",
        tuc_hieu: "Nguyễn Ái Quốc • Chủ tịch Hồ Chí Minh",
        trieu_dai: "Việt Nam Hiện Đại",
        nam_sinh: "19 tháng 5 năm 1890 (Kim Liên, Nam Đàn, Nghệ An)",
        nam_mat: "2 tháng 9 năm 1969 (Hà Nội)",
        chuc_vu: "Chủ tịch nước Việt Nam Dân chủ Cộng hòa",
        tac_pham: ["Tuyên ngôn Độc lập (1945)", "Nhật ký trong tù", "Đường Kách mệnh"],
      },
      sources: [
        "Viện Hồ Chí Minh, Hồ Chí Minh Toàn Tập.",
        "Nghị quyết UNESCO 24C/18.65 năm 1987 vinh danh Danh nhân Văn hóa Thế giới.",
      ],
      aliases: ["Hồ Chí Minh", "Nguyễn Ái Quốc", "Bác Hồ", "Nguyễn Tất Thành"],
      contentMd: `## 1. Hành trình tìm đường cứu nước (1911 – 1941)
Ngày 5/6/1911, từ bến cảng Nhà Rồng (Sài Gòn), người thanh niên Nguyễn Tất Thành ra đi tìm đường cứu nước, đi qua nhiều châu lục và hoạt động sôi nổi tại Pháp với tên gọi Nguyễn Ái Quốc. Năm 1941, Người trở về Tổ quốc tại Pác Bó (Cao Bằng) trực tiếp lãnh đạo phong trào giải phóng dân tộc.

## 2. Cách mạng Tháng Tám và Tuyên ngôn Độc lập (1945)
Tháng 8 năm 1945, Người lãnh đạo nhân dân làm nên [[Cách mạng Tháng Tám & Tuyên ngôn Độc lập (1945)]], khai sinh nước Việt Nam mới ngày 2/9/1945 tại Quảng trường Ba Đình, sau đó lãnh đạo toàn dân giành thắng lợi lịch sử Điện Biên Phủ năm 1954.

## 3. Di sản tư tưởng và văn hóa
Tư tưởng "Không có gì quý hơn độc lập, tự do" cùng phong cách đạo đức giản dị của Chủ tịch Hồ Chí Minh đã trở thành biểu tượng bất diệt của tinh thần Việt Nam trong thời đại mới.`,
    },
    {
      slug: "nguyen-phu-trong",
      entityType: "PERSON",
      eraSlug: "viet-nam-hien-dai",
      subCategory: "VAN_THAN",
      title: "Tổng Bí thư Nguyễn Phú Trọng",
      subtitle: "Nhà lãnh đạo kiên định công cuộc chỉnh đốn Đảng & ngoại giao Cây tre Việt Nam (1944 – 2024)",
      summary: "Tổng Bí thư Ban Chấp hành Trung ương Đảng Cộng sản Việt Nam (2011–2024), Chủ tịch nước (2018–2021), nhà lý luận chính trị sâu sắc gắn liền với dấu ấn phòng chống tham nhũng và đường lối đối ngoại bản sắc.",
      displayDate: "1944 – 2024",
      startYear: 1944,
      endYear: 2024,
      thumbnailUrl: "/images/background1.jpg",
      cardImageUrl: "/images/background1.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        ten_that: "Nguyễn Phú Trọng",
        trieu_dai: "Việt Nam Hiện Đại (Thời kỳ Đổi Mới & Hội nhập)",
        nam_sinh: "14 tháng 4 năm 1944 (Đông Hội, Đông Anh, Hà Nội)",
        nam_mat: "19 tháng 7 năm 2024 (Hà Nội)",
        chuc_vu: "Tổng Bí thư (2011–2024), Chủ tịch nước (2018–2021), Chủ tịch Quốc hội (2006–2011)",
        tac_pham: ["Kiên quyết, kiên trì đấu tranh phòng, chống tham nhũng, tiêu cực", "Xây dựng và phát triển nền đối ngoại, ngoại giao Việt Nam đậm đà bản sắc 'cây tre Việt Nam'"],
      },
      sources: [
        "Cổng thông tin điện tử Chính phủ & NXB Chính trị Quốc gia Sự thật.",
      ],
      aliases: ["Nguyễn Phú Trọng", "Tổng Bí thư Nguyễn Phú Trọng"],
      contentMd: `## 1. Nhà lý luận xuất thân từ quê hương Đông Anh
Sinh năm 1944 tại xã Đông Hội, huyện Đông Anh (Hà Nội), ông tốt nghiệp ngành Ngữ văn Đại học Tổng hợp Hà Nội và có nhiều năm nghiên cứu lý luận tại Tạp chí Cộng sản trước khi đảm nhiệm các trọng trách Bí thư Thành ủy Hà Nội, Chủ tịch Quốc hội, Tổng Bí thư và Chủ tịch nước.

## 2. Dấu ấn Ngoại giao Cây tre và Xây dựng đất nước
Trong hơn một thập kỷ đứng đầu Đảng, ông để lại dấu ấn sâu đậm với công cuộc phòng chống tham nhũng "không có vùng cấm", giữ vững ổn định phát triển kinh tế và định hình trường phái đối ngoại "Cây tre Việt Nam" — gốc vững, thân chắc, cành uyển chuyển, nâng tầm vị thế quốc tế của Việt Nam đương đại.`,
    },
    {
      slug: "ly-cong-uan",
      entityType: "PERSON",
      eraSlug: "nha-ly",
      subCategory: "HOANG_DE",
      title: "Lý Thái Tổ (Lý Công Uẩn)",
      subtitle: "李太祖 • Hoàng đế khai sáng Vương triều Lý & Kinh đô Thăng Long (974 – 1028)",
      summary: "Vị hoàng đế sáng lập Nhà Lý năm 1009, người ban hành bản Chiếu dời đô bất hủ năm 1010 chuyển kinh đô từ Hoa Lư ra thành Đại La và đặt tên là Thăng Long — mở ra kỷ nguyên văn hiến Đại Việt.",
      displayDate: "974 – 1028",
      startYear: 974,
      endYear: 1028,
      thumbnailUrl: "/images/lyconguan.jpg",
      cardImageUrl: "/images/lyconguan.jpg",
      isHeroCard: true,
      heroOrder: 4,
      isFeatured: true,
      infobox: {
        ten_that: "Lý Công Uẩn",
        tuc_hieu: "Lý Thái Tổ",
        nien_hieu: "Thuận Thiên (1010 – 1028)",
        trieu_dai: "Nhà Lý (Khai triều)",
        nam_sinh: "8 tháng 3 năm 974 (Cổ Pháp, Từ Sơn, Bắc Ninh)",
        nam_mat: "31 tháng 3 năm 1028 (Thăng Long)",
        chuc_vu: "Hoàng đế Đại Cồ Việt",
        tac_pham: ["Thiên Đô Chiếu (Chiếu dời đô năm 1010)"],
      },
      sources: [
        "Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển II.",
      ],
      aliases: ["Lý Công Uẩn", "Lý Thái Tổ", "Chiếu dời đô"],
      contentMd: `## 1. Khai sáng Vương triều Nhà Lý (1009)
Lý Công Uẩn quê ở châu Cổ Pháp (Bắc Ninh), được thiền sư Vạn Hạnh nuôi dạy từ nhỏ, văn võ song toàn và giữ chức Điện tiền Chỉ huy sứ triều Tiền Lê. Cuối năm 1009, ông được triều thần tôn lên ngôi Hoàng đế, sáng lập [[Nhà Lý]] kéo dài hơn hai thế kỷ.

## 2. Chiếu dời đô và sự ra đời của Thăng Long (1010)
Nhận thấy Hoa Lư chật hẹp khó mở mang nghiệp lớn, mùa thu năm 1010, Lý Thái Tổ ban Chiếu dời đô dời kinh sư ra vùng đất trung tâm đồng bằng sông Hồng. Tương truyền khi thuyền rồng cập bến thành Đại La có rồng vàng bay lên, nhà vua bèn đổi tên kinh đô là Thăng Long (Hà Nội ngày nay).`,
    },
    {
      slug: "duong-van-nga",
      entityType: "PERSON",
      eraSlug: "ngo-dinh-tien-le",
      subCategory: "HOANG_DE",
      title: "Thái hậu Dương Vân Nga",
      subtitle: "楊雲娥 • Hoàng hậu hai triều Đinh – Tiền Lê • Người trao long bào vì đại cục (952 – 1000)",
      summary: "Vị thái hậu đặc biệt trong lịch sử Việt Nam, giữ vai trò quyết định khi trao áo long bào cho Thập đạo Tướng quân Lê Hoàn trước nguy cơ quân Tống xâm lược năm 980, đặt vận mệnh quốc gia lên trên lợi ích dòng tộc.",
      displayDate: "952 – 1000",
      startYear: 952,
      endYear: 1000,
      thumbnailUrl: "/images/duongvannga.jpg",
      cardImageUrl: "/images/duongvannga.jpg",
      isHeroCard: true,
      heroOrder: 3,
      isFeatured: true,
      infobox: {
        ten_that: "Dương Thị (Dương Vân Nga)",
        tuc_hieu: "Đại Thắng Minh Hoàng hậu • Bảo Khuông Hoàng Thái hậu",
        trieu_dai: "Nhà Đinh & Nhà Tiền Lê",
        nam_sinh: "Khoảng năm 952",
        nam_mat: "Năm 1000 (Kinh đô Hoa Lư)",
        chuc_vu: "Hoàng hậu, Hoàng Thái hậu nhiếp chính",
      },
      sources: [
        "Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển I.",
      ],
      aliases: ["Dương Vân Nga", "Hoàng hậu Dương Vân Nga"],
      contentMd: `## 1. Biến cố Hoa Lư năm 979 và họa Tống xâm lăng
Sau khi vua Đinh Tiên Hoàng và Nam Việt vương Đinh Liễn bị sát hại năm 979, Vệ vương Đinh Toàn lên ngôi khi mới 6 tuổi, Thái hậu Dương Vân Nga phải đứng ra nhiếp chính trong lúc đại quân nhà Tống áp sát biên giới chuẩn bị xâm lược Đại Cồ Việt.

## 2. Quyết định lịch sử trao áo long bào (980)
Thấu hiểu đất nước cần một vị thống soái dạn dày trận mạc để giữ nền độc lập mà [[Ngô Quyền]] và Đinh Tiên Hoàng dày công gây dựng, bà thuận theo ý nguyện của tướng sĩ, đích thân mang áo long bào khoác lên người Thập đạo Tướng quân Lê Hoàn, tạo tiền đề cho chiến thắng phá Tống bình Chiêm oanh liệt năm 981.`,
    },
    {
      slug: "quang-trung-nguyen-hue",
      entityType: "PERSON",
      eraSlug: "nha-tay-son",
      subCategory: "HOANG_DE",
      title: "Quang Trung (Nguyễn Huệ)",
      subtitle: "光中帝 • Bắc Bình Vương • Thiên tài quân sự bách chiến bách thắng (1753 – 1792)",
      summary: "Vị hoàng đế kiệt xuất của Nhà Tây Sơn, người chỉ huy chiến thắng Rạch Gầm – Xoài Mút (1785) và cuộc hành quân thần tốc đại phá 29 vạn quân Thanh mùa xuân Kỷ Dậu (1789).",
      displayDate: "1753 – 1792",
      startYear: 1753,
      endYear: 1792,
      thumbnailUrl: "/images/quangtrung.jpg",
      cardImageUrl: "/images/quangtrung.jpg",
      isHeroCard: true,
      heroOrder: 9,
      isFeatured: true,
      infobox: {
        ten_that: "Nguyễn Huệ (Hồ Thơm)",
        tuc_hieu: "Bắc Bình Vương • Thái Tổ Vũ Hoàng Đế",
        nien_hieu: "Quang Trung (1788 – 1792)",
        trieu_dai: "Nhà Tây Sơn",
        nam_sinh: "1753 (Tây Sơn, Bình Định)",
        nam_mat: "16 tháng 9 năm 1792 (Phú Xuân)",
        chien_cong_tieu_bieu: ["Rạch Gầm – Xoài Mút (1785)", "Ngọc Hồi – Đống Đa (Tết Kỷ Dậu 1789)"],
      },
      sources: [
        "Ngô Gia Văn Phái, Hoàng Lê Nhất Thống Chí — Hồi thứ 14.",
      ],
      aliases: ["Quang Trung", "Nguyễn Huệ", "Bắc Bình Vương"],
      contentMd: `## 1. Lên ngôi Hoàng đế tại núi Bân
Cuối năm 1788, trước việc 29 vạn quân Thanh theo lời cầu viện của Lê Chiêu Thống kéo vào chiếm đóng kinh thành Thăng Long, Bắc Bình Vương Nguyễn Huệ làm lễ lên ngôi Hoàng đế tại núi Bân (Phú Xuân), lấy niên hiệu Quang Trung rồi phát lệnh hành quân thần tốc ra Bắc.

## 2. Đại thắng mùa xuân Kỷ Dậu (1789)
Chỉ trong 5 ngày Tết Kỷ Dậu, đại quân Tây Sơn công phá liên tiếp các đồn Hà Hồi, Ngọc Hồi và Đống Đa, khiến tổng đốc Tôn Sĩ Nghị tháo chạy về phương Bắc, bảo vệ vững chắc nền độc lập của dân tộc.

## 3. Chính sách cải cách chữ Nôm và chiêu hiền đãi sĩ
Sau chiến thắng, vua Quang Trung trọng dụng danh sĩ Nguyễn Thiếp, ban Chiếu lập học, đưa chữ Nôm vào văn bản hành chính và mở rộng giao thương trước khi đột ngột băng hà năm 1792.`,
    },
    {
      slug: "ho-quy-ly",
      entityType: "PERSON",
      eraSlug: "nha-ho-thuoc-minh",
      subCategory: "HOANG_DE",
      title: "Hồ Quý Ly",
      subtitle: "胡季犛 • Nhà cải cách táo bạo • Hoàng đế khai sáng Nhà Hồ (1336 – 1407)",
      summary: "Nhà chính trị và cải cách lớn bậc nhất thời trung đại Việt Nam, người lập ra Nhà Hồ (1400), đặt quốc hiệu Đại Ngu, cho xây Thành nhà Hồ bằng đá khối, phát hành tiền giấy Thông Bảo Hội Sao và chấn chỉnh giáo dục chữ Nôm.",
      displayDate: "1336 – 1407",
      startYear: 1336,
      endYear: 1407,
      thumbnailUrl: "/images/hoquyly.jpg",
      cardImageUrl: "/images/hoquyly.jpg",
      isHeroCard: true,
      heroOrder: 6,
      isFeatured: true,
      infobox: {
        ten_that: "Hồ Quý Ly (Lê Quý Ly)",
        nien_hieu: "Thánh Nguyên (1400)",
        trieu_dai: "Cuối Nhà Trần → Nhà Hồ (Khai triều)",
        nam_sinh: "1336 (Đại Lại, Thanh Hóa)",
        nam_mat: "Khoảng năm 1407",
        chuc_vu: "Phụ chính Thái sư → Hoàng đế → Thái thượng hoàng Đại Ngu",
        tac_pham: ["Chính sách Hạn điền, Hạn nô", "Tiền giấy Thông Bảo Hội Sao (1396)", "Thành Tây Đô (Thành nhà Hồ)"],
      },
      sources: [
        "Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển VIII.",
      ],
      aliases: ["Lê Quý Ly", "Nhà Hồ", "Thành nhà Hồ"],
      contentMd: `## 1. Từ Phụ chính cuối Trần đến lập ra Nhà Hồ (1400)
Cuối thế kỷ XIV, khi [[Nhà Trần]] lâm vào khủng hoảng kinh tế – xã hội sâu sắc, Hồ Quý Ly nắm giữ quyền phụ chính và tiến hành hàng loạt cải cách mạnh mẽ. Năm 1400, ông lên ngôi Hoàng đế lập ra Nhà Hồ, đổi quốc hiệu là Đại Ngu và dời đô về Tây Đô (Thanh Hóa).

## 2. Những cải cách vượt thời đại
Hồ Quý Ly là người đầu tiên trong lịch sử Việt Nam phát hành tiền giấy (Thông Bảo Hội Sao năm 1396), thực thi phép Hạn điền – Hạn nô nhằm hạn chế tập trung ruộng đất quý tộc, dịch kinh sách sang chữ Nôm để phổ biến học thuật và xây dựng tòa thành đá Tây Đô — di sản văn hóa thế giới ngày nay.`,
    },
    {
      slug: "hoang-hoa-tham",
      entityType: "PERSON",
      eraSlug: "nha-nguyen",
      subCategory: "DANH_TUONG",
      title: "Hoàng Hoa Thám (Đề Thám)",
      subtitle: "黃花探 • Hùm Xám Yên Thế • Thủ lĩnh cuộc khởi nghĩa nông dân bền bỉ nhất chống Pháp (1858 – 1913)",
      summary: "Lãnh tụ kiệt xuất của phong trào khởi nghĩa Yên Thế (1884–1913), gần 30 năm chỉ huy nghĩa quân chiến đấu du kích kiên cường trên vùng rừng núi Bắc Giang khiến thực dân Pháp nhiều lần phải giảng hòa.",
      displayDate: "1858 – 1913",
      startYear: 1858,
      endYear: 1913,
      thumbnailUrl: "/images/background1.jpg",
      cardImageUrl: "/images/background1.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: false,
      infobox: {
        ten_that: "Trương Văn Nghĩa (Đoàn Văn Nghĩa)",
        tuc_hieu: "Đề Thám • Hùm Xám Yên Thế",
        trieu_dai: "Thời kỳ Nhà Nguyễn & Kháng chiến chống Pháp",
        nam_sinh: "1858 (Tiên Lữ, Hưng Yên)",
        nam_mat: "10 tháng 2 năm 1913 (Yên Thế, Bắc Giang)",
        chuc_vu: "Thủ lĩnh tối cao Nghĩa quân Yên Thế",
      },
      sources: [
        "Viện Sử học, Khởi nghĩa Yên Thế (1884 – 1913).",
      ],
      aliases: ["Đề Thám", "Hùm Xám Yên Thế", "Khởi nghĩa Yên Thế"],
      contentMd: `## 1. Gần 30 năm giữ vững căn cứ Yên Thế
Trong những năm cuối thế kỷ XIX đầu thế kỷ XX dưới thời Pháp thuộc, Hoàng Hoa Thám (Đề Thám) đã kế thừa ngọn cờ của Đề Nắm, biến vùng rừng núi Yên Thế (Bắc Giang) thành căn cứ kháng chiến bất khả xâm phạm suốt gần 30 năm.

## 2. Nghệ thuật chiến tranh du kích và hào khí bất khuất
Với tài chỉ huy linh hoạt, xây dựng hệ thống đồn lũy Phồn Xương kiên cố và kết hợp chiến thuật phục kích hiểm hóc, nghĩa quân Đề Thám hai lần buộc thực dân Pháp phải ký hòa ước nhượng bộ, trở thành biểu tượng rực rỡ cho tinh thần yêu nước của nông dân Việt Nam trước khi bước sang thời kỳ hiện đại.`,
    },
    {
      slug: "ly-thuong-kiet",
      entityType: "PERSON",
      eraSlug: "nha-ly",
      subCategory: "DANH_TUONG",
      title: "Lý Thường Kiệt",
      subtitle: "李常傑 • Thái úy Việt Quốc Công (1019 – 1105)",
      summary: "Danh tướng kiệt xuất triều Nhà Lý, người thực hiện chiến lược 'Tiên phát chế nhân' và xây dựng phòng tuyến sông Như Nguyệt đánh bại đại quân Tống xâm lược năm 1077.",
      displayDate: "1019 – 1105",
      startYear: 1019,
      endYear: 1105,
      thumbnailUrl: "/images/lyconguan.jpg",
      cardImageUrl: "/images/lyconguan.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        ten_that: "Ngô Tuấn",
        tuc_hieu: "Việt Quốc Công",
        trieu_dai: "Nhà Lý (Lý Thái Tông, Lý Thánh Tông, Lý Nhân Tông)",
        nam_sinh: "1019 (Phường Thái Hòa, Thăng Long)",
        nam_mat: "Tháng 6 năm 1105",
        chuc_vu: "Thái phó, Phụ quốc Thượng tướng quân, Thái úy",
        chien_cong_tieu_bieu: ["Chiến dịch Ung - Khâm - Liêm (1075)", "Đại thắng Phòng tuyến sông Như Nguyệt (1077)"],
        tac_pham: ["Nam Quốc Sơn Hà (tương truyền)"],
      },
      sources: [
        "Hoàng Xuân Hãn (1949), Lý Thường Kiệt — Lịch sử ngoại giao và tông giáo triều Lý.",
        "Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển III.",
      ],
      aliases: ["Ngô Tuấn", "Thái úy Lý Thường Kiệt", "Việt Quốc Công"],
      contentMd: `## 1. Xuất thân tại kinh thành Thăng Long
Lý Thường Kiệt vốn họ Ngô tên Tuấn, người phường Thái Hòa thuộc kinh thành Thăng Long dưới triều [[Nhà Lý]]. Từ nhỏ ông nổi tiếng thông tuệ binh thư, giỏi cưỡi ngựa bắn cung, được ban quốc tính họ Lý.

## 2. Chiến lược Tiên phát chế nhân (1075)
Trước việc nhà Tống tích trữ lương thảo ở Ung Châu chuẩn bị nam chinh, Lý Thường Kiệt chủ trương "Ngồi yên đợi giặc không bằng đem quân đánh trước để bẻ gãy mũi nhọn của giặc", thống lĩnh 10 vạn thủy bộ quân phá tan căn cứ hậu cần Ung – Khâm – Liêm.

## 3. Phòng tuyến Như Nguyệt và Nam Quốc Sơn Hà
Mùa xuân năm 1077, trước 30 vạn quân Tống do Quách Quỳ chỉ huy, ông lập [[Phòng tuyến sông Như Nguyệt (1077)]] vững chắc. Đêm đêm từ đền Trương Hống, Trươngát vang lên bài thơ thần Nam Quốc Sơn Hà khẳng định chủ quyền độc lập, trước khi đại quân Lý phản công buộc nhà Tống giảng hòa rút quân.`,
    },
    {
      slug: "le-loi",
      entityType: "PERSON",
      eraSlug: "nha-le-so",
      subCategory: "HOANG_DE",
      title: "Lê Lợi (Lê Thái Tổ)",
      subtitle: "黎利 • Bình Định Vương • Khai quốc Hoàng đế Nhà Hậu Lê (1385 – 1433)",
      summary: "Anh hùng giải phóng dân tộc, lãnh tụ tối cao của cuộc khởi nghĩa Lam Sơn (1418–1427) đánh đuổi quân Minh đô hộ, khôi phục nền độc lập Đại Việt và sáng lập vương triều Nhà Hậu Lê.",
      displayDate: "1385 – 1433",
      startYear: 1385,
      endYear: 1433,
      thumbnailUrl: "/images/leloi.jpg",
      cardImageUrl: "/images/leloi.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        ten_that: "Lê Lợi",
        tuc_hieu: "Bình Định Vương • Lê Thái Tổ",
        nien_hieu: "Thuận Thiên (1428 – 1433)",
        trieu_dai: "Nhà Hậu Lê (Khai triều)",
        nam_sinh: "10 tháng 9 năm 1385",
        nam_mat: "5 tháng 9 năm 1433",
        que_quan: "Lam Sơn, Thọ Xuân, Thanh Hóa",
        chuc_vu: "Hoàng đế Đại Việt",
        chien_cong_tieu_bieu: ["Hội thề Lũng Nhai (1416)", "Trận Tốt Động - Chúc Động (1426)", "Chiến dịch Chi Lăng - Xương Giang (1427)"],
      },
      sources: [
        "Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư — Bản Kỷ Thực Lục Quyển X.",
        "Nguyễn Trãi, Lam Sơn Thực Lục.",
      ],
      aliases: ["Lê Lợi", "Lê Thái Tổ", "Bình Định Vương"],
      contentMd: `## 1. Hào trưởng Lam Sơn và Hội thề Lũng Nhai
Sinh ra tại vùng đất Lam Sơn (Thanh Hóa) trong bối cảnh quân Minh đô hộ tàn bạo, Lê Lợi nuôi chí lớn chiêu tập hào kiệt bốn phương. Năm 1416, ông cùng 18 người tâm phúc lập Hội thề Lũng Nhai nguyện sống chết giải phóng non sông.

## 2. Mười năm kháng chiến thắng lợi
Mùa xuân năm Mậu Tuất (1418), ông dựng cờ khởi nghĩa xưng là Bình Định Vương. Trải qua những năm tháng gian khổ ở núi Chí Linh, nghĩa quân chuyển hướng tiến vào Nghệ An rồi bắc tiến đại phá vương thông, tiêu diệt viện binh Liễu Thăng trong [[Khởi nghĩa Lam Sơn & Bình Ngô Đại Cáo]].

## 3. Sáng lập Nhà Hậu Lê và truyền thuyết Hồ Hoàn Kiếm
Tháng 4 năm 1428, Lê Lợi lên ngôi Hoàng đế mở đầu [[Nhà Hậu Lê]], đặt niên hiệu Thuận Thiên, khôi phục quốc hiệu Đại Việt. Sự nghiệp của ông còn đi vào tâm thức dân gian qua huyền tích trả gươm thần Thuận Thiên cho Rùa vàng trên hồ Lục Thủy (nay là Hồ Hoàn Kiếm).`,
    },
    {
      slug: "le-thanh-tong",
      entityType: "PERSON",
      eraSlug: "nha-le-so",
      subCategory: "HOANG_DE",
      title: "Lê Thánh Tông",
      subtitle: "黎聖宗 • Hồng Đức Hoàng Đế • Đỉnh cao văn trị võ công Đại Việt (1442 – 1497)",
      summary: "Vị hoàng đế thứ năm của Nhà Hậu Lê, trị vì 38 năm (1460–1497), đưa Đại Việt đạt tới thời kỳ cực thịnh toàn diện về hành chính, luật pháp (Bộ luật Hồng Đức), giáo dục, văn học (Hội Tao Đàn) và lãnh thổ.",
      displayDate: "1442 – 1497",
      startYear: 1442,
      endYear: 1497,
      thumbnailUrl: "/images/lethanhtong.jpg",
      cardImageUrl: "/images/lethanhtong.jpg",
      isHeroCard: true,
      heroOrder: 7,
      isFeatured: true,
      infobox: {
        ten_that: "Lê Tư Thành (Lê Hạo)",
        tuc_hieu: "Thánh Tông Thuần Hoàng Đế",
        nien_hieu: "Quang Thuận (1460–1469), Hồng Đức (1470–1497)",
        trieu_dai: "Nhà Hậu Lê",
        nam_sinh: "25 tháng 8 năm 1442",
        nam_mat: "3 tháng 3 năm 1497",
        than_phu: "Lê Thái Tông (cháu nội vua Lê Lợi)",
        chuc_vu: "Hoàng đế Đại Việt, Nguyên súy Hội Tao Đàn",
        tac_pham: ["Quốc Triều Hình Luật (Luật Hồng Đức)", "Hồng Đức Quốc Âm Thi Tập", "Bản đồ Hồng Đức (1490)"],
      },
      sources: [
        "Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư — Bản Kỷ Thực Lục Quyển XII & XIII.",
        "Viện Sử học, Quốc Triều Hình Luật.",
      ],
      aliases: ["Lê Tư Thành", "Vua Lê Thánh Tông", "Hồng Đức"],
      contentMd: `## 1. Lên ngôi và cải cách bộ máy nhà nước
Lê Thánh Tông tên húy là Lê Tư Thành, cháu nội của vua khai quốc [[Lê Lợi]]. Lên ngôi năm 1460 khi mới 18 tuổi trong bối cảnh triều chính rối ren, ông nhanh chóng cải tổ triều đình theo mô hình Lục bộ có Lục khoa giám sát chéo, chia cả nước thành 13 đạo thừa tuyên và cho vẽ Tập bản đồ Hồng Đức (1490).

## 2. Bộ luật Hồng Đức và hưng thịnh giáo dục
Nhà vua cho ban hành Quốc Triều Hình Luật (thường gọi là Bộ luật Hồng Đức) gồm 722 điều với nhiều tư tưởng tiến bộ bảo vệ chủ quyền quốc gia và quyền lợi phụ nữ. Dưới thời ông, [[Nhà Hậu Lê]] tổ chức đều đặn các kỳ thi Hội 3 năm một lần và dựng bia Tiến sĩ tại Văn Miếu Quốc Tử Giám từ năm 1484.

## 3. Hội Tao Đàn và di sản văn hóa
Không chỉ là nhà chính trị và quân sự tài ba, Lê Thánh Tông còn sáng lập Hội Tao Đàn Nhị thập bát tú, khuyến khích sáng tác bằng cả chữ Hán lẫn chữ Nôm, đồng thời giao Ngô Sĩ Liên biên soạn hoàn chỉnh bộ Đại Việt Sử Ký Toàn Thư (1479).`,
    },
    {
      slug: "mac-dang-dung",
      entityType: "PERSON",
      eraSlug: "thoi-ky-phan-tranh",
      subCategory: "HOANG_DE",
      title: "Mạc Đăng Dung",
      subtitle: "莫登庸 • Mạc Thái Tổ • Võ trạng nguyên sáng lập Vương triều Mạc (1483 – 1541)",
      summary: "Xuất thân từ ngư dân làng Cổ Trai thi đỗ Đô lực sĩ (Võ trạng nguyên), Mạc Đăng Dung dẹp yên loạn các phe phái cuối thời Lê Sơ và sáng lập Nhà Mạc năm 1527 với chính sách kinh tế thương mại cởi mở.",
      displayDate: "1483 – 1541",
      startYear: 1483,
      endYear: 1541,
      thumbnailUrl: "/images/macdangdung.jpg",
      cardImageUrl: "/images/macdangdung.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: false,
      infobox: {
        ten_that: "Mạc Đăng Dung",
        tuc_hieu: "Mạc Thái Tổ • An Hưng Vương",
        nien_hieu: "Minh Đức (1527 – 1529)",
        trieu_dai: "Nhà Hậu Lê → Nhà Mạc (Khai triều)",
        nam_sinh: "22 tháng 12 năm 1483",
        nam_mat: "11 tháng 9 năm 1541",
        que_quan: "Làng Cổ Trai, Nghi Dương (Kiến Thụy, Hải Phòng)",
        chuc_vu: "Thái sư Nhân Quốc Công → Hoàng đế → Thái thượng hoàng",
      },
      sources: [
        "Lê Quý Đôn (1759), Đại Việt Thông Sử — Nghịch Thần Truyện.",
        "Viện Sử học, Vương triều Mạc (1527 – 1592).",
      ],
      aliases: ["Mạc Thái Tổ", "Nhà Mạc"],
      contentMd: `## 1. Từ ngư dân Cổ Trai đến Võ trạng nguyên
Mạc Đăng Dung là cháu 7 đời của Lưỡng quốc Trạng nguyên Mạc Đĩnh Chi thời [[Nhà Trần]], thuở trẻ làm nghề đánh cá tại vùng ven biển Nghi Dương (Hải Phòng). Nhờ sức vóc phi thường, ông thi đỗ Đô lực sĩ dưới triều Lê Uy Mục và thăng tiến nhanh chóng trong cấm quân.

## 2. Sáng lập Nhà Mạc năm 1527
Đầu thế kỷ XVI, triều đình [[Nhà Hậu Lê]] suy vi trầm trọng với các cuộc nổi dậy và tranh chấp quyền thần. Năm 1527, sau khi nắm trọn binh quyền và ổn định kinh sư, Mạc Đăng Dung nhận chiếu nhường ngôi từ Lê Cung Hoàng, lập ra Nhà Mạc, đặt niên hiệu Minh Đức.

## 3. Chính sách kinh tế và giáo dục thời Mạc
Trong thời gian trị vì và làm Thái thượng hoàng tại Dương Kinh, Mạc Đăng Dung chú trọng mở mang thủ công nghiệp (đặc biệt là gốm Chu Đậu xuất khẩu), khuyến khích thương mại và duy trì đều đặn các khoa thi Nho học tuyển chọn nhân tài như Trạng Trình Nguyễn Bỉnh Khiêm.`,
    },
    {
      slug: "nguyen-du",
      entityType: "PERSON",
      eraSlug: "thoi-ky-phan-tranh",
      subCategory: "VAN_THAN",
      title: "Nguyễn Du",
      subtitle: "阮攸 • Tố Như • Thanh Hiên • Đại Thi Hào Dân Tộc (1766 – 1820)",
      summary: "Đại thi hào dân tộc Việt Nam, Danh nhân Văn hóa Thế giới, tác giả kiệt tác Truyện Kiều (Đoạn Trường Tân Thanh) đưa ngôn ngữ văn học chữ Nôm tiếng Việt đạt tới đỉnh cao nghệ thuật cổ điển.",
      displayDate: "1766 – 1820",
      startYear: 1766,
      endYear: 1820,
      thumbnailUrl: "/images/nguyendu.jpg",
      cardImageUrl: "/images/nguyendu.jpg",
      isHeroCard: true,
      heroOrder: 8,
      isFeatured: true,
      infobox: {
        ten_that: "Nguyễn Du",
        tuc_hieu: "Tự Tố Như • Hiệu Thanh Hiên, Nam Hải Điếu Đồ",
        trieu_dai: "Cuối Hậu Lê – Tây Sơn – Đầu Nhà Nguyễn",
        nam_sinh: "3 tháng 1 năm 1766 (Thăng Long)",
        nam_mat: "16 tháng 9 năm 1820 (Phú Xuân, Huế)",
        que_quan: "Tiên Điền, Nghi Xuân, Hà Tĩnh",
        than_phu: "Xuân Quận công Nguyễn Nghiễm (Tể tướng triều Lê)",
        chuc_vu: "Hữu Tham tri Bộ Lễ, Chánh sứ sang nhà Thanh",
        tac_pham: ["Đoạn Trường Tân Thanh (Truyện Kiều)", "Văn Tế Thập Loại Chúng Sinh", "Thanh Hiên Thi Tập", "Bắc Hành Tạp Lục"],
      },
      sources: [
        "Quốc Sử Quán Triều Nguyễn, Đại Nam Chính Biên Liệt Truyện.",
        "Đào Duy Anh, Khảo luận về Truyện Thúy Kiều.",
      ],
      aliases: ["Tố Như", "Thanh Hiên", "Đại thi hào Nguyễn Du", "Truyện Kiều"],
      contentMd: `## 1. Dòng dõi danh gia và biến cố thời cuộc
Nguyễn Du sinh tại phường Bích Câu (Thăng Long) trong đại gia tộc khoa bảng họ Nguyễn Tiên Điền, cha là Tể tướng Nguyễn Nghiễm thời [[Nhà Hậu Lê]]. Sống qua giai đoạn bão táp lịch sử từ Lê – Trịnh sụp đổ, phong trào Tây Sơn đến khi [[Gia Long]] thống nhất đất nước, mười năm gió bụi đã hun đúc nên tấm lòng nhân đạo sâu sắc của ông.

## 2. Sự nghiệp quan trường đầu triều Nguyễn
Từ năm 1802, Nguyễn Du ra làm quan dưới triều vua [[Gia Long]], từng giữ chức Cai bạ Quảng Bình, Cần chánh điện Học sĩ và làm Chánh sứ đi sứ nhà Thanh năm 1813. Năm 1820, khi vừa được vua Minh Mạng cử đi sứ lần hai thì ông lâm bệnh mất tại kinh đô Phú Xuân.

## 3. Đỉnh cao Truyện Kiều và chủ nghĩa nhân đạo
Kiệt tác Đoạn Trường Tân Thanh (Truyện Kiều) gồm 3.254 câu lục bát chữ Nôm cùng Văn Tế Thập Loại Chúng Sinh đã đưa tiếng Việt văn chương lên tầm kiệt tác nhân loại. Năm 1965 và 2013, UNESCO đã vinh danh Nguyễn Du là Danh nhân Văn hóa Thế giới.`,
    },
    {
      slug: "gia-long",
      entityType: "PERSON",
      eraSlug: "nha-nguyen",
      subCategory: "HOANG_DE",
      title: "Vua Gia Long (Nguyễn Ánh)",
      subtitle: "嘉隆帝 • Nguyễn Thế Tổ • Hoàng đế sáng lập Vương triều Nguyễn (1762 – 1820)",
      summary: "Vị hoàng đế khai sáng Nhà Nguyễn năm 1802, chính thức định danh quốc hiệu Việt Nam năm 1804, quy hoạch kinh thành Huế, biên soạn Hoàng Việt Luật Lệ và xác lập cương vực thống nhất từ Bắc chí Nam.",
      displayDate: "1762 – 1820",
      startYear: 1762,
      endYear: 1820,
      thumbnailUrl: "/images/gialong.jpg",
      cardImageUrl: "/images/gialong.jpg",
      isHeroCard: true,
      heroOrder: 10,
      isFeatured: true,
      infobox: {
        ten_that: "Nguyễn Phúc Ánh",
        tuc_hieu: "Thế Tổ Cao Hoàng Đế",
        nien_hieu: "Gia Long (1802 – 1820)",
        trieu_dai: "Nhà Nguyễn (Khai triều)",
        nam_sinh: "8 tháng 2 năm 1762 (Phú Xuân)",
        nam_mat: "3 tháng 2 năm 1820",
        than_phu: "Nguyễn Phúc Luân",
        chuc_vu: "Hoàng đế Việt Nam",
        tac_pham: ["Hoàng Việt Luật Lệ (Luật Gia Long)", "Định quốc hiệu Việt Nam (1804)"],
      },
      sources: [
        "Quốc Sử Quán Triều Nguyễn, Đại Nam Thực Lục — Chính Biên Đệ Nhất Kỷ.",
      ],
      aliases: ["Gia Long", "Nguyễn Ánh", "Nguyễn Phúc Ánh", "Nguyễn Thế Tổ"],
      contentMd: `## 1. Hành trình khôi phục cơ nghiệp họ Nguyễn
Nguyễn Phúc Ánh sinh tại kinh đô Phú Xuân, là hậu duệ các chúa Nguyễn Đàng Trong. Sau biến cố năm 1777 khi quân Tây Sơn tiến đánh Gia Định, ông trải qua suốt 25 năm bôn ba xây dựng lại lực lượng tại Nam Bộ, củng cố thủy quân và thành Gia Định.

## 2. Lập nên Vương triều Nguyễn và quốc hiệu Việt Nam
Tháng 5 năm Nhâm Tuất (1802), Nguyễn Ánh lên ngôi Hoàng đế tại Phú Xuân, đặt niên hiệu Gia Long (kết hợp hai chữ Gia Định và Thăng Long để biểu trưng cho sự thống nhất Bắc – Nam). Năm 1804, quốc hiệu Việt Nam chính thức được xác lập.

## 3. Kiến thiết đất nước và bảo vệ chủ quyền biển đảo
Dưới thời Gia Long, triều đình cho xây dựng Kinh thành Huế, đắp đường thiên lý xuyên Việt, ban hành Hoàng Việt Luật Lệ và năm 1816 chính thức cử thủy quân cùng đội Hoàng Sa ra cắm cờ, đo đạc thủy trình khẳng định chủ quyền tại quần đảo Hoàng Sa. Nhiều danh sĩ thời Lê cũ như [[Nguyễn Du]] cũng được trọng dụng trong triều.`,
    },
    {
      slug: "tran-hung-dao",
      entityType: "PERSON",
      eraSlug: "nha-tran",
      subCategory: "DANH_TUONG",
      title: "Trần Hưng Đạo",
      subtitle: "陳興道 • Quốc công Tiết chế Hưng Đạo Đại Vương (1228 – 1300)",
      summary: "Nhà quân sự thiên tài thời Nhà Trần, Quốc công Tiết chế thống lĩnh quân dân Đại Việt đánh bại hai cuộc xâm lược quy mô lớn của đế quốc Nguyên Mông (1285, 1288), tác giả Hịch Tướng Sĩ và Binh Thư Yếu Lược.",
      displayDate: "1228 – 1300",
      startYear: 1228,
      endYear: 1300,
      thumbnailUrl: "/images/tranhungdao.jpg",
      cardImageUrl: "/images/tranhungdao.jpg",
      isHeroCard: true,
      heroOrder: 5,
      isFeatured: true,
      infobox: {
        ten_that: "Trần Quốc Tuấn",
        tuc_hieu: "Hưng Đạo Đại Vương",
        trieu_dai: "Nhà Trần",
        nam_sinh: "~1228 (ước tính)",
        nam_mat: "20 tháng 8 âm lịch năm 1300 (Vạn Kiếp)",
        que_quan: "Tức Mặc, Mỹ Lộc, Nam Định",
        than_phu: "An Sinh Vương Trần Liễu",
        chuc_vu: "Quốc công Tiết chế (Tổng chỉ huy quân đội)",
        chien_cong_tieu_bieu: ["Giải phóng Thăng Long (1285)", "Đại thắng Bạch Đằng (1288)"],
        tac_pham: ["Hịch Tướng Sĩ", "Binh Thư Yếu Lược", "Vạn Kiếp Tông Bí Truyền Thư"],
      },
      sources: [
        "Ngô Sĩ Liên (1697), Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển V & Quyển VI.",
        "Quốc Sử Quán Triều Nguyễn, Khâm Định Việt Sử Thông Giám Cương Mục — Chính biên Quyển VII.",
      ],
      aliases: ["Trần Quốc Tuấn", "Hưng Đạo Vương", "Hưng Đạo Đại Vương", "Đức Thánh Trần"],
      contentMd: `## 1. Thân thế và tấm lòng vì đại cục Đông A
Trần Hưng Đạo tên thật là Trần Quốc Tuấn, con trai của An Sinh Vương Trần Liễu và là cháu gọi vua Trần Thái Tông của [[Nhà Trần]] bằng chú ruột. Vượt lên hiềm khích riêng của cha, ông chủ động xóa bỏ bất hòa với thái sư Trần Quang Khải, xây dựng khối đoàn kết sắt đá trong hoàng tộc trước họa xâm lăng.

## 2. Quốc công Tiết chế và đại thắng Bạch Đằng (1288)
Năm 1285, được vua Trần Nhân Tông phong làm Quốc công Tiết chế thống lĩnh chư quân, ông viết Hịch Tướng Sĩ khơi dậy ý chí quyết chiến và giành thắng lợi ở Chương Dương, Hàm Tử, Tây Kết. Mùa xuân năm 1288, kế thừa nghệ thuật lợi dụng thủy triều của [[Ngô Quyền]], Hưng Đạo Vương bày trận cọc ngầm tiêu diệt toàn bộ thủy quân Ô Mã Nhi trong [[Trận Bạch Đằng (1288)]].

## 3. Tư tưởng Khoan thư sức dân
Trước lúc lâm chung năm 1300 tại Vạn Kiếp, khi vua Trần Anh Tông hỏi kế giữ nước, ông để lại di huấn bất hủ: "Khoan thư sức dân để làm kế sâu rễ bền gốc, đó là thượng sách giữ nước vậy." Nhân dân Đại Việt tôn kính lập đền thờ ông là Đức Thánh Trần tại Kiếp Bạc.`,
    },
    {
      slug: "ngo-quyen",
      entityType: "PERSON",
      eraSlug: "ngo-dinh-tien-le",
      subCategory: "HOANG_DE",
      title: "Ngô Quyền",
      subtitle: "吳權 • Tiền Ngô Vương • Vị Tổ Trung Hưng Dân Tộc (898 – 944)",
      summary: "Anh hùng dân tộc đánh bại quân Nam Hán trong trận Bạch Đằng lịch sử mùa đông năm 938, chấm dứt hơn 1.000 năm Bắc thuộc, xưng Vương đóng đô tại Cổ Loa mở ra kỷ nguyên độc lập tự chủ.",
      displayDate: "898 – 944",
      startYear: 898,
      endYear: 944,
      thumbnailUrl: "/images/background1.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        ten_that: "Ngô Quyền",
        tuc_hieu: "Tiền Ngô Vương",
        trieu_dai: "Nhà Ngô (Khai triều)",
        nam_sinh: "17 tháng 4 năm 898",
        nam_mat: "14 tháng 2 năm 944",
        que_quan: "Đường Lâm (Sơn Tây, Hà Nội)",
        than_phu: "Ngô Mân",
        chuc_vu: "Quốc vương (939 – 944)",
        chien_cong_tieu_bieu: ["Trừ kiều Công Tiễn", "Đại thắng Bạch Đằng năm 938"],
      },
      sources: [
        "Lê Văn Hưu & Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư — Ngoại Kỷ Quyển V.",
      ],
      aliases: ["Tiền Ngô Vương", "Nhà Ngô"],
      contentMd: `## 1. Hào kiệt đất Đường Lâm
Ngô Quyền quê ở châu Đường Lâm, là con rể và danh tướng tin cậy của Tiết độ sứ Dương Đình Nghệ. Năm 937, khi Kiều Công Tiễn sát hại Dương Đình Nghệ rồi cầu cứu nhà Nam Hán, Ngô Quyền lập tức kéo quân từ Ái Châu ra trừ nội phản và chuẩn bị nghênh chiến ngoại xâm.

## 2. Chiến thắng Bạch Đằng mùa đông năm 938
Nắm rõ thủy quân Nam Hán do thái tử Lưu Hoằng Tháo chỉ huy sẽ tiến vào theo đường sông Bạch Đằng, Ngô Quyền cho đóng hàng ngàn cọc gỗ vạt nhọn bịt sắt ngầm dưới cửa biển, làm nên [[Chiến thắng Bạch Đằng (938)]] chấn động, chém chết Hoằng Tháo và đập tan ý đồ xâm lược của phương Bắc.

## 3. Xưng Vương tại kinh đô Cổ Loa
Mùa xuân năm 939, Ngô Quyền bỏ chức Tiết độ sứ của phương Bắc, chính thức xưng Vương, định đô ở Cổ Loa (kinh đô cũ thời Âu Lạc), đặt trăm quan, chế định triều nghi, mở đầu thời kỳ độc lập tự chủ lâu dài cho dân tộc.`,
    },

    // --- SỰ KIỆN & TRẬN ĐÁNH (EVENT) ---
    {
      slug: "chien-thang-bach-dang-938",
      entityType: "EVENT",
      eraSlug: "ngo-dinh-tien-le",
      subCategory: "QUAN_SU",
      title: "Chiến thắng Bạch Đằng (938)",
      subtitle: "Bước ngoặt vĩ đại chấm dứt hơn 1.000 năm Bắc thuộc",
      summary: "Trận thủy chiến quyết định mùa đông năm 938 trên cửa biển Bạch Đằng do Ngô Quyền chỉ huy, dùng trận địa cọc gỗ bịt sắt lợi dụng thủy triều đánh tan đoàn chiến thuyền Nam Hán.",
      displayDate: "Mùa đông năm 938",
      startYear: 938,
      endYear: 938,
      eventMonth: 12,
      eventDay: 9,
      thumbnailUrl: "/images/background1.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        thoi_gian: "Tháng 11 – 12 năm Mậu Tuất (938)",
        dia_diem: "Cửa sông Bạch Đằng (Quảng Ninh – Hải Phòng)",
        chi_huy_dai_viet: ["Ngô Quyền"],
        chi_huy_doi_phuong: ["Lưu Hoằng Tháo (tử trận)", "Lưu Cung"],
        ket_qua: "Quân Việt đại thắng, nhà Nam Hán từ bỏ hoàn toàn mộng xâm lược",
      },
      sources: [
        "Đại Việt Sử Ký Toàn Thư — Ngoại Kỷ Quyển V.",
      ],
      aliases: ["Trận Bạch Đằng 938", "Bạch Đằng 938"],
      contentMd: `## 1. Bối cảnh trước trận đánh
Lợi dụng việc Kiều Công Tiễn cầu viện, vua Nam Hán Lưu Cung phong con trai là Vạn Vương Lưu Hoằng Tháo thống lĩnh thủy quân vượt biển tiến vào nước ta, bản thân Lưu Cung đóng quân ở Hải Môn làm tiếp ứng. [[Ngô Quyền]] đã nhanh chóng hạ thành Đại La, giết Kiều Công Tiễn và hội quân bàn kế phá giặc.

## 2. Trận địa cọc ngầm và diễn biến
Ngô Quyền nhận định thuyền Nam Hán lớn nhưng phụ thuộc con nước thủy triều. Ông huy động quân dân vạt nhọn cọc gỗ lớn, bịt sắt đầu cọc đóng ngầm ở cửa biển Bạch Đằng. Khi triều lên, thuyền nhẹ của ta ra khiêu chiến rồi giả thua nhử Hoằng Tháo vượt qua bãi cọc; ngay khi nước triều rút mạnh, đại quân ta tổng phản công khiến thuyền giặc va vào cọc vỡ đắm quá nửa, Lưu Hoằng Tháo tử trận.

## 3. Ý nghĩa lịch sử
Thắng lợi Bạch Đằng năm 938 đã khép lại đêm trường hơn một thiên niên kỷ Bắc thuộc, mở đường cho các triều đại độc lập [[Nhà Lý]], [[Nhà Trần]] và [[Nhà Hậu Lê]] phát triển rực rỡ về sau.`,
    },
    {
      slug: "phong-tuyen-song-nhu-nguyet-1077",
      entityType: "EVENT",
      eraSlug: "nha-ly",
      subCategory: "QUAN_SU",
      title: "Phòng tuyến sông Như Nguyệt (1077)",
      subtitle: "Bức tường thành tre đất chặn đứng 30 vạn quân Tống & Bản tuyên ngôn Nam Quốc Sơn Hà",
      summary: "Chiến dịch phòng ngự – phản công chiến lược mùa xuân năm 1077 của quân dân Nhà Lý dưới quyền Thái úy Lý Thường Kiệt dọc bờ nam sông Cầu, buộc đại quân Tống phải chấp nhận giảng hòa rút về nước.",
      displayDate: "Mùa xuân năm 1077",
      startYear: 1077,
      endYear: 1077,
      thumbnailUrl: "/images/lyconguan.jpg",
      isFeatured: true,
      infobox: {
        thoi_gian: "Tháng 1 – Tháng 3 năm 1077",
        dia_diem: "Sông Như Nguyệt (Sông Cầu, Bắc Ninh)",
        thuoc_cuoc_chien: "Kháng chiến chống Tống thời Lý (1075–1077)",
        chi_huy_dai_viet: ["Lý Thường Kiệt"],
        chi_huy_doi_phuong: ["Quách Quỳ", "Triệu Tiết"],
        ket_qua: "Đại Việt giữ vững Thăng Long, quân Tống tổn thất quá nửa phải rút lui",
      },
      sources: [
        "Hoàng Xuân Hãn, Lý Thường Kiệt.",
        "Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển III.",
      ],
      aliases: ["Phòng tuyến Như Nguyệt", "Trận Như Nguyệt", "Sông Như Nguyệt"],
      contentMd: `## 1. Xây dựng phòng tuyến bờ nam sông Cầu
Sau khi quân Tống vượt ải biên giới tiến xuống phía bắc Thăng Long, Thái úy [[Lý Thường Kiệt]] chọn khúc sông Như Nguyệt làm chiến tuyến quyết định. Quân dân [[Nhà Lý]] đắp lũy đất cao kết hợp hàng rào tre dày đặc nhiều tầng chạy dài hàng chục dặm, có thủy quân cơ động ứng cứu.

## 2. Đánh bại hai đợt vượt sông và trận tập kích ban đêm
Hai lần quân tiên phong nhà Tống bắc cầu phao và đóng bè vượt sông đều bị quân Lý tiêu diệt gọn. Khi quân Tống mệt mỏi và thiếu lương, đêm cuối xuân năm 1077, Lý Thường Kiệt xua đại quân vượt sông tập kích thẳng vào doanh trại Quách Quỳ, Triệu Tiết, sau đó chủ động "dùng biện sĩ bàn hòa" để giữ thể diện cho nhà Tống rút quân êm thấm.`,
    },
    {
      slug: "tran-bach-dang-1288",
      entityType: "EVENT",
      eraSlug: "nha-tran",
      subCategory: "QUAN_SU",
      title: "Trận Bạch Đằng (1288)",
      subtitle: "Đỉnh cao nghệ thuật thủy chiến thời Trần đánh gục mộng bành trướng Nguyên Mông",
      summary: "Trận quyết chiến chiến lược ngày 9/4/1288 trên sông Bạch Đằng do Quốc công Tiết chế Trần Hưng Đạo trực tiếp chỉ huy, bắt sống Ô Mã Nhi và Phàn Tiếp, thu hơn 400 chiến thuyền Nguyên Mông.",
      displayDate: "09 tháng 4 năm 1288",
      startYear: 1288,
      endYear: 1288,
      eventMonth: 4,
      eventDay: 9,
      thumbnailUrl: "/images/tranhungdao.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        thoi_gian: "Ngày 9 tháng 4 năm 1288 (Tháng 3 năm Mậu Tý)",
        dia_diem: "Sông Bạch Đằng (Quảng Ninh – Hải Phòng)",
        thuoc_cuoc_chien: "Kháng chiến chống Nguyên Mông lần thứ 3",
        chi_huy_dai_viet: ["Trần Thánh Tông", "Trần Nhân Tông", "Trần Hưng Đạo"],
        chi_huy_doi_phuong: ["Ô Mã Nhi (bị bắt)", "Phàn Tiếp (bị bắt)"],
        luc_luong_dai_viet: "Quân chủ lực Nhà Trần & dân binh vùng Đông Bắc",
        luc_luong_doi_phuong: "~600 chiến thuyền thủy quân Nguyên Mông",
        ket_qua: "Đại Việt toàn thắng, thu hơn 400 chiến thuyền, kết thúc chiến tranh",
      },
      sources: [
        "Đại Việt Sử Ký Toàn Thư — Bản Kỷ Quyển V.",
        "Nguyên Sử — An Nam Truyện.",
      ],
      aliases: ["Bạch Đằng 1288", "Đại thắng Bạch Đằng 1288", "sông Bạch Đằng"],
      contentMd: `## 1. Bối cảnh rút lui của thủy quân Nguyên Mông
Sau khi đoàn thuyền lương Trương Văn Hổ bị Trần Khánh Dư đánh tan ở Vân Đồn, đại quân Thoát Hoan ở Thăng Long lâm vào cảnh thiếu lương trầm trọng. Thủy quân của Ô Mã Nhi và Phàn Tiếp buộc phải rút ra biển theo ngả sông Bạch Đằng.

## 2. Trận địa cọc gỗ lim và chiến thắng vang dội
Quốc công Tiết chế [[Trần Hưng Đạo]] cùng hai vua [[Nhà Trần]] sớm khảo sát địa hình, cho đóng các bãi cọc gỗ lim ở nhánh sông Chanh, Kênh Nam và cửa sông Rút. Sáng 9/4/1288, quân Trần nhử đoàn thuyền Ô Mã Nhi vào sâu trận địa đúng lúc triều rút gấp; hàng trăm bè lửa lao ra đốt cháy hạm đội giặc, bắt sống Ô Mã Nhi, Phàn Tiếp và thu trên 400 chiến thuyền.`,
    },
    {
      slug: "khoi-nghia-lam-son-binh-ngo-dai-cao",
      entityType: "EVENT",
      eraSlug: "nha-ho-thuoc-minh",
      subCategory: "QUAN_SU",
      title: "Khởi nghĩa Lam Sơn & Bình Ngô Đại Cáo",
      subtitle: "Mười năm kháng chiến giải phóng Đại Việt (1418 – 1428) và Thiên cổ hùng văn",
      summary: "Cuộc chiến tranh giải phóng dân tộc do Bình Định Vương Lê Lợi lãnh đạo cùng mưu sĩ Nguyễn Trãi, đỉnh cao là chiến thắng Chi Lăng – Xương Giang (1427) và bản tuyên ngôn Bình Ngô Đại Cáo (1428).",
      displayDate: "1418 – 1428",
      startYear: 1418,
      endYear: 1428,
      thumbnailUrl: "/images/background1.jpg",
      isHeroCard: false,
      heroOrder: 0,
      isFeatured: true,
      infobox: {
        thoi_gian: "Mùa xuân 1418 – Tháng 1 năm 1428",
        dia_diem: "Lam Sơn (Thanh Hóa) lan rộng toàn cõi Đại Việt",
        chi_huy_dai_viet: ["Lê Lợi", "Nguyễn Trãi", "Trần Nguyên Hãn", "Lê Sát"],
        chi_huy_doi_phuong: ["Vương Thông", "Liễu Thăng (tử trận)", "Mộc Thạnh"],
        ket_qua: "Quân Minh rút về nước qua Hội thề Đông Quan, thành lập Nhà Hậu Lê",
      },
      sources: [
        "Nguyễn Trãi (1428), Bình Ngô Đại Cáo & Quân Trung Từ Mệnh Tập.",
        "Lam Sơn Thực Lục.",
      ],
      aliases: ["Khởi nghĩa Lam Sơn", "Bình Ngô Đại Cáo", "Chi Lăng – Xương Giang"],
      contentMd: `## 1. Từ núi rừng Lam Sơn tới chiến thắng Tốt Động – Chúc Động
Khởi phát từ năm 1418 với lực lượng ban đầu chỉ vài nghìn nghĩa sĩ dưới ngọn cờ của [[Lê Lợi]], cuộc khởi nghĩa vượt qua ba lần vây quét ở núi Chí Linh, mở rộng căn cứ vào Nghệ An – Thuận Hóa rồi tiến quân ra Bắc đánh bại chủ lực Vương Thông tại Tốt Động – Chúc Động (1426).

## 2. Chi Lăng – Xương Giang và Bình Ngô Đại Cáo (1428)
Cuối năm 1427, nghĩa quân chém chết tổng binh Liễu Thăng tại ải Chi Lăng, tiêu diệt 10 vạn viện binh ở Xương Giang, buộc Vương Thông dự Hội thề Đông Quan xin rút quân về nước. Đầu năm 1428, Nguyễn Trãi thay lời vua Lê Thái Tổ viết Bình Ngô Đại Cáo tuyên bố nền thái bình muôn thuở của [[Nhà Hậu Lê]].`,
    },
    {
      slug: "cach-mang-thang-tam-1945",
      entityType: "EVENT",
      eraSlug: "viet-nam-hien-dai",
      subCategory: "CHINH_TRI",
      title: "Cách mạng Tháng Tám & Tuyên ngôn Độc lập (1945)",
      subtitle: "Bước ngoặt khai sinh nước Việt Nam Dân chủ Cộng hòa mở ra kỷ nguyên Hiện đại",
      summary: "Cuộc tổng khởi nghĩa giành chính quyền trên toàn quốc tháng 8 năm 1945 và sự kiện ngày 2/9/1945 tại Quảng trường Ba Đình mở ra thời kỳ Việt Nam Hiện Đại độc lập, tự chủ.",
      displayDate: "Tháng 8 – 02/09/1945",
      startYear: 1945,
      endYear: 1945,
      eventMonth: 9,
      eventDay: 2,
      thumbnailUrl: "/images/logo.jpg",
      isFeatured: true,
      infobox: {
        thoi_gian: "14/08 – 02/09/1945",
        dia_diem: "Hà Nội, Huế, Sài Gòn và toàn quốc",
        thuoc_cuoc_chien: "Phong trào giải phóng dân tộc Việt Nam thế kỷ XX",
        chi_huy_dai_viet: ["Chủ tịch Hồ Chí Minh", "Mặt trận Việt Minh"],
        ket_qua: "Chấm dứt chế độ thuộc địa và quân chủ, khai sinh nước Việt Nam mới",
      },
      sources: [
        "Văn kiện Tuyên ngôn Độc lập ngày 02/09/1945.",
        "Viện Sử học, Lịch sử Việt Nam tập 10.",
      ],
      aliases: ["Cách mạng Tháng Tám", "Tuyên ngôn Độc lập"],
      contentMd: `## 1. Tổng khởi nghĩa trên cả ba miền
Tháng 8 năm 1945, chớp thời cơ Thế chiến thứ hai kết thúc ở châu Á – Thái Bình Dương, nhân dân khắp cả nước nổi dậy giành chính quyền thắng lợi tại Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8). Ngày 30/8/1945, vua Bảo Đại thoái vị tại Ngọ Môn (Huế), khép lại thời kỳ [[Nhà Nguyễn]].

## 2. Ngày Độc lập 2 tháng 9 năm 1945
Ngày 02/09/1945, tại Quảng trường Ba Đình (Hà Nội), bản Tuyên ngôn Độc lập được trịnh trọng tuyên đọc trước quốc dân đồng bào và thế giới, chính thức mở ra kỷ nguyên độc lập, thống nhất và phát triển của Việt Nam đương đại.`,
    },
  ];

  const articleBySlug: Record<string, { id: string; eraId: string }> = {};
  for (const a of articlesData) {
    const era = eraBySlug[a.eraSlug];
    const created = await prisma.article.create({
      data: {
        slug: a.slug,
        entityType: a.entityType,
        eraId: era.id,
        subCategory: a.subCategory,
        title: a.title,
        subtitle: a.subtitle,
        summary: a.summary,
        contentMd: a.contentMd,
        infoboxJson: JSON.stringify(a.infobox),
        sourcesJson: JSON.stringify(a.sources),
        thumbnailUrl: a.thumbnailUrl,
        cardImageUrl: a.cardImageUrl || null,
        isHeroCard: a.isHeroCard || false,
        heroOrder: a.heroOrder || 0,
        startYear: a.startYear,
        endYear: a.endYear,
        eventDay: a.eventDay || null,
        eventMonth: a.eventMonth || null,
        displayDate: a.displayDate,
        isFeatured: a.isFeatured || false,
        viewCount: Math.floor(2500 + Math.random() * 18000),
        status: "PUBLISHED",
        authorId: admin.id,
      },
    });
    articleBySlug[a.slug] = { id: created.id, eraId: era.id };

    for (const al of a.aliases) {
      await prisma.articleAlias.create({
        data: {
          articleId: created.id,
          aliasText: al,
          aliasType: "TEN_KHAC",
          autoLink: true,
        },
      });
    }
  }

  // 4. Tạo Sản phẩm Tủ sách & Ấn phẩm Shopee (6 ấn phẩm tiêu biểu đồng bộ 11 nhân vật)
  const productsData = [
    {
      slug: "dai-viet-su-ky-toan-thu-tron-bo",
      title: "Đại Việt Sử Ký Toàn Thư (Trọn bộ Hộp Cứng)",
      category: "SACH_CHINH_SU",
      shortDesc: "Bộ quốc sử kinh điển biên niên từ thời Hồng Bàng đến thời Hậu Lê, bản dịch chuẩn Viện Sử học.",
      authorBrand: "Ngô Sĩ Liên & Quốc Sử Viện • NXB Khoa Học Xã Hội",
      priceDisplay: "285.000đ",
      originalPrice: "360.000đ",
      badgeText: "Quốc sử kinh điển",
      imageUrl: "/images/lethanhtong.jpg",
      shopeeUrl: "https://shopee.vn/search?keyword=%C4%91%E1%BA%A1i%20vi%E1%BB%87t%20s%E1%BB%AD%20k%C3%BD%20to%C3%A0n%20th%C6%B0",
      isHomeShelf: true,
      sortOrder: 1,
      clickCount: 1420,
      linkedSlugs: ["thanh-giong", "trieu-thi-trinh", "duong-van-nga", "ly-cong-uan", "ho-quy-ly", "le-thanh-tong", "nha-hau-le", "nha-ly", "ngo-quyen"],
    },
    {
      slug: "binh-thu-yeu-luoc-nghe-thuat-quan-su-tran",
      title: "Binh Thư Yếu Lược & Hào Khí Đông A",
      category: "SACH_CHINH_SU",
      shortDesc: "Tổng kết tư tưởng quân sự lấy đoản binh chế trường trận và hào khí Đông A ba lần phá Nguyên Mông.",
      authorBrand: "Trần Hưng Đạo • Bản dịch khảo cứu mới",
      priceDisplay: "145.000đ",
      originalPrice: "180.000đ",
      badgeText: "Bán chạy Shopee",
      imageUrl: "/images/tranhungdao.jpg",
      shopeeUrl: "https://shopee.vn/search?keyword=binh%20th%C6%B0%20y%E1%BA%BFu%20l%C6%B0%E1%BB%A3c",
      isHomeShelf: true,
      sortOrder: 2,
      clickCount: 980,
      linkedSlugs: ["tran-hung-dao", "trieu-thi-trinh", "nha-tran", "tran-bach-dang-1288"],
    },
    {
      slug: "hoang-le-nhat-thong-chi-khao-cuu",
      title: "Hoàng Lê Nhất Thống Chí — Bản Khảo Cứu",
      category: "TIEU_THUYET_SU",
      shortDesc: "Bức tranh lịch sử sống động cuối thời Lê – Trịnh và cuộc hành quân thần tốc đại phá quân Thanh của Hoàng đế Quang Trung.",
      authorBrand: "Ngô Gia Văn Phái • NXB Văn Học",
      priceDisplay: "148.000đ",
      originalPrice: "185.000đ",
      badgeText: "Kỳ thư Tây Sơn",
      imageUrl: "/images/quangtrung.jpg",
      shopeeUrl: "https://shopee.vn/search?keyword=ho%C3%A0ng%20l%C3%AA%20nh%E1%BA%A5t%20th%E1%BB%91ng%20ch%C3%AD",
      isHomeShelf: true,
      sortOrder: 3,
      clickCount: 890,
      linkedSlugs: ["quang-trung-nguyen-hue", "gia-long", "nguyen-du"],
    },
    {
      slug: "truyen-kieu-an-ban-khao-cuu-minh-hoa",
      title: "Truyện Kiều — Ấn Bản Khảo Cứu & Minh Họa Cổ Phong",
      category: "CO_PHUC_QUA_TANG",
      shortDesc: "Ấn bản mỹ thuật cao cấp kèm chú giải điển tích của học giả Đào Duy Anh, thích hợp sưu tầm & quà tặng.",
      authorBrand: "Đại thi hào Nguyễn Du • Ấn bản đặc biệt",
      priceDisplay: "235.000đ",
      originalPrice: "290.000đ",
      badgeText: "Ấn phẩm sưu tầm",
      imageUrl: "/images/nguyendu.jpg",
      shopeeUrl: "https://shopee.vn/search?keyword=truy%E1%BB%87n%20ki%E1%BB%81u%20b%C3%ACa%20c%E1%BB%A9ng",
      isHomeShelf: true,
      sortOrder: 4,
      clickCount: 720,
      linkedSlugs: ["nguyen-du", "gia-long"],
    },
    {
      slug: "dien-bien-phu-diem-hen-lich-su",
      title: "Điện Biên Phủ — Điểm Hẹn Lịch Sử",
      category: "SACH_CHINH_SU",
      shortDesc: "Hồi ức quân sự kinh điển của Đại tướng Tổng Tư lệnh Võ Nguyên Giáp về chiến dịch chấn động địa cầu năm 1954.",
      authorBrand: "Đại tướng Võ Nguyên Giáp • NXB Quân Đội Nhân Dân",
      priceDisplay: "195.000đ",
      originalPrice: "240.000đ",
      badgeText: "Hồi ký Đại tướng",
      imageUrl: "/images/vonguyengiap.jpg",
      shopeeUrl: "https://shopee.vn/search?keyword=%C4%91i%E1%BB%87n%20bi%C3%AAn%20ph%E1%BB%A7%20%C4%91i%E1%BB%83m%20h%E1%BA%B9n%20l%E1%BB%8Bch%20s%E1%BB%AD",
      isHomeShelf: true,
      sortOrder: 5,
      clickCount: 1150,
      linkedSlugs: ["vo-nguyen-giap", "ho-chi-minh", "cach-mang-thang-tam-1945"],
    },
    {
      slug: "bao-tap-trieu-tran-tron-bo",
      title: "Bão Táp Triều Trần (Trọn bộ 6 Tập Bìa Cứng)",
      category: "TIEU_THUYET_SU",
      shortDesc: "Bộ tiểu thuyết lịch sử đồ sộ tái hiện sống động 175 năm thăng trầm và chiến công hiển hách của vương triều Trần.",
      authorBrand: "Hoàng Quốc Hải • NXB Phụ Nữ",
      priceDisplay: "520.000đ",
      originalPrice: "650.000đ",
      badgeText: "Tiểu thuyết lịch sử",
      imageUrl: "/images/duongvannga.jpg",
      shopeeUrl: "https://shopee.vn/search?keyword=b%C3%A3o%20t%C3%A1p%20tri%E1%BB%81u%20tr%E1%BA%A7n",
      isHomeShelf: false,
      sortOrder: 6,
      clickCount: 640,
      linkedSlugs: ["nha-tran", "tran-hung-dao", "ho-quy-ly"],
    },
    {
      slug: "lam-son-thuc-luc-binh-ngo-dai-cao",
      title: "Lam Sơn Thực Lục & Quân Trung Từ Mệnh Tập",
      category: "SACH_CHINH_SU",
      shortDesc: "Tư liệu gốc ghi chép toàn cảnh 10 năm khởi nghĩa Lam Sơn và nghệ thuật ngoại giao tâm công của Nguyễn Trãi.",
      authorBrand: "Lê Lợi – Nguyễn Trãi • NXB Văn Học",
      priceDisplay: "168.000đ",
      originalPrice: "210.000đ",
      badgeText: "Tư liệu Lam Sơn",
      imageUrl: "/images/leloi.jpg",
      shopeeUrl: "https://shopee.vn/search?keyword=lam%20s%C6%A1n%20th%E1%BB%B1c%20l%E1%BB%A5c",
      isHomeShelf: false,
      sortOrder: 7,
      clickCount: 410,
      linkedSlugs: ["le-loi", "le-thanh-tong", "ho-quy-ly", "khoi-nghia-lam-son-binh-ngo-dai-cao", "nha-hau-le"],
    },
  ];

  for (const p of productsData) {
    const prod = await prisma.product.create({
      data: {
        slug: p.slug,
        title: p.title,
        category: p.category,
        shortDesc: p.shortDesc,
        authorBrand: p.authorBrand,
        priceDisplay: p.priceDisplay,
        originalPrice: p.originalPrice,
        badgeText: p.badgeText,
        imageUrl: p.imageUrl,
        shopeeUrl: p.shopeeUrl,
        isHomeShelf: p.isHomeShelf,
        sortOrder: p.sortOrder,
        clickCount: p.clickCount,
      },
    });

    for (const s of p.linkedSlugs) {
      const target = articleBySlug[s];
      if (target) {
        await prisma.articleProduct.create({
          data: {
            productId: prod.id,
            articleId: target.id,
            eraId: target.eraId,
          },
        });
      }
    }
  }

  // 5. Tạo Bình luận & Đóng góp sử liệu mẫu
  await prisma.comment.create({
    data: {
      articleId: articleBySlug["tran-hung-dao"].id,
      userId: reader.id,
      authorName: reader.name,
      content:
        "Theo thần tích đền Kiếp Bạc và một số khảo cứu gần đây, năm sinh của Hưng Đạo Vương có thuyết ghi là 1226 hoặc 1228. Rất hay khi Infobox của Đại Việt Kỳ Thư đã ghi chú rõ chữ 'ước tính'!",
      status: "VISIBLE",
    },
  });

  await prisma.comment.create({
    data: {
      articleId: articleBySlug["le-thanh-tong"].id,
      userId: reader.id,
      authorName: reader.name,
      content:
        "Hệ thống tự động gắn link từ khóa sang bài Lê Lợi và Nhà Hậu Lê rất tiện để tra cứu chéo phả hệ các vua Lê Sơ.",
      status: "VISIBLE",
    },
  });

  await prisma.contribution.create({
    data: {
      articleId: articleBySlug["tran-hung-dao"].id,
      userId: reader.id,
      contributorName: reader.name,
      quotedText: "sinh năm 1228 (ước tính)",
      suggestionNote:
        "Đề xuất bổ sung thêm chú thích dẫn nguồn Ngọc phả đền Bảo Lộc (Nam Định) ghi thuyết sinh năm Bính Tuất (1226) để độc giả tham khảo đối chiếu.",
      status: "OPEN",
    },
  });

  // 6. Tạo 1 Tác vụ AI Ingestion Job + 1 Bài viết Nháp PENDING_REVIEW chờ Admin duyệt trong /admin
  const sampleAiJob = await prisma.aiIngestionJob.create({
    data: {
      createdById: admin.id,
      jobTitle: "Bóc tách mục từ Hai Bà Trưng – Khởi nghĩa Mê Linh (năm 40)",
      sourceCitation: "Đại Việt Sử Ký Toàn Thư — Ngoại Kỷ Quyển III",
      targetEntityType: "PERSON",
      rawInputText:
        "Mùa xuân năm Canh Tý (40 SCN), Trưng Trắc cùng em gái là Trưng Nhị phất cờ khởi nghĩa tại Hát Môn (Mê Linh) chống lại ách cai trị tàn bạo của thái thú Tô Định nhà Đông Hán. Nghĩa quân nhanh chóng thu phục 65 thành trì khắp cõi Lĩnh Nam, Trưng Trắc lên ngôi xưng Vương đóng đô ở Mê Linh.",
      extractedJson: JSON.stringify({
        title: "Hai Bà Trưng",
        entityType: "PERSON",
        era: "thoi-bac-thuoc",
        autoDetectedWikiLinks: ["Thời Bắc Thuộc", "Mê Linh"],
      }),
      status: "COMPLETED",
    },
  });

  await prisma.article.create({
    data: {
      slug: "hai-ba-trung",
      entityType: "PERSON",
      eraId: eraBySlug["thoi-bac-thuoc"].id,
      subCategory: "HOANG_DE",
      title: "Hai Bà Trưng",
      subtitle: "二徵夫人 • Trưng Trắc & Trưng Nhị • Nữ vương mở đầu khí phách quật cường (14 – 43 SCN)",
      summary: "Hai vị nữ anh hùng dân tộc lãnh đạo cuộc khởi nghĩa Mê Linh năm 40 SCN đánh đuổi thái thú Tô Định, thu phục 65 thành trì và lập nên triều đại tự chủ đầu tiên trong thời Bắc thuộc.",
      displayDate: "14 – 43 SCN",
      startYear: 14,
      endYear: 43,
      thumbnailUrl: "/images/background1.jpg",
      infoboxJson: JSON.stringify({
        ten_that: "Trưng Trắc và Trưng Nhị",
        tuc_hieu: "Trưng Nữ Vương",
        trieu_dai: "Thời Bắc Thuộc (Khởi nghĩa Mê Linh)",
        nam_sinh: "14 SCN (Mê Linh)",
        nam_mat: "43 SCN",
        chien_cong_tieu_bieu: ["Khởi nghĩa Mê Linh thu phục 65 thành trì (40 SCN)"],
      }),
      sourcesJson: JSON.stringify([
        "Đại Việt Sử Ký Toàn Thư — Ngoại Kỷ Quyển III.",
      ]),
      contentMd: `## 1. Phất cờ khởi nghĩa tại Hát Môn (năm 40)
Trước ách đô hộ hà khắc của thái thú Tô Định, mùa xuân năm 40 SCN, Hai Bà Trưng dựng cờ khởi nghĩa tại cửa sông Hát, được hào kiệt 65 huyện thành hưởng ứng nhiệt liệt.

## 2. Xưng Vương tại kinh đô Mê Linh
Sau khi đánh đuổi Tô Định, Trưng Trắc lên ngôi xưng Vương, xá thuế cho dân hai năm và giữ vững nền độc lập tự chủ trong suốt 3 năm lịch sử.`,
      status: "PENDING_REVIEW",
      aiJobId: sampleAiJob.id,
      authorId: admin.id,
    },
  });

  console.log("Hoàn tất khởi tạo cơ sở dữ liệu mẫu Đại Việt Kỳ Thư!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
