/**
 * Toán học chuyển động cho sân khấu 11 thẻ bài 3D trang chủ.
 * - Trạng thái chính duy nhất: Vòng tròn 3D (3D Circular Carousel).
 * - Đoạn mở màn "dải lụa": 11 thẻ nối đuôi nhau uốn lượn từ góc trên bên trái
 *   (ở xa nhỏ & mờ, lại gần to & nét dần), lượn xuống trung tâm, cuộn thành vòng tròn
 *   và xoay đúng 1 vòng êm dịu rồi dừng lại.
 *
 * Tách riêng (không phụ thuộc React/DOM) để có thể mô phỏng & kiểm tra va chạm 3D bằng Node.
 */

export const STAGE_PERSPECTIVE = 1280;
export const CARD_ORIGIN_OFFSET_Y = 12; // hoverZone marginTop: 24px đẩy tâm flex xuống +12px

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/** Easing C2 "nhung": khởi động & hạ cánh không giật, vận tốc đỉnh êm. */
export function easeVelvet(t: number) {
  const s = clamp01(t);
  const quint = s * s * s * (s * (s * 6 - 15) + 10);
  return lerp(easeInOutSine(s), quint, 0.45);
}

/**
 * Easing "hình thang mềm" cho dải lụa: tăng tốc êm, lướt đều như tấm lụa trôi,
 * rồi giảm tốc thật dịu khi vào vị trí vòng tròn.
 */
export function easeSilkCruise(t: number, ramp = 0.34) {
  const s = clamp01(t);
  const a = ramp;
  const area = 1 - a;
  if (s < a) {
    return (s / 2 - (a / (2 * Math.PI)) * Math.sin((Math.PI * s) / a)) / area;
  }
  if (s > 1 - a) {
    const r = 1 - s;
    return (
      1 - (r / 2 - (a / (2 * Math.PI)) * Math.sin((Math.PI * r) / a)) / area
    );
  }
  return (a / 2 + (s - a)) / area;
}

export function getSignedDelta(idx: number, prog: number, total: number) {
  let d = (idx - prog) % total;
  if (d < -total / 2) d += total;
  if (d >= total / 2) d -= total;
  return d;
}

export interface CardPose {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  sc: number;
}

export function cardDomSize(stageW: number) {
  return {
    w: stageW >= 1536 ? 184 : stageW >= 1280 ? 168 : 154,
    h: stageW >= 1536 ? 313 : stageW >= 1280 ? 286 : 262,
  };
}

/**
 * 11-Card 3D Spiral Gallery Pose (vòng tròn 3D xoắn nhẹ, bù phối cảnh theo viewport)
 * - d = 0: thẻ trung tâm phía trước (Z = +185px)
 * - d = ±5.5: đỉnh sau của vòng (Z = -235px)
 */
export function sampleSpiralGalleryPose(
  d: number,
  total: number,
  stageW: number,
  stageH: number,
  breath: number
) {
  const halfSpan = total / 2;
  const theta = (d / halfSpan) * Math.PI;
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  const panelInset =
    stageW >= 1536 ? 402 : stageW >= 1280 ? 368 : stageW >= 1024 ? 326 : 40;
  const availHalfW = Math.max(230, stageW * 0.5 - panelInset);

  const spiralRx = Math.min(468, Math.max(248, availHalfW * 0.84)) * breath;
  const vScale = Math.min(1.16, Math.max(0.74, stageH / 860));

  const z = lerp(-235, 185, (cosT + 1) * 0.5);
  const perspComp = (STAGE_PERSPECTIVE - z) / STAGE_PERSPECTIVE;

  const x = sinT * spiralRx * perspComp;

  const crownRise = (1 - cosT) * 0.5;
  const y =
    (44 - crownRise * 176 - sinT * 52 * (1 - crownRise * 0.35)) *
    vScale *
    breath;

  const rz = sinT * 10.5 * (0.45 + 0.55 * ((cosT + 1) * 0.5));
  const ry = -sinT * 24;
  const sc = lerp(0.73, 1.07, Math.pow((cosT + 1) * 0.5, 0.88));

  return { x, y, z, rz, ry, sc };
}

/**
 * Tư thế trên vòng tròn khi đang bay (env ∈ [0..1]):
 * nới nhẹ bán kính, thu gọn thẻ & giảm góc xoay Y để các thẻ kề nhau tuyệt đối
 * không cắt xuyên mặt phẳng 3D trên mọi độ phân giải.
 * env = 0 → trùng khớp hoàn toàn với vòng tròn 3D tĩnh.
 */
