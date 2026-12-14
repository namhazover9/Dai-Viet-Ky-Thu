"use client";

import React from "react";

/**
 * Họa tiết Hào quang 3D (Back Aura) theo Hướng B — Cá nhân hóa dựa trên chính
 * bối cảnh & khí chất có sẵn trong từng bức tranh của 6 nhân vật lịch sử.
 * Chỉ bung nở và chuyển động ở lớp Z trung gian (sau lưng nhân vật, trước nền thẻ đã ngả xuống).
 */
export function CharacterBackAura({
  slug,
  active,
}: {
  slug: string;
  active: boolean;
}) {
  // Riêng thẻ Nguyễn Du dùng Diorama sống động (Cành đào mọc dần + Lan can đỏ mở ra + Hoa nở)
  if (slug === "nguyen-du") {
    return <NguyenDuGrowingDiorama active={active} />;
  }

  // Riêng thẻ Lý Công Uẩn dùng Diorama "Thăng Long Phi Vân" (Rồng vàng bay lên + Mây Tường Vân vàng đung đưa)
  if (slug === "ly-cong-uan") {
    return <LyCongUanDragonDiorama active={active} />;
  }

  // Riêng thẻ Lê Lợi dùng Diorama "Thuận Thiên Quy Bi" (Bia Vĩnh Lăng & Rùa đá dựng lên + Khói sương xoắn + Kiếm khí vàng)
  if (slug === "le-loi") {
    return <LeLoiSteleDiorama active={active} />;
  }

  // Riêng thẻ Trần Hưng Đạo dùng Diorama "Sa Bàn Chiến Dịch Đông A" (Bản đồ 1285 trải mở + Mũi tên phản công + Điểm chiến thắng + Sát Thát)
  if (slug === "tran-hung-dao") {
    return <TranHungDaoWarMapDiorama active={active} />;
  }

  // Riêng thẻ Quang Trung dùng Diorama "Đại Đao Chấn Địa — Thần Tốc Ngọc Tỷ" (Đại Đao cắm đất nứt nền + Khung Khánh Vân + Đại Ngọc Tỷ + Lôi Quang)
  if (slug === "quang-trung-nguyen-hue") {
    return <QuangTrungGlaiveDiorama active={active} />;
  }

  // Riêng thẻ Lê Thánh Tông dùng Diorama "Thịnh Trị Hồng Đức — Hoàng Thành Nhật Nguyệt & Nhị Thập Bát Tú"
  if (slug === "le-thanh-tong") {
    return <LeThanhTongHongDucDiorama active={active} />;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-x-[-22%] top-[-14%] bottom-[12%] flex items-center justify-center transition-all duration-500 ease-out ${
        active ? "opacity-100 scale-100" : "opacity-0 scale-50"
      }`}
      style={{
        transform: active
          ? "translateZ(26px) translateY(-14px) scale(1.06)"
          : "translateZ(4px) translateY(10px) scale(0.55)",
        transformStyle: "preserve-3d",
      }}
    >
      {renderAuraBySlug(slug)}
    </div>
  );
}

function renderAuraBySlug(slug: string) {
  switch (slug) {
    // 1. LÊ THÁNH TÔNG — Bát Giác Hoàng Thành & Hội Tao Đàn Nhị Thập Bát Tú (28 ngôi sao)
    case "le-thanh-tong":
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className="absolute w-48 h-48 rounded-full blur-2xl opacity-75"
            style={{
              background:
                "radial-gradient(circle, rgba(246,196,83,0.68) 0%, rgba(224,132,48,0.28) 55%, transparent 78%)",
            }}
          />
          <svg
            viewBox="0 0 240 240"
            className="w-52 h-52 animate-[spin_26s_linear_infinite] drop-shadow-[0_0_12px_rgba(246,196,83,0.8)]"
          >
            {/* Khung Bát Giác Hoàng Thành kép đồng điệu tranh gốc */}
            <polygon
              points="120,14 195,45 226,120 195,195 120,226 45,195 14,120 45,45"
              fill="none"
              stroke="#F7CE68"
              strokeWidth="1.8"
              strokeOpacity="0.85"
            />
            <polygon
              points="120,28 185,55 212,120 185,185 120,212 55,185 28,120 55,55"
              fill="none"
              stroke="#F3A942"
              strokeWidth="1.1"
              strokeDasharray="6 4"
              strokeOpacity="0.75"
            />
            {/* Vòng Nhị Thập Bát Tú (28 tia & tinh tú) */}
            {Array.from({ length: 14 }).map((_, i) => {
              const angle = (i * 360) / 14;
              return (
                <g key={i} transform={`rotate(${angle} 120 120)`}>
                  <line
                    x1="120"
                    y1="34"
                    x2="120"
                    y2="48"
                    stroke="#FFE599"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="120" cy="22" r="2.2" fill="#FFF3C4" />
                </g>
              );
            })}
            <circle
              cx="120"
              cy="120"
              r="64"
              fill="none"
              stroke="#F7CE68"
              strokeWidth="1.2"
              strokeOpacity="0.6"
            />
          </svg>
        </div>
      );

    // 2. QUANG TRUNG — Ấn Triện Hoàng Đế & Hào Quang Lửa Chiến Xuân Kỷ Dậu
    case "quang-trung-nguyen-hue":
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className="absolute w-48 h-48 rounded-full blur-2xl opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(235,88,52,0.72) 0%, rgba(242,186,73,0.34) 55%, transparent 78%)",
            }}
          />
          <svg
            viewBox="0 0 240 240"
            className="w-52 h-52 animate-[spin_22s_linear_infinite] drop-shadow-[0_0_14px_rgba(235,95,52,0.85)]"
          >
            {/* Vòng lửa chiến thần tốc */}
            <circle
              cx="120"
              cy="120"
              r="96"
              fill="none"
              stroke="#FF7B54"
              strokeWidth="1.8"
              strokeDasharray="14 6 4 6"
            />
            <rect
              x="48"
              y="48"
              width="144"
              height="144"
              rx="14"
              fill="none"
              stroke="#F6C85F"
              strokeWidth="1.6"
              strokeOpacity="0.85"
            />
            <rect
              x="48"
              y="48"
              width="144"
              height="144"
              rx="14"
              fill="none"
              stroke="#FF6B4A"
              strokeWidth="1.3"
              strokeOpacity="0.7"
              transform="rotate(45 120 120)"
            />
            {Array.from({ length: 12 }).map((_, i) => (
              <path
                key={i}
                d="M120 12 L125 30 L120 25 L115 30 Z"
                fill="#FFD166"
                transform={`rotate(${i * 30} 120 120)`}
              />
            ))}
          </svg>
        </div>
      );

    // 3. TRẦN HƯNG ĐẠO — Hải Đồ Trận Pháp Đông A & Sóng Cọc Bạch Đằng Giang
    case "tran-hung-dao":
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className="absolute w-48 h-48 rounded-full blur-2xl opacity-75"
            style={{
              background:
                "radial-gradient(circle, rgba(78,205,154,0.58) 0%, rgba(226,184,87,0.34) 55%, transparent 78%)",
            }}
          />
          <svg
            viewBox="0 0 240 240"
            className="w-52 h-52 animate-[spin_28s_linear_infinite_reverse] drop-shadow-[0_0_12px_rgba(92,214,160,0.75)]"
          >
            {/* La bàn chiến lược thủy triều 8 hướng */}
            <circle
              cx="120"
              cy="120"
              r="98"
              fill="none"
              stroke="#E7C267"
              strokeWidth="1.6"
            />
            <circle
              cx="120"
              cy="120"
              r="80"
              fill="none"
              stroke="#6EE7B7"
              strokeWidth="1.4"
              strokeDasharray="10 5"
            />
            {Array.from({ length: 8 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 45} 120 120)`}>
                <polygon
                  points="120,10 126,32 120,27 114,32"
                  fill="#F4D06F"
                />
                <line
                  x1="120"
                  y1="34"
                  x2="120"
                  y2="54"
                  stroke="#6EE7B7"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </svg>
        </div>
      );

    // 4. NGUYỄN DU — Đã tách riêng sang component NguyenDuGrowingDiorama bên dưới
    case "nguyen-du":
      return null;

    // 5. LÝ CÔNG UẨN — Đã tách riêng sang component LyCongUanDragonDiorama bên dưới
    case "ly-cong-uan":
      return null;

    // 6. LÊ LỢI — Thần Quang Thuận Thiên Kiếm & Sóng Nước Hồ Lục Thủy
    case "le-loi":
    default:
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className="absolute w-48 h-48 rounded-full blur-2xl opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(244,201,93,0.72) 0%, rgba(82,196,154,0.38) 56%, transparent 80%)",
            }}
          />
          <svg
            viewBox="0 0 240 240"
            className="w-52 h-52 animate-[spin_30s_linear_infinite] drop-shadow-[0_0_14px_rgba(244,201,93,0.85)]"
          >
            {/* Gợn sóng đồng tâm Hồ Gươm */}
            <circle
              cx="120"
              cy="120"
              r="96"
              fill="none"
              stroke="#6EE7B7"
              strokeWidth="1.4"
              strokeDasharray="16 8"
            />
            <circle
              cx="120"
              cy="120"
              r="76"
              fill="none"
              stroke="#F7D06B"
              strokeWidth="1.8"
            />
            {/* 12 tia kiếm khí Thuận Thiên tỏa sáng */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1="120"
                y1="12"
                x2="120"
                y2={i % 2 === 0 ? "36" : "26"}
                stroke={i % 2 === 0 ? "#FFE699" : "#6EE7B7"}
                strokeWidth={i % 2 === 0 ? "2.2" : "1.4"}
                strokeLinecap="round"
                transform={`rotate(${i * 30} 120 120)`}
              />
            ))}
          </svg>
        </div>
      );
  }
}

/* ==========================================================================
   THỬ NGHIỆM RIÊNG CHO THẺ NGUYỄN DU: DIORAMA CẢNH MỌC DẦN (2.5D LIVING SCENE)
   - Lan can gỗ sơn son đỏ mở ngang ra bên trái
   - Cành đào cổ thụ mọc vươn từ gốc tới ngọn (stroke-dashoffset)
   - Hoa đào 5 cánh & nụ hồng bung nở theo nhịp cành mọc
   - Mưa cánh hoa đào rơi chao nghiêng trong gió xuân
   ========================================================================== */

const BLOSSOMS = [
  { x: 158, y: 103, r: 9.5, delay: 250, rot: 12 },
  { x: 194, y: 80, r: 11, delay: 330, rot: -18 },
  { x: 232, y: 54, r: 10, delay: 420, rot: 25 },
  { x: 262, y: 30, r: 8.5, delay: 510, rot: -8 },
  { x: 206, y: 38, r: 9.5, delay: 460, rot: 15 },
  { x: 225, y: 18, r: 8, delay: 550, rot: -22 },
  { x: 248, y: 74, r: 9, delay: 520, rot: 30 },
  { x: 158, y: 46, r: 9, delay: 470, rot: -14 },
  { x: 82, y: 78, r: 10, delay: 340, rot: 20 },
  { x: 42, y: 48, r: 9.5, delay: 460, rot: -16 },
  { x: 56, y: 22, r: 8, delay: 540, rot: 10 },
];

const BUDS = [
  { x: 176, y: 90, delay: 300 },
  { x: 216, y: 66, delay: 390 },
  { x: 268, y: 64, delay: 580 },
  { x: 150, y: 72, delay: 380 },
  { x: 64, y: 58, delay: 410 },
  { x: 20, y: 30, delay: 560 },
  { x: 190, y: 56, delay: 430 },
];

const MIDGROUND_PETALS = [
  { left: "78%", top: "8%", dur: "3.4s", delay: "0.35s", size: 9 },
  { left: "62%", top: "4%", dur: "3.9s", delay: "0.9s", size: 8 },
  { left: "88%", top: "18%", dur: "3.2s", delay: "1.4s", size: 7 },
  { left: "32%", top: "10%", dur: "4.1s", delay: "0.6s", size: 8 },
  { left: "50%", top: "14%", dur: "3.6s", delay: "1.8s", size: 7 },
];

const FOREGROUND_PETALS = [
  { left: "84%", top: "10%", dur: "3.1s", delay: "0.35s", size: 10.5 },
  { left: "54%", top: "5%", dur: "3.7s", delay: "1.05s", size: 9 },
  { left: "92%", top: "24%", dur: "2.9s", delay: "1.65s", size: 8.5 },
  { left: "34%", top: "14%", dur: "3.5s", delay: "2.1s", size: 9.5 },
  { left: "68%", top: "18%", dur: "3.3s", delay: "0.75s", size: 8 },
];

