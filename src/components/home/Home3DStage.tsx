"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CANONICAL_11_ERAS,
  CANONICAL_11_HEROES,
  Home3DBookItem,
  Home3DEraItem,
  Home3DHeroItem,
} from "./home-3d-data";
import {
  CharacterBackAura,
  NguyenDuForegroundPetals,
  LeThanhTongStarlightForeground,
  QuangTrungForegroundShockwave,
  LyCongUanForegroundClouds,
} from "./CharacterBackAura";

interface CardDomRefs {
  root: HTMLDivElement | null;
  plate: HTMLDivElement | null;
  frontFace: HTMLDivElement | null;
  dimOverlay: HTMLDivElement | null;
  bgImg: HTMLImageElement | null;
  cleanBgImg: HTMLImageElement | null;
  innerFrame: HTMLDivElement | null;
  flatFooter: HTMLDivElement | null;
  aura: HTMLDivElement | null;
  prop: HTMLDivElement | null;
  cutout: HTMLDivElement | null;
  fx: HTMLDivElement | null;
  popBadge: HTMLDivElement | null;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * C2-continuous velvet easing:
 * - Blends quintic S-curve with sinusoidal ease-in-out
 * - Zero jerk at start and end, calm peak velocity (~1.5x), ultra-smooth landing
 */
function easeVelvet(t: number) {
  const s = clamp01(t);
  const quint = s * s * s * (s * (s * 6 - 15) + 10);
  return lerp(easeInOutSine(s), quint, 0.45);
}

interface ConstellationSlot {
  nx: number; // Normalized horizontal position across stage corridor [-1..+1]
  ny: number; // Normalized vertical position across stage corridor [-1..+1]
  z: number; // True 3D Z-depth in px (-280..+175)
  rz: number; // Gentle, refined Z-axis tilt in deg (0° for center anchor, ±4°..±8° for satellites)
  plateRX: number; // Subtle local 3D perspective pitch in deg
  plateRY: number; // Subtle local 3D perspective yaw in deg
  relScale: number; // Visual scale hierarchy (1.25 center anchor | 0.73..0.78 mid | 0.38..0.44 deep mist)
  blur: number; // Optical Depth-of-Field blur in px
  dim: number; // Atmospheric dark-jade dim overlay [0..0.42]
  alpha: number; // Card opacity [0.74..1.0]
}

/**
 * Image-2 Faithful Z-Axis Depth Constellation Indexed by Circular Delta `dSlot` in [-5..+5]
 * - Strict Front-to-Back Z-Monotonicity matching the 3D Circular Carousel:
 *   • dSlot =  0 (Center Hero, default #07 Lê Thánh Tông): Z = +185 (Front-most upright monument)
 *   • dSlot = ±1 (Near-Mid Satellites): Z = +92..+95
 *   • dSlot = ±2 (Mid Satellites):      Z = +18..+22
 *   • dSlot = ±3 (Far-Mid Mist):        Z = -92..-95
 *   • dSlot = ±4 (Far Mist):            Z = -180..-182
 *   • dSlot = ±5 (Deepest Back Mist):   Z = -248..-252
 * - Because Front stays Front and Back stays Back on the exact same Left/Right hemisphere,
 *   cards NEVER invert Z-planes or slice through each other during takeoff or landing!
 */
const CONSTELLATION_BY_DELTA: Record<number, ConstellationSlot> = {
  // Center Hero (default: 07 Lê Thánh Tông) — Upright, commanding, luminous focal anchor
  0: { nx: 0.0, ny: 0.02, z: 185, rz: 0.0, plateRX: 0, plateRY: 0, relScale: 1.25, blur: 0, dim: 0.0, alpha: 1.0 },
  // Near-Midground Crisp Satellites (Left & Lower-Right, matching Image 2)
  [-1]: { nx: -0.48, ny: -0.08, z: 95, rz: -5.5, plateRX: 9, plateRY: 14, relScale: 0.77, blur: 0.12, dim: 0.08, alpha: 0.98 },
  1: { nx: 0.54, ny: 0.38, z: 92, rz: -6.2, plateRX: -10, plateRY: -15, relScale: 0.78, blur: 0.12, dim: 0.08, alpha: 0.98 },
  // Midground Satellites (Lower-Outer-Left sub-mid & Upper-Right mid, matching Image 2)
  [-2]: { nx: -0.8, ny: 0.32, z: 18, rz: -7.0, plateRX: -10, plateRY: 16, relScale: 0.57, blur: 1.05, dim: 0.24, alpha: 0.89 },
  2: { nx: 0.64, ny: -0.34, z: 22, rz: 6.5, plateRX: 11, plateRY: -15, relScale: 0.73, blur: 0.22, dim: 0.11, alpha: 0.96 },
  // Far-Mid Misty Background Stars
  [-3]: { nx: -0.78, ny: -0.52, z: -95, rz: -8.0, plateRX: 12, plateRY: 16, relScale: 0.43, blur: 1.9, dim: 0.36, alpha: 0.8 },
  3: { nx: 0.86, ny: 0.14, z: -92, rz: 8.5, plateRX: -11, plateRY: -17, relScale: 0.42, blur: 1.9, dim: 0.36, alpha: 0.79 },
  // Far Misty Background Stars (Lower-Left & Mid-Right Gap, matching Image 2)
  [-4]: { nx: -0.34, ny: 0.66, z: -180, rz: 6.5, plateRX: -11, plateRY: 13, relScale: 0.4, blur: 2.15, dim: 0.39, alpha: 0.77 },
  4: { nx: 0.35, ny: -0.03, z: -182, rz: 11.0, plateRX: 13, plateRY: -16, relScale: 0.38, blur: 2.2, dim: 0.4, alpha: 0.76 },
  // Deepest Misty Horizon Stars (peeking behind top-left & top-right shoulders of Center Hero, matching Image 2)
  [-5]: { nx: -0.23, ny: -0.66, z: -248, rz: -6.0, plateRX: 12, plateRY: 13, relScale: 0.41, blur: 2.1, dim: 0.38, alpha: 0.78 },
  5: { nx: 0.24, ny: -0.66, z: -252, rz: 5.5, plateRX: 12, plateRY: -13, relScale: 0.42, blur: 2.0, dim: 0.37, alpha: 0.8 },
};

const STAGE_PERSPECTIVE = 1280;
const CARD_ORIGIN_OFFSET_Y = 12; // hoverZone marginTop: 24px shifts flex center by +12px

function sampleConstellationPose(
  dSlot: number,
  idx: number,
  stageW: number,
  stageH: number,
  mouseX: number,
  mouseY: number,
  elapsed: number
) {
  const clampedSlot = Math.max(-5, Math.min(5, Math.round(dSlot)));
  const slot = CONSTELLATION_BY_DELTA[clampedSlot] || CONSTELLATION_BY_DELTA[0];
  const isIdleCenterAnchor = clampedSlot === 0;

  // Exact DOM card width matching Tailwind classes: w-[154px] xl:w-[168px] 2xl:w-[184px]
  const domCardW = stageW >= 1536 ? 184 : stageW >= 1280 ? 168 : 154;

  // Compute exact clear corridor between left & right Crystal Glass sidebars and top/bottom bars
  const leftInset =
    stageW >= 1536 ? 402 : stageW >= 1280 ? 380 : stageW >= 1024 ? 332 : 18;
  const rightInset =
    stageW >= 1536 ? 376 : stageW >= 1280 ? 356 : stageW >= 1024 ? 320 : 18;

  const corridorW = Math.max(300, stageW - leftInset - rightInset);
  const corridorH = Math.max(320, stageH - 188);
  const corridorCenterX = (leftInset - rightInset) * 0.5;
  const corridorCenterY = -2;

  const spanX = corridorW * 0.47;
  const spanY = corridorH * 0.42;

  // Reference scale unit (Center Anchor is 1.25x this unit -> ~205x349px on 1920x960, ~152x258px on 1536x720)
  const tier1RefW = Math.min(
    164,
    Math.max(92, Math.min(corridorW * 0.16, (corridorH * 0.39) / 1.7))
  );

  // Depth factor [0..1]: 0 = far mist (-252), 1 = center foreground (+185)
  const depthFactor = clamp01((slot.z + 265) / 450);

  // Calm floating breath (center anchor breathes steadily & gracefully)
  const phase = elapsed * 0.68 + idx * 1.23;
  const driftY = isIdleCenterAnchor
    ? Math.sin(elapsed * 0.95) * 3.0
    : Math.sin(phase) * lerp(2.2, 4.5, depthFactor);
  const driftX = isIdleCenterAnchor
    ? 0
    : Math.cos(phase * 0.72) * lerp(1.4, 2.6, depthFactor);
  const driftRZ = isIdleCenterAnchor
    ? 0
    : Math.sin(phase * 0.58) * lerp(0.35, 0.75, depthFactor);

  // Subtle ambient XY depth parallax only (NO global card tilt — card tilt is strictly bounded to card + 20px!)
  const parallaxWeight = isIdleCenterAnchor
    ? 0.18
    : lerp(-0.16, 0.55, depthFactor);
  const pxX = mouseX * 18 * parallaxWeight;
  const pxY = mouseY * 11 * parallaxWeight;
  const plateRX = isIdleCenterAnchor
    ? 0
    : slot.plateRX + Math.cos(phase * 0.64) * 0.9;
  const plateRY = isIdleCenterAnchor
    ? 0
    : slot.plateRY + Math.sin(phase * 0.52) * 1.1;

  const invMag = (STAGE_PERSPECTIVE - slot.z) / STAGE_PERSPECTIVE;
  const screenX = corridorCenterX + slot.nx * spanX + pxX + driftX;
  const screenY = corridorCenterY + slot.ny * spanY + pxY + driftY;

  const desiredVisualW = tier1RefW * slot.relScale;
  const sc = (desiredVisualW / domCardW) * invMag;

  return {
    x: screenX * invMag,
    y: (CARD_ORIGIN_OFFSET_Y + screenY) * invMag - CARD_ORIGIN_OFFSET_Y,
    z: slot.z,
    rz: slot.rz + driftRZ,
    plateRX,
    plateRY,
    sc,
    blur: slot.blur,
    dim: slot.dim,
    alpha: slot.alpha,
    isIdleCenterAnchor,
  };
}

/**
 * Calm, Non-Dizzying Zero-Pierce 3D Silk Arc Trajectory:
 * - Glides along a gentle ~54° (1.65-slot) silken curve instead of a dizzying 360° spin.
 * - Maintains generous radial clearance & sleek flight scale during transit (0 3D intersections),
 *   settling seamlessly into `sampleSpiralGalleryPose` as `inFlight -> 0`.
 */
function sampleSilkRibbonStreamPose(
  phi: number,
  total: number,
  stageW: number,
  stageH: number,
  breath: number,
  glideU: number,
  inFlight: number
) {
  const vScale = Math.min(1.16, Math.max(0.74, stageH / 860));

  const radialBreath =
    breath *
    (1 +
      0.13 * inFlight +
      Math.cos(phi * 0.85 - glideU * 2.6) * 0.02 * inFlight);
  const base = sampleSpiralGalleryPose(phi, total, stageW, stageH, radialBreath);

  // Soft, soothing silk undulation along the gentle curved stream
  const silkWaveY = Math.sin(phi * 0.9 - glideU * 2.6) * 13 * inFlight * vScale;

  return {
    x: base.x,
    y: base.y + silkWaveY,
    z: base.z,
    rz: base.rz,
    ry: base.ry * (1 - 0.42 * inFlight),
    sc: base.sc * (1 - 0.24 * inFlight),
  };
}

function getSignedDelta(idx: number, prog: number, total: number) {
  let d = (idx - prog) % total;
  if (d < -total / 2) d += total;
  if (d >= total / 2) d -= total;
  return d;
}

/**
 * 11-Card 3D Spiral Gallery Pose (Viewport-Responsive Helical Spiral)
 * - Active card (d = 0) sits front-and-center at Z = +185px.
 * - All 10 surrounding cards (d = -5..+5) wind outward & upward along an airy,
 *   perspective-compensated 3D helical spiral gallery so every card is clearly
 *   visible and fills large desktop monitors harmoniously without lopsided gaps.
 */
function sampleSpiralGalleryPose(
  d: number,
  total: number,
  stageW: number,
  stageH: number,
  breath: number
) {
  const halfSpan = total / 2; // 5.5 for 11 cards
  const theta = (d / halfSpan) * Math.PI; // [-π .. +π], seamless at ±5.5 back apex
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  // Compute available clear corridor between Left & Right Crystal Glass panels
  const panelInset =
    stageW >= 1536 ? 402 : stageW >= 1280 ? 368 : stageW >= 1024 ? 326 : 40;
  const availHalfW = Math.max(230, stageW * 0.5 - panelInset);

  // Responsive horizontal & vertical spiral radii
  const spiralRx = Math.min(468, Math.max(248, availHalfW * 0.84)) * breath;
  const vScale = Math.min(1.16, Math.max(0.74, stageH / 860));

  // Depth progression from +185px (front spotlight) down to -235px (deep upper crown)
  const z = lerp(-235, 185, (cosT + 1) * 0.5);
  const perspComp = (1280 - z) / 1280;

  // Perspective-compensated X so left & right spiral arms span exact symmetric screen width
  const screenX = sinT * spiralRx;
  const x = screenX * perspComp;

  // Helical spiral vertical curve:
  // - Front spotlight sits slightly below center (+44px * vScale)
  // - Back crown rises into upper gallery (-168px * vScale)
  // - Helical twist (-54px * sinT) creates an authentic diagonal S-spiral swirl
  const crownRise = (1 - cosT) * 0.5; // 0 at front (d=0), 1 at deep back (d=±5.5)
  const y =
    (44 - crownRise * 176 - sinT * 52 * (1 - crownRise * 0.35)) *
    vScale *
    breath;

  // Subtle tangential banking & inward gallery 3D orientation on spiral track
  const rz = sinT * 10.5 * (0.45 + 0.55 * ((cosT + 1) * 0.5));
  const ry = -sinT * 24;
  const sc = lerp(0.73, 1.07, Math.pow((cosT + 1) * 0.5, 0.88));

  return { x, y, z, rz, ry, sc };
}

function RoyalCardBackSvg({ idx }: { idx: number }) {
  const gradId = `dvktJadeBack_${idx}`;
  return (
    <svg className="w-full h-full" viewBox="0 0 160 272" fill="none">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1A3C26" />
          <stop offset="50%" stopColor="#102718" />
          <stop offset="100%" stopColor="#09170E" />
        </linearGradient>
      </defs>
      <rect width="160" height="272" fill={`url(#${gradId})`} />
      <rect
        x="7"
        y="7"
        width="146"
        height="258"
        rx="11"
        stroke="#E5BC63"
        strokeOpacity="0.7"
        strokeWidth="1.2"
      />
      <rect
        x="12"
        y="12"
        width="136"
        height="248"
        rx="8"
        stroke="#E5BC63"
        strokeOpacity="0.32"
        strokeWidth="0.8"
        strokeDasharray="3 3"
      />
      <path
        d="M14 28 V14 H28 M132 14 H146 V28 M14 244 V258 H28 M132 258 H146 V244"
        stroke="#F3CE7A"
        strokeWidth="1.6"
      />
      <circle
        cx="80"
        cy="136"
        r="54"
        stroke="#E5BC63"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <circle
        cx="80"
        cy="136"
        r="44"
        stroke="#E5BC63"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <circle
        cx="80"
        cy="136"
        r="28"
        stroke="#E5BC63"
        strokeOpacity="0.7"
        strokeWidth="1.1"
      />
      <polygon
        points="80,108 84,127 100,116 88,132 108,136 88,140 100,156 84,145 80,164 76,145 60,156 72,140 52,136 72,132 60,116 76,127"
        fill="#E5BC63"
        fillOpacity="0.78"
      />
      <circle
        cx="80"
        cy="136"
        r="6"
        fill="#102718"
        stroke="#FFE8A3"
        strokeWidth="1.2"
      />
      <text
        x="80"
        y="54"
        textAnchor="middle"
        fill="#E5BC63"
        fillOpacity="0.85"
        fontSize="9"
        fontFamily="serif"
        fontWeight="bold"
        letterSpacing="2"
      >
        ĐẠI VIỆT
      </text>
      <text
        x="80"
        y="224"
        textAnchor="middle"
        fill="#E5BC63"
        fillOpacity="0.85"
        fontSize="9"
        fontFamily="serif"
        fontWeight="bold"
        letterSpacing="2.5"
      >
        KỲ THƯ
      </text>
    </svg>
  );
}

const DEFAULT_HERO_INDEX = 6; // Mốc 07 • Hoàng Đế Lê Thánh Tông (thẻ trung tâm dẫn đầu dải lụa lượn trọn 1 vòng 360° rồi về lại tâm show-up 3D)
const COLLAPSE_DELAY_MS = 5000; // 5 giây sau khi rời vùng hover mới tản bài về trạng thái tầng 3D

export function Home3DStage({
  eras = CANONICAL_11_ERAS,
  heroes = CANONICAL_11_HEROES,
  books = [],
  totalProductCount = 0,
}: {
  eras?: Home3DEraItem[];
  heroes?: Home3DHeroItem[];
  books?: Home3DBookItem[];
  totalProductCount?: number;
}) {
  const router = useRouter();
  const N = heroes.length;
  const defaultCarouselIdx = Math.min(DEFAULT_HERO_INDEX, Math.max(0, N - 1));

  const [activeIdx, setActiveIdx] = useState<number>(defaultCarouselIdx);
  const [displayedHero, setDisplayedHero] = useState<Home3DHeroItem>(
    heroes[defaultCarouselIdx]
  );
  const [titlePhase, setTitlePhase] = useState<"idle" | "exit" | "prep">("idle");
  const [isCarouselOpenUI, setIsCarouselOpenUI] = useState<boolean>(false);
  const [activeDioramaSlug, setActiveDioramaSlug] = useState<string | null>(
    null
  );
  const [bookTab, setBookTab] = useState<"ALL" | "SACH_CHINH_SU" | "KY_THU">(
    "ALL"
  );
  const [mobileTab, setMobileTab] = useState<"stage" | "left" | "right">(
    "stage"
  );

  // DOM refs for 60fps imperative 3D engine
  const stageRootRef = useRef<HTMLDivElement | null>(null);
  const motesCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const equatorOrbitRef = useRef<SVGSVGElement | null>(null);
  const spiralGuideRef = useRef<SVGSVGElement | null>(null);
  const silkRibbonSvgRef = useRef<SVGSVGElement | null>(null);
  const silkRibbonPathRef = useRef<SVGPathElement | null>(null);
  const bgWatermarkWrapRef = useRef<HTMLDivElement | null>(null);
  const heroTitleParallaxRef = useRef<HTMLDivElement | null>(null);
  const hoverZoneRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<CardDomRefs[]>([]);

  if (cardRefs.current.length !== N) {
    cardRefs.current = Array.from(
      { length: N },
      (_, i) =>
        cardRefs.current[i] || {
          root: null,
          plate: null,
          frontFace: null,
          dimOverlay: null,
          bgImg: null,
          cleanBgImg: null,
          innerFrame: null,
          flatFooter: null,
          aura: null,
          prop: null,
          cutout: null,
          fx: null,
          popBadge: null,
        }
    );
  }

  // Mutable animation state for 60fps RAF loop
  const engineRef = useRef({
    currentProgress: defaultCarouselIdx,
    targetProgress: defaultCarouselIdx,
    assemblyAnchorIdx: defaultCarouselIdx,
    activeIdx: defaultCarouselIdx,
    isHoveringZone: false,
    touchOpenedCarousel: false,
    deckState: "IDLE" as "IDLE" | "OPENING" | "OPEN" | "REOPENING" | "CLOSING",
    animClock: 0,
    totalDuration: 2.65, // 2.65s nhẹ nhàng, êm mượt, chỉ lượn một cung lụa ngắn (~54°) không gây chóng mặt
    hoveredCardIdx: null as number | null,
    smoothHoverBias: new Array(N).fill(0) as number[],
    mouseNX: 0,
    mouseNY: 0,
    smoothMouseX: 0,
    smoothMouseY: 0,
    pointerX: 0,
    pointerY: 0,
    hasPointer: false,
    cardTiltX: new Array(N).fill(0) as number[],
    cardTiltY: new Array(N).fill(0) as number[],
    cardPop: new Array(N).fill(0) as number[],
    dioramaSlug: null as string | null,
    isDragging: false,
    dragStartX: 0,
    dragStartProgress: 0,
    dragMoved: false,
    collapseTimer: null as ReturnType<typeof setTimeout> | null,
    wheelSnapTimer: null as ReturnType<typeof setTimeout> | null,
  });

  const activeHero = heroes[activeIdx] || heroes[0];
  const activeEra = useMemo(
    () => eras.find((e) => e.code === activeHero.eraCode) || eras[0],
    [eras, activeHero.eraCode]
  );

  // Clean up timers on unmount
  useEffect(() => {
    const eng = engineRef.current;
    return () => {
      if (eng.collapseTimer) clearTimeout(eng.collapseTimer);
      if (eng.wheelSnapTimer) clearTimeout(eng.wheelSnapTimer);
    };
  }, []);

  // Staggered blur-slide cascade transition when active hero switches
  const isFirstMount = useRef(true);
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      setDisplayedHero(activeHero);
      return;
    }
    setTitlePhase("exit");
    const t1 = setTimeout(() => {
      setDisplayedHero(activeHero);
      setTitlePhase("prep");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTitlePhase("idle");
        });
      });
    }, 170);
    return () => clearTimeout(t1);
  }, [activeHero]);

  const triggerCarouselAssembly = useCallback(
    (autoCollapseIfOutside = false, explicitTargetIdx?: number) => {
      const eng = engineRef.current;
      if (eng.collapseTimer) {
        clearTimeout(eng.collapseTimer);
        eng.collapseTimer = null;
      }
      if (eng.deckState === "IDLE") {
        let idleAnchor = Math.round(eng.currentProgress) % N;
        if (idleAnchor < 0) idleAnchor += N;
        eng.assemblyAnchorIdx = idleAnchor;

        if (explicitTargetIdx !== undefined) {
          const d = getSignedDelta(explicitTargetIdx, eng.currentProgress, N);
          eng.targetProgress = Math.round(eng.currentProgress + d);
        } else {
          eng.targetProgress = Math.round(eng.currentProgress);
        }
        eng.deckState = "OPENING";
        eng.animClock = 0;
      } else if (eng.deckState === "CLOSING") {
        eng.deckState = "REOPENING";
      }
      setIsCarouselOpenUI(true);

      if (autoCollapseIfOutside && !eng.isHoveringZone) {
        eng.isHoveringZone = true;
        eng.collapseTimer = setTimeout(() => {
          eng.isHoveringZone = false;
          setIsCarouselOpenUI(false);
          eng.collapseTimer = null;
        }, COLLAPSE_DELAY_MS);
      }
    },
    [N]
  );

  const selectCardByIndex = useCallback(
    (targetIdx: number) => {
      const eng = engineRef.current;
      if (eng.deckState === "IDLE") {
        triggerCarouselAssembly(true, targetIdx);
        return;
      }
      const d = getSignedDelta(targetIdx, eng.targetProgress, N);
      eng.targetProgress = Math.round(eng.targetProgress + d);
      if (eng.deckState === "CLOSING") {
        triggerCarouselAssembly(true);
      }
    },
    [N, triggerCarouselAssembly]
  );

  const stepDeck = useCallback(
    (delta: number) => {
      const eng = engineRef.current;
      eng.targetProgress = Math.round(eng.targetProgress + delta);
      if (eng.deckState === "IDLE" || eng.deckState === "CLOSING") {
        triggerCarouselAssembly(true);
      }
    },
    [triggerCarouselAssembly]
  );

  // Ambient Golden Firefly Motes Canvas
  useEffect(() => {
    const canvas = motesCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const motes = Array.from({ length: 28 }, () => ({
      x: Math.random() * Math.max(800, canvas.width),
      y: Math.random() * Math.max(600, canvas.height),
      r: 0.9 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 10,
      vy: -5 - Math.random() * 10,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.x += m.vx * 0.016;
        m.y += m.vy * 0.016;
        m.phase += 0.022;
        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;

        const alpha = 0.13 + (Math.sin(m.phase) * 0.5 + 0.5) * 0.3;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 196, 108, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Non-passive Wheel + Window Pointer Drag + Arrow Key Navigation
  useEffect(() => {
    const zone = hoverZoneRef.current;
    if (!zone) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const eng = engineRef.current;
      if (eng.collapseTimer) {
        clearTimeout(eng.collapseTimer);
        eng.collapseTimer = null;
      }
      eng.isHoveringZone = true;
      triggerCarouselAssembly();
      eng.targetProgress += e.deltaY * 0.0038;
      if (eng.wheelSnapTimer) clearTimeout(eng.wheelSnapTimer);
      eng.wheelSnapTimer = setTimeout(() => {
        eng.targetProgress = Math.round(eng.targetProgress);
      }, 200);
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      const eng = engineRef.current;
      if (!eng.isDragging) return;
      const dx = e.clientX - eng.dragStartX;
      if (Math.abs(dx) > 5) eng.dragMoved = true;
      eng.targetProgress = eng.dragStartProgress - dx * 0.0105;
    };

    const onWindowPointerUp = () => {
      const eng = engineRef.current;
      if (!eng.isDragging) return;
      eng.isDragging = false;
      eng.targetProgress = Math.round(eng.targetProgress);
      setTimeout(() => {
        eng.dragMoved = false;
      }, 60);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepDeck(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepDeck(1);
      }
    };

    zone.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      zone.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [stepDeck, triggerCarouselAssembly]);

  // 60FPS Engine:
  // - State 1 (IDLE): Z-Axis Depth Constellation (lộn xộn có trật tự theo tầng 3D, cặp V cân đối ở giữa, KHÔNG có thẻ trung tâm)
  // - State 2 (HOVER -> OPEN): 11 thẻ lần lượt nối đuôi nhau ghép thành 3D Circular Carousel quanh trục (mặc định Lê Thánh Tông ở giữa)
  // - Hover-out: Giữ mở 5s rồi tản nhẹ về lại tầng 3D Constellation
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      elapsed += dt;

      const eng = engineRef.current;
      const wantOpen =
        eng.isHoveringZone || eng.isDragging || eng.touchOpenedCarousel;

      if (wantOpen && eng.deckState === "IDLE") {
        eng.targetProgress = Math.round(eng.targetProgress);
        eng.currentProgress = eng.targetProgress;
        let curAnchor = eng.targetProgress % N;
        if (curAnchor < 0) curAnchor += N;
        eng.assemblyAnchorIdx = curAnchor;
        eng.deckState = "OPENING";
        eng.animClock = 0;
      } else if (
        !wantOpen &&
        (eng.deckState === "OPEN" ||
          eng.deckState === "OPENING" ||
          eng.deckState === "REOPENING")
      ) {
        eng.targetProgress = Math.round(eng.currentProgress);
        let curAnchor = eng.targetProgress % N;
        if (curAnchor < 0) curAnchor += N;
        eng.assemblyAnchorIdx = curAnchor;
        eng.deckState = "CLOSING";
      }

      if (eng.deckState === "OPENING") {
        eng.animClock += dt / eng.totalDuration; // 2.65s lượn cung lụa êm nhẹ (~54°) + show-up 3D
        if (eng.animClock >= 1.0) {
          eng.animClock = 1.0;
          eng.deckState = "OPEN";
        }
      } else if (eng.deckState === "REOPENING") {
        eng.animClock += dt / 1.75;
        if (eng.animClock >= 1.0) {
          eng.animClock = 1.0;
          eng.deckState = "OPEN";
        }
      } else if (eng.deckState === "CLOSING") {
        eng.animClock -= dt / 1.95;
        if (eng.animClock <= 0.0) {
          eng.animClock = 0.0;
          eng.deckState = "IDLE";
        }
      }

      const u = clamp01(eng.animClock);
      // Calm, non-dizzying ~54° (1.65-slot) velvet silk arc into the 3D Circular Carousel,
      // followed seamlessly by Center Hero Show-Up + 4-Layer 3D Tách Nền Diorama!
      const glideU = clamp01(u / 0.85);
      const glideT = easeVelvet(glideU);
      const inFlight = Math.sin(glideU * Math.PI);
      const showUpU = easeVelvet(clamp01((u - 0.74) / 0.26));
      const assemblyBell =
        eng.deckState !== "IDLE" && eng.deckState !== "OPEN"
          ? inFlight
          : 0;

      // Frame-rate-independent smoothing (consistent velvet feel on 60Hz, 120Hz, 144Hz, and 240Hz monitors!)
      const parallaxLerp = 1 - Math.exp(-dt * 5.0);
      const progLerp = 1 - Math.exp(-dt * 5.4);
      const hoverLerp = 1 - Math.exp(-dt * 9.0);
      const tiltLerp = 1 - Math.exp(-dt * 9.5);
      const popLerp = 1 - Math.exp(-dt * 7.8);

      eng.smoothMouseX += (eng.mouseNX - eng.smoothMouseX) * parallaxLerp;
      eng.smoothMouseY += (eng.mouseNY - eng.smoothMouseY) * parallaxLerp;

      if (equatorOrbitRef.current) {
        equatorOrbitRef.current.style.opacity = (assemblyBell * 0.36).toFixed(
          3
        );
        equatorOrbitRef.current.style.transform = `translate(-50%, -50%) scale(${(
          0.94 +
          assemblyBell * 0.08
        ).toFixed(3)})`;
      }

      if (spiralGuideRef.current) {
        spiralGuideRef.current.style.opacity = (
          smoothstep(0.35, 0.92, u) * 0.72
        ).toFixed(3);
      }

      // Frame-rate-independent Active Card Interpolation
      eng.currentProgress +=
        (eng.targetProgress - eng.currentProgress) * progLerp;
      let nearestCarouselIdx = Math.round(eng.currentProgress) % N;
      if (nearestCarouselIdx < 0) nearestCarouselIdx += N;
      if (nearestCarouselIdx !== eng.activeIdx) {
        eng.activeIdx = nearestCarouselIdx;
        setActiveIdx(nearestCarouselIdx);
      }

      const stageW = stageRootRef.current?.clientWidth || 1440;
      const stageH = stageRootRef.current?.clientHeight || 860;
      const domCardW = stageW >= 1536 ? 184 : stageW >= 1280 ? 168 : 154;
      const domCardH = stageW >= 1536 ? 313 : stageW >= 1280 ? 286 : 262;
      const halfCards = Math.floor((N - 1) / 2);
      const isCarouselInteractive = u > 0.85;

      // Fractional half-step crossing guard when manually spinning the Carousel in OPEN state
      const manualHalfStep =
        eng.deckState === "OPEN"
          ? Math.sin(
              Math.abs(
                eng.currentProgress - Math.round(eng.currentProgress)
              ) * Math.PI
            )
          : 0;
      const effectiveInFlight = Math.max(inFlight, manualHalfStep * 0.55);

      // Gentle ~1.65-slot (~54°) silk sweep offset (reduces travel speed >5.5x vs 360° spin — zero dizziness!)
      const sweepOffset = -1.65 * (1 - glideT);

      // Render subtle shimmering golden silk wind thread during the glide
      if (silkRibbonSvgRef.current && silkRibbonPathRef.current) {
        if (glideU > 0.02 && glideU < 0.98) {
          const phiTail = -halfCards + sweepOffset;
          const phiHead = halfCards + sweepOffset;
          const samples = 26;
          let dPath = "";
          for (let sIdx = 0; sIdx <= samples; sIdx++) {
            const tSample = sIdx / samples;
            const phiSample = lerp(phiTail, phiHead, tSample);
            const pt = sampleSilkRibbonStreamPose(
              phiSample,
              N,
              stageW,
              stageH,
              1,
              glideU,
              inFlight
            );
            const mag = STAGE_PERSPECTIVE / (STAGE_PERSPECTIVE - pt.z);
            const sx = stageW * 0.5 + pt.x * mag;
            const sy = stageH * 0.5 + (CARD_ORIGIN_OFFSET_Y + pt.y) * mag;
            dPath += `${sIdx === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)} `;
          }
          silkRibbonPathRef.current.setAttribute("d", dPath);
          silkRibbonSvgRef.current.style.opacity = (
            inFlight * 0.44
          ).toFixed(3);
        } else {
          silkRibbonSvgRef.current.style.opacity = "0";
        }
      }

      // Pass 1: Compute base 3D poses & detect the single front-most card whose [cardRect + 20px] contains the pointer!
      const TILT_HALO_PX = 20;
      let bestTiltIdx = -1;
      let bestTiltSortZ = -1e9;
      let bestTiltNX = 0;
      let bestTiltNY = 0;

      const cardPoses = new Array<{
        dLive: number;
        absD: number;
        isSelectedCard: boolean;
        capT: number;
        hBias: number;
        constPose: ReturnType<typeof sampleConstellationPose>;
        baseX: number;
        baseY: number;
        baseZ: number;
        baseRZ: number;
        baseRY: number;
        baseRX: number;
        baseSc: number;
      }>(N);

      for (let idx = 0; idx < N; idx++) {
        const dLive = getSignedDelta(idx, eng.currentProgress, N);
        const absD = Math.abs(dLive);
        const isSelectedCard = absD < 0.34;

        const dAnchor = Math.round(
          getSignedDelta(idx, eng.assemblyAnchorIdx, N)
        );
        // Consecutive silk ripple order from Center Hero (0 -> -1 -> -2 -> ... -> +1)
        const seq = (((0 - dAnchor) % N) + N) % N;
        const capDelay = (seq / Math.max(1, N - 1)) * 0.18;
        const capT = easeVelvet(
          clamp01((glideU - capDelay) / Math.max(0.01, 1 - capDelay))
        );
        const dockT = smoothstep(0.8, 1.0, u);

        const phi = dLive + sweepOffset;

        const isHoveredNonSelected =
          eng.hoveredCardIdx === idx && !isSelectedCard && isCarouselInteractive;

        eng.smoothHoverBias[idx] +=
          ((isHoveredNonSelected ? 1 : 0) - eng.smoothHoverBias[idx]) *
          hoverLerp;
        const hBias = eng.smoothHoverBias[idx];

        const constPose = sampleConstellationPose(
          dAnchor,
          idx,
          stageW,
          stageH,
          eng.smoothMouseX,
          eng.smoothMouseY,
          elapsed
        );

        const breath =
          1 + Math.sin(elapsed * 1.05 + absD * 0.7) * 0.02 * dockT;
        const ribbonPose = sampleSilkRibbonStreamPose(
          phi,
          N,
          stageW,
          stageH,
          breath,
          glideU,
          effectiveInFlight
        );

        // Soft tangential silk banking during the gentle 54° glide
        let silkBankRZ = 0;
        let silkPitchRX = 0;
        if (inFlight > 0.01) {
          const pPrev = sampleSilkRibbonStreamPose(
            phi - 0.18,
            N,
            stageW,
            stageH,
            1,
            glideU,
            effectiveInFlight
          );
          const pNext = sampleSilkRibbonStreamPose(
            phi + 0.18,
            N,
            stageW,
            stageH,
            1,
            glideU,
            effectiveInFlight
          );
          const dx = pNext.x - pPrev.x;
          const dy = pNext.y - pPrev.y;
          const slope = dy / (Math.abs(dx) + 42);
          silkBankRZ = Math.max(-6, Math.min(6, slope * 7)) * inFlight;
          silkPitchRX = Math.max(-4.5, Math.min(4.5, -dy * 0.11)) * inFlight;
        }

        const phase = elapsed * 1.15 + idx * 0.82;
        const carouselFloatY = Math.sin(phase) * 3.8 * dockT;
        const carouselFloatX =
          Math.cos(phase * 0.76) * 1.9 * dockT * (isSelectedCard ? 0.2 : 1);
        const carouselFloatRZ = Math.sin(phase * 0.84) * 0.85 * dockT;

        const baseX = lerp(constPose.x, ribbonPose.x + carouselFloatX, capT);
        const baseY = lerp(constPose.y, ribbonPose.y + carouselFloatY, capT);
        const baseZ = lerp(constPose.z, ribbonPose.z, capT);
        const baseRZ =
          lerp(constPose.rz, ribbonPose.rz + carouselFloatRZ, capT) +
          silkBankRZ;
        const baseRY = ribbonPose.ry * capT;
        const baseRX = silkPitchRX * capT;
        const baseSc = lerp(constPose.sc, ribbonPose.sc, capT);

        cardPoses[idx] = {
          dLive,
          absD,
          isSelectedCard,
          capT,
          hBias,
          constPose,
          baseX,
          baseY,
          baseZ,
          baseRZ,
          baseRY,
          baseRX,
          baseSc,
        };

        // Hit-test pointer against this card's exact projected screen bounding box + 20px surrounding halo!
        if (eng.hasPointer) {
          const selBoostZ = isSelectedCard ? 24 * showUpU : 0;
          const effZ = baseZ + selBoostZ;
          const effSc = baseSc * (1 + (isSelectedCard ? 0.055 * showUpU : 0));
          const mag = STAGE_PERSPECTIVE / (STAGE_PERSPECTIVE - effZ);
          const cardCX = stageW * 0.5 + baseX * mag;
          const cardCY =
            stageH * 0.5 +
            (CARD_ORIGIN_OFFSET_Y +
              baseY -
              15 * hBias -
              (isSelectedCard ? 10 * showUpU : 0)) *
              mag;
          const halfW = domCardW * effSc * mag * 0.5;
          const halfH = domCardH * effSc * mag * 0.5;

          const dxPtr = eng.pointerX - cardCX;
          const dyPtr = eng.pointerY - cardCY;
          const overX = Math.max(0, Math.abs(dxPtr) - halfW);
          const overY = Math.max(0, Math.abs(dyPtr) - halfH);

          if (overX < TILT_HALO_PX && overY < TILT_HALO_PX) {
            const sortZ = effZ + (isSelectedCard && showUpU > 0.1 ? 80 : 0);
            if (sortZ > bestTiltSortZ) {
              const haloWeight =
                (1 - overX / TILT_HALO_PX) * (1 - overY / TILT_HALO_PX);
              bestTiltSortZ = sortZ;
              bestTiltIdx = idx;
              bestTiltNX =
                Math.max(-1, Math.min(1, dxPtr / Math.max(1, halfW))) *
                haloWeight;
              bestTiltNY =
                Math.max(-1, Math.min(1, dyPtr / Math.max(1, halfH))) *
                haloWeight;
            }
          }
        }
      }

      // Sync React state once whenever the front spotlight card enters/exits 3D diorama mode
      const frontPose = cardPoses[eng.activeIdx];
      const nextDioramaSlug =
        showUpU > 0.22 && frontPose && frontPose.absD < 0.36
          ? heroes[eng.activeIdx]?.slug || null
          : null;
      if (nextDioramaSlug !== eng.dioramaSlug) {
        eng.dioramaSlug = nextDioramaSlug;
        setActiveDioramaSlug(nextDioramaSlug);
      }

      // Pass 2: Apply smoothed per-card bounded 3D mouse tilt & DOM styles
      for (let idx = 0; idx < N; idx++) {
        const node = cardRefs.current[idx];
        if (!node || !node.root) continue;

        const hero = heroes[idx];
        const hasCutout = Boolean(hero.cutoutUrl);
        const isBespoke = Boolean(hero.hasBespokeDiorama);
        const cp = cardPoses[idx];
        const {
          absD,
          isSelectedCard,
          capT,
          hBias,
          constPose,
          baseX,
          baseY,
          baseZ,
          baseRZ,
          baseRY,
          baseRX,
          baseSc,
        } = cp;

        const targetTX = idx === bestTiltIdx ? bestTiltNX : 0;
        const targetTY = idx === bestTiltIdx ? bestTiltNY : 0;
        eng.cardTiltX[idx] += (targetTX - eng.cardTiltX[idx]) * tiltLerp;
        eng.cardTiltY[idx] += (targetTY - eng.cardTiltY[idx]) * tiltLerp;
        const localTiltX = eng.cardTiltX[idx];
        const localTiltY = eng.cardTiltY[idx];

        // Smooth per-card 3D pop-out progress (eliminates abrupt 1-frame snap when rotating between cards!)
        const rawTargetPop = isSelectedCard ? showUpU : 0;
        eng.cardPop[idx] += (rawTargetPop - eng.cardPop[idx]) * popLerp;
        const selectedPop =
          eng.cardPop[idx] < 0.004 && rawTargetPop === 0 ? 0 : eng.cardPop[idx];
        const showUpLiftY = -10 * selectedPop;
        const showUpBoostZ = 24 * selectedPop;
        const showUpScale = 1 + 0.055 * selectedPop;

        // Strictly bounded cursor-following 3D tilt (active ONLY when cursor is inside [this card + 20px]!)
        const tiltAmpRX = lerp(8.5, 14.5, selectedPop);
        const tiltAmpRY = lerp(10.5, 16.5, selectedPop);
        const interactiveTiltRX = -localTiltY * tiltAmpRX;
        const interactiveTiltRY = localTiltX * tiltAmpRY;

        const hoverLiftY = -15 * hBias;
        const selected3DSwayY = Math.sin(elapsed * 1.35) * 2.6 * selectedPop;
        const selected3DSwayX = Math.cos(elapsed * 1.08) * 1.4 * selectedPop;

        const finalX = baseX;
        const finalY = baseY + hoverLiftY + showUpLiftY;
        const finalZ = baseZ + showUpBoostZ;
        const finalRZ = baseRZ;
        const finalRY = baseRY + selected3DSwayY + interactiveTiltRY;
        const finalRX = baseRX + selected3DSwayX + interactiveTiltRX;
        const finalSc = baseSc * showUpScale * (1 + 0.042 * hBias);

        const wrapLimit = halfCards + 0.48;
        const carouselOpacity =
          absD > wrapLimit - 0.45 && u > 0.92
            ? clamp01((wrapLimit - absD) / 0.45)
            : absD > 4.2 && u > 0.88
              ? 0.78
              : 0.95;
        // CRITICAL CSS 3D RULE: force opacity = 1 whenever 3D layers are popped out (p > 0.03),
        // because any parent opacity < 1 flattens transform-style: preserve-3d in Chromium/WebKit!
        const opacity =
          selectedPop > 0.03
            ? 1
            : Math.min(
                1,
                lerp(constPose.alpha, carouselOpacity, capT) +
                  0.14 * hBias +
                  0.05 * selectedPop
              );

        const depthNorm = clamp01((finalZ + 235) / 420);
        const carouselDim = Math.max(
          0,
          (1 - depthNorm) * 0.34 - hBias * 0.24 - selectedPop * 0.35
        );
        const dimAlpha = lerp(constPose.dim, carouselDim, capT);
        if (node.dimOverlay) node.dimOverlay.style.opacity = dimAlpha.toFixed(2);

        const dofBlur = constPose.blur * (1 - smoothstep(0.05, 0.85, capT));

        node.root.style.pointerEvents = opacity < 0.12 ? "none" : "auto";
        node.root.style.opacity = opacity === 1 ? "1" : opacity.toFixed(3);
        node.root.style.zIndex = String(
          Math.round(500 + finalZ) +
            (hBias > 0.25 ? 45 : 0) +
            (selectedPop > 0.1 ? 60 : 0)
        );
        node.root.style.transform = `translate3d(${finalX.toFixed(
          1
        )}px, ${finalY.toFixed(1)}px, ${finalZ.toFixed(
          1
        )}px) rotateY(${finalRY.toFixed(2)}deg) rotateZ(${finalRZ.toFixed(
          2
        )}deg) rotateX(${finalRX.toFixed(2)}deg) scale(${finalSc.toFixed(3)})`;

        // Multi-Layer 3D Tách Nền Diorama Pop-Out + Bounded [card + 20px] Cursor-Reactive Parallax!
        const p = clamp01(selectedPop);
        const constTiltWeight = 1 - capT;

        if (p > 0.03) {
          const heroBreathY = (-21 + Math.sin(elapsed * 1.65) * 2.5) * p;
          const baseTiltAngle = isBespoke ? 33 : hasCutout ? 28 : 10;
          const dynamicPlateTilt = baseTiltAngle + -localTiltY * 8.0;
          const tiltDeg = Math.max(4, Math.min(44, dynamicPlateTilt)) * p;

          if (node.plate) {
            node.plate.style.transformOrigin = "50% 88%";
            node.plate.style.transform = `rotateX(${tiltDeg.toFixed(
              1
            )}deg) translateY(${((hasCutout ? 6 : 2) * p).toFixed(
              1
            )}px) scale(${hasCutout ? (1 - 0.015 * p).toFixed(3) : 1})`;
          }
          if (node.frontFace) {
            node.frontFace.style.filter =
              dofBlur > 0.08 ? `blur(${dofBlur.toFixed(2)}px)` : "none";
            node.frontFace.style.borderColor = "#E5BC63";
            node.frontFace.style.boxShadow =
              "0 30px 50px rgba(0,0,0,0.82), 0 0 32px rgba(229,188,99,0.44)";
          }
          if (node.bgImg) {
            if (node.cleanBgImg) {
              // Clean separated parchment stage floor cross-fades in cleanly (no duplicate ghost figure!)
              node.bgImg.style.filter = "none";
              node.bgImg.style.transform = "scale(1)";
              node.cleanBgImg.style.opacity = p.toFixed(3);
              node.cleanBgImg.style.filter = `brightness(${(
                1 -
                0.16 * p
              ).toFixed(2)})`;
            } else if (hasCutout) {
              node.bgImg.style.filter = `blur(${(1.6 * p).toFixed(
                1
              )}px) brightness(${(1 - 0.46 * p).toFixed(2)})`;
              node.bgImg.style.transform = `scale(${(1 + 0.04 * p).toFixed(
                3
              )})`;
            } else {
              node.bgImg.style.filter = "none";
              node.bgImg.style.transform = `scale(${(1 + 0.02 * p).toFixed(
                3
              )})`;
            }
          }
          if (node.innerFrame) node.innerFrame.style.opacity = p.toFixed(2);
          if (node.flatFooter)
            node.flatFooter.style.opacity = (1 - p).toFixed(2);
          if (node.aura) {
            if (isBespoke) {
              // Keep opacity=1 so internal Z-sublayers preserve true 3D depth!
              const auraPxX = localTiltX * 4.5 * p;
              const auraPxY = (heroBreathY * 0.35 + localTiltY * 2.5) * p;
              node.aura.style.visibility = "visible";
              node.aura.style.opacity = "1";
              node.aura.style.transform = `translate3d(${auraPxX.toFixed(
                1
              )}px, ${auraPxY.toFixed(1)}px, 0px)`;
              node.aura.style.setProperty(
                "--aura-px-x",
                `${(localTiltX * 3.8 * p).toFixed(1)}px`
              );
              node.aura.style.setProperty(
                "--aura-px-y",
                `${(localTiltY * 2.0 * p).toFixed(1)}px`
              );
            } else {
              node.aura.style.visibility = "visible";
              node.aura.style.opacity = p.toFixed(2);
            }
          }
          if (node.prop) {
            const propZ = isBespoke ? 45 : 30;
            const propScale = isBespoke ? 1 + 0.085 * p : 1 + 0.06 * p;
            const propParallaxX = localTiltX * (isBespoke ? 8.0 : 6.0) * p;
            const propParallaxY = localTiltY * (isBespoke ? 4.2 : 3.5) * p;
            node.prop.style.opacity = ((isBespoke ? 0.99 : 0.96) * p).toFixed(
              2
            );
            node.prop.style.transform = `translateZ(${(propZ * p).toFixed(
              1
            )}px) translate3d(${propParallaxX.toFixed(1)}px, ${(
              heroBreathY * (isBespoke ? 0.72 : 0.55) +
              propParallaxY
            ).toFixed(1)}px, 0) scale(${propScale.toFixed(3)})`;
          }
          if (node.cutout) {
            const cutZ = isBespoke ? 66 : 62;
            const cutParallaxX = localTiltX * (isBespoke ? 12.0 : 11.0) * p;
            const cutParallaxY = localTiltY * (isBespoke ? 6.2 : 6.0) * p;
            node.cutout.style.opacity = p.toFixed(2);
            node.cutout.style.transform = `translateZ(${(cutZ * p).toFixed(
              1
            )}px) translate3d(${cutParallaxX.toFixed(1)}px, ${(
              heroBreathY + cutParallaxY
            ).toFixed(1)}px, 0) scale(${(1 + 0.12 * p).toFixed(3)})`;
          }
          if (node.fx) {
            if (isBespoke) {
              const fxPxX = localTiltX * 15.5 * p;
              const fxPxY = localTiltY * 7.5 * p;
              node.fx.style.visibility = "visible";
              node.fx.style.opacity = "1";
              node.fx.style.transform = `translate3d(${fxPxX.toFixed(
                1
              )}px, ${fxPxY.toFixed(1)}px, ${(14 * p).toFixed(1)}px)`;
            } else {
              node.fx.style.visibility = "visible";
              node.fx.style.opacity = p.toFixed(2);
            }
          }
          if (node.popBadge) {
            const badgeZ = isBespoke ? 88 : 80;
            const badgeParallaxX = localTiltX * 13.5 * p;
            node.popBadge.style.opacity = p.toFixed(2);
            node.popBadge.style.transform = `translateZ(${badgeZ}px) translateX(${badgeParallaxX.toFixed(
              1
            )}px)`;
          }
        } else {
          if (node.plate) {
            if (constTiltWeight > 0.005) {
              const pRX = constPose.plateRX * constTiltWeight;
              const pRY = constPose.plateRY * constTiltWeight;
              node.plate.style.transformOrigin = "50% 50%";
              node.plate.style.transform = `perspective(620px) rotateX(${pRX.toFixed(
                2
              )}deg) rotateY(${pRY.toFixed(2)}deg)`;
            } else {
              node.plate.style.transformOrigin = "50% 88%";
              node.plate.style.transform =
                "rotateX(0deg) translateY(0px) scale(1)";
            }
          }
          if (node.frontFace) {
            node.frontFace.style.filter =
              dofBlur > 0.08 ? `blur(${dofBlur.toFixed(2)}px)` : "none";
            const isIdleHero =
              constPose.isIdleCenterAnchor && constTiltWeight > 0.25;
            node.frontFace.style.borderColor =
              hBias > 0.15
                ? "rgba(255,228,156,0.92)"
                : isIdleHero
                  ? "rgba(229,188,99,0.88)"
                  : "rgba(229,188,99,0.44)";
            node.frontFace.style.boxShadow =
              hBias > 0.15
                ? "0 18px 34px rgba(0,0,0,0.68), 0 0 16px rgba(229,188,99,0.28)"
                : isIdleHero
                  ? "0 28px 52px rgba(0,0,0,0.78), 0 0 28px rgba(229,188,99,0.32)"
                  : "0 14px 28px rgba(0,0,0,0.52)";
          }
          if (node.bgImg) {
            node.bgImg.style.filter = "none";
            node.bgImg.style.transform = "scale(1)";
          }
          if (node.cleanBgImg) {
            node.cleanBgImg.style.opacity = "0";
          }
          if (node.innerFrame) {
            node.innerFrame.style.opacity =
              constPose.isIdleCenterAnchor && constTiltWeight > 0.25
                ? (0.75 * constTiltWeight).toFixed(2)
                : "0";
          }
          if (node.flatFooter) node.flatFooter.style.opacity = "1";
          if (node.aura) {
            node.aura.style.opacity = isBespoke ? "1" : "0";
            node.aura.style.visibility = isBespoke ? "hidden" : "visible";
          }
          if (node.prop) {
            node.prop.style.opacity = "0";
            node.prop.style.transform = "translateZ(0px) scale(1)";
          }
          if (node.cutout) {
            node.cutout.style.opacity = "0";
            node.cutout.style.transform =
              "translateZ(0px) translateY(0px) scale(1)";
          }
          if (node.fx) {
            node.fx.style.opacity = isBespoke ? "1" : "0";
            node.fx.style.visibility = isBespoke ? "hidden" : "visible";
          }
          if (node.popBadge) {
            node.popBadge.style.opacity = "0";
            node.popBadge.style.transform = "translateZ(78px)";
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [N, heroes]);

  // Filter & dynamically prioritize books related to active hero / era
  const visibleBooks = useMemo(() => {
    const filtered = books.filter((b) => {
      if (bookTab === "ALL") return true;
      if (bookTab === "SACH_CHINH_SU") return b.category === "SACH_CHINH_SU";
      return b.category !== "SACH_CHINH_SU";
    });

    return [...filtered]
      .sort((a, b) => {
        const aHero = a.linkedSlugs.includes(activeHero.slug)
          ? 2
          : a.linkedEraCodes.includes(activeHero.eraCode)
            ? 1
            : 0;
        const bHero = b.linkedSlugs.includes(activeHero.slug)
          ? 2
          : b.linkedEraCodes.includes(activeHero.eraCode)
            ? 1
            : 0;
        return bHero - aHero;
      })
      .slice(0, 4);
  }, [books, bookTab, activeHero.slug, activeHero.eraCode]);

  const titleAnimClass =
    titlePhase === "exit"
      ? "hero-text-exit"
      : titlePhase === "prep"
        ? "hero-text-enter-prep"
        : "";

  const activeNumLabel = String(activeIdx + 1).padStart(2, "0");
  const totalNumLabel = String(N).padStart(2, "0");

  return (
    <div
      ref={stageRootRef}
      onClick={() => {
        if (engineRef.current.touchOpenedCarousel) {
          engineRef.current.touchOpenedCarousel = false;
          setIsCarouselOpenUI(false);
        }
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const nx = px / rect.width - 0.5;
        const ny = py / rect.height - 0.5;

        engineRef.current.pointerX = px;
        engineRef.current.pointerY = py;
        engineRef.current.hasPointer = true;
        engineRef.current.mouseNX = nx;
        engineRef.current.mouseNY = ny;

        if (bgWatermarkWrapRef.current) {
          bgWatermarkWrapRef.current.style.transform = `translate3d(${(
            -nx * 16
          ).toFixed(1)}px, calc(-50% + ${(-ny * 8).toFixed(1)}px), 0)`;
        }
        if (heroTitleParallaxRef.current) {
          heroTitleParallaxRef.current.style.transform = `translate3d(${(
            nx * 4
          ).toFixed(1)}px, ${(ny * 3).toFixed(1)}px, 0)`;
        }
      }}
      onMouseLeave={() => {
        engineRef.current.hasPointer = false;
        engineRef.current.mouseNX = 0;
        engineRef.current.mouseNY = 0;
      }}
      className="dvkt-stage-root relative w-full h-full overflow-hidden bg-[#13291A] text-[#F8F8F4] select-none"
    >
      {/* 1. TRANH NỀN IN CHÌM (/images/background1.jpg) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.19] pointer-events-none select-none"
        style={{ backgroundImage: "url('/images/background1.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#13291A]/50 via-transparent to-[#0B1A10]/92 pointer-events-none" />

      {/* HẠT ĐOM ĐÓM VÀNG BAY LƠ LỬNG */}
      <canvas
        ref={motesCanvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-[4]"
      />

      {/* Vòng Tinh Đồ Astrolabe xoay chậm phía sau */}
      <svg
        className="stage-astrolabe-spin pointer-events-none absolute left-1/2 top-[53%] w-[540px] h-[540px] xl:w-[640px] xl:h-[640px] 2xl:w-[720px] 2xl:h-[720px] opacity-[0.13] z-[2]"
        viewBox="0 0 500 500"
        fill="none"
      >
        <circle
          cx="250"
          cy="250"
          r="236"
          stroke="#E5BC63"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          cx="250"
          cy="250"
          r="176"
          stroke="#E5BC63"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        <circle
          cx="250"
          cy="250"
          r="118"
          stroke="#E5BC63"
          strokeWidth="1.2"
          strokeDasharray="3 6"
        />
      </svg>

      {/* Đường Quỹ Đạo Vòng Tròn 3D (Hiện mượt khi 11 thẻ nối đuôi nhau tạo vòng tròn) */}
      <svg
        ref={spiralGuideRef}
        className="pointer-events-none absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 w-[920px] xl:w-[1060px] h-[420px] z-[3] opacity-0 transition-opacity duration-300"
        viewBox="0 0 1000 420"
        fill="none"
      >
        <defs>
          <linearGradient
            id="dvktSpiralTrackGrad"
            x1="0%"
            y1="50%"
            x2="100%"
            y2="50%"
          >
            <stop offset="0%" stopColor="#E5BC63" stopOpacity="0.04" />
            <stop offset="22%" stopColor="#E5BC63" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#FFE8A3" stopOpacity="0.48" />
            <stop offset="78%" stopColor="#E5BC63" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#E5BC63" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <path
          d="M 500 96 C 770 86, 915 162, 855 244 C 790 326, 585 338, 500 322 C 415 306, 210 342, 145 256 C 85 174, 230 106, 500 96 Z"
          stroke="url(#dvktSpiralTrackGrad)"
          strokeWidth="1.2"
          strokeDasharray="5 7"
        />
      </svg>

      {/* Dải Tơ Lụa Hoàng Kim (Uốn lượn mềm mại dẫn hướng khi 11 thẻ bay nối đuôi nhau) */}
      <svg
        ref={silkRibbonSvgRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-[6] opacity-0"
        fill="none"
      >
        <defs>
          <linearGradient
            id="dvktSilkStreamGrad"
            x1="0%"
            y1="50%"
            x2="100%"
            y2="50%"
          >
            <stop offset="0%" stopColor="#E5BC63" stopOpacity="0.0" />
            <stop offset="20%" stopColor="#E5BC63" stopOpacity="0.38" />
            <stop offset="52%" stopColor="#FFF2C6" stopOpacity="0.72" />
            <stop offset="82%" stopColor="#E5BC63" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#E5BC63" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path
          ref={silkRibbonPathRef}
          d=""
          stroke="url(#dvktSilkStreamGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8 6"
        />
      </svg>
      <svg
        ref={equatorOrbitRef}
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[160px] z-[6] opacity-0"
        viewBox="0 0 480 150"
        fill="none"
      >
        <defs>
          <linearGradient id="dvktEqGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#E5BC63" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#FFF2C2" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#E5BC63" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <ellipse
          cx="240"
          cy="75"
          rx="215"
          ry="50"
          stroke="url(#dvktEqGrad)"
          strokeWidth="1.5"
          strokeDasharray="14 10"
        />
      </svg>

      {/* CHỮ CHÌM KHỔNG LỒ ĐỘNG THEO NHÂN VẬT */}
      <div
        ref={bgWatermarkWrapRef}
        className="pointer-events-none absolute inset-x-0 top-[49%] -translate-y-1/2 flex justify-center overflow-hidden z-[3] transition-transform duration-500"
      >
        <div
          className={`watermark-transition font-serif font-black uppercase tracking-[0.12em] text-[60px] sm:text-[98px] lg:text-[126px] 2xl:text-[148px] leading-none text-[#E5BC63]/[0.055] whitespace-nowrap select-none ${
            titlePhase === "exit" ? "watermark-exit" : ""
          }`}
        >
          {displayedHero.watermark}
        </div>
      </div>

      {/* MOBILE TABS (< lg) */}
      <div className="lg:hidden relative z-40 flex items-center justify-center gap-1.5 pt-2.5 px-3">
        {(
          [
            { key: "stage", label: "Bộ bài 3D (11)" },
            { key: "left", label: "Biên niên sử (11)" },
            { key: "right", label: "Tủ sách" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setMobileTab(tab.key)}
            className={`px-3 py-1 rounded-full text-xs transition ${
              mobileTab === tab.key
                ? "font-semibold crystal-item-active text-[#F8F8F4]"
                : "font-medium crystal-item text-white/80"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TIÊU ĐỀ NHÂN VẬT TRUNG TÂM */}
      <div
        className={`${
          mobileTab === "stage" ? "flex" : "hidden lg:flex"
        } pointer-events-none absolute inset-x-0 top-11 lg:top-3.5 z-30 flex-col items-center text-center px-4`}
      >
        <div
          ref={heroTitleParallaxRef}
          className="transition-transform duration-500 ease-out"
        >
          <div className="hero-title-sway flex flex-col items-center">
            <div
              className={`hero-text-item inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full crystal-item-active text-[10.5px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#E5BC63] ${titleAnimClass}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5BC63]" />
              <span>{displayedHero.eraLabel}</span>
            </div>

            <h1
              style={{ transitionDelay: "50ms" }}
              className={`hero-text-item hero-name-shimmer mt-1 font-serif font-bold text-2xl sm:text-[31px] xl:text-[35px] leading-tight tracking-tight ${titleAnimClass}`}
            >
              {displayedHero.fullName}
            </h1>

            <p
              style={{ transitionDelay: "100ms" }}
              className={`hero-text-item mt-0.5 text-xs sm:text-[13px] text-[#D7E5DA]/90 max-w-lg line-clamp-1 ${titleAnimClass}`}
            >
              {displayedHero.sub}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================================
          LỚP Z-10: SÂN KHẤU 11 THẺ BÀI (TẦNG 3D CONSTELLATION -> VÒNG TRÒN 3D)
          ===================================================================== */}
      <div
        className={`${
          mobileTab === "stage" ? "flex" : "hidden lg:flex"
        } perspective-stage absolute inset-0 z-10 items-center justify-center pointer-events-none`}
      >
        {/* Quầng sáng bệ trung tâm */}
        <div
          className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-96 h-80 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(229,188,99,0.26) 0%, rgba(31,68,41,0.08) 55%, transparent 76%)",
          }}
        />

        {/* Vùng Hover & Drag (Giữ vòng tròn 5s sau khi rời chuột khỏi vùng này) */}
        <div
          ref={hoverZoneRef}
          onPointerEnter={(e) => {
            if (e.pointerType === "touch") return;
            const eng = engineRef.current;
            if (eng.collapseTimer) {
              clearTimeout(eng.collapseTimer);
              eng.collapseTimer = null;
            }
            eng.isHoveringZone = true;
            triggerCarouselAssembly();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "touch") return;
            const eng = engineRef.current;
            eng.hoveredCardIdx = null;
            if (eng.collapseTimer) clearTimeout(eng.collapseTimer);
            eng.collapseTimer = setTimeout(() => {
              eng.isHoveringZone = false;
              setIsCarouselOpenUI(false);
              eng.collapseTimer = null;
            }, COLLAPSE_DELAY_MS);
          }}
          onPointerDown={(e) => {
            const eng = engineRef.current;
            if (eng.collapseTimer) {
              clearTimeout(eng.collapseTimer);
              eng.collapseTimer = null;
            }
            eng.isHoveringZone = true;
            triggerCarouselAssembly();
            eng.isDragging = true;
            eng.dragMoved = false;
            eng.dragStartX = e.clientX;
            eng.dragStartProgress = eng.targetProgress;
          }}
          className="preserve-3d pointer-events-auto relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
          style={{
            width: "min(1380px, 92vw)",
            height: "min(760px, 80vh)",
            marginTop: "24px",
          }}
        >
          {/* Khung neo 11 thẻ bài Full-Height tỉ lệ 1:1.70 (Tự động phóng cân đối trên màn lớn 2xl) */}
          <div className="preserve-3d relative w-[154px] h-[262px] xl:w-[168px] xl:h-[286px] 2xl:w-[184px] 2xl:h-[313px]">
            {heroes.map((hero, idx) => {
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={hero.slug}
                  ref={(el) => {
                    cardRefs.current[idx].root = el;
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch") {
                      engineRef.current.hoveredCardIdx = idx;
                    }
                  }}
                  onPointerLeave={() => {
                    if (engineRef.current.hoveredCardIdx === idx) {
                      engineRef.current.hoveredCardIdx = null;
                    }
                  }}
                  onClick={(e) => {
                    const eng = engineRef.current;
                    if (eng.dragMoved) return;
                    e.stopPropagation();

                    if (eng.deckState === "IDLE") {
                      eng.touchOpenedCarousel = true;
                      triggerCarouselAssembly(false, idx);
                      return;
                    }

                    const d = getSignedDelta(idx, eng.targetProgress, N);
                    if (Math.abs(d) < 0.28) {
                      router.push(`/nhan-vat/${hero.slug}`);
                    } else {
                      eng.targetProgress = Math.round(eng.targetProgress + d);
                    }
                  }}
                  className="preserve-3d absolute inset-0 cursor-pointer will-change-transform"
                >
                  {/* THẺ 2 MẶT 3D */}
                  <div
                    ref={(el) => {
                      cardRefs.current[idx].plate = el;
                    }}
                    className="card-plate preserve-3d relative w-full h-full"
                  >
                    {/* MẶT TRƯỚC: FULL-HEIGHT 1:1.70 */}
                    <div
                      ref={(el) => {
                        cardRefs.current[idx].frontFace = el;
                      }}
                      className="card-front-face backface-hidden absolute inset-0 rounded-2xl overflow-hidden bg-[#1D3524] border border-[#E5BC63]/55 shadow-2xl"
                    >
                      <img
                        ref={(el) => {
                          cardRefs.current[idx].bgImg = el;
                        }}
                        src={hero.imageUrl}
                        alt={hero.shortName}
                        draggable={false}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                      />

                      {hero.stageBgUrl && (
                        <img
                          ref={(el) => {
                            cardRefs.current[idx].cleanBgImg = el;
                          }}
                          src={hero.stageBgUrl}
                          alt=""
                          draggable={false}
                          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-0"
                        />
                      )}

                      <div
                        ref={(el) => {
                          cardRefs.current[idx].dimOverlay = el;
                        }}
                        className="pointer-events-none absolute inset-0 bg-black opacity-0"
                      />

                      <div
                        className="card-sheen-sweep pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-[#FFE9A6]/24 to-transparent"
                        style={{
                          animationDelay: `${(idx * 0.42).toFixed(2)}s`,
                        }}
                      />

                      <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-md bg-black/45 border border-[#E5BC63]/35 text-[10px] font-mono text-[#E5BC63]">
                        {numLabel}
                      </div>

                      <div
                        ref={(el) => {
                          cardRefs.current[idx].innerFrame = el;
                        }}
                        className="absolute inset-2 rounded-xl border border-[#E5BC63]/55 pointer-events-none opacity-0 transition-opacity duration-300"
                      />

                      <div
                        ref={(el) => {
                          cardRefs.current[idx].flatFooter = el;
                        }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 pt-9 pb-2 px-2 bg-gradient-to-t from-[#09150E]/92 via-[#0D1F14]/55 to-transparent text-center transition-opacity duration-300"
                      >
                        <div className="text-[9.5px] font-medium text-[#D6E4D9]/90 truncate drop-shadow">
                          {hero.eraFooter}
                        </div>
                        <div className="text-xs font-serif font-bold text-[#FFFDF7] truncate drop-shadow">
                          {hero.shortName}
                        </div>
                      </div>
                    </div>

                    {/* MẶT SAU: LƯNG THẺ TRỐNG ĐỒNG ĐÔNG SƠN HOÀNG KIM */}
                    <div className="card-back-face backface-hidden absolute inset-0 rounded-2xl overflow-hidden border border-[#E5BC63]/75 shadow-2xl">
                      <RoyalCardBackSvg idx={idx} />
                    </div>
                  </div>

                  {/* LỚP 2..5: HIỆU ỨNG PHÂN TẦNG NHIỀU LỚP 3D CHO THẺ ĐANG ĐƯỢC CHỌN */}
                  {hero.hasBespokeDiorama ? (
                    <div
                      ref={(el) => {
                        cardRefs.current[idx].aura = el;
                      }}
                      className="preserve-3d backface-hidden pointer-events-none absolute inset-0 overflow-visible"
                      style={{ visibility: "hidden" }}
                    >
                      <CharacterBackAura
                        slug={hero.slug}
                        active={activeDioramaSlug === hero.slug}
                      />
                    </div>
                  ) : (
                    <div
                      ref={(el) => {
                        cardRefs.current[idx].aura = el;
                      }}
                      className="backface-hidden pointer-events-none absolute inset-0 flex items-center justify-center opacity-0"
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <div
                        className="w-36 h-36 2xl:w-40 2xl:h-40 rounded-full border-[1.5px] border-dashed"
                        style={{
                          borderColor: hero.accent,
                          boxShadow: `0 0 28px ${hero.accent}55`,
                        }}
                      />
                    </div>
                  )}

                  {hero.propUrl && (
                    <div
                      ref={(el) => {
                        cardRefs.current[idx].prop = el;
                      }}
                      className="card-prop backface-hidden pointer-events-none absolute inset-0 opacity-0"
                    >
                      <img
                        src={hero.propUrl}
                        alt=""
                        draggable={false}
                        className="w-full h-full object-cover object-center drop-shadow-[0_14px_18px_rgba(0,0,0,0.68)]"
                      />
                    </div>
                  )}

                  {hero.cutoutUrl && (
                    <div
                      ref={(el) => {
                        cardRefs.current[idx].cutout = el;
                      }}
                      className="card-cutout backface-hidden pointer-events-none absolute inset-0 opacity-0"
                    >
                      <img
                        src={hero.cutoutUrl}
                        alt=""
                        draggable={false}
                        className="w-full h-full object-cover object-center drop-shadow-[0_20px_22px_rgba(0,0,0,0.85)]"
                      />
                    </div>
                  )}

                  <div
                    ref={(el) => {
                      cardRefs.current[idx].fx = el;
                    }}
                    className={`preserve-3d backface-hidden pointer-events-none absolute inset-0 overflow-visible ${
                      hero.hasBespokeDiorama
                        ? ""
                        : "opacity-0 transition-opacity duration-300"
                    }`}
                    style={
                      hero.hasBespokeDiorama ? { visibility: "hidden" } : undefined
                    }
                  >
                    {hero.hasBespokeDiorama && hero.slug === "nguyen-du" ? (
                      <NguyenDuForegroundPetals
                        active={activeDioramaSlug === hero.slug}
                      />
                    ) : hero.hasBespokeDiorama &&
                      hero.slug === "le-thanh-tong" ? (
                      <LeThanhTongStarlightForeground
                        active={activeDioramaSlug === hero.slug}
                      />
                    ) : hero.hasBespokeDiorama &&
                      hero.slug === "quang-trung-nguyen-hue" ? (
                      <QuangTrungForegroundShockwave
                        active={activeDioramaSlug === hero.slug}
                      />
                    ) : hero.hasBespokeDiorama &&
                      hero.slug === "ly-cong-uan" ? (
                      <LyCongUanForegroundClouds
                        active={activeDioramaSlug === hero.slug}
                      />
                    ) : hero.fx === "petals" ? (
                      <>
                        <span className="stage-petal-anim absolute left-[16%] top-2 w-2.5 h-2 rounded-full bg-[#FFB7C5] shadow-[0_0_6px_#FFB7C5]" />
                        <span
                          className="stage-petal-anim absolute right-[18%] top-4 w-2 h-1.5 rounded-full bg-[#FFD1DC]"
                          style={{ animationDelay: "1s" }}
                        />
                        <span
                          className="stage-petal-anim absolute left-[50%] top-0 w-2.5 h-2 rounded-full bg-[#FFA6B8]"
                          style={{ animationDelay: "1.9s" }}
                        />
                      </>
                    ) : (
                      <>
                        <span
                          className="stage-ember-anim absolute left-[18%] bottom-12 w-1.5 h-1.5 rounded-full"
                          style={{
                            background: hero.accent,
                            boxShadow: `0 0 8px ${hero.accent}`,
                          }}
                        />
                        <span
                          className="stage-ember-anim absolute right-[20%] bottom-16 w-1.5 h-1.5 rounded-full bg-[#FFE9A6]"
                          style={{ animationDelay: "0.9s" }}
                        />
                        <span
                          className="stage-ember-anim absolute left-[48%] bottom-10 w-1.5 h-1.5 rounded-full"
                          style={{
                            background: hero.accent,
                            animationDelay: "1.7s",
                          }}
                        />
                      </>
                    )}
                  </div>

                  <div
                    ref={(el) => {
                      cardRefs.current[idx].popBadge = el;
                    }}
                    className="backface-hidden pointer-events-none absolute inset-x-1.5 -bottom-1.5 rounded-xl px-2 py-1.5 text-center bg-[#122A1B]/95 border border-[#E5BC63] shadow-[0_12px_26px_rgba(0,0,0,0.8)] opacity-0 transition-opacity duration-300"
                    style={{ transform: "translateZ(78px)" }}
                  >
                    <div className="text-[9px] font-semibold tracking-wide uppercase text-[#E5BC63] truncate">
                      {hero.eraFooter}
                    </div>
                    <div className="text-xs font-serif font-bold text-[#F8F8F4] truncate">
                      {hero.shortName} →
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          LỚP Z-30 (TRÁI): CRYSTAL LIQUID GLASS — BIÊN NIÊN SỬ VIỆT (11 MỐC)
          ===================================================================== */}
      <aside
        className={`${
          mobileTab === "left"
            ? "flex inset-x-4 top-12 bottom-20"
            : "hidden lg:flex left-4 xl:left-5 top-3.5 bottom-3.5 w-[316px] xl:w-[360px] 2xl:w-[382px]"
        } flex-col justify-between absolute z-30 rounded-[24px] p-3.5 xl:p-4 crystal-liquid-glass`}
      >
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="flex items-center justify-between pb-2 mb-1.5 border-b border-white/15 shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E5BC63] shadow-[0_0_8px_#E5BC63]" />
              <h2 className="font-serif font-bold text-xs tracking-wider uppercase text-[#E5BC63]">
                Biên Niên Sử Việt
              </h2>
            </div>
            <Link
              href="/trieu-dai"
              className="text-[11px] text-white/75 hover:text-[#E5BC63] transition"
            >
              11 Thời kỳ →
            </Link>
          </div>

          {/* 11 Mốc Lịch Sử nối trục dọc */}
          <div className="relative pl-1.5 flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col justify-between py-0.5 gap-0.5">
            <div className="pointer-events-none absolute left-[8.5px] top-2 bottom-2 w-[1px] bg-white/15" />

            {eras.map((era) => {
              const isSelected = era.code === activeEra.code;
              return (
                <button
                  key={era.code}
                  type="button"
                  title={`${era.name} (${era.displayPeriod})`}
                  onClick={() => {
                    const matchIdx = heroes.findIndex(
                      (h) => h.slug === era.repSlug || h.eraCode === era.code
                    );
                    if (matchIdx >= 0) {
                      selectCardByIndex(matchIdx);
                      if (mobileTab === "left") setMobileTab("stage");
                    }
                  }}
                  className={`relative w-full text-left pl-5 pr-2 py-1 xl:py-1.5 rounded-xl transition flex items-center justify-between gap-2 cursor-pointer text-[11.5px] leading-snug ${
                    isSelected
                      ? "crystal-item-active font-semibold text-[#F8F8F4]"
                      : "text-white/75 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className={`absolute left-[5px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-transform ${
                      isSelected
                        ? "bg-[#E5BC63] shadow-[0_0_8px_#E5BC63] scale-125"
                        : "border border-white/40 bg-[#142B1B]"
                    }`}
                  />
                  <div className="min-w-0 truncate">
                    <span className="font-mono text-[10px] text-[#E5BC63] mr-1.5">
                      {era.code}
                    </span>
                    <span>{era.name}</span>
                  </div>
                  <span className="font-mono text-[9.5px] xl:text-[10px] text-white/60 shrink-0">
                    {era.displayPeriod}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Thẻ Tóm Tắt Thời Kỳ Đang Chọn */}
        <div className="mt-2 p-2.5 xl:p-3 rounded-2xl crystal-item text-xs space-y-1 shrink-0">
          <div className="flex items-center justify-between font-semibold gap-2">
            <span className="font-serif text-[#E5BC63] truncate">
              Mốc {activeEra.code} • {activeEra.name}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-white/85 shrink-0">
              {activeEra.capital}
            </span>
          </div>
          <p className="text-[11px] text-white/80 leading-relaxed line-clamp-2">
            {activeEra.shortDesc}
          </p>
          <div className="pt-0.5 flex items-center justify-between text-[11px] font-semibold text-[#E5BC63]">
            <Link href="/su-kien" className="hover:underline">
              ⚡ Sự kiện tiêu biểu
            </Link>
            <Link
              href={`/nhan-vat/${activeHero.slug}`}
              className="hover:underline truncate max-w-[175px]"
            >
              {activeHero.shortName} →
            </Link>
          </div>
        </div>
      </aside>

      {/* =====================================================================
          LỚP Z-30 (PHẢI): CRYSTAL LIQUID GLASS — TỦ SÁCH & ẤN PHẨM SHOPEE
          ===================================================================== */}
      <aside
        className={`${
          mobileTab === "right"
            ? "flex inset-x-4 top-12 bottom-20"
            : "hidden lg:flex right-4 xl:right-5 top-3.5 bottom-3.5 w-[304px] xl:w-[336px] 2xl:w-[356px]"
        } flex-col justify-between absolute z-30 rounded-[24px] p-3.5 xl:p-4 crystal-liquid-glass`}
      >
        <div className="flex-1 min-h-0 flex flex-col">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/15 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-sm">📚</span>
              <h2 className="font-serif font-bold text-xs tracking-wider uppercase text-[#E5BC63]">
                Tủ Sách &amp; Ấn Phẩm
              </h2>
            </div>
            <Link
              href="/tu-sach"
              className="text-[11px] font-semibold text-[#FF8A7A] hover:underline"
            >
              Tất cả ({totalProductCount || books.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 mb-2.5 text-[11px] shrink-0">
            {(
              [
                { key: "ALL", label: "Nổi bật" },
                { key: "SACH_CHINH_SU", label: "Chính sử" },
                { key: "KY_THU", label: "Kỳ thư" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setBookTab(tab.key)}
                className={`py-1 rounded-lg transition cursor-pointer ${
                  bookTab === tab.key
                    ? "font-semibold bg-[#E5BC63] text-[#142B1B]"
                    : "font-medium text-white/80 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-2 flex-1 min-h-0 overflow-y-auto no-scrollbar">
            {visibleBooks.map((book) => {
              const isHeroLinked = book.linkedSlugs.includes(activeHero.slug);
              const isEraLinked =
                !isHeroLinked &&
                book.linkedEraCodes.includes(activeHero.eraCode);
              const isHighlighted = isHeroLinked || isEraLinked;

              return (
                <a
                  key={book.id}
                  href={`/out/product/${book.slug}?src=HOME_SHELF`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className={`p-2.5 rounded-2xl flex items-center justify-between gap-2.5 block ${
                    isHighlighted ? "crystal-item-active" : "crystal-item"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-12 rounded-md overflow-hidden shrink-0 bg-[#1F4429] border border-white/25 shadow-sm flex flex-col items-center justify-center">
                      {book.imageUrl ? (
                        <img
                          src={book.imageUrl}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <span className="text-[7.5px] font-serif text-[#F8F8F4]">
                            ĐẠI VIỆT
                          </span>
                          <span className="text-[6.5px] font-mono text-[#E5BC63]">
                            KỲ THƯ
                          </span>
                        </>
                      )}
                    </div>

                    <div className="min-w-0">
                      <span
                        className={`inline-block whitespace-nowrap px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                          isHighlighted
                            ? "bg-[#E5BC63] text-[#142B1B]"
                            : "bg-white/12 text-white/85"
                        }`}
                      >
                        {isHeroLinked
                          ? "★ Cùng nhân vật"
                          : isEraLinked
                            ? "★ Cùng thời kỳ"
                            : book.badgeText || "Ấn phẩm"}
                      </span>
                      <h3 className="font-semibold text-xs text-white truncate mt-0.5">
                        {book.title}
                      </h3>
                      {book.authorBrand && (
                        <p className="text-[10px] text-white/65 truncate">
                          {book.authorBrand}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="font-mono font-bold text-[11px] text-[#FF8A7A]">
                      {book.priceDisplay}
                    </div>
                    <span
                      className="inline-block mt-1 px-2.5 py-0.5 rounded text-[10px] font-semibold text-white hover:opacity-90"
                      style={{ background: "var(--st-shopee)" }}
                    >
                      Shopee ↗
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-2 pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] shrink-0">
          <span className="text-white/75">Ấn phẩm đồng bộ nhân vật</span>
          <Link
            href="/tu-sach"
            className="px-3 py-1 rounded-lg font-semibold text-white hover:opacity-90 transition shadow-sm"
            style={{ background: "var(--st-shopee)" }}
          >
            Vào Tủ Sách →
          </Link>
        </div>
      </aside>

      {/* =====================================================================
          THANH CHỌN NHANH NHÂN VẬT & NÚT MỞ TRANG PHÍA DƯỚI
          ===================================================================== */}
      <div className="absolute inset-x-0 bottom-2.5 z-30 flex flex-col items-center gap-1.5 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 max-w-[92vw]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepDeck(-1);
            }}
            className="w-7 h-7 shrink-0 rounded-full crystal-liquid-glass flex items-center justify-center hover:scale-105 transition cursor-pointer text-sm font-bold"
            title="Nhân vật trước"
          >
            ‹
          </button>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full crystal-liquid-glass overflow-x-auto no-scrollbar">
            {heroes.map((hero, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={hero.slug}
                  type="button"
                  title={`${String(idx + 1).padStart(2, "0")}. ${hero.shortName}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectCardByIndex(idx);
                  }}
                  className={`shrink-0 rounded-full overflow-hidden transition-all duration-300 flex items-center justify-center font-serif font-bold text-[10px] cursor-pointer ${
                    isActive
                      ? "w-7 h-7 scale-110 border-2 border-[#E5BC63] shadow-lg"
                      : "w-5 h-5 opacity-65 hover:opacity-100 border border-white/30"
                  }`}
                >
                  <img
                    src={hero.imageUrl}
                    alt={hero.shortName}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepDeck(1);
            }}
            className="w-7 h-7 shrink-0 rounded-full crystal-liquid-glass flex items-center justify-center hover:scale-105 transition cursor-pointer text-sm font-bold"
            title="Nhân vật tiếp theo"
          >
            ›
          </button>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 text-xs px-3">
          <span className="font-mono text-[10.5px] sm:text-[11px] font-medium text-[#E5BC63]/95 text-center">
            {isCarouselOpenUI
              ? `${activeNumLabel} / ${totalNumLabel} • KÉO HOẶC CHỌN THẺ TRÊN VÒNG TRÒN 3D • RỜI CHUỘT 5S SẼ TẢN VỀ TẦNG 3D`
              : `${activeNumLabel} / ${totalNumLabel} • RÊ CHUỘT VÀO CỤM THẺ ĐỂ HỘI TỤ THÀNH VÒNG TRÒN 3D`}
          </span>
          <Link
            href={`/nhan-vat/${activeHero.slug}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-semibold text-xs bg-[#E5BC63] text-[#142B1B] shadow-lg hover:bg-[#F2CA74] hover:scale-105 transition"
          >
            <span>Mở trang {activeHero.shortName}</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