export function sampleRingFlightPose(
  d: number,
  total: number,
  stageW: number,
  stageH: number,
  breath: number,
  wavePhase: number,
  env: number
): CardPose {
  const vScale = Math.min(1.16, Math.max(0.74, stageH / 860));
  const radialBreath =
    breath *
    (1 + 0.19 * env + Math.cos(d * 0.85 - wavePhase) * 0.02 * env);
  const base = sampleSpiralGalleryPose(d, total, stageW, stageH, radialBreath);
  const silkWaveY = Math.sin(d * 0.9 - wavePhase) * 14 * env * vScale;

  return {
    x: base.x,
    y: base.y + silkWaveY,
    z: base.z,
    rx: 0,
    rz: base.rz,
    ry: base.ry * (1 - 0.68 * env),
    sc: base.sc * (1 - 0.28 * env),
  };
}

// ============================================================================
// ĐOẠN MỞ MÀN "DẢI LỤA" (MÀN TRỐNG → DẢI LỤA BAY VÀO → XOAY 1 VÒNG → 3D POP → UI TRƯỢT VÀO)
// ============================================================================

export const INTRO = {
  /** Bước 0: Màn trống chỉ có hình nền rồng (giây) */
  emptyHold: 0.35,
  /** Bước 1 + 2: Dải lụa bay từ góc trái trên xuống trung tâm & xoay 1 vòng (giây) */
  ribbon: 4.4,
  /** Độ dài đoạn dải lụa uốn lượn từ góc trái trên vào vòng tròn (đơn vị: slot thẻ) */
  entrySlots: 5.5,
  /** Khoảng cách xếp hàng lúc bắt đầu mở dải lụa (giãn nhẹ từ 0.72 → 1.0 như tấm lụa buông) */
  queueGap: 0.72,
  /** Thẻ trung tâm bắt đầu nhích lên trước khi dải lụa dừng hẳn (giây) */
  showUpLead: 0.28,
  /** Bước 3: Thời lượng thẻ trung tâm bật lên & mở hiệu ứng 3D tách nền (giây) */
  showUp: 0.92,
  /** Bước 4: Các component xung quanh bắt đầu trượt vào sau khi thẻ trung tâm bật lên (giây) */
  chromeAfterShowUp: 0.52,
};

export const INTRO_RIBBON_END = INTRO.emptyHold + INTRO.ribbon;
export const INTRO_SHOWUP_START = INTRO_RIBBON_END - INTRO.showUpLead;
export const INTRO_CHROME_AT = INTRO_SHOWUP_START + INTRO.chromeAfterShowUp;
export const INTRO_TOTAL = INTRO_SHOWUP_START + INTRO.showUp;

export function getIntroTimeline(introT: number) {
  const ribbonRaw = clamp01((introT - INTRO.emptyHold) / INTRO.ribbon);
  const ribbonE = easeSilkCruise(ribbonRaw);
  // Phong bì "đang bay": giữ khoảng hở an toàn suốt chuyến bay, tan dần về 0 khi an vị
  const env = 1 - smoothstep(0.84, 1.0, ribbonRaw);
  const showUpU = easeVelvet(
    clamp01((introT - INTRO_SHOWUP_START) / INTRO.showUp)
  );
  return { ribbonRaw, ribbonE, env, showUpU };
}

/**
 * Toạ độ dọc đường đi `s` của thẻ `idx` trên dải lụa:
 * - s < 0: đoạn uốn lượn từ góc trái trên xuống trung tâm (từ xa/nhỏ/mờ → gần/rõ)
 * - s ≥ 0: trên vòng tròn 3D với `d = total/2 − s` (vào đỉnh sau → lượn sang phải → trước → trái → sau)
 * Thẻ 01 (Thánh Gióng) dẫn đầu, thẻ 11 (Võ Nguyên Giáp) cuối hàng;
 * khi dừng, thẻ `centerIdx` (Mốc 07 • Lê Thánh Tông) đứng đúng chính giữa phía trước.
 */
export function introCardS(
  idx: number,
  ribbonE: number,
  total: number,
  centerIdx: number
) {
  const L = INTRO.entrySlots;
  const start = -L - idx * INTRO.queueGap;
  const final = total / 2 - (idx - centerIdx);
  return lerp(start, final, ribbonE);
}

/**
 * Độ mờ, độ trong và chiều sâu khí quyển của từng thẻ trên dải lụa khi bay vào:
 * - Ngoài góc trái trên (s < -L): ẩn hoàn toàn (alpha = 0)
 * - Mới ló ra từ xa: nhỏ hơn, mờ nhẹ (DoF blur ~2.4px), hơi tối màu ngọc sẫm
 * - Lại gần trung tâm & nhập vòng: nét dần (blur → 0) và sáng rõ hoàn toàn
 */