function PeachBlossomSvg({
  x,
  y,
  r,
  delay,
  rot,
  active,
}: {
  x: number;
  y: number;
  r: number;
  delay: number;
  rot: number;
  active: boolean;
}) {
  return (
    <g
      style={{
        transformOrigin: `${x}px ${y}px`,
        transform: active
          ? `scale(1) rotate(${rot}deg)`
          : `scale(0) rotate(${rot - 40}deg)`,
        opacity: active ? 1 : 0,
        transition: active
          ? `transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}ms, opacity 220ms ease-out ${delay}ms`
          : "transform 180ms ease-in 0ms, opacity 150ms ease-in 0ms",
      }}
    >
      {/* 5 cánh hoa đào hồng phai */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg} ${x} ${y})`}>
          <ellipse
            cx={x}
            cy={y - r * 0.56}
            rx={r * 0.42}
            ry={r * 0.56}
            fill="#F493A7"
            stroke="#FFD9E2"
            strokeWidth="0.6"
          />
          <ellipse
            cx={x}
            cy={y - r * 0.44}
            rx={r * 0.24}
            ry={r * 0.34}
            fill="#FFC6D3"
          />
        </g>
      ))}
      {/* Nhụy đỏ thẫm & phấn vàng */}
      <circle cx={x} cy={y} r={r * 0.22} fill="#9B2639" />
      <circle cx={x - r * 0.12} cy={y - r * 0.1} r="0.9" fill="#FFE599" />
      <circle cx={x + r * 0.13} cy={y - r * 0.08} r="0.9" fill="#FFE599" />
      <circle cx={x} cy={y + r * 0.14} r="0.9" fill="#FFE599" />
    </g>
  );
}

function NguyenDuGrowingDiorama({ active }: { active: boolean }) {
  const branchStyle = (delayMs: number, durationMs = 540): React.CSSProperties => ({
    strokeDasharray: 1,
    strokeDashoffset: active ? 0 : 1,
    transition: active
      ? `stroke-dashoffset ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`
      : "stroke-dashoffset 200ms ease-in 0ms",
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-[-28%] top-[-14%] bottom-[6%] overflow-visible"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* -------------------------------------------------------------------
          TẦNG 2A (Z = 14px): ÁNH TRĂNG GIẤY DÓ & KHUNG TRANH MỰC TÀU TỰ VẼ NÉT
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transform: active
            ? "translateZ(14px) translateY(-8px)"
            : "translateZ(2px) translateY(6px)",
          transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div
          className={`absolute left-[14%] right-[10%] top-[12%] bottom-[16%] rounded-full blur-2xl transition-opacity duration-500 ${
            active ? "opacity-90" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(252,238,208,0.7) 0%, rgba(244,184,196,0.34) 52%, transparent 78%)",
          }}
        />

        <svg viewBox="0 0 280 340" className="w-full h-full overflow-visible">
          {/* Khung tranh mực tàu viền ánh ngà tự vẽ nét chạy quanh chu vi (khớp khung gốc nguyendu.jpg) */}
          <rect
            x="76"
            y="68"
            width="98"
            height="168"
            fill="rgba(252, 240, 222, 0.08)"
            stroke="#EAD8C0"
            strokeWidth="1.6"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              opacity: active ? 0.78 : 0,
              filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.42))",
              transition: active
                ? "stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1) 20ms, opacity 220ms ease-out 20ms"
                : "stroke-dashoffset 180ms ease-in 0ms, opacity 150ms ease-in 0ms",
            }}
          />
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          TẦNG 2B (Z = 23px): HÀNG RÀO / LAN CAN GỖ SƠN SON ĐỎ TRƯỢT MỞ SANG TRÁI
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transform: active
            ? "translateZ(23px) translateY(-10px)"
            : "translateZ(4px) translateY(6px)",
          transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <svg
          viewBox="0 0 280 340"
          className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.46)]"
        >
          <defs>
            <linearGradient id="nd-fence-post" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A63E3A" stopOpacity="1" />
              <stop offset="68%" stopColor="#8E322E" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#722421" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="nd-fence-rail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C1504A" />
              <stop offset="50%" stopColor="#9E3A36" />
              <stop offset="100%" stopColor="#7D2A27" />
            </linearGradient>
          </defs>

          <g
            style={{
              transformOrigin: "116px 176px",
              transform: active
                ? "scaleX(1) translateX(0px)"
                : "scaleX(0.12) translateX(24px)",
              opacity: active ? 1 : 0,
              transition: active
                ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1) 70ms, opacity 260ms ease-out 70ms"
                : "transform 200ms ease-in 0ms, opacity 150ms ease-in 0ms",
            }}
          >
            {/* Cột dọc lan can đỏ mờ dần xuống chân giống tranh gốc */}
            <rect x="14" y="164" width="11" height="74" rx="1.5" fill="url(#nd-fence-post)" />
            <rect x="52" y="164" width="11" height="78" rx="1.5" fill="url(#nd-fence-post)" />
            <rect x="88" y="164" width="10" height="70" rx="1.5" fill="url(#nd-fence-post)" />
            {/* Thanh xà ngang bên dưới */}
            <rect x="4" y="186" width="110" height="5" rx="1.5" fill="#7D2926" opacity="0.9" />
            {/* Thanh tay vịn sơn son chính */}
            <rect
              x="0"
              y="157"
              width="118"
              height="12"
              rx="2"
              fill="url(#nd-fence-rail)"
              stroke="#E69A94"
              strokeWidth="0.75"
              strokeOpacity="0.7"
            />
            {/* Đầu trụ trang trí cổ truyền */}
            <rect x="12" y="152" width="15" height="5" rx="1.5" fill="#C95953" />
            <rect x="50" y="152" width="15" height="5" rx="1.5" fill="#C95953" />
          </g>
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          TẦNG 2C (Z = 33px): CÀNH ĐÀO CỔ THỤ MỌC DẦN & HOA ĐÀO 5 CÁNH NỞ TUẦN TỰ
          (Nằm nổi phía trước Lan can đỏ & phía sau Nàng Thúy Kiều Z = 46px)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transform: active
            ? "translateZ(33px) translateY(-12px)"
            : "translateZ(6px) translateY(6px)",
          transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <svg
          viewBox="0 0 280 340"
          className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.48)]"
        >
          <g strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Cành chính vươn dài từ sau vai trái nàng Kiều lên góc trên phải */}
            <path
              d="M 96 168 C 118 130, 156 102, 198 78 C 226 62, 248 42, 270 20"
              pathLength={1}
              stroke="#EAD6BE"
              strokeWidth="7.4"
              strokeOpacity={active ? 0.58 : 0}
              style={branchStyle(40, 560)}
            />
            <path
              d="M 96 168 C 118 130, 156 102, 198 78 C 226 62, 248 42, 270 20"
              pathLength={1}
              stroke="#3A2D28"
              strokeWidth="5.4"
              strokeOpacity={active ? 1 : 0}
              style={branchStyle(40, 560)}
            />

            {/* Cành vươn sang bên trái phía trên đầu nàng Kiều */}
            <path
              d="M 114 134 C 98 100, 74 70, 38 46 C 26 39, 16 31, 8 22"
              pathLength={1}
              stroke="#EAD6BE"
              strokeWidth="5.2"
              strokeOpacity={active ? 0.52 : 0}
              style={branchStyle(125, 520)}
            />
            <path
              d="M 114 134 C 98 100, 74 70, 38 46 C 26 39, 16 31, 8 22"
              pathLength={1}
              stroke="#3A2D28"
              strokeWidth="3.6"
              strokeOpacity={active ? 1 : 0}
              style={branchStyle(125, 520)}
            />

            {/* Nhánh con vươn thẳng lên trời bên phải */}
            <path
              d="M 178 90 C 188 62, 206 38, 228 14"
              pathLength={1}
              stroke="#463731"
              strokeWidth="2.8"
              strokeOpacity={active ? 1 : 0}
              style={branchStyle(215, 440)}
            />

            {/* Nhánh ngang đỡ chùm hoa bên phải */}
            <path
              d="M 206 74 C 228 78, 250 74, 274 63"
              pathLength={1}
              stroke="#463731"
              strokeWidth="2.4"
              strokeOpacity={active ? 1 : 0}
              style={branchStyle(265, 420)}
            />

            {/* Nhánh non giữa đỉnh thẻ */}
            <path
              d="M 150 110 C 148 80, 152 56, 162 32"
              pathLength={1}
              stroke="#463731"
              strokeWidth="2.3"
              strokeOpacity={active ? 1 : 0}
              style={branchStyle(235, 420)}
            />

            {/* Nhánh non góc trên trái */}
            <path
              d="M 74 72 C 68 52, 61 35, 54 16"
              pathLength={1}
              stroke="#463731"
              strokeWidth="2.1"
              strokeOpacity={active ? 1 : 0}
              style={branchStyle(275, 400)}
            />
          </g>

          {/* Nụ đào hồng thắm bật mầm */}
          {BUDS.map((b, idx) => (
            <circle
              key={idx}
              cx={b.x}
              cy={b.y}
              r="3.2"
              fill="#FF9EB5"
              stroke="#FFF0F3"
              strokeWidth="0.7"
              style={{
                transformOrigin: `${b.x}px ${b.y}px`,
                transform: active ? "scale(1)" : "scale(0)",
                opacity: active ? 1 : 0,
                transition: active
                  ? `transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1) ${b.delay}ms, opacity 200ms ease-out ${b.delay}ms`
                  : "all 150ms ease-in 0ms",
              }}
            />
          ))}

          {/* Hoa đào 5 cánh bung nở nối tiếp */}
          {BLOSSOMS.map((fl, idx) => (
            <PeachBlossomSvg
              key={idx}
              x={fl.x}
              y={fl.y}
              r={fl.r}
              delay={fl.delay}
              rot={fl.rot}
              active={active}
            />
          ))}
        </svg>

        {/* Cánh hoa đào rơi lớp giữa (Sau lưng Nàng Kiều & Nguyễn Du) */}
        {active &&
          MIDGROUND_PETALS.map((p, i) => (
            <span
              key={i}
              className="dvkt-petal absolute block rounded-tl-full rounded-br-full bg-gradient-to-br from-[#FFD6E0] to-[#F28CA0] shadow-[0_0_6px_rgba(255,183,197,0.7)]"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${Math.round(p.size * 0.68)}px`,
                animationDuration: p.dur,
                animationDelay: p.delay,
              }}
            />
          ))}
      </div>
    </div>
  );
}

/**
 * Lớp cánh hoa đào bay lất phất phía trước tà áo Nguyễn Du (Z = 68px)
 */
export function NguyenDuForegroundPetals({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-[-16%] inset-y-[-10%] overflow-visible"
      style={{ transform: "translateZ(68px)" }}
    >
      {FOREGROUND_PETALS.map((p, i) => (
        <span
          key={i}
          className="dvkt-petal absolute block rounded-tl-full rounded-br-full bg-gradient-to-br from-[#FFE3EA] to-[#F48FA4] shadow-[0_2px_8px_rgba(244,143,164,0.65)]"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 0.65)}px`,
            animationDuration: p.dur,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   DIORAMA RIÊNG CHO THẺ LÝ CÔNG UẨN: "THĂNG LONG PHI VÂN" (CHIẾU DỜI ĐÔ 1010)
   - Rồng vàng Thăng Long tách lớp riêng bay vút nhẹ lên phía sau Đức Thái Tổ
   - Rồng lượn sóng nhẹ nhàng lặp lại liên tục trên không trung
   - Nhiều tầng mây vàng Tường Vân thời Lý (vân xoắn đầu Như Ý) đung đưa đa chiều
   ========================================================================== */

const THANG_LONG_SPARKS = [
  { left: "16%", bottom: "24%", dur: "2.8s", delay: "0.2s", size: 5 },
  { left: "82%", bottom: "30%", dur: "3.3s", delay: "0.7s", size: 4.5 },
  { left: "26%", bottom: "42%", dur: "3.0s", delay: "1.3s", size: 4 },
  { left: "74%", bottom: "18%", dur: "3.5s", delay: "1.8s", size: 5 },
  { left: "50%", bottom: "22%", dur: "3.1s", delay: "0.95s", size: 4 },
];

/**
 * Cụm mây vàng Tường Vân cổ phong (có viền kim nhũ sáng và đường vân xoắn Như Ý)
 */
function TuongVanCloudSvg({
  idSuffix,
  flip = false,
  className = "",
}: {
  idSuffix: string;
  flip?: boolean;
  className?: string;
}) {
  const gradId = `lcu-cloud-grad-${idSuffix}`;
  const glowId = `lcu-cloud-rim-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 180 76"
      className={`overflow-visible ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF4C6" stopOpacity="0.96" />
          <stop offset="46%" stopColor="#F4C152" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#B8791E" stopOpacity="0.86" />
        </linearGradient>
        <linearGradient id={glowId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF9DF" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#FFE184" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#E6A93B" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Đuôi mây kéo nhẹ phía sau tạo chiều sâu */}
      <path
        d="M 8 56 C -4 55, -10 47, 2 45 C 12 43, 20 33, 34 35 C 44 26, 62 28, 70 38 L 68 58 Z"
        fill="#D69530"
        fillOpacity="0.65"
      />

      {/* Thân mây Tường Vân 4 đỉnh uốn lượn */}
      <path
        d="M 22 58
           C 8 58, 5 42, 18 37
           C 20 22, 39 17, 53 26
           C 63 8, 95 7, 108 24
           C 122 15, 144 20, 147 35
           C 162 37, 166 53, 150 58
           C 162 58, 172 54, 177 50
           C 171 61, 155 64, 138 62
           L 26 62 Z"
        fill={`url(#${gradId})`}
        stroke={`url(#${glowId})`}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Họa tiết vân xoắn ốc đầu Như Ý đặc trưng mỹ thuật thời Lý */}
      <g
        fill="none"
        stroke="#FFF7D8"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeOpacity="0.82"
      >
        <path d="M 30 49 C 21 49, 19 37, 29 35 C 37 34, 40 42, 34 45" />
        <path d="M 67 39 C 68 24, 91 22, 95 36 C 97 44, 88 49, 81 45" />
        <path d="M 118 47 C 129 48, 134 37, 125 33 C 118 30, 114 37, 119 40" />
        <path d="M 48 53 C 68 49, 98 50, 126 55" strokeOpacity="0.55" />
      </g>
    </svg>
  );
}

function LyCongUanDragonDiorama({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-visible"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* -------------------------------------------------------------------
          TẦNG 2A (Z = 16px): HÀO QUANG HOÀNG KIM & BỨC TRƯỚNG THIÊN ĐÔ TỰ VẼ NÉT
          ------------------------------------------------------------------- */}
      <div
        className={`absolute inset-x-[-22%] top-[-14%] bottom-[6%] transition-all duration-500 ease-out ${
          active ? "opacity-100 scale-100" : "opacity-0 scale-80"
        }`}
        style={{
          transform: active
            ? "translateZ(16px) translateY(-10px)"
            : "translateZ(2px) translateY(8px)",
        }}
      >
        {/* Vầng sáng Long Khí Thăng Long */}
        <div
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle at 46% 38%, rgba(255,222,122,0.78) 0%, rgba(219,154,48,0.38) 52%, transparent 78%)",
          }}
        />

        {/* Khung bức trướng Bình phong cổ đồng điệu tranh gốc + Khúc thân rồng uốn bên phải */}
        <svg viewBox="0 0 280 340" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="lcu-screen-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6C4D23" stopOpacity="0.5" />
              <stop offset="72%" stopColor="#4A3316" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#33220E" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lcu-tail-coil" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ECC56A" />
              <stop offset="55%" stopColor="#C8963E" />
              <stop offset="100%" stopColor="#8F611B" />
            </linearGradient>
          </defs>

          {/* Nền bức trướng mở ra phía sau Vua */}
          <rect
            x="66"
            y="34"
            width="138"
            height="232"
            rx="2"
            fill="url(#lcu-screen-bg)"
          />

          {/* Viền vàng Bức trướng Thiên Đô tự chạy nét */}
          <rect
            x="66"
            y="34"
            width="138"
            height="232"
            rx="2"
            fill="none"
            stroke="#F6D275"
            strokeWidth="1.6"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              opacity: active ? 0.72 : 0,
              filter: "drop-shadow(0 0 5px rgba(255,214,102,0.55))",
              transition: active
                ? "stroke-dashoffset 520ms cubic-bezier(0.22, 1, 0.36, 1) 30ms, opacity 220ms ease-out 30ms"
                : "stroke-dashoffset 180ms ease-in, opacity 140ms ease-in",
            }}
          />

          {/* Tia sáng Thiên Đô mảnh tỏa nhẹ phía trên */}
          {[-26, -13, 0, 13, 26].map((deg, idx) => (
            <line
              key={idx}
              x1="135"
              y1="118"
              x2="135"
              y2="18"
              stroke="#FFE89E"
              strokeWidth={idx === 2 ? "1.6" : "1.1"}
              strokeOpacity="0.42"
              strokeDasharray="4 3"
              transform={`rotate(${deg} 135 118)`}
            />
          ))}

          {/* Khúc thân rồng vàng uốn lượn bên phải sau vai Vua (ẩn hiện trong mây) */}
          <g
            className={active ? "dvkt-dragon-soar" : ""}
            style={{ animationDelay: "-0.55s" }}
          >
            <path
              d="M 176 124 C 216 126, 248 150, 252 184 C 255 212, 234 234, 206 236 C 224 220, 232 198, 226 176 C 220 156, 198 144, 174 142 Z"
              fill="url(#lcu-tail-coil)"
              stroke="#6E4711"
              strokeWidth="1.4"
              opacity="0.9"
            />
            <path
              d="M 218 130 Q 232 124 229 137 Q 244 136 239 150 Q 254 152 247 166"
              fill="none"
              stroke="#FFE38E"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.85"
            />
          </g>
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          TẦNG 2B (Z = 26px): MÂY VÀNG TƯỜNG VÂN HẬU CẢNH (TRÊN PHẢI & TRÊN TRÁI)
          ------------------------------------------------------------------- */}
      <div
        className={`absolute inset-x-[-28%] top-[-12%] bottom-[10%] transition-all duration-500 ease-out ${
          active ? "opacity-95" : "opacity-0"
        }`}
        style={{
          transform: active
            ? "translateZ(26px) translateY(-12px) scale(1)"
            : "translateZ(4px) translateY(10px) scale(0.72)",
        }}
      >
        <div
          className={`absolute right-[-2%] top-[7%] w-[56%] drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)] ${
            active ? "dvkt-cloud-sway-right" : ""
          }`}
          style={{ animationDuration: "5.4s" }}
        >
          <TuongVanCloudSvg idSuffix="back-tr" flip />
        </div>

        <div
          className={`absolute left-[-2%] top-[12%] w-[48%] opacity-85 drop-shadow-[0_6px_12px_rgba(0,0,0,0.38)] ${
            active ? "dvkt-cloud-sway-left" : ""
          }`}
          style={{ animationDuration: "4.8s", animationDelay: "-1.1s" }}
        >
          <TuongVanCloudSvg idSuffix="back-tl" />
        </div>
      </div>

      {/* -------------------------------------------------------------------
          TẦNG 2C (Z = 39px): RỒNG VÀNG THĂNG LONG BAY LÊN & UỐN LƯỢN LẶP LẠI
          (Khớp chuẩn khung Full-Height 1:1.70 object-cover object-center + Parallax trung gian riêng)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transformStyle: "preserve-3d",
          transform:
            "translateZ(39px) translate3d(var(--aura-px-x, 0px), var(--aura-px-y, 0px), 0px)",
        }}
      >
        <div
          className={`absolute inset-0 overflow-visible ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transformOrigin: "50% 90%",
            transform: active
              ? "translateY(-22px) translateX(-7px) scale(1.11)"
              : "translateY(16px) translateX(0px) scale(0.94)",
            transition: active
              ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out"
              : "transform 260ms ease-in, opacity 180ms ease-in",
          }}
        >
          <div
            className={active ? "w-full h-full dvkt-dragon-soar" : "w-full h-full"}
          >
            <img
              src="/images/cutouts/ly-cong-uan-dragon.webp"
              alt=""
              draggable={false}
              className="w-full h-full object-cover object-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.62)]"
              style={{
                filter: "drop-shadow(0 0 10px rgba(255, 212, 96, 0.44))",
              }}
            />
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------------
          TẦNG 2D (Z = 50px): MÂY VÀNG TRUNG CẢNH ÔM CỔ RỒNG & ĐUNG ĐƯA HAI BÊN VUA
          ------------------------------------------------------------------- */}
      <div
        className={`absolute inset-x-[-28%] top-[-6%] bottom-[6%] ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: active
            ? "translateZ(50px) translateY(-14px) scale(1)"
            : "translateZ(8px) translateY(8px) scale(0.75)",
          transition: active
            ? "transform 560ms cubic-bezier(0.22, 1, 0.36, 1) 70ms, opacity 280ms ease-out 70ms"
            : "transform 220ms ease-in, opacity 160ms ease-in",
        }}
      >
        <div
          className={`absolute left-[-2%] top-[27%] w-[58%] drop-shadow-[0_8px_14px_rgba(0,0,0,0.48)] ${
            active ? "dvkt-cloud-sway-left" : ""
          }`}
          style={{ animationDuration: "4.3s" }}
        >
          <TuongVanCloudSvg idSuffix="mid-l" />
        </div>

        <div
          className={`absolute right-[-4%] top-[36%] w-[56%] drop-shadow-[0_8px_14px_rgba(0,0,0,0.48)] ${
            active ? "dvkt-cloud-sway-right" : ""
          }`}
          style={{ animationDuration: "4.9s", animationDelay: "-0.7s" }}
        >
          <TuongVanCloudSvg idSuffix="mid-r" flip />
        </div>

        <div
          className={`absolute left-[-5%] top-[54%] w-[44%] opacity-90 drop-shadow-[0_6px_10px_rgba(0,0,0,0.42)] ${
            active ? "dvkt-cloud-sway-right" : ""
          }`}
          style={{ animationDuration: "5.1s", animationDelay: "-1.5s" }}
        >
          <TuongVanCloudSvg idSuffix="mid-ll" />
        </div>
      </div>
    </div>
  );
}

/**
 * Lớp mây tơ vàng tiền cảnh & hạt sáng Long Khí bay nhẹ phía trước tà áo Vua Lý Công Uẩn (Z = 68px)
 */
export function LyCongUanForegroundClouds({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-[-18%] inset-y-[-8%] overflow-visible"
      style={{ transform: "translateZ(68px)" }}
    >
      {/* Làn mây vàng mỏng bồng bềnh dưới chân áo bào bên trái */}
      <div
        className="absolute left-[-4%] bottom-[13%] w-[46%] opacity-80 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] dvkt-cloud-sway-right"
        style={{ animationDuration: "4.5s" }}
      >
        <TuongVanCloudSvg idSuffix="fg-l" />
      </div>

      {/* Làn mây vàng mỏng bồng bềnh góc dưới bên phải */}
      <div
        className="absolute right-[-4%] bottom-[16%] w-[42%] opacity-75 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] dvkt-cloud-sway-left"
        style={{ animationDuration: "5.0s", animationDelay: "-0.9s" }}
      >
        <TuongVanCloudSvg idSuffix="fg-r" flip />
      </div>

      {/* Hạt sáng Long Khí Thăng Long bay nhẹ từ dưới lên */}
      {THANG_LONG_SPARKS.map((sp, i) => (
        <span
          key={i}
          className="dvkt-spark-rise absolute rounded-full bg-[#FFE694] shadow-[0_0_8px_#FFD25A]"
          style={{
            left: sp.left,
            bottom: sp.bottom,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDuration: sp.dur,
            animationDelay: sp.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   DIORAMA RIÊNG CHO THẺ LÊ LỢI: "THUẬN THIÊN QUY BI" (KIẾN TẠO TUẦN TỰ 4 NHỊP)
   - Nhịp 1 (0–340ms): Vẽ nét Khung Hồi Văn cổ & đóng 4 ô vuông góc lần lượt
   - Nhịp 2 (130–620ms): Rùa Đá đặt nền vững chãi → Bia Vĩnh Lăng mọc trượt từ mai Rùa lên
   - Nhịp 3 (420–920ms): Khắc từng cột Kim Văn trên mặt bia (phải→trái) + Vẽ nét Sóng Xoắn Hồ Lục Thủy cuộn ra từ hai bên mai Rùa
   - Nhịp 4 (760–1100ms): Đóng Ấn Triện Đỏ "Thuận Thiên" ở góc bia + Vòng gợn sóng vàng dưới mũi gươm
   ========================================================================== */

const THUAN_THIEN_EMBERS = [
  { left: "48%", bottom: "16%", dur: "3.1s", delay: "0.55s", size: 4 },
  { left: "53%", bottom: "28%", dur: "3.5s", delay: "1.1s", size: 3.5 },
  { left: "46%", bottom: "40%", dur: "3.0s", delay: "1.65s", size: 3.5 },
  { left: "51%", bottom: "21%", dur: "3.7s", delay: "2.2s", size: 4 },
  { left: "54%", bottom: "47%", dur: "3.3s", delay: "0.85s", size: 3 },
];

// 5 cột Kim Văn khắc trên Bia Vĩnh Lăng — chạy nét tuần tự từ PHẢI sang TRÁI theo lối cổ
const STELE_INSCRIPTION_COLUMNS = [
  {
    d: "M 49 12 L 49 24 M 46 17 L 52 17 M 49 29 L 49 46 M 47 37 L 51 35 M 49 52 L 49 71 M 46 61 L 52 62 M 49 77 L 49 95",
    delay: "490ms",
  },
  {
    d: "M 40 12 L 40 28 M 37 20 L 43 19 M 40 33 L 40 50 M 38 42 L 42 42 M 40 56 L 40 76 M 37 66 L 43 65 M 40 82 L 40 96",
    delay: "565ms",
  },
  {
    d: "M 31 11 L 31 26 M 28 18 L 34 18 M 31 32 L 31 53 M 28 41 L 34 43 M 31 59 L 31 75 M 29 68 L 33 67 M 31 81 L 31 96",
    delay: "640ms",
  },
  {
    d: "M 22 12 L 22 30 M 19 21 L 25 22 M 22 36 L 22 52 M 20 45 L 24 44 M 22 58 L 22 77 M 19 67 L 25 68 M 22 83 L 22 95",
    delay: "715ms",
  },
  {
    d: "M 13 14 L 13 28 M 10 21 L 16 20 M 13 34 L 13 51 M 11 43 L 15 44 M 13 57 L 13 73 M 10 65 L 16 65 M 13 79 L 13 92",
    delay: "790ms",
  },
];

// Các đường nét sóng nước xoắn ốc Hồ Lục Thủy mọc cuộn từ chân Rùa Đá ra hai bên
const LUC_THUY_SCROLL_WAVES = [
  // Cuộn sóng lớn bên trái thân bia (gợi nét xoắn thủy mặc trong tranh gốc)
  {
    d: "M 92 178 C 66 176, 38 164, 30 142 C 23 122, 38 104, 56 108 C 69 111, 74 126, 64 134 C 56 140, 46 135, 48 126",
    stroke: "#D7E6E0",
    width: 2.3,
    delay: "420ms",
    dur: "540ms",
  },
  // Cuộn sóng phụ thứ hai vươn thấp hơn bên trái Rùa Đá
  {
    d: "M 86 190 C 56 194, 24 188, 12 168 C 3 153, 15 136, 31 141 C 42 145, 44 157, 36 162",
    stroke: "#9EC0B6",
    width: 1.9,
    delay: "495ms",
    dur: "500ms",
  },
  // Sợi sóng ánh vàng mảnh đan xen phía trái (rẽ nước Kim Quy)
  {
    d: "M 94 184 C 66 184, 36 174, 24 156 C 17 144, 25 129, 39 131 C 48 133, 52 142, 46 147",
    stroke: "#EBD08A",
    width: 1.25,
    delay: "560ms",
    dur: "480ms",
  },
  // Cuộn sóng dài lượn ngang đáy mai Rùa sang phải về phía mũi gươm
  {
    d: "M 64 198 C 102 192, 142 194, 178 186 C 198 182, 214 170, 208 156 C 203 145, 188 145, 184 154 C 181 161, 189 167, 195 163",
    stroke: "#CBE0D9",
    width: 2.0,
    delay: "520ms",
    dur: "560ms",
  },
  // Cuộn sóng mảnh phía trên bên phải tấm bia (cân đối phía sau vai Vua)
  {
    d: "M 148 112 C 166 104, 188 94, 200 106 C 209 115, 201 130, 188 128 C 180 127, 177 119, 183 115",
    stroke: "#D4E4DE",
    width: 1.8,
    delay: "610ms",
    dur: "460ms",
  },
  // Đường gợn nước mảnh chân bệ đá
  {
    d: "M 22 206 C 64 198, 118 205, 166 198 C 192 194, 216 196, 234 188",
    stroke: "#DFC47D",
    width: 1.2,
    delay: "650ms",
    dur: "440ms",
  },
];

function LeLoiSteleDiorama({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-visible"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* -------------------------------------------------------------------
          NHỊP 1 (Z = 16px | 0–340ms): HÀO QUANG & VẼ NÉT KHUNG HỒI VĂN CỔ
          ------------------------------------------------------------------- */}
      <div
        className={`absolute inset-x-[-22%] top-[-16%] bottom-[10%] transition-opacity duration-500 ease-out ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: active
            ? "translateZ(16px) translateY(-10px)"
            : "translateZ(2px) translateY(8px)",
          transition: active
            ? "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease-out"
            : "transform 220ms ease-in, opacity 180ms ease-in",
        }}
      >
        {/* Vầng sáng bình minh Lam Sơn dịu nhẹ phía sau bia */}
        <div
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle at 42% 36%, rgba(244,209,122,0.52) 0%, rgba(140,182,172,0.3) 48%, transparent 78%)",
          }}
        />

        {/* Khung Hồi Văn cổ tự vẽ nét viền (stroke-draw) rồi đóng 4 ô vuông góc lần lượt */}
        <svg viewBox="0 0 260 300" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ll-frame-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5C4D41" stopOpacity="0.44" />
              <stop offset="72%" stopColor="#3B332C" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1D1B18" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ll-frame-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5DC93" />
              <stop offset="55%" stopColor="#C8A04E" />
              <stop offset="100%" stopColor="#8A6C32" />
            </linearGradient>
          </defs>

          {/* Mặt nền khung cổ mờ nhẹ xuất hiện sau khi viền chạy được nửa vòng */}
          <path
            d="M 52 42 L 188 42 L 188 55 L 177 55 L 177 202 L 188 202 L 188 215 L 52 215 L 52 202 L 63 202 L 63 55 L 52 55 Z"
            fill="url(#ll-frame-fill)"
            style={{
              opacity: active ? 1 : 0,
              transition: active
                ? "opacity 360ms ease-out 140ms"
                : "opacity 160ms ease-in",
            }}
          />

          {/* Đường viền Khung Hồi Văn tự vẽ nét chạy quanh chu vi */}
          <path
            d="M 52 42 L 188 42 L 188 55 L 177 55 L 177 202 L 188 202 L 188 215 L 52 215 L 52 202 L 63 202 L 63 55 L 52 55 Z"
            fill="none"
            stroke="url(#ll-frame-gold)"
            strokeWidth="2.4"
            strokeLinejoin="miter"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              transition: active
                ? "stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1) 20ms"
                : "stroke-dashoffset 180ms ease-in",
            }}
          />

          {/* Đường chỉ mảnh trang trí lồng trong khung */}
          <rect
            x="69"
            y="49"
            width="102"
            height="159"
            fill="none"
            stroke="#E7CA80"
            strokeOpacity="0.4"
            strokeWidth="0.9"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              transition: active
                ? "stroke-dashoffset 440ms ease-out 110ms"
                : "stroke-dashoffset 160ms ease-in",
            }}
          />

          {/* 4 ô vuông hồi văn 4 góc bật sáng lần lượt theo chiều kim đồng hồ */}
          {[
            { x: 54, y: 44, delay: "160ms" },
            { x: 178, y: 44, delay: "215ms" },
            { x: 178, y: 205, delay: "270ms" },
            { x: 54, y: 205, delay: "325ms" },
          ].map((c, idx) => (
            <g
              key={idx}
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
                transform: active ? "scale(1)" : "scale(0)",
                opacity: active ? 1 : 0,
                transition: active
                  ? `transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1) ${c.delay}, opacity 180ms ease-out ${c.delay}`
                  : "transform 150ms ease-in, opacity 120ms ease-in",
              }}
            >
              <rect
                x={c.x}
                y={c.y}
                width="8"
                height="8"
                fill="#F4DA92"
                stroke="#423218"
                strokeWidth="0.8"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 3A (Z = 25px | 420–860ms): NÉT SÓNG XOẮN HỒ LỤC THỦY VẼ TỪ CHÂN RÙA RA
          (Thay hẳn mây phồng đung đưa — dùng kỹ thuật vẽ nét cuộn như cành cây mọc)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-[-24%] top-[-8%] bottom-[8%] overflow-visible"
        style={{
          transform: "translateZ(25px) translateY(-10px)",
        }}
      >
        <svg viewBox="0 0 260 280" className="w-full h-full overflow-visible">
          {LUC_THUY_SCROLL_WAVES.map((w, idx) => (
            <path
              key={idx}
              d={w.d}
              fill="none"
              stroke={w.stroke}
              strokeWidth={w.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.92 : 0,
                filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.45))",
                transition: active
                  ? `stroke-dashoffset ${w.dur} cubic-bezier(0.22, 1, 0.36, 1) ${w.delay}, opacity 180ms ease-out ${w.delay}`
                  : "stroke-dashoffset 180ms ease-in, opacity 140ms ease-in",
              }}
            />
          ))}
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 2B (Z = 31px | 250–780ms): TẤM BIA VĨNH LĂNG MỌC TRƯỢT TỪ MAI RÙA LÊN
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-0 top-0 aspect-[2/2.85] overflow-visible"
        style={{
          transformOrigin: "50% 88%",
          transform: active
            ? "translateZ(31px) translateY(-14px) translateX(-8px) scale(1.12)"
            : "translateZ(6px) translateY(24px) translateX(2px) scale(1.02)",
          clipPath: active
            ? "inset(0% 0% 0% 0%)"
            : "inset(44% 0% 54% 0%)",
          opacity: active ? 1 : 0,
          transition: active
            ? "transform 560ms cubic-bezier(0.22, 1, 0.36, 1) 240ms, clip-path 560ms cubic-bezier(0.22, 1, 0.36, 1) 240ms, opacity 220ms ease-out 240ms"
            : "transform 220ms ease-in, clip-path 200ms ease-in, opacity 160ms ease-in",
        }}
      >
        <img
          src="/images/cutouts/le-loi-stele-slab.webp"
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-top drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)]"
        />

        {/* NHỊP 3B (440–920ms): KHẮC TỪNG CỘT KIM VĂN TRÊN MẶT BIA (PHẢI → TRÁI) */}
        <div
          className={`absolute pointer-events-none ${
            active ? "dvkt-inscription-pulse" : ""
          }`}
          style={{
            left: "32.5%",
            top: "16.8%",
            width: "22.5%",
            height: "24.5%",
            transform: "rotate(-15.5deg)",
            transformOrigin: "50% 50%",
          }}
        >
          <svg
            viewBox="0 0 60 110"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            {/* Viền chỉ vàng lòng bia tự vẽ trước khi chữ hiện */}
            <rect
              x="4"
              y="5"
              width="52"
              height="99"
              rx="1.5"
              fill="none"
              stroke="#F7DA8C"
              strokeWidth="1.0"
              strokeOpacity="0.65"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                transition: active
                  ? "stroke-dashoffset 360ms ease-out 430ms"
                  : "stroke-dashoffset 150ms ease-in",
              }}
            />

            {/* 5 cột văn bia cổ chạy nét khắc từ trên xuống, lần lượt cột phải → cột trái */}
            {STELE_INSCRIPTION_COLUMNS.map((col, idx) => (
              <path
                key={idx}
                d={col.d}
                fill="none"
                stroke="#FFE69E"
                strokeWidth="1.45"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={active ? 0 : 1}
                style={{
                  opacity: active ? 0.92 : 0,
                  transition: active
                    ? `stroke-dashoffset 360ms cubic-bezier(0.22, 1, 0.36, 1) ${col.delay}, opacity 140ms ease-out ${col.delay}`
                    : "stroke-dashoffset 150ms ease-in, opacity 120ms ease-in",
                }}
              />
            ))}
          </svg>
        </div>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 2A (Z = 36px | 120–520ms): CON RÙA ĐÁ ĐẶT NỀN TRƯỚC (NẰM TRƯỚC CHÂN BIA)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-0 top-0 aspect-[2/2.85] overflow-visible"
        style={{
          transformOrigin: "50% 88%",
          transform: active
            ? "translateZ(36px) translateY(-14px) translateX(-8px) scale(1.12)"
            : "translateZ(6px) translateY(14px) translateX(2px) scale(0.92)",
          opacity: active ? 1 : 0,
          transition: active
            ? "transform 430ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 240ms ease-out 120ms"
            : "transform 220ms ease-in, opacity 160ms ease-in",
        }}
      >
        <img
          src="/images/cutouts/le-loi-turtle.webp"
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-top drop-shadow-[0_12px_16px_rgba(0,0,0,0.68)]"
        />
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 3C & 4A (Z = 45px): KIẾM KHÍ THUẬN THIÊN & ẤN TRIỆN ĐỎ ĐÓNG CHỐT HẠ
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-[-20%] top-[-8%] bottom-[6%] overflow-visible"
        style={{ transform: "translateZ(45px) translateY(-10px)" }}
      >
        {/* Luồng Kiếm Khí vàng Thuận Thiên mảnh tỏa sau lưỡi gươm */}
        <div
          className={`absolute left-[46.5%] top-[38%] w-[9%] h-[49%] rounded-full blur-md ${
            active ? "dvkt-sword-sheen" : ""
          }`}
          style={{
            opacity: active ? undefined : 0,
            transition: active
              ? "opacity 360ms ease-out 620ms"
              : "opacity 160ms ease-in",
            background:
              "linear-gradient(180deg, rgba(255,226,120,0.05) 0%, rgba(255,214,92,0.72) 50%, rgba(255,234,152,0.85) 86%, transparent 100%)",
          }}
        />

        {/* NHỊP 4 (780ms): ẤN TRIỆN ĐỎ CỔ ĐÓNG "CỘC" SẮC NÉT Ở GÓC TRÊN TRÁI BIA */}
        <div
          className="absolute left-[11%] top-[15%] w-[34px] h-[34px]"
          style={{
            transform: active
              ? "scale(1) rotate(-4deg)"
              : "scale(1.65) rotate(-12deg)",
            opacity: active ? 1 : 0,
            transition: active
              ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1) 780ms, opacity 180ms ease-out 780ms"
              : "transform 160ms ease-in, opacity 120ms ease-in",
          }}
        >
          <svg
            viewBox="0 0 44 44"
            className="w-full h-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.58)]"
          >
            {/* Thân triện đỏ son cổ điển */}
            <rect
              x="2"
              y="2"
              width="40"
              height="40"
              rx="4"
              fill="#B62B22"
              stroke="#F3D999"
              strokeWidth="1.4"
            />
            <rect
              x="5.5"
              y="5.5"
              width="33"
              height="33"
              rx="1.5"
              fill="none"
              stroke="#FCE7B2"
              strokeWidth="1.1"
              strokeOpacity="0.88"
            />
            {/* Hoa văn chữ Triện cổ "Thuận Thiên" cách điệu sắc nét */}
            <g
              fill="none"
              stroke="#FDF2D2"
              strokeWidth="1.75"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              {/* Nét chia đôi triện cổ */}
              <line x1="22" y1="8.5" x2="22" y2="35.5" strokeOpacity="0.55" strokeWidth="1" />
              {/* Vế phải: nét chữ Triện "Thiên" (天) */}
              <path d="M 26 12 H 35 M 25.5 18.5 H 35.5 M 30.5 12 V 25 M 30.5 23 L 25.5 33 M 30.5 23 L 35.5 33" />
              {/* Vế trái: nét chữ Triện "Thuận" (順 - xuyên & hiệt) */}
              <path d="M 10 11 V 33 M 14 11 V 33 M 18 11 V 33 M 10 18 H 18 M 10 26 H 18" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Tiền cảnh thẻ Lê Lợi (Z = 68px): Vòng gợn sóng nước Hồ Lục Thủy ánh vàng dưới mũi gươm & hạt Linh Khí Thuận Thiên
 */
