export type EntityType =
  | "DYNASTY"
  | "PERSON"
  | "EVENT"
  | "PLACE"
  | "ARTIFACT"
  | "CONCEPT";

export type ArticleStatus = "DRAFT" | "PENDING_REVIEW" | "PUBLISHED" | "ARCHIVED";

export interface WikiAliasEntry {
  aliasText: string;
  slug: string;
  entityType: EntityType;
  title: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export type InlineSegment =
  | { type: "text"; content: string }
  | {
      type: "wikilink";
      displayText: string;
      slug: string;
      entityType: EntityType;
      href: string;
    };

export type ContentBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "paragraph"; segments: InlineSegment[] }
  | { type: "quote"; text: string }
  | { type: "list"; items: InlineSegment[][] };

export function getEntityRoutePrefix(entityType: string): string {
  switch (entityType) {
    case "DYNASTY":
      return "/trieu-dai";
    case "PERSON":
      return "/nhan-vat";
    case "EVENT":
      return "/su-kien";
    default:
      return "/bai-viet";
  }
}

export function getEntityHref(entityType: string, slug: string): string {
  return `${getEntityRoutePrefix(entityType)}/${slug}`;
}

export function getEntityTypeLabel(entityType: string): string {
  switch (entityType) {
    case "DYNASTY":
      return "Triều đại";
    case "PERSON":
      return "Nhân vật";
    case "EVENT":
      return "Sự kiện";
    case "PLACE":
      return "Địa danh";
    case "ARTIFACT":
      return "Văn kiện & Bảo vật";
    case "CONCEPT":
      return "Khái niệm";
    default:
      return "Mục từ";
  }
}

export const INFOBOX_LABELS: Record<string, string> = {
  quoc_hieu: "Quốc hiệu",
  kinh_do: "Kinh đô",
  thoi_gian: "Niên đại",
  vua_sang_lap: "Khai triều",
  vua_cuoi_cung: "Vị vua cuối",
  ton_giao_chinh: "Tư tưởng / Tôn giáo",
  tien_nhiem: "Tiền nhiệm",
  ke_nhiem: "Kế nhiệm",
  ten_that: "Tên thật / Tên húy",
  tuc_hieu: "Tước hiệu / Miếu hiệu",
  nien_hieu: "Niên hiệu",
  trieu_dai: "Thời kỳ / Triều đại",
  nam_sinh: "Năm sinh",
  nam_mat: "Năm mất",
  que_quan: "Quê quán",
  than_phu: "Thân phụ",
  chuc_vu: "Chức vụ / Vai trò",
  chien_cong_tieu_bieu: "Chiến công / Thành tựu",
  tac_pham: "Tác phẩm tiêu biểu",
  dia_diem: "Địa điểm",
  thuoc_cuoc_chien: "Chiến dịch / Bối cảnh",
  chi_huy_dai_viet: "Chỉ huy Đại Việt",
  chi_huy_doi_phuong: "Chỉ huy đối phương",
  luc_luong_dai_viet: "Lực lượng ta",
  luc_luong_doi_phuong: "Lực lượng đối phương",
  ket_qua: "Kết quả & Ý nghĩa",
};