export function sampleIntroCardAtmosphere(s: number) {
  const L = INTRO.entrySlots;
  const uRaw = (s + L) / L;
  if (uRaw <= -0.05) {
    return { alpha: 0, blur: 2.6, dim: 0.34 };
  }
  const enterAlpha = smoothstep(-0.04, 0.22, uRaw);
  const farMist = 1 - smoothstep(0.12, 1.08, uRaw);
  return {
    alpha: enterAlpha,
    blur: farMist * 2.4,
    dim: farMist * 0.28,
  };
}

function toScreen(p: CardPose) {
  const mag = STAGE_PERSPECTIVE / (STAGE_PERSPECTIVE - p.z);
  return {
    sx: p.x * mag,
    sy: (p.y + CARD_ORIGIN_OFFSET_Y) * mag - CARD_ORIGIN_OFFSET_Y,
    z: p.z,
    vs: p.sc * mag,
    ry: p.ry,
    rz: p.rz,
  };
}

type ScreenChannels = ReturnType<typeof toScreen>;
const CHANNELS: (keyof ScreenChannels)[] = ["sx", "sy", "z", "vs", "ry", "rz"];

function bez(a: number, b: number, c: number, d: number, u: number) {
  const iu = 1 - u;
  return (
    iu * iu * iu * a +
    3 * iu * iu * u * b +
    3 * iu * u * u * c +
    u * u * u * d
  );
}

export function sampleIntroRibbonPose(
  s: number,
  total: number,
  stageW: number,
  stageH: number,
  env: number,
  wavePhase: number,
  breath = 1
): CardPose {
  const half = total / 2;
  if (s >= 0) {
    return sampleRingFlightPose(
      half - s,
      total,
      stageW,
      stageH,
      breath,
      wavePhase,
      env
    );
  }

  const L = INTRO.entrySlots;
  const h = 0.04;
  const p3 = toScreen(
    sampleRingFlightPose(half, total, stageW, stageH, breath, wavePhase, env)
  );
  const p3b = toScreen(
    sampleRingFlightPose(half - h, total, stageW, stageH, breath, wavePhase, env)
  );

  // Điểm xuất phát: sát mép ngoài góc trái trên màn hình, ở xa (Z âm sâu → nhỏ và mờ như xuất hiện từ tầng mây)
  const p0: ScreenChannels = {
    sx: -stageW * 0.5 - 75,
    sy: -stageH * 0.5 - 75,
    z: -420,
    vs: 0.34,
    ry: -8,
    rz: 24,
  };
  // Điểm kéo 1: võng xuống vùng giữa-trái tạo đường uốn lượn mềm mại như dải lụa bay xuống trung tâm
  const p1: ScreenChannels = {
    sx: -stageW * 0.26,
    sy: -stageH * 0.06,
    z: -335,
    vs: 0.44,
    ry: -6,
    rz: 9,
  };
  // Điểm kéo 2: nối tiếp tuyến C1 êm mượt vào đỉnh sau vòng tròn (không gãy góc)
  const k = L / 3;
  const p2 = {} as ScreenChannels;
  for (const ch of CHANNELS) {
    const tan = (p3b[ch] - p3[ch]) / h;
    p2[ch] = p3[ch] - tan * k;
  }
  // Giữ Z tiến đều từ xa lại gần (không vượt trước p3.z) và góc Y êm để không cắt xuyên nhau
  p2.z = Math.min(p2.z, p3.z - 28);
  p2.ry = Math.max(-8, Math.min(4, p2.ry));

  const uRaw = (s + L) / L;
  const out = {} as ScreenChannels;
  if (uRaw >= 0) {
    for (const ch of CHANNELS) {
      out[ch] = bez(p0[ch], p1[ch], p2[ch], p3[ch], uRaw);
    }
  } else {
    // Đuôi dải lụa còn đang chờ ngoài góc trái trên: kéo thẳng theo tiếp tuyến xuất phát
    for (const ch of CHANNELS) {
      out[ch] = p0[ch] + 3 * (p1[ch] - p0[ch]) * uRaw * 0.35;
    }
  }

  // Độ phấp phới mềm của tấm vải dọc theo đoạn bay vào
  const uf = clamp01(uRaw);
  const flutter =
    Math.sin(uf * Math.PI * 2 * 1.15 + 0.4) * 5.5 * (1 - uf) * (1 - uf);

  const invMag = (STAGE_PERSPECTIVE - out.z) / STAGE_PERSPECTIVE;
  return {
    x: out.sx * invMag,
    y: (out.sy + CARD_ORIGIN_OFFSET_Y) * invMag - CARD_ORIGIN_OFFSET_Y,
    z: out.z,
    rx: flutter,
    ry: out.ry,
    rz: out.rz,
    sc: Math.max(0.18, out.vs * invMag),
  };
}