export function LeLoiForegroundMist({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-[-18%] inset-y-[-8%] overflow-visible"
      style={{ transform: "translateZ(68px)" }}
    >
      {/* Vòng gợn sóng nước Hồ Gươm ánh vàng đồng tâm lan tỏa dưới mũi gươm Thuận Thiên */}
      <div
        className="absolute left-[31%] bottom-[6.5%] w-[42%] h-[34px] flex items-center justify-center"
        style={{ transform: "rotateX(68deg)" }}
      >
        <span
          className="dvkt-lake-ripple absolute inset-0 rounded-full border-[1.5px] border-[#F6D782]/85 shadow-[0_0_10px_rgba(246,215,130,0.45)]"
          style={{ animationDelay: "0.5s" }}
        />
        <span
          className="dvkt-lake-ripple absolute inset-0 rounded-full border border-[#B9DDD0]/75"
          style={{ animationDelay: "2.1s" }}
        />
      </div>

      {/* Các đốm Linh Khí Thuận Thiên ánh vàng bay nhẹ dọc thân gươm */}
      {THUAN_THIEN_EMBERS.map((sp, i) => (
        <span
          key={i}
          className="dvkt-spark-rise absolute rounded-full bg-[#FFE69A] shadow-[0_0_9px_#F6C549]"
          style={{
            left: sp.left,
            bottom: sp.bottom,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDuration: sp.dur,
            animationDelay: sp.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   DIORAMA RIÊNG CHO THẺ TRẦN HƯNG ĐẠO: "SA BÀN CHIẾN DỊCH ĐÔNG A" (1285)
   - Nhịp 1 (0–420ms): Hai trục gỗ cổ cuộn mở tấm Bản đồ chiến dịch 1285 thật
   - Nhịp 2 (280–820ms): Mũi tên hành quân Nguyên Mông (đen đứt) đổ xuống,
     ngay lập tức các mũi tên phản công Đỏ Son – Vàng Kim phóng vút lên bẻ gãy thế vây
   - Nhịp 3 (620–960ms): 3 điểm chiến thắng (Chương Dương – Hàm Tử, Thăng Long, Vạn Kiếp)
     lần lượt bật sáng định vị kèm vòng sóng chiến thuật
   - Nhịp 4 (780–1100ms): Hiệu lệnh đỏ "SÁT THÁT" đóng chốt hạ ở góc sa bàn
     & tàn lửa chiến trận bay chéo mạnh mẽ ở tiền cảnh theo hướng vung thiết trượng
   ========================================================================== */

// Đợt 1: 2 gọng kìm quân Nguyên Mông tiến đánh Thăng Long (tọa độ chuẩn map 100 x 142.5)
const MONGOL_ADVANCE_ROUTES = [
  {
    id: "nw-route",
    // Thu Vật -> Bạch Hạc -> Thăng Long
    d: "M 22.5 20.2 L 31.8 27.8 L 40.2 36.8",
    delay: "290ms",
    dur: "340ms",
  },
  {
    id: "ne-route",
    // Tư Minh -> Nội Bàng -> Vạn Kiếp -> Thăng Long
    d: "M 60.2 20.0 Q 55.2 27.6 49.6 33.8 L 42.4 37.5",
    delay: "340ms",
    dur: "380ms",
  },
];

// Đợt 2: Đại quân nhà Trần phản công thần tốc (Đỏ son – lõi vàng kim)
const DAI_VIET_COUNTER_ROUTES = [
  {
    // Thiên Trường -> Giải phóng Thăng Long
    d: "M 36.6 58.6 Q 35.4 47.2 40.8 39.2",
    tip: { x: 40.8, y: 39.2, angle: -56 },
    delay: "470ms",
    dur: "340ms",
    tipDelay: "740ms",
  },
  {
    // Trường Yên -> Tây Kết -> Hàm Tử -> Chương Dương
    d: "M 46.8 59.4 Q 49.6 50.2 46.7 43.8",
    tip: { x: 46.7, y: 43.8, angle: -108 },
    delay: "540ms",
    dur: "320ms",
    tipDelay: "790ms",
  },
  {
    // Truy kích từ Chương Dương -> Vạn Kiếp đánh tan cánh quân Thoát Hoan
    d: "M 47.4 42.0 Q 50.8 38.0 49.8 35.1",
    tip: { x: 49.8, y: 35.1, angle: -72 },
    delay: "630ms",
    dur: "280ms",
    tipDelay: "840ms",
  },
];

// Nhịp 3: 3 chiến địa lịch sử lần lượt bật sáng định vị trên bản đồ thật
const VICTORY_BEACONS = [
  { name: "Chương Dương", x: 46.5, y: 42.8, delay: "660ms", r: 2.3 },
  { name: "Thăng Long", x: 41.2, y: 38.0, delay: "760ms", r: 2.8 },
  { name: "Vạn Kiếp", x: 49.5, y: 34.3, delay: "860ms", r: 2.4 },
];

// Nhịp 4: Tàn lửa chiến trận bay chéo mạnh mẽ theo thế vung gậy bịt sắt
const DONG_A_BATTLE_EMBERS = [
  { left: "10%", bottom: "26%", dur: "2.1s", delay: "0.25s", w: 7, h: 2.5 },
  { left: "24%", bottom: "18%", dur: "2.4s", delay: "0.65s", w: 5.5, h: 2.5 },
  { left: "42%", bottom: "22%", dur: "2.0s", delay: "1.05s", w: 8, h: 2.5 },
  { left: "16%", bottom: "48%", dur: "2.3s", delay: "1.45s", w: 6, h: 2 },
  { left: "58%", bottom: "16%", dur: "2.5s", delay: "0.45s", w: 6.5, h: 2.5 },
  { left: "34%", bottom: "56%", dur: "2.2s", delay: "1.8s", w: 5, h: 2 },
  { left: "66%", bottom: "36%", dur: "2.35s", delay: "0.9s", w: 7, h: 2.5 },
  { left: "18%", bottom: "66%", dur: "2.15s", delay: "1.25s", w: 5, h: 2 },
];

function TranHungDaoWarMapDiorama({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-visible"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* -------------------------------------------------------------------
          TẦNG 2A (Z = 16px): HÀO QUANG CHIẾN KỲ ĐÔNG A ĐỎ TRẦM – VÀNG ĐỒNG
          ------------------------------------------------------------------- */}
      <div
        className={`absolute inset-x-[-24%] top-[-16%] bottom-[10%] transition-all duration-500 ease-out ${
          active ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
        style={{
          transform: active
            ? "translateZ(16px) translateY(-10px)"
            : "translateZ(2px) translateY(10px)",
        }}
      >
        <div
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle at 46% 38%, rgba(217,62,48,0.52) 0%, rgba(236,178,76,0.34) 46%, transparent 78%)",
          }}
        />
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 1, 2 & 3 (Z = 31px): CUỘN SA BÀN CHIẾN DỊCH 1285 TRẢI MỞ
          + MŨI TÊN HÀNH QUÂN / PHẢN CÔNG TỰ CHẠY NÉT + 3 CHIẾN ĐỊA BẬT SÁNG
          (Khớp hệ tọa độ tuyệt đối viewBox="0 0 100 142.5" với ảnh bản đồ thật)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-0 top-0 aspect-[2/2.85] overflow-visible"
        style={{
          transformOrigin: "50% 88%",
          transform: active
            ? "translateZ(31px) translateY(-16px) translateX(-7px) scale(1.11)"
            : "translateZ(4px) translateY(12px) translateX(2px) scale(0.95)",
          opacity: active ? 1 : 0,
          transition: active
            ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease-out"
            : "transform 220ms ease-in, opacity 160ms ease-in",
        }}
      >
        {/* Tấm Bản Đồ Chiến Dịch 1285 thật trải mở từ giữa bung lên trên & xuống dưới */}
        <div
          className="relative w-full h-full"
          style={{
            clipPath: active
              ? "inset(0% 0% 0% 0%)"
              : "inset(34% 0% 42% 0%)",
            transition: active
              ? "clip-path 460ms cubic-bezier(0.22, 1, 0.36, 1) 40ms"
              : "clip-path 190ms ease-in",
          }}
        >
          <img
            src="/images/cutouts/tran-hung-dao-map.webp"
            alt=""
            draggable={false}
            className="w-full h-full object-cover object-top drop-shadow-[0_14px_20px_rgba(0,0,0,0.68)]"
          />

          {/* Lớp phủ SVG Chiến Thuật khớp chính xác 100% lên từng địa danh trên bản đồ */}
          <svg
            viewBox="0 0 100 142.5"
            className="absolute inset-0 w-full h-full overflow-visible"
          >
            <defs>
              {/* Mask mở nét mượt cho các mũi tên đen nét đứt của quân Nguyên Mông */}
              {MONGOL_ADVANCE_ROUTES.map((route) => (
                <mask key={route.id} id={`thd-mask-${route.id}`}>
                  <path
                    d={route.d}
                    fill="none"
                    stroke="white"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={active ? 0 : 1}
                    style={{
                      transition: active
                        ? `stroke-dashoffset ${route.dur} cubic-bezier(0.22, 1, 0.36, 1) ${route.delay}`
                        : "stroke-dashoffset 140ms ease-in",
                    }}
                  />
                </mask>
              ))}
            </defs>

            {/* Viền giấy cổ ánh vàng mảnh đóng khung quanh mép bản đồ */}
            <rect
              x="21.1"
              y="18.85"
              width="52.3"
              height="63.55"
              fill="none"
              stroke="#C9A255"
              strokeWidth="0.7"
              strokeOpacity="0.85"
            />

            {/* NHỊP 2A: Mũi tên quân Nguyên Mông tiến đánh (nét đứt mực đen chạy xuống Thăng Long) */}
            {MONGOL_ADVANCE_ROUTES.map((route) => (
              <path
                key={route.id}
                d={route.d}
                fill="none"
                stroke="#231D18"
                strokeWidth="1.5"
                strokeDasharray="2.6 1.8"
                strokeLinecap="round"
                mask={`url(#thd-mask-${route.id})`}
                opacity="0.88"
              />
            ))}

            {/* NHỊP 2B: Đại quân nhà Trần phản công thần tốc (Mũi tên Đỏ Son – Lõi Vàng Kim phóng vút lên) */}
            {DAI_VIET_COUNTER_ROUTES.map((route, idx) => (
              <g key={idx}>
                {/* Viền hào quang đỏ rực */}
                <path
                  d={route.d}
                  fill="none"
                  stroke="#D9261E"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={active ? 0 : 1}
                  style={{
                    opacity: active ? 0.96 : 0,
                    filter: "drop-shadow(0 0 3px rgba(217,38,30,0.85))",
                    transition: active
                      ? `stroke-dashoffset ${route.dur} cubic-bezier(0.22, 1, 0.36, 1) ${route.delay}, opacity 140ms ease-out ${route.delay}`
                      : "stroke-dashoffset 150ms ease-in, opacity 120ms ease-in",
                  }}
                />
                {/* Lõi sáng vàng kim chạy dọc chính giữa mũi tên phản công */}
                <path
                  d={route.d}
                  fill="none"
                  stroke="#FFE699"
                  strokeWidth="0.95"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={active ? 0 : 1}
                  style={{
                    opacity: active ? 0.95 : 0,
                    transition: active
                      ? `stroke-dashoffset ${route.dur} cubic-bezier(0.22, 1, 0.36, 1) ${route.delay}, opacity 140ms ease-out ${route.delay}`
                      : "stroke-dashoffset 150ms ease-in, opacity 120ms ease-in",
                  }}
                />
                {/* Đầu mũi tên sắc nhọn bật hiện đúng khi thân mũi tên vừa phóng tới đích */}
                <g
                  transform={`translate(${route.tip.x} ${route.tip.y}) rotate(${route.tip.angle})`}
                >
                  <polygon
                    points="2.8,0 -2.2,-2.2 -1.1,0 -2.2,2.2"
                    fill="#FFDC7D"
                    stroke="#B81D16"
                    strokeWidth="0.65"
                    style={{
                      transformOrigin: "0px 0px",
                      transform: active ? "scale(1)" : "scale(0)",
                      opacity: active ? 1 : 0,
                      transition: active
                        ? `transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1) ${route.tipDelay}, opacity 120ms ease-out ${route.tipDelay}`
                        : "transform 120ms ease-in, opacity 100ms ease-in",
                    }}
                  />
                </g>
              </g>
            ))}

            {/* NHỊP 3: 3 ĐIỂM CHIẾN THẮNG LỊCH SỬ LẦN LƯỢT BẬT SÁNG ĐỊNH VỊ */}
            {VICTORY_BEACONS.map((b, idx) => (
              <g key={b.name} transform={`translate(${b.x} ${b.y})`}>
                {/* Vòng sóng định vị chiến thuật lan tỏa */}
                {active && (
                  <circle
                    cx="0"
                    cy="0"
                    r={b.r * 1.1}
                    fill="none"
                    stroke="#FFE082"
                    strokeWidth="0.7"
                    className="dvkt-tactical-ping"
                    style={{ animationDelay: `${0.7 + idx * 0.35}s` }}
                  />
                )}
                {/* Chốt điểm chiến thắng đỏ son – tâm vàng kim */}
                <g
                  style={{
                    transformOrigin: "0px 0px",
                    transform: active ? "scale(1)" : "scale(0)",
                    opacity: active ? 1 : 0,
                    transition: active
                      ? `transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1) ${b.delay}, opacity 160ms ease-out ${b.delay}`
                      : "transform 130ms ease-in, opacity 100ms ease-in",
                  }}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r={b.r}
                    fill="#C9221B"
                    stroke="#FFE8A3"
                    strokeWidth="0.75"
                  />
                  <circle cx="0" cy="0" r={b.r * 0.42} fill="#FFF3C4" />
                </g>
              </g>
            ))}
          </svg>
        </div>

        {/* HAI THANH TRỤC GỖ CUỘN BẢN ĐỒ CỔ TRƯỢT MỞ TỪ GIỮA RA HAI ĐẦU (TRÊN & DƯỚI) */}
        <svg
          viewBox="0 0 100 142.5"
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
        >
          <defs>
            <linearGradient id="thd-roller-wood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6E4427" />
              <stop offset="50%" stopColor="#3B2111" />
              <stop offset="100%" stopColor="#1E1008" />
            </linearGradient>
            <linearGradient id="thd-roller-cap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FCE195" />
              <stop offset="55%" stopColor="#C89334" />
              <stop offset="100%" stopColor="#7C5315" />
            </linearGradient>
          </defs>

          {/* Thanh trục gỗ phía TRÊN trượt mở lên đúng mép trên bản đồ (Y = 18.5) */}
          <g
            style={{
              transform: active ? "translateY(0px)" : "translateY(29px)",
              transition: active
                ? "transform 460ms cubic-bezier(0.22, 1, 0.36, 1) 40ms"
                : "transform 190ms ease-in",
            }}
          >
            <rect
              x="18.2"
              y="17.1"
              width="58.1"
              height="2.7"
              rx="1.2"
              fill="url(#thd-roller-wood)"
              stroke="#B48742"
              strokeWidth="0.35"
            />
            <rect x="15.8" y="16.7" width="2.8" height="3.5" rx="0.8" fill="url(#thd-roller-cap)" />
            <rect x="75.9" y="16.7" width="2.8" height="3.5" rx="0.8" fill="url(#thd-roller-cap)" />
          </g>

          {/* Thanh trục gỗ phía DƯỚI trượt mở xuống đúng mép dưới bản đồ (Y = 82.6) */}
          <g
            style={{
              transform: active ? "translateY(0px)" : "translateY(-28px)",
              transition: active
                ? "transform 460ms cubic-bezier(0.22, 1, 0.36, 1) 40ms"
                : "transform 190ms ease-in",
            }}
          >
            <rect
              x="18.2"
              y="81.6"
              width="58.1"
              height="2.7"
              rx="1.2"
              fill="url(#thd-roller-wood)"
              stroke="#B48742"
              strokeWidth="0.35"
            />
            <rect x="15.8" y="81.2" width="2.8" height="3.5" rx="0.8" fill="url(#thd-roller-cap)" />
            <rect x="75.9" y="81.2" width="2.8" height="3.5" rx="0.8" fill="url(#thd-roller-cap)" />
          </g>
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 4A (Z = 44px | 790ms): LỆNH BÀI ĐỎ "SÁT THÁT" ĐÓNG CHỐT HẠ GÓC SA BÀN
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-[-18%] top-[-6%] bottom-[8%] overflow-visible"
        style={{ transform: "translateZ(44px) translateY(-10px)" }}
      >
        <div
          className="absolute left-[6%] top-[12%]"
          style={{
            transform: active
              ? "scale(1) rotate(-5deg)"
              : "scale(1.6) rotate(-13deg)",
            opacity: active ? 1 : 0,
            transition: active
              ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1) 790ms, opacity 170ms ease-out 790ms"
              : "transform 150ms ease-in, opacity 120ms ease-in",
          }}
        >
          <div className="px-2 py-1 rounded-[4px] bg-gradient-to-b from-[#C62822] to-[#8C1612] border border-[#F5D98E] shadow-[0_6px_14px_rgba(0,0,0,0.62)]">
            <div className="border border-[#FCE6A6]/65 px-1.5 py-0.5 rounded-[2px] text-center">
              <span className="block font-serif font-extrabold text-[9.5px] leading-none tracking-[0.14em] text-[#FFF1C2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                SÁT THÁT
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Tiền cảnh thẻ Trần Hưng Đạo (Z = 68px): Tàn lửa chiến trận Đông A bay chéo mạnh mẽ theo thế vung thiết trượng
 */
export function TranHungDaoBattleEmbers({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-[-20%] inset-y-[-10%] overflow-visible"
      style={{ transform: "translateZ(68px)" }}
    >
      {DONG_A_BATTLE_EMBERS.map((em, i) => (
        <span
          key={i}
          className="dvkt-ember-slash absolute block rounded-full bg-gradient-to-r from-[#FF6B2B] via-[#FFB946] to-[#FFF2B8] shadow-[0_0_9px_#FF7A2F]"
          style={{
            left: em.left,
            bottom: em.bottom,
            width: `${em.w}px`,
            height: `${em.h}px`,
            animationDuration: em.dur,
            animationDelay: em.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   DIORAMA RIÊNG CHO THẺ QUANG TRUNG: "ĐẠI ĐAO CHẤN ĐỊA — THẦN TỐC NGỌC TỶ"
   - Nhịp 1 (0–300ms): Cây Đại Đao tách lớp riêng lao từ trên xuống cắm phập xuống nền đất;
     ngay khoảnh khắc chạm đất, các vết nứt chấn địa xé nét tỏa ra dưới chân đao
   - Nhịp 2 (190–580ms): Khung Khánh Vân 4 góc khuyết vẽ nét viền vàng-đỏ,
     khối Đại Ngọc Tỷ chữ Triện thật đóng dập uy lực vào tâm khung
   - Nhịp 3 (440–840ms): 3 tia Lôi Quang Thần Tốc xẹt sáng phía sau Đại Đao
     & vệt ánh thép lạnh quét sắc lẹm dọc lưỡi cong Đại Đao
   - Nhịp 4 (650ms+): Tiền cảnh vòng sóng xung kích chấn địa & tia điện kim sa quanh chân đao
   ========================================================================== */

// Nhịp 1: 6 vết nứt chấn địa xé nét tỏa ra ngay điểm cắm cán Đại Đao (66.8, 144.2 trên viewBox 100 x 170)
const GLAIVE_GROUND_CRACKS = [
  { d: "M 66.8 144.2 L 59.0 147.2 L 52.4 145.8 L 46.4 148.6", delay: "215ms" },
  { d: "M 66.8 144.2 L 74.6 146.5 L 81.5 145.0 L 88.4 147.8", delay: "225ms" },
  { d: "M 66.8 144.2 L 62.2 151.4 L 57.0 155.5", delay: "235ms" },
  { d: "M 66.8 144.2 L 72.2 151.7 L 77.8 156.2", delay: "240ms" },
  { d: "M 66.8 144.2 L 59.8 140.6 L 54.2 141.4", delay: "245ms" },
  { d: "M 66.8 144.2 L 75.2 141.0 L 82.2 141.9", delay: "250ms" },
];

// Nhịp 2C: 4 cụm nét chữ Triện vuông gấp khúc trên mặt Đại Ngọc Tỷ (tọa độ cục bộ quanh tâm ấn -15..15 x -20..20)
// Vẽ nét phát sáng tuần tự từng góc ấn giống cách khắc từng cột Kim Văn bên thẻ Lê Lợi
const IMPERIAL_SEAL_GLYPHS = [
  // Góc trên-phải (vẽ đầu tiên)
  {
    d: "M 2.2 -16.5 H 12.2 V -10.5 H 5.2 V -6.5 H 12.2 V -1.8 H 2.2 M 7.2 -16.5 V -1.8",
    delay: "480ms",
    dur: "380ms",
  },
  // Góc dưới-phải
  {
    d: "M 2.2 2.2 H 12.2 V 6.6 H 4.6 V 10.8 H 12.2 V 16.5 H 2.2 V 13.2 H 9.2",
    delay: "580ms",
    dur: "380ms",
  },
  // Góc trên-trái
  {
    d: "M -12.2 -16.5 H -2.2 M -7.2 -16.5 V -1.8 M -11.5 -12.0 H -3.0 V -6.8 H -11.5 V -1.8 H -3.0",
    delay: "680ms",
    dur: "380ms",
  },
  // Góc dưới-trái
  {
    d: "M -12.2 2.2 H -2.2 V 7.2 H -11.8 V 11.8 H -2.6 V 16.5 H -12.2 V 13.8",
    delay: "780ms",
    dur: "380ms",
  },
];

// Nhịp 3C: 2 đường khí kình gió tốc độ Tây Sơn vẽ nét uốn lượn sau tà áo bào đỏ nối sang cây Đại Đao
const TAY_SON_WIND_ARCS = [
  {
    d: "M 3.0 76.4 C 14.5 88.3, 33.5 89.5, 48.0 81.1 C 62.5 75.2, 78.8 76.4, 93.2 64.4",
    stroke: "#F5CA6E",
    width: 1.35,
    delay: "460ms",
    dur: "460ms",
  },
  {
    d: "M 1.0 85.9 C 16.8 100.2, 38.2 102.6, 57.2 93.1 C 71.6 87.1, 83.6 88.3, 96.5 77.5",
    stroke: "#E64937",
    width: 1.55,
    delay: "530ms",
    dur: "480ms",
  },
];

// Nhịp 3: 3 tia Lôi Quang Thần Tốc sắc bén xẹt quanh Đại Đao & Khung Khánh Vân (viewBox 100 x 170)
const THAN_TOC_LIGHTNING_BOLTS = [
  {
    // Lôi quang 1: xẹt dọc bên trái lưỡi đao
    d: "M 51.8 13.8 L 57.8 27.5 L 52.2 34.0 L 59.6 51.4 L 54.8 58.0",
    delay: "560ms",
    dur: "210ms",
    width: 1.5,
  },
  {
    // Lôi quang 2: xẹt mạnh góc phải khung Ngọc Tỷ
    d: "M 88.0 18.5 L 79.2 34.0 L 85.2 41.2 L 75.6 61.5 L 80.4 68.0",
    delay: "640ms",
    dur: "220ms",
    width: 1.65,
  },
  {
    // Lôi quang 3: tia điện giật dọc thân cán đao cắm xuống mặt đất
    d: "M 73.0 78.8 L 66.1 96.0 L 72.3 109.2 L 66.6 127.8 L 70.2 140.2",
    delay: "715ms",
    dur: "210ms",
    width: 1.35,
  },
];

// Nhịp 4: Các tia kim sa / điện tích bật lên quanh chân Đại Đao
const GLAIVE_CRACKLE_SPARKS = [
  { left: "58%", bottom: "15%", dur: "2.0s", delay: "0.35s", size: 4, dx: "-14px" },
  { left: "66%", bottom: "14%", dur: "2.3s", delay: "0.75s", size: 4.5, dx: "16px" },
  { left: "61%", bottom: "22%", dur: "1.9s", delay: "1.15s", size: 3.5, dx: "-8px" },
  { left: "69%", bottom: "20%", dur: "2.4s", delay: "1.55s", size: 3.5, dx: "12px" },
  { left: "63%", bottom: "34%", dur: "2.1s", delay: "0.95s", size: 3.5, dx: "-10px" },
  { left: "65%", bottom: "48%", dur: "2.2s", delay: "1.35s", size: 3, dx: "11px" },
];

function QuangTrungGlaiveDiorama({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-visible"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* -------------------------------------------------------------------
          TẦNG 2A (Z = 16px): HÀO QUANG CỜ ĐÀO & KHUNG VIỀN HOÀNG GIA PHÁT SÁNG BỌC CẢ THẺ
          (Tự vẽ nét chạy dọc toàn bộ chu vi bọc lấy Hoàng đế, Đại Ngọc Tỷ & Đại Đao)
          ------------------------------------------------------------------- */}
      <div
        className={`absolute inset-x-[-14%] top-[-9%] bottom-[4%] transition-all duration-500 ease-out ${
          active ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
        style={{
          transform: active
            ? "translateZ(16px) translateY(-10px)"
            : "translateZ(2px) translateY(8px)",
        }}
      >
        <div
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle at 52% 42%, rgba(226,56,42,0.5) 0%, rgba(248,200,82,0.36) 48%, transparent 78%)",
          }}
        />

        {/* Khung viền sáng Khánh Vân – Đế Vương bọc trọn cả thẻ tự vẽ nét */}
        <svg viewBox="0 0 260 340" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="qt-outer-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5C1F1D" stopOpacity="0.42" />
              <stop offset="68%" stopColor="#3B1A1B" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1A0E0E" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="qt-outer-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF0B8" />
              <stop offset="45%" stopColor="#F0B843" />
              <stop offset="100%" stopColor="#D63B2C" />
            </linearGradient>
          </defs>

          {/* Nền khung mờ tối nhẹ giúp nổi bật Hoàng đế & các nét sáng */}
          <path
            d="M 24 20 L 236 20 L 236 34 L 225 34 L 225 304 L 236 304 L 236 318 L 24 318 L 24 304 L 35 304 L 35 34 L 24 34 Z"
            fill="url(#qt-outer-fill)"
            style={{
              opacity: active ? 1 : 0,
              transition: active
                ? "opacity 360ms ease-out 130ms"
                : "opacity 160ms ease-in",
            }}
          />

          {/* Đường viền sáng chính bọc trọn cả thẻ tự vẽ nét chạy quanh chu vi */}
          <path
            d="M 24 20 L 236 20 L 236 34 L 225 34 L 225 304 L 236 304 L 236 318 L 24 318 L 24 304 L 35 304 L 35 34 L 24 34 Z"
            fill="none"
            stroke="url(#qt-outer-gold)"
            strokeWidth="2.6"
            strokeLinejoin="miter"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              filter: "drop-shadow(0 0 7px rgba(255,212,96,0.72))",
              transition: active
                ? "stroke-dashoffset 520ms cubic-bezier(0.22, 1, 0.36, 1) 20ms"
                : "stroke-dashoffset 180ms ease-in",
            }}
          />

          {/* Đường chỉ vàng mảnh lồng bên trong khung lớn */}
          <rect
            x="41"
            y="28"
            width="178"
            height="282"
            fill="none"
            stroke="#FFE9A8"
            strokeOpacity="0.48"
            strokeWidth="1"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              transition: active
                ? "stroke-dashoffset 460ms ease-out 110ms"
                : "stroke-dashoffset 160ms ease-in",
            }}
          />

          {/* 4 ô vuông hồi văn 4 góc khung bọc toàn thẻ bật sáng tuần tự */}
          {[
            { x: 26, y: 22, delay: "160ms" },
            { x: 226, y: 22, delay: "215ms" },
            { x: 226, y: 308, delay: "270ms" },
            { x: 26, y: 308, delay: "325ms" },
          ].map((c, idx) => (
            <g
              key={idx}
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
                transform: active ? "scale(1)" : "scale(0)",
                opacity: active ? 1 : 0,
                transition: active
                  ? `transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1) ${c.delay}, opacity 180ms ease-out ${c.delay}`
                  : "transform 140ms ease-in, opacity 120ms ease-in",
              }}
            >
              <rect
                x={c.x}
                y={c.y}
                width="8"
                height="8"
                fill="#FFE699"
                stroke="#8F1D17"
                strokeWidth="0.9"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 2A (Z = 22px | 160–580ms): KHUNG KHÁNH VÂN VIỀN KÉP TỰ VẼ NÉT + 4 HẠT GÓC KHUYẾT
          (Khớp chuẩn khung thẻ Full-Height 1:1.70 — viewBox="0 0 100 170")
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transformOrigin: "50% 92%",
          transform: active
            ? "translateZ(22px) translateY(-10px) translateX(3px) scale(1.06)"
            : "translateZ(4px) translateY(8px) translateX(0px) scale(0.95)",
          opacity: active ? 1 : 0,
          transition: active
            ? "transform 460ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 240ms ease-out 120ms"
            : "transform 200ms ease-in, opacity 150ms ease-in",
        }}
      >
        <svg viewBox="0 0 100 170" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="qt-crest-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D5C7A" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#493952" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#2A1D2B" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="qt-crest-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE9A8" />
              <stop offset="50%" stopColor="#E5A83B" />
              <stop offset="100%" stopColor="#C93326" />
            </linearGradient>
          </defs>

          {/* Nền khung Khánh Vân tím hoàng gia mờ nhẹ */}
          <path
            d="M 36.5 15.3 L 72.6 15.3 Q 71.9 30.3 89.4 33.2 L 89.4 74.1 Q 71.9 77.0 72.2 90.8 L 36.5 90.8 Q 37.3 77.0 22.1 74.1 L 22.1 33.2 Q 37.3 30.3 36.5 15.3 Z"
            fill="url(#qt-crest-bg)"
            style={{
              opacity: active ? 1 : 0,
              transition: active
                ? "opacity 320ms ease-out 240ms"
                : "opacity 140ms ease-in",
            }}
          />

          {/* Viền ngoài Khung Khánh Vân tự chạy nét vàng kim – đỏ son */}
          <path
            d="M 36.5 15.3 L 72.6 15.3 Q 71.9 30.3 89.4 33.2 L 89.4 74.1 Q 71.9 77.0 72.2 90.8 L 36.5 90.8 Q 37.3 77.0 22.1 74.1 L 22.1 33.2 Q 37.3 30.3 36.5 15.3 Z"
            fill="none"
            stroke="url(#qt-crest-stroke)"
            strokeWidth="1.8"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              filter: "drop-shadow(0 0 5px rgba(255,214,102,0.6))",
              transition: active
                ? "stroke-dashoffset 440ms cubic-bezier(0.22, 1, 0.36, 1) 160ms"
                : "stroke-dashoffset 170ms ease-in",
            }}
          />

          {/* Viền chỉ kép bên trong Khung Khánh Vân vẽ tiếp nối tạo chiều sâu chạm khắc */}
          <path
            d="M 39.2 18.2 L 70.0 18.2 Q 70.0 32.7 86.5 35.6 L 86.5 71.6 Q 70.0 74.5 69.7 87.9 L 39.2 87.9 Q 39.2 74.5 25.0 71.6 L 25.0 35.6 Q 39.2 32.7 39.2 18.2 Z"
            fill="none"
            stroke="#FFF0BC"
            strokeOpacity="0.62"
            strokeWidth="0.8"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              transition: active
                ? "stroke-dashoffset 420ms ease-out 260ms"
                : "stroke-dashoffset 150ms ease-in",
            }}
          />

          {/* 4 chốt hoa văn kim cương ở 4 góc khuyết Khánh Vân bật sáng tuần tự */}
          {[
            { x: 76.7, y: 27.7, delay: "290ms" },
            { x: 76.7, y: 78.5, delay: "345ms" },
            { x: 32.9, y: 78.5, delay: "400ms" },
            { x: 32.9, y: 27.7, delay: "455ms" },
          ].map((node, idx) => (
            <g key={idx} transform={`translate(${node.x} ${node.y})`}>
              <polygon
                points="0,-2.6 2.6,0 0,2.6 -2.6,0"
                fill="#FFE599"
                stroke="#9C261D"
                strokeWidth="0.65"
                style={{
                  transformOrigin: "0px 0px",
                  transform: active ? "scale(1)" : "scale(0)",
                  opacity: active ? 1 : 0,
                  transition: active
                    ? `transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1) ${node.delay}, opacity 160ms ease-out ${node.delay}`
                    : "transform 130ms ease-in, opacity 100ms ease-in",
                }}
              />
            </g>
          ))}

          {/* 2 đường khí kình tốc độ Tây Sơn vẽ nét uốn lượn sau tà áo bào đỏ */}
          {TAY_SON_WIND_ARCS.map((arc, idx) => (
            <path
              key={idx}
              d={arc.d}
              fill="none"
              stroke={arc.stroke}
              strokeWidth={arc.width}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.85 : 0,
                filter: "drop-shadow(0 0 4px rgba(245,180,70,0.5))",
                transition: active
                  ? `stroke-dashoffset ${arc.dur} cubic-bezier(0.22, 1, 0.36, 1) ${arc.delay}, opacity 160ms ease-out ${arc.delay}`
                  : "stroke-dashoffset 160ms ease-in, opacity 120ms ease-in",
              }}
            />
          ))}
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 2B & 2C (Z = 32px | 290–1020ms): ĐẠI NGỌC TỶ ĐÓNG DẬP
          + TÔ VIỀN KHUNG ẤN & VẼ NÉT PHÁT SÁNG TỪNG CHỮ TRIỆN TRỰC TIẾP LÊN MẶT ẤN
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transformOrigin: "60.7% 30.3%",
          transform: active
            ? "translateZ(32px) translateY(-10px) translateX(3px) scale(1.06)"
            : "translateZ(52px) translateY(-10px) translateX(3px) scale(1.4)",
          opacity: active ? 0.98 : 0,
          transition: active
            ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1) 290ms, opacity 180ms ease-out 290ms"
            : "transform 180ms ease-in, opacity 130ms ease-in",
        }}
      >
        <img
          src="/images/cutouts/quang-trung-seal.webp"
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-center drop-shadow-[0_10px_18px_rgba(0,0,0,0.62)]"
          style={{
            filter: "drop-shadow(0 0 8px rgba(246, 206, 114, 0.38))",
          }}
        />

        {/* Lớp SVG tô viền khung ấn & vẽ nét phát sáng 4 khối Chữ Triện khớp góc nghiêng -19.4° của ấn thật */}
        <svg
          viewBox="0 0 100 170"
          className={`absolute inset-0 w-full h-full overflow-visible pointer-events-none ${
            active ? "dvkt-inscription-pulse" : ""
          }`}
        >
          <g transform="translate(60.7 51.5) rotate(-19.4) scale(1.195)">
            {/* Tô viền ngoài ánh vàng rực chạy ôm trọn 4 cạnh khối Đại Ngọc Tỷ */}
            <rect
              x="-14.9"
              y="-19.8"
              width="29.8"
              height="39.6"
              fill="none"
              stroke="#FFE494"
              strokeWidth="1.35"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.95 : 0,
                transition: active
                  ? "stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1) 390ms, opacity 140ms ease-out 390ms"
                  : "stroke-dashoffset 150ms ease-in, opacity 110ms ease-in",
              }}
            />

            {/* Đường chữ thập chia 4 ô chữ Triện cổ chạy nét bên trong ấn */}
            <path
              d="M 0 -18.5 V 18.5 M -13.8 0 H 13.8"
              fill="none"
              stroke="#F7C768"
              strokeWidth="0.8"
              strokeOpacity="0.78"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                transition: active
                  ? "stroke-dashoffset 320ms ease-out 450ms"
                  : "stroke-dashoffset 140ms ease-in",
              }}
            />

            {/* 4 khối Chữ Triện phát sáng vẽ nét tuần tự từng góc một */}
            {IMPERIAL_SEAL_GLYPHS.map((glyph, idx) => (
              <path
                key={idx}
                d={glyph.d}
                fill="none"
                stroke="#FFF0BE"
                strokeWidth="1.1"
                strokeLinecap="square"
                strokeLinejoin="miter"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={active ? 0 : 1}
                style={{
                  opacity: active ? 0.92 : 0,
                  transition: active
                    ? `stroke-dashoffset ${glyph.dur} cubic-bezier(0.22, 1, 0.36, 1) ${glyph.delay}, opacity 140ms ease-out ${glyph.delay}`
                    : "stroke-dashoffset 140ms ease-in, opacity 110ms ease-in",
                }}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 1B & 3A (Z = 41px): VẾT NỨT CHẤN ĐỊA & 3 TIA LÔI QUANG THẦN TỐC
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transformOrigin: "50% 92%",
          transform: active
            ? "translateZ(41px) translateY(-10px) translateX(3px) scale(1.06)"
            : "translateZ(6px) translateY(4px) translateX(0px) scale(0.98)",
          opacity: active ? 1 : 0,
          transition: active
            ? "transform 340ms ease-out 80ms, opacity 200ms ease-out 80ms"
            : "transform 180ms ease-in, opacity 140ms ease-in",
        }}
      >
        <svg viewBox="0 0 100 170" className="w-full h-full overflow-visible">
          {/* NHỊP 1B (215ms): 6 vết nứt chấn địa xé nét tỏa ra đúng lúc cán Đại Đao cắm đất */}
          {GLAIVE_GROUND_CRACKS.map((cr, idx) => (
            <path
              key={idx}
              d={cr.d}
              fill="none"
              stroke="#FFE399"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.92 : 0,
                filter: "drop-shadow(0 0 4px rgba(255,152,48,0.85))",
                transition: active
                  ? `stroke-dashoffset 220ms cubic-bezier(0.22, 1, 0.36, 1) ${cr.delay}, opacity 120ms ease-out ${cr.delay}`
                  : "stroke-dashoffset 140ms ease-in, opacity 110ms ease-in",
              }}
            />
          ))}

          {/* NHỊP 3A (560–730ms): 3 tia Lôi Quang Thần Tốc xẹt nhanh phía sau Đại Đao */}
          <g className={active ? "dvkt-lightning-pulse" : ""}>
            {THAN_TOC_LIGHTNING_BOLTS.map((bolt, idx) => (
              <g key={idx}>
                <path
                  d={bolt.d}
                  fill="none"
                  stroke="#F7B733"
                  strokeWidth={bolt.width * 2.1}
                  strokeLinecap="round"
                  strokeLinejoin="miter"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={active ? 0 : 1}
                  style={{
                    opacity: active ? 0.52 : 0,
                    transition: active
                      ? `stroke-dashoffset ${bolt.dur} cubic-bezier(0.22, 1, 0.36, 1) ${bolt.delay}, opacity 100ms ease-out ${bolt.delay}`
                      : "stroke-dashoffset 140ms ease-in, opacity 100ms ease-in",
                  }}
                />
                <path
                  d={bolt.d}
                  fill="none"
                  stroke="#FFFBE6"
                  strokeWidth={bolt.width}
                  strokeLinecap="round"
                  strokeLinejoin="miter"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={active ? 0 : 1}
                  style={{
                    opacity: active ? 0.96 : 0,
                    transition: active
                      ? `stroke-dashoffset ${bolt.dur} cubic-bezier(0.22, 1, 0.36, 1) ${bolt.delay}, opacity 100ms ease-out ${bolt.delay}`
                      : "stroke-dashoffset 140ms ease-in, opacity 100ms ease-in",
                  }}
                />
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 1A & 3B (Z = 52px): CÂY ĐẠI ĐAO CẮM CHẤN ĐỊA (CÓ PARALLAX TRUNG GIAN RIÊNG)
          + TÔ VIỀN PHÁT SÁNG TOÀN CHU VI LƯỠI ĐAO, KHỚP ĐẦU RỒNG & THÂN CÁN SẮT
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transformStyle: "preserve-3d",
          transform:
            "translateZ(52px) translate3d(var(--aura-px-x, 0px), var(--aura-px-y, 0px), 0px)",
        }}
      >
        <div
          className="absolute inset-0 overflow-visible"
          style={{
            transformOrigin: "50% 92%",
            transform: active
              ? "translateY(-10px) translateX(3px) scale(1.06)"
              : "translateY(-50px) translateX(3px) scale(1.06)",
            opacity: active ? 1 : 0,
            transition: active
              ? "transform 250ms cubic-bezier(0.2, 0.95, 0.3, 1) 20ms, opacity 150ms ease-out 20ms"
              : "transform 190ms ease-in, opacity 140ms ease-in",
          }}
        >
          <img
            src="/images/cutouts/quang-trung-glaive.webp"
            alt=""
            draggable={false}
            className="w-full h-full object-cover object-center drop-shadow-[0_14px_18px_rgba(0,0,0,0.72)]"
          />

          {/* Lớp SVG tô viền phát sáng toàn bộ cây Đại Đao trên viewBox 100 x 170 */}
          <svg
            viewBox="0 0 100 170"
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          >
            {/* 1. Tô viền kín toàn bộ chu vi lưỡi cong Đại Đao */}
            <path
              d="M 68.1 40.3 Q 68.6 24.5 65.2 13.6 Q 61.8 5.7 57.0 4.9 Q 60.4 9.8 61.7 15.8 L 60.0 16.6 Q 63.6 26.0 64.2 40.3"
              fill="none"
              stroke="#FFF6CE"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.96 : 0,
                filter: "drop-shadow(0 0 5px rgba(255,224,126,0.95))",
                transition: active
                  ? "stroke-dashoffset 440ms cubic-bezier(0.22, 1, 0.36, 1) 260ms, opacity 140ms ease-out 260ms"
                  : "stroke-dashoffset 140ms ease-in, opacity 110ms ease-in",
              }}
            />

            {/* 2. Đường gân quang năng chạy dọc từ họng đầu rồng xuống hết thân cán sắt tới điểm nứt đất */}
            <path
              d="M 66.8 49.2 L 66.8 144.0"
              fill="none"
              stroke="#FFE082"
              strokeWidth="1.2"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.88 : 0,
                filter: "drop-shadow(0 0 4px rgba(255,180,58,0.9))",
                transition: active
                  ? "stroke-dashoffset 360ms cubic-bezier(0.22, 1, 0.36, 1) 360ms, opacity 140ms ease-out 360ms"
                  : "stroke-dashoffset 140ms ease-in, opacity 100ms ease-in",
              }}
            />

            {/* 3. Viền hào quang bật sáng ngay khớp Đầu Rồng ngậm lưỡi Đại Đao */}
            <g transform="translate(66.5 44.9)">
              <ellipse
                cx="0"
                cy="0"
                rx="3.8"
                ry="5.0"
                fill="none"
                stroke="#FFE696"
                strokeWidth="1.15"
                style={{
                  transformOrigin: "0px 0px",
                  transform: active ? "scale(1)" : "scale(0)",
                  opacity: active ? 0.92 : 0,
                  filter: "drop-shadow(0 0 6px rgba(255,212,92,0.95))",
                  transition: active
                    ? "transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1) 420ms, opacity 160ms ease-out 420ms"
                    : "transform 130ms ease-in, opacity 100ms ease-in",
                }}
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Tiền cảnh thẻ Quang Trung (Z = 68px): Vòng sóng xung kích chấn địa ngay chân Đại Đao & tia kim sa Thần Tốc
 */
export function QuangTrungForegroundShockwave({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-[-18%] inset-y-[-8%] overflow-visible"
      style={{ transform: "translateZ(68px)" }}
    >
      {/* Vòng sóng xung kích chấn địa bung mạnh ngay điểm cắm cán Đại Đao */}
      <div
        className="absolute left-[45%] bottom-[10.5%] w-[44%] h-[36px] flex items-center justify-center"
        style={{ transform: "rotateX(70deg)" }}
      >
        <span
          className="dvkt-shockwave-expand absolute inset-0 rounded-full border-[2px] border-[#FFE38E]/90 shadow-[0_0_12px_rgba(255,152,56,0.75)]"
          style={{ animationDelay: "0.22s" }}
        />
        <span
          className="dvkt-shockwave-expand absolute inset-0 rounded-full border-[1.5px] border-[#E84533]/85"
          style={{ animationDelay: "1.52s" }}
        />
      </div>

      {/* Các tia điện / kim sa Thần Tốc bật nhẹ quanh chân Đại Đao */}
      {GLAIVE_CRACKLE_SPARKS.map((sp, i) => (
        <span
          key={i}
          className="dvkt-spark-crackle absolute rounded-full bg-[#FFF2BA] shadow-[0_0_9px_#FFB838]"
          style={
            {
              left: sp.left,
              bottom: sp.bottom,
              width: `${sp.size}px`,
              height: `${sp.size}px`,
              animationDuration: sp.dur,
              animationDelay: sp.delay,
              "--qt-dx": sp.dx,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ==========================================================================
   DIORAMA RIÊNG CHO THẺ LÊ THÁNH TÔNG: "THỊNH TRỊ HỒNG ĐỨC — HOÀNG THÀNH NHẬT NGUYỆT & NHỊ THẬP BÁT TÚ"
   - Nhịp 1 (0–480ms): Khung Bát Giác kép ánh vàng kim tự vẽ nét bọc trọn thẻ
     + 8 đinh sao 8 góc + Vòng Thiên Cầu / Nhật Quỹ cổ (28 vạch Nhị Thập Bát Tú) xoay chậm
   - Nhịp 2 (140–680ms): Hoàng Thành Thăng Long 3 tầng mọc lên vững chãi,
     nét vẽ kiến trúc mái đao cong & vòm cổng Đoan Môn tự tô viền phát sáng từng tầng từ dưới lên,
     đồng thời Mặt Trời Hồng Đức từ từ mọc nhô sau đỉnh mái tầng 3 tỏa 9 tia nhật quang
   - Nhịp 3 (460–980ms): Chòm sao Tao Đàn Nhị Thập Bát Tú (2 chòm sao đối xứng hai bên)
     bật sáng từng ngôi sao 4 cánh rồi tự kết nối tinh đồ ánh kim
   - Nhịp 4 (780ms+): Đóng ấn hiệu Hoàng Gia "HỒNG ĐỨC" ở góc trên phải
     & các hạt tinh tú 4 cánh lấp lánh trôi thanh tao ở tiền cảnh
   ========================================================================== */

// Nhịp 2B: Nét kiến trúc 3 tầng mái đao cong & vòm cổng Hoàng Thành Thăng Long
// (Khớp chuẩn tỉ lệ thẻ Full-Height 1:1.70 — viewBox="0 0 100 170" với object-cover object-center)
const PALACE_GOLDEN_EAVES = [
  // Tầng 1A: Vòm cổng Đoan Môn
  {
    d: "M 41.1 77.2 L 41.1 61.2 Q 45.1 54.6 49.2 61.2 L 49.2 76.0",
    delay: "340ms",
    dur: "340ms",
    width: 1.05,
  },
  // Tầng 1B: Đường tường thành uốn cong lên bệ lầu
  {
    d: "M 17.8 55.1 L 27.7 55.7 Q 33.2 54.9 36.3 48.6 L 51.4 50.8",
    delay: "400ms",
    dur: "360ms",
    width: 1.15,
  },
  // Tầng 2: Mái đao cong tầng giữa vươn rộng hai bên
  {
    d: "M 21.7 41.3 Q 29.6 42.7 37.0 38.2 Q 45.5 40.7 55.2 42.9",
    delay: "470ms",
    dur: "360ms",
    width: 1.25,
  },
  // Tầng 3: Mái đao cong lầu thượng & nóc đỉnh Hoàng Thành
  {
    d: "M 30.0 34.8 Q 34.8 32.4 38.7 31.0 Q 43.4 32.6 48.6 36.2 M 31.8 36.9 Q 38.7 35.3 46.8 37.7",
    delay: "540ms",
    dur: "360ms",
    width: 1.3,
  },
];

// 9 tia nhật quang dịu mảnh tỏa ra phía sau Mặt Trời Hồng Đức (tâm 38.7, 28.4)
const HONG_DUC_SUN_RAYS = [-68, -51, -34, -17, 0, 17, 34, 51, 68];

// Nhịp 3: Hai chòm sao Tao Đàn Nhị Thập Bát Tú đối xứng trên không gian viewBox 260 x 340
const LEFT_CONSTELLATION_STARS = [
  { x: 52, y: 74, r: 4.6, delay: "480ms" },
  { x: 78, y: 52, r: 5.5, delay: "535ms" },
  { x: 112, y: 40, r: 4.8, delay: "590ms" },
  { x: 144, y: 50, r: 4.2, delay: "645ms" },
  { x: 40, y: 112, r: 4.2, delay: "700ms" },
  { x: 34, y: 158, r: 3.8, delay: "755ms" },
];

const RIGHT_CONSTELLATION_STARS = [
  { x: 184, y: 58, r: 4.8, delay: "510ms" },
  { x: 214, y: 82, r: 5.4, delay: "565ms" },
  { x: 226, y: 122, r: 4.5, delay: "620ms" },
  { x: 212, y: 162, r: 4.8, delay: "675ms" },
  { x: 224, y: 204, r: 4.0, delay: "730ms" },
  { x: 204, y: 244, r: 4.4, delay: "785ms" },
];

// Các sợi chỉ tinh đồ ánh kim tự kết nối từng ngôi sao lại với nhau
const CONSTELLATION_LINKS = [
  // Chòm sao trái (trên bầu trời Hoàng Thành)
  { d: "M 34 158 L 40 112 L 52 74 L 78 52 L 112 40 L 144 50", delay: "560ms", dur: "520ms" },
  { d: "M 52 74 L 84 82 L 112 40", delay: "660ms", dur: "380ms" },
  // Chòm sao phải (Tao Đàn bên phải Hoàng đế)
  { d: "M 184 58 L 214 82 L 226 122 L 212 162 L 224 204 L 204 244", delay: "590ms", dur: "540ms" },
  { d: "M 214 82 L 194 126 L 212 162", delay: "690ms", dur: "380ms" },
];

// Nhịp 4: Các hạt tinh tú 4 cánh vàng kim lấp lánh trôi thanh tao ở tiền cảnh
const HONG_DUC_STARLIGHT_MOTES = [
  { left: "14%", bottom: "26%", dur: "3.6s", delay: "0.25s", size: 9 },
  { left: "82%", bottom: "32%", dur: "4.1s", delay: "0.8s", size: 10 },
  { left: "24%", bottom: "56%", dur: "3.8s", delay: "1.45s", size: 8 },
  { left: "76%", bottom: "60%", dur: "4.3s", delay: "0.55s", size: 9 },
  { left: "46%", bottom: "18%", dur: "3.9s", delay: "1.95s", size: 8.5 },
  { left: "88%", bottom: "18%", dur: "4.0s", delay: "1.15s", size: 7.5 },
  { left: "18%", bottom: "76%", dur: "4.2s", delay: "1.7s", size: 8 },
];

function FourPointStarSvg({
  cx,
  cy,
  r,
  className = "",
  style,
}: {
  cx: number;
  cy: number;
  r: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const inner = r * 0.28;
  const d = `M ${cx} ${cy - r} Q ${cx + inner} ${cy - inner} ${cx + r} ${cy} Q ${cx + inner} ${cy + inner} ${cx} ${cy + r} Q ${cx - inner} ${cy + inner} ${cx - r} ${cy} Q ${cx - inner} ${cy - inner} ${cx} ${cy - r} Z`;
  return (
    <path
      d={d}
      fill="#FFF9DE"
      stroke="#FFD466"
      strokeWidth="0.45"
      className={className}
      style={style}
    />
  );
}

function LeThanhTongHongDucDiorama({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-visible"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* -------------------------------------------------------------------
          NHỊP 1A (Z = 16px | 0–480ms): HÀO QUANG HOÀNG KIM & KHUNG BÁT GIÁC KÉP BỌC TRỌN THẺ
          ------------------------------------------------------------------- */}
      <div
        className={`absolute inset-x-[-14%] top-[-9%] bottom-[4%] transition-all duration-500 ease-out ${
          active ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
        style={{
          transform: active
            ? "translateZ(16px) translateY(-10px)"
            : "translateZ(2px) translateY(8px)",
        }}
      >
        {/* Vầng sáng ráng chiều Hồng Đức ấm áp, uy nghiêm */}
        <div
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle at 46% 36%, rgba(255,214,102,0.62) 0%, rgba(235,146,66,0.34) 48%, transparent 78%)",
          }}
        />

        <svg viewBox="0 0 260 340" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ltt-oct-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6E441F" stopOpacity="0.46" />
              <stop offset="55%" stopColor="#4A2E14" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#24160A" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="ltt-oct-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4C2" />
              <stop offset="48%" stopColor="#F3BE47" />
              <stop offset="100%" stopColor="#C4831D" />
            </linearGradient>
          </defs>

          {/* Nền Bát Giác Hoàng Thành mờ ấm */}
          <path
            d="M 64 16 L 196 16 L 242 62 L 242 276 L 196 322 L 64 322 L 18 276 L 18 62 Z"
            fill="url(#ltt-oct-fill)"
            style={{
              opacity: active ? 1 : 0,
              transition: active
                ? "opacity 360ms ease-out 130ms"
                : "opacity 160ms ease-in",
            }}
          />

          {/* Khung Bát Giác ngoài phát sáng tự vẽ nét chạy quanh toàn thẻ */}
          <path
            d="M 64 16 L 196 16 L 242 62 L 242 276 L 196 322 L 64 322 L 18 276 L 18 62 Z"
            fill="none"
            stroke="url(#ltt-oct-gold)"
            strokeWidth="2.6"
            strokeLinejoin="miter"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              filter: "drop-shadow(0 0 7px rgba(255,212,96,0.78))",
              transition: active
                ? "stroke-dashoffset 520ms cubic-bezier(0.22, 1, 0.36, 1) 20ms"
                : "stroke-dashoffset 180ms ease-in",
            }}
          />

          {/* Khung Bát Giác chỉ mảnh lồng bên trong */}
          <path
            d="M 70 24 L 190 24 L 234 68 L 234 270 L 190 314 L 70 314 L 26 270 L 26 68 Z"
            fill="none"
            stroke="#FFECAA"
            strokeOpacity="0.54"
            strokeWidth="1.0"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={active ? 0 : 1}
            style={{
              transition: active
                ? "stroke-dashoffset 480ms ease-out 110ms"
                : "stroke-dashoffset 160ms ease-in",
            }}
          />

          {/* 8 đinh sao vàng tại 8 góc đỉnh Bát Giác bật sáng lần lượt */}
          {[
            { x: 64, y: 16, delay: "130ms" },
            { x: 196, y: 16, delay: "170ms" },
            { x: 242, y: 62, delay: "210ms" },
            { x: 242, y: 276, delay: "250ms" },
            { x: 196, y: 322, delay: "290ms" },
            { x: 64, y: 322, delay: "330ms" },
            { x: 18, y: 276, delay: "370ms" },
            { x: 18, y: 62, delay: "410ms" },
          ].map((pt, idx) => (
            <g
              key={idx}
              transform={`translate(${pt.x} ${pt.y})`}
            >
              <polygon
                points="0,-4 4,0 0,4 -4,0"
                fill="#FFF1BA"
                stroke="#9C6514"
                strokeWidth="0.85"
                style={{
                  transformOrigin: "0px 0px",
                  transform: active ? "scale(1)" : "scale(0)",
                  opacity: active ? 1 : 0,
                  transition: active
                    ? `transform 230ms cubic-bezier(0.34, 1.56, 0.64, 1) ${pt.delay}, opacity 150ms ease-out ${pt.delay}`
                    : "transform 130ms ease-in, opacity 100ms ease-in",
                }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 1B (Z = 20px | 150ms): VÒNG THIÊN CẦU / NHẬT QUỸ CỔ (28 VẠCH NHỊ THẬP BÁT TÚ)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-[-14%] top-[-9%] bottom-[4%] overflow-visible"
        style={{
          transform: active
            ? "translateZ(20px) translateY(-10px) scale(1)"
            : "translateZ(4px) translateY(8px) scale(0.72)",
          opacity: active ? 0.86 : 0,
          transition: active
            ? "transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 140ms, opacity 420ms ease-out 140ms"
            : "transform 200ms ease-in, opacity 150ms ease-in",
        }}
      >
        <svg viewBox="0 0 260 340" className="w-full h-full overflow-visible">
          <g transform="translate(132 132)">
            <g className={active ? "dvkt-astrolabe-spin" : ""}>
              {/* Vòng Nhật Quỹ ngoài & trong */}
              <circle
                cx="0"
                cy="0"
                r="92"
                fill="none"
                stroke="#F5D276"
                strokeWidth="1.15"
                strokeOpacity="0.62"
                strokeDasharray="6 4"
              />
              <circle
                cx="0"
                cy="0"
                r="82"
                fill="none"
                stroke="#FFE8A3"
                strokeWidth="0.7"
                strokeOpacity="0.45"
              />
              {/* 28 vạch chia tinh tú Nhị Thập Bát Tú đều quanh vòng Thiên Cầu */}
              {Array.from({ length: 28 }).map((_, i) => {
                const deg = (i * 360) / 28;
                const major = i % 7 === 0;
                return (
                  <line
                    key={i}
                    x1="0"
                    y1={major ? "-95" : "-92"}
                    x2="0"
                    y2={major ? "-79" : "-84"}
                    stroke="#FFE89E"
                    strokeWidth={major ? "1.6" : "0.95"}
                    strokeOpacity={major ? "0.85" : "0.52"}
                    transform={`rotate(${deg})`}
                  />
                );
              })}
            </g>
          </g>
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 2A (Z = 29px | 220ms): MẶT TRỜI HỒNG ĐỨC MỌC NHÔ SAU ĐỈNH MÁI TẦNG 3 HOÀNG THÀNH
          (Khớp chuẩn khung thẻ Full-Height 1:1.70 — viewBox="0 0 100 170")
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transformOrigin: "50% 92%",
          transform: active
            ? "translateZ(29px) translateY(-14px) translateX(-4px) scale(1.08)"
            : "translateZ(6px) translateY(18px) translateX(-4px) scale(0.94)",
          opacity: active ? 1 : 0,
          transition: active
            ? "transform 680ms cubic-bezier(0.22, 1, 0.36, 1) 220ms, opacity 360ms ease-out 220ms"
            : "transform 220ms ease-in, opacity 160ms ease-in",
        }}
      >
        <svg viewBox="0 0 100 170" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="ltt-sun-disc" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFFCE6" />
              <stop offset="52%" stopColor="#FFD972" />
              <stop offset="100%" stopColor="#E68A32" stopOpacity="0.92" />
            </radialGradient>
          </defs>

          {/* 9 tia Nhật Quang dịu mảnh tỏa sau đỉnh mái Hoàng Thành */}
          {HONG_DUC_SUN_RAYS.map((deg, idx) => (
            <line
              key={idx}
              x1="38.7"
              y1="28.4"
              x2="38.7"
              y2="5.5"
              stroke="#FFE79E"
              strokeWidth={idx === 4 ? "1.1" : "0.75"}
              strokeOpacity="0.65"
              strokeLinecap="round"
              transform={`rotate(${deg} 38.7 28.4)`}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                transition: active
                  ? `stroke-dashoffset 440ms ease-out ${340 + idx * 25}ms`
                  : "stroke-dashoffset 150ms ease-in",
              }}
            />
          ))}

          {/* Vầng Mặt Trời Hồng Đức rạng rỡ ngay sau mái lầu tầng 3 */}
          <circle
            cx="38.7"
            cy="28.4"
            r="10.8"
            fill="url(#ltt-sun-disc)"
            style={{
              filter: "drop-shadow(0 0 10px rgba(255, 206, 92, 0.85))",
            }}
          />
          <circle
            cx="38.7"
            cy="28.4"
            r="13.4"
            fill="none"
            stroke="#FFE9A3"
            strokeWidth="0.65"
            strokeOpacity="0.58"
          />
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 2B (Z = 42px | 130–680ms): HOÀNG THÀNH THĂNG LONG 3 TẦNG MỌC LÊN
          + TÔ VIỀN KIẾN TRÚC MÁI ĐAO CONG & VÒM CỔNG ĐOAN MÔN ÁNH VÀNG KIM TỪ DƯỚI LÊN
          (Có Parallax trung gian tách bạch giữa Mặt Trời Z=29px và Hoàng Đế Z=66px)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 overflow-visible"
        style={{
          transformOrigin: "50% 92%",
          transform: active
            ? "translateZ(42px) translate3d(calc(-4px + var(--aura-px-x, 0px)), calc(-14px + var(--aura-px-y, 0px)), 0px) scale(1.08)"
            : "translateZ(6px) translate3d(2px, 20px, 0px) scale(0.96)",
          clipPath: active
            ? "inset(0% 0% 0% 0%)"
            : "inset(48% 0% 42% 0%)",
          opacity: active ? 1 : 0,
          transition: active
            ? "clip-path 540ms cubic-bezier(0.22, 1, 0.36, 1) 130ms, opacity 240ms ease-out 130ms"
            : "clip-path 200ms ease-in, opacity 150ms ease-in",
        }}
      >
        <img
          src="/images/cutouts/le-thanh-tong-palace.webp"
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-center drop-shadow-[0_14px_18px_rgba(0,0,0,0.68)]"
        />

        {/* Lớp SVG tô viền phát sáng 3 tầng mái đao cong & vòm cổng thành từ tầng 1 → tầng 3 */}
        <svg
          viewBox="0 0 100 170"
          className={`absolute inset-0 w-full h-full overflow-visible pointer-events-none ${
            active ? "dvkt-inscription-pulse" : ""
          }`}
        >
          {PALACE_GOLDEN_EAVES.map((eave, idx) => (
            <path
              key={idx}
              d={eave.d}
              fill="none"
              stroke="#FFEBA8"
              strokeWidth={eave.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.95 : 0,
                transition: active
                  ? `stroke-dashoffset ${eave.dur} cubic-bezier(0.22, 1, 0.36, 1) ${eave.delay}, opacity 140ms ease-out ${eave.delay}`
                  : "stroke-dashoffset 150ms ease-in, opacity 110ms ease-in",
              }}
            />
          ))}
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 3 (Z = 50px | 480–980ms): CHÒM SAO TAO ĐÀN NHỊ THẬP BÁT TÚ
          (Các ngôi sao 4 cánh bật sáng tuần tự rồi tự kết nối tinh đồ ánh kim)
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-[-14%] top-[-9%] bottom-[4%] overflow-visible"
        style={{ transform: "translateZ(50px) translateY(-10px)" }}
      >
        <svg viewBox="0 0 260 340" className="w-full h-full overflow-visible">
          {/* Các sợi chỉ tinh đồ ánh kim vẽ nét nối liền các vì sao */}
          {CONSTELLATION_LINKS.map((link, idx) => (
            <path
              key={idx}
              d={link.d}
              fill="none"
              stroke="#FFE494"
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1"
              pathLength={1}
              strokeDashoffset={active ? 0 : 1}
              style={{
                opacity: active ? 0.76 : 0,
                filter: "drop-shadow(0 0 4px rgba(255,214,102,0.78))",
                transition: active
                  ? `stroke-dashoffset ${link.dur} cubic-bezier(0.22, 1, 0.36, 1) ${link.delay}, opacity 160ms ease-out ${link.delay}`
                  : "stroke-dashoffset 160ms ease-in, opacity 120ms ease-in",
              }}
            />
          ))}

          {/* Chòm sao bên trái & bên phải bật sáng lần lượt từng ngôi sao 4 cánh */}
          {[...LEFT_CONSTELLATION_STARS, ...RIGHT_CONSTELLATION_STARS].map(
            (st, idx) => (
              <g
                key={idx}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transform: active ? "scale(1)" : "scale(0)",
                  opacity: active ? 1 : 0,
                  transition: active
                    ? `transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1) ${st.delay}, opacity 160ms ease-out ${st.delay}`
                    : "transform 130ms ease-in, opacity 100ms ease-in",
                }}
              >
                <FourPointStarSvg
                  cx={st.x}
                  cy={st.y}
                  r={st.r}
                  className={active ? "dvkt-star-twinkle" : ""}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                    animationDelay: `${(idx % 5) * 0.42}s`,
                    filter: "drop-shadow(0 0 5px rgba(255,232,148,0.95))",
                  }}
                />
              </g>
            )
          )}
        </svg>
      </div>

      {/* -------------------------------------------------------------------
          NHỊP 4A (Z = 54px | 790ms): ẤN HIỆU HOÀNG GIA "HỒNG ĐỨC" GÓC TRÊN PHẢI
          ------------------------------------------------------------------- */}
      <div
        className="absolute inset-x-[-14%] top-[-9%] bottom-[4%] overflow-visible"
        style={{ transform: "translateZ(54px) translateY(-10px)" }}
      >
        <div
          className="absolute right-[7%] top-[9%]"
          style={{
            transform: active
              ? "scale(1) rotate(3deg)"
              : "scale(1.6) rotate(10deg)",
            opacity: active ? 1 : 0,
            transition: active
              ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1) 790ms, opacity 170ms ease-out 790ms"
              : "transform 150ms ease-in, opacity 120ms ease-in",
          }}
        >
          <div className="px-2 py-1 rounded-[4px] bg-gradient-to-b from-[#C88E24] via-[#A66B12] to-[#7D4A08] border border-[#FFF0B8] shadow-[0_6px_14px_rgba(0,0,0,0.62)]">
            <div className="border border-[#FFF4CE]/70 px-1.5 py-0.5 rounded-[2px] text-center">
              <span className="block font-serif font-extrabold text-[9px] leading-none tracking-[0.14em] text-[#FFF8DC] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                HỒNG ĐỨC
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Tiền cảnh thẻ Lê Thánh Tông (Z = 68px): Các hạt tinh tú 4 cánh vàng kim lấp lánh trôi thanh tao quanh Hoàng bào
 */
export function LeThanhTongStarlightForeground({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-[-18%] inset-y-[-10%] overflow-visible"
      style={{ transform: "translateZ(68px)" }}
    >
      {HONG_DUC_STARLIGHT_MOTES.map((st, i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          className="dvkt-starlight-float absolute overflow-visible drop-shadow-[0_0_6px_rgba(255,224,122,0.92)]"
          style={{
            left: st.left,
            bottom: st.bottom,
            width: `${st.size}px`,
            height: `${st.size}px`,
            animationDuration: st.dur,
            animationDelay: st.delay,
          }}
        >
          <path
            d="M 8 1 Q 9.8 6.2 15 8 Q 9.8 9.8 8 15 Q 6.2 9.8 1 8 Q 6.2 6.2 8 1 Z"
            fill="#FFF9DF"
            stroke="#F6C851"
            strokeWidth="0.6"
          />
        </svg>
      ))}
    </div>
  );
}
