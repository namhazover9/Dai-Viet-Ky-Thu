export interface Home3DEraItem {
  code: string;
  slug: string;
  name: string;
  displayPeriod: string;
  capital: string;
  shortDesc: string;
  repSlug: string;
}

export interface Home3DHeroItem {
  slug: string;
  shortName: string;
  fullName: string;
  eraCode: string;
  eraLabel: string;
  eraFooter: string;
  sub: string;
  watermark: string;
  imageUrl: string;
  stageBgUrl?: string | null;
  propUrl: string | null;
  cutoutUrl: string | null;
  hasBespokeDiorama?: boolean;
  accent: string;
  fx: "embers" | "petals";
}

export interface Home3DBookItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  authorBrand: string | null;
  priceDisplay: string;
  badgeText: string | null;
  imageUrl: string | null;
  linkedSlugs: string[];
  linkedEraCodes: string[];
}

export const CANONICAL_11_ERAS: Home3DEraItem[] = [
  {
    code: "01",
    slug: "hong-bang-au-lac",
    name: "Thời Hồng Bàng và Âu Lạc",
    displayPeriod: "Thế kỷ VII TCN – 179 TCN",
    capital: "Phong Châu • Cổ Loa",
    shortDesc:
      "Thời đại dựng nước của các Vua Hùng và An Dương Vương, rực rỡ văn minh trống đồng Đông Sơn và huyền sử Phù Đổng Thiên Vương.",
    repSlug: "thanh-giong",
  },
  {
    code: "02",
    slug: "thoi-bac-thuoc",
    name: "Thời Bắc thuộc",
    displayPeriod: "179 TCN – 938",
    capital: "Mê Linh • Cửu Chân",
    shortDesc:
      "Hơn một thiên niên kỷ quật cường giữ gìn bản sắc Việt với các cuộc khởi nghĩa Hai Bà Trưng, Bà Triệu, Lý Bí, Phùng Hưng.",
    repSlug: "trieu-thi-trinh",
  },
  {
    code: "03",
    slug: "ngo-dinh-tien-le",
    name: "Ngô – Đinh – Tiền Lê",
    displayPeriod: "939 – 1009",
    capital: "Cổ Loa • Hoa Lư",
    shortDesc:
      "Mở nền độc lập tự chủ sau chiến thắng Bạch Đằng 938, thống nhất 12 sứ quân, lập quốc Đại Cồ Việt và phá Tống năm 981.",
    repSlug: "duong-van-nga",
  },
  {
    code: "04",
    slug: "nha-ly",
    name: "Nhà Lý",
    displayPeriod: "1009 – 1225",
    capital: "Thăng Long",
    shortDesc:
      "Vua Lý Thái Tổ ban Chiếu dời đô về Thăng Long (1010), mở mang nền văn hiến Đại Việt và đại thắng trên sông Như Nguyệt.",
    repSlug: "ly-cong-uan",
  },
  {
    code: "05",
    slug: "nha-tran",
    name: "Nhà Trần",
    displayPeriod: "1225 – 1400",
    capital: "Thăng Long",
    shortDesc:
      "Đỉnh cao hào khí Đông A ba lần đánh tan đế quốc Nguyên Mông dưới quyền Quốc công Tiết chế Trần Hưng Đạo.",
    repSlug: "tran-hung-dao",
  },
  {
    code: "06",
    slug: "nha-ho-thuoc-minh",
    name: "Nhà Hồ & Thuộc Minh",
    displayPeriod: "1400 – 1427",
    capital: "Tây Đô",
    shortDesc:
      "Những cải cách táo bạo của Hồ Quý Ly với thành đá Tây Đô, tiền giấy Thông Bảo Hội Sao và khởi nghĩa Lam Sơn quét sạch quân Minh.",
    repSlug: "ho-quy-ly",
  },
  {
    code: "07",
    slug: "nha-le-so",
    name: "Nhà Lê Sơ",
    displayPeriod: "1428 – 1527",
    capital: "Đông Kinh",
    shortDesc:
      "Khởi đầu từ thắng lợi Lam Sơn và đạt cực thịnh văn trị võ công dưới triều Hoàng đế Lê Thánh Tông với Bộ luật Hồng Đức.",
    repSlug: "le-thanh-tong",
  },
  {
    code: "08",
    slug: "thoi-ky-phan-tranh",
    name: "Thời kỳ Phân tranh",
    displayPeriod: "1527 – 1789",
    capital: "Đông Kinh • Phú Xuân",
    shortDesc:
      "Cục diện Nam – Bắc triều, Đàng Trong – Đàng Ngoài mở cõi phương Nam và sự kết tinh rực rỡ của thi ca chữ Nôm.",
    repSlug: "nguyen-du",
  },
  {
    code: "09",
    slug: "nha-tay-son",
    name: "Nhà Tây Sơn",
    displayPeriod: "1778 – 1802",
    capital: "Phú Xuân",
    shortDesc:
      "Hoàng đế Quang Trung nối liền non sông, đại phá quân Xiêm và 29 vạn quân Thanh mùa xuân Kỷ Dậu 1789.",
    repSlug: "quang-trung-nguyen-hue",
  },
  {
    code: "10",
    slug: "nha-nguyen",
    name: "Nhà Nguyễn",
    displayPeriod: "1802 – 1858",
    capital: "Phú Xuân (Huế)",
    shortDesc:
      "Vua Gia Long thống nhất bờ cõi từ Nam Quan tới Cà Mau, định quốc hiệu Việt Nam (1804) và khẳng định chủ quyền Hoàng Sa.",
    repSlug: "gia-long",
  },
  {
    code: "11",
    slug: "viet-nam-hien-dai",
    name: "Việt Nam Hiện Đại",
    displayPeriod: "1945 - Nay",
    capital: "Hà Nội",
    shortDesc:
      "Từ Cách mạng Tháng Tám 1945, chiến thắng Điện Biên Phủ 1954, thống nhất đất nước 1975 đến kỷ nguyên Đổi mới & hội nhập.",
    repSlug: "vo-nguyen-giap",
  },
];

export const CANONICAL_11_HEROES: Home3DHeroItem[] = [
  {
    slug: "thanh-giong",
    shortName: "Thánh Gióng",
    fullName: "Phù Đổng Thiên Vương (Thánh Gióng)",
    eraCode: "01",
    eraLabel: "MỐC 01 • THỜI HỒNG BÀNG & ÂU LẠC (TK VII – 179 TCN)",
    eraFooter: "Hồng Bàng & Âu Lạc",
    sub: "Tứ Bất Tử Việt Nam • Cưỡi ngựa sắt nhổ tre ngà đánh tan giặc Ân",
    watermark: "PHÙ ĐỔNG",
    imageUrl: "/images/phudongthienvuong.jpg",
    propUrl: null,
    cutoutUrl: null,
    accent: "#F59E3F",
    fx: "embers",
  },
  {
    slug: "trieu-thi-trinh",
    shortName: "Triệu Thị Trinh",
    fullName: "Nhụy Kiều Tướng Quân Triệu Thị Trinh",
    eraCode: "02",
    eraLabel: "MỐC 02 • THỜI BẮC THUỘC (179 TCN – 938)",
    eraFooter: "Thời Bắc thuộc • 226 – 248",
    sub: "Cưỡi cơn gió mạnh, đạp luồng sóng dữ • Giáp vàng cưỡi voi xung trận",
    watermark: "BÀ TRIỆU",
    imageUrl: "/images/trieuthitrinh.jpg",
    propUrl: null,
    cutoutUrl: null,
    accent: "#F4C95D",
    fx: "embers",
  },
  {
    slug: "duong-van-nga",
    shortName: "Dương Vân Nga",
    fullName: "Lưỡng Triều Hoàng Hậu Dương Vân Nga",
    eraCode: "03",
    eraLabel: "MỐC 03 • NGÔ – ĐINH – TIỀN LÊ (939 – 1009)",
    eraFooter: "Ngô – Đinh – Tiền Lê",
    sub: "Trao long bào giữ yên bờ cõi Đại Cồ Việt trước họa Tống xâm lăng",
    watermark: "ĐẠI CỒ VIỆT",
    imageUrl: "/images/duongvannga.jpg",
    propUrl: null,
    cutoutUrl: null,
    accent: "#E8A298",
    fx: "petals",
  },
  {
    slug: "ly-cong-uan",
    shortName: "Lý Thái Tổ",
    fullName: "Lý Thái Tổ (Lý Công Uẩn)",
    eraCode: "04",
    eraLabel: "MỐC 04 • NHÀ LÝ (1009 – 1225)",
    eraFooter: "Nhà Lý • 1009 – 1225",
    sub: "Khai sáng vương triều Lý • Ban Chiếu Dời Đô mở nền văn hiến Thăng Long",
    watermark: "THĂNG LONG",
    imageUrl: "/images/lyconguan.jpg",
    stageBgUrl: "/images/cutouts/ly-cong-uan-bg.webp",
    propUrl: null,
    cutoutUrl: "/images/cutouts/ly-cong-uan.webp",
    hasBespokeDiorama: true,
    accent: "#E6B84C",
    fx: "embers",
  },
  {
    slug: "tran-hung-dao",
    shortName: "Trần Hưng Đạo",
    fullName: "Hưng Đạo Đại Vương Trần Quốc Tuấn",
    eraCode: "05",
    eraLabel: "MỐC 05 • NHÀ TRẦN (1225 – 1400)",
    eraFooter: "Nhà Trần • 1225 – 1400",
    sub: "Quốc công Tiết chế • Hào khí Đông A ba lần đại phá quân Nguyên Mông",
    watermark: "TRẦN HƯNG ĐẠO",
    imageUrl: "/images/tranhungdao.jpg",
    propUrl: "/images/cutouts/tran-hung-dao-map.webp",
    cutoutUrl: "/images/cutouts/tran-hung-dao.webp",
    accent: "#F08A4B",
    fx: "embers",
  },
  {
    slug: "ho-quy-ly",
    shortName: "Hồ Quý Ly",
    fullName: "Hồ Quý Ly — Khai Triều Đại Ngu",
    eraCode: "06",
    eraLabel: "MỐC 06 • NHÀ HỒ & THUỘC MINH (1400 – 1427)",
    eraFooter: "Nhà Hồ • 1400 – 1427",
    sub: "Nhà cải cách táo bạo • Xây dựng thành đá Tây Đô & tiền giấy Hội Sao",
    watermark: "ĐẠI NGU",
    imageUrl: "/images/hoquyly.jpg",
    propUrl: null,
    cutoutUrl: null,
    accent: "#8FC1A9",
    fx: "embers",
  },
  {
    slug: "le-thanh-tong",
    shortName: "Lê Thánh Tông",
    fullName: "Hoàng Đế Lê Thánh Tông (Tư Thành)",
    eraCode: "07",
    eraLabel: "MỐC 07 • NHÀ LÊ SƠ (1428 – 1527)",
    eraFooter: "Nhà Lê Sơ • 1428 – 1527",
    sub: "Đỉnh cao thịnh trị Hồng Đức • Tao Đàn Nguyên Soái & Quốc triều Hình luật",
    watermark: "HỒNG ĐỨC",
    imageUrl: "/images/lethanhtong.jpg",
    stageBgUrl: "/images/cutouts/le-thanh-tong-bg.webp",
    propUrl: null,
    cutoutUrl: "/images/cutouts/le-thanh-tong.webp",
    hasBespokeDiorama: true,
    accent: "#F3C75F",
    fx: "embers",
  },
  {
    slug: "nguyen-du",
    shortName: "Nguyễn Du",
    fullName: "Đại Thi Hào Nguyễn Du (Tố Như)",
    eraCode: "08",
    eraLabel: "MỐC 08 • THỜI KỲ PHÂN TRANH (1527 – 1789)",
    eraFooter: "Thời Phân tranh • 1766 – 1820",
    sub: "Danh nhân Văn hóa Thế giới • Kiệt tác Đoạn Trường Tân Thanh (Truyện Kiều)",
    watermark: "NGUYỄN DU",
    imageUrl: "/images/nguyendu.jpg",
    stageBgUrl: "/images/cutouts/nguyen-du-bg.webp",
    propUrl: "/images/cutouts/nguyen-du-kieu.webp",
    cutoutUrl: "/images/cutouts/nguyen-du.webp",
    hasBespokeDiorama: true,
    accent: "#F7A8B8",
    fx: "petals",
  },
  {
    slug: "quang-trung-nguyen-hue",
    shortName: "Quang Trung",
    fullName: "Hoàng Đế Quang Trung (Nguyễn Huệ)",
    eraCode: "09",
    eraLabel: "MỐC 09 • NHÀ TÂY SƠN (1778 – 1802)",
    eraFooter: "Nhà Tây Sơn • 1778 – 1802",
    sub: "Bách chiến bách thắng • Đại thắng Ngọc Hồi – Đống Đa mùa xuân Kỷ Dậu 1789",
    watermark: "QUANG TRUNG",
    imageUrl: "/images/quangtrung.jpg",
    stageBgUrl: "/images/cutouts/quang-trung-bg.webp",
    propUrl: null,
    cutoutUrl: "/images/cutouts/quang-trung-nguyen-hue.webp",
    hasBespokeDiorama: true,
    accent: "#FF6B57",
    fx: "embers",
  },
  {
    slug: "gia-long",
    shortName: "Gia Long",
    fullName: "Hoàng Đế Gia Long (Nguyễn Ánh)",
    eraCode: "10",
    eraLabel: "MỐC 10 • NHÀ NGUYỄN (1802 – 1858)",
    eraFooter: "Nhà Nguyễn • 1802 – 1858",
    sub: "Khai sáng vương triều Nguyễn • Định quốc hiệu Việt Nam (1804) & Hoàng Sa",
    watermark: "GIA LONG",
    imageUrl: "/images/gialong.jpg",
    propUrl: null,
    cutoutUrl: null,
    accent: "#F2C14E",
    fx: "embers",
  },
  {
    slug: "vo-nguyen-giap",
    shortName: "Võ Nguyên Giáp",
    fullName: "Đại Tướng Võ Nguyên Giáp",
    eraCode: "11",
    eraLabel: "MỐC 11 • VIỆT NAM HIỆN ĐẠI (1945 - NAY)",
    eraFooter: "Hiện đại • 1945 - Nay",
    sub: "Tổng Tư lệnh Quân đội Nhân dân Việt Nam • Huyền thoại Điện Biên Phủ 1954",
    watermark: "ĐIỆN BIÊN",
    imageUrl: "/images/vonguyengiap.jpg",
    propUrl: null,
    cutoutUrl: null,
    accent: "#FF785A",
    fx: "embers",
  },
];
