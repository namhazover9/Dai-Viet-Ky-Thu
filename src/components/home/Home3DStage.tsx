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
import {
  CARD_ORIGIN_OFFSET_Y,
  INTRO,
  INTRO_CHROME_AT,
  INTRO_TOTAL,
  STAGE_PERSPECTIVE,
  cardDomSize,
  clamp01,
  getIntroTimeline,
  getSignedDelta,
  introCardS,
  lerp,
  sampleIntroCardAtmosphere,
  sampleIntroRibbonPose,
  sampleRingFlightPose,
  smoothstep,
} from "./home-3d-motion";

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

const DEFAULT_HERO_INDEX = 6; // Mốc 07 • Hoàng Đế Lê Thánh Tông (thẻ trung tâm khi dải lụa dừng thành vòng tròn 3D)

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
  const [chromeVisible, setChromeVisible] = useState<boolean>(false);
  const [chromeImmediate, setChromeImmediate] = useState<boolean>(false);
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
    activeIdx: defaultCarouselIdx,
    introPhase: "INTRO" as "INTRO" | "DONE",
    introTime: 0,
    chromeTriggered: false,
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
    wheelSnapTimer: null as ReturnType<typeof setTimeout> | null,
  });

  const activeHero = heroes[activeIdx] || heroes[0];
  const activeEra = useMemo(
    () => eras.find((e) => e.code === activeHero.eraCode) || eras[0],
    [eras, activeHero.eraCode]
  );

  const revealChrome = useCallback((immediate = false) => {
    const eng = engineRef.current;
    if (eng.chromeTriggered) return;
    eng.chromeTriggered = true;
    setChromeImmediate(immediate);
    setChromeVisible(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("dvkt-home-intro-chrome", {
          detail: { visible: true, immediate },
        })
      );
    }
  }, []);

  const skipIntro = useCallback(
    (immediateChrome = false) => {
      const eng = engineRef.current;
      if (eng.introPhase === "DONE") {
        revealChrome(immediateChrome);
        return;
      }
      eng.introPhase = "DONE";
      eng.introTime = INTRO_TOTAL;
      if (immediateChrome) {
        eng.cardPop[defaultCarouselIdx] = 1;
      }
      revealChrome(immediateChrome);
    },
    [defaultCarouselIdx, revealChrome]
  );

  // Dọn timer khi unmount
  useEffect(() => {
    const eng = engineRef.current;
    return () => {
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

  const selectCardByIndex = useCallback(
    (targetIdx: number) => {
      const eng = engineRef.current;
      if (eng.introPhase === "INTRO") {
        skipIntro(false);
      }
      const d = getSignedDelta(targetIdx, eng.targetProgress, N);
      eng.targetProgress = Math.round(eng.targetProgress + d);
    },
    [N, skipIntro]
  );

  const stepDeck = useCallback(
    (delta: number) => {
      const eng = engineRef.current;
      if (eng.introPhase === "INTRO") {
        skipIntro(false);
      }
      eng.targetProgress = Math.round(eng.targetProgress + delta);
    },
    [skipIntro]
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

  // Non-passive Wheel + Window Pointer Drag + Arrow Key Navigation (+ Skip Intro)
  useEffect(() => {
    const zone = hoverZoneRef.current;
    if (!zone) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const eng = engineRef.current;
      if (eng.introPhase === "INTRO") {
        skipIntro(false);
        return;
      }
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
      if (engineRef.current.introPhase === "INTRO") {
        if (
          e.key === "Escape" ||
          e.key === " " ||
          e.key === "Enter" ||
          e.key === "ArrowLeft" ||
          e.key === "ArrowRight"
        ) {
          e.preventDefault();
          skipIntro(false);
        }
        return;
      }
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
  }, [skipIntro, stepDeck]);

  // 60FPS Engine:
  // - Đoạn mở màn (INTRO): Màn trống chỉ nền rồng → 11 thẻ uốn lượn như dải lụa từ góc trái trên
  //   xuống trung tâm, xoay 1 vòng êm dịu thành 3D Circular Carousel → Thẻ trung tâm bật 3D tách nền →
  //   Các component xung quanh trượt vào theo hướng tự nhiên.
  // - Sau mở màn (DONE): Giữ cố định 3D Circular Carousel + 3D tách nền thẻ trung tâm + nghiêng theo chuột [thẻ + 20px].
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - lastTs) / 1000, 0.05));
      lastTs = now;
      elapsed += dt;

      const eng = engineRef.current;

      // Frame-rate-independent smoothing (đồng nhất trên 60Hz, 120Hz, 144Hz, 240Hz)
      const parallaxLerp = 1 - Math.exp(-dt * 5.0);
      const progLerp = 1 - Math.exp(-dt * 5.4);
      const hoverLerp = 1 - Math.exp(-dt * 9.0);
      const tiltLerp = 1 - Math.exp(-dt * 9.5);
      const popLerp = 1 - Math.exp(-dt * 7.8);

      eng.smoothMouseX += (eng.mouseNX - eng.smoothMouseX) * parallaxLerp;
      eng.smoothMouseY += (eng.mouseNY - eng.smoothMouseY) * parallaxLerp;

      let isIntro = eng.introPhase === "INTRO";
      let ribbonRaw = 1;
      let ribbonE = 1;
      let introEnv = 0;
      let showUpU = 1;

      if (isIntro) {
        eng.introTime += dt;
        if (!eng.chromeTriggered && eng.introTime >= INTRO_CHROME_AT) {
          revealChrome(false);
        }
        const tl = getIntroTimeline(eng.introTime);
        ribbonRaw = tl.ribbonRaw;
        ribbonE = tl.ribbonE;
        introEnv = tl.env;
        showUpU = tl.showUpU;

        if (eng.introTime >= INTRO_TOTAL) {
          eng.introPhase = "DONE";
          isIntro = false;
          ribbonRaw = 1;
          ribbonE = 1;
          introEnv = 0;
          showUpU = 1;
        }
      }

      if (equatorOrbitRef.current) {
        const eqAlpha = isIntro
          ? Math.sin(smoothstep(0.18, 0.96, ribbonRaw) * Math.PI) * 0.34
          : 0;
        equatorOrbitRef.current.style.opacity = eqAlpha.toFixed(3);
        equatorOrbitRef.current.style.transform = `translate(-50%, -50%) scale(${(
          0.94 +
          eqAlpha * 0.24
        ).toFixed(3)})`;
      }

      if (spiralGuideRef.current) {
        const guideAlpha = isIntro
          ? smoothstep(0.62, 1.0, ribbonRaw) * 0.72
          : 0.72;
        spiralGuideRef.current.style.opacity = guideAlpha.toFixed(3);
      }

      // Active Card Interpolation (giữ cố định mặc định trong lúc intro chạy)
      if (!isIntro) {
        eng.currentProgress +=
          (eng.targetProgress - eng.currentProgress) * progLerp;
      }
      let nearestCarouselIdx = Math.round(eng.currentProgress) % N;
      if (nearestCarouselIdx < 0) nearestCarouselIdx += N;
      if (nearestCarouselIdx !== eng.activeIdx) {
        eng.activeIdx = nearestCarouselIdx;
        setActiveIdx(nearestCarouselIdx);
      }

      const stageW = stageRootRef.current?.clientWidth || 1440;
      const stageH = stageRootRef.current?.clientHeight || 860;
      const { w: domCardW, h: domCardH } = cardDomSize(stageW);
      const halfCards = Math.floor((N - 1) / 2);
      const isCarouselInteractive = !isIntro;

      // Bảo vệ chống cắt xuyên mặt phẳng khi người dùng xoay tay vòng tròn qua điểm nửa bước
      const manualHalfStep = isCarouselInteractive
        ? Math.sin(
            Math.abs(eng.currentProgress - Math.round(eng.currentProgress)) *
              Math.PI
          )
        : 0;
      const manualFlightEnv = manualHalfStep * 0.55;
      const wavePhase = ribbonE * 2.6;
      const dockT = isIntro ? 1 - introEnv : 1;

      // Sợi tơ lụa ánh vàng uốn lượn mềm mại dẫn hướng theo dải 11 thẻ trong đoạn mở màn
      if (silkRibbonSvgRef.current && silkRibbonPathRef.current) {
        if (isIntro && ribbonRaw > 0.01 && ribbonRaw < 0.99) {
          const sHead = introCardS(0, ribbonE, N, defaultCarouselIdx);
          const sTail = Math.max(
            -INTRO.entrySlots,
            introCardS(N - 1, ribbonE, N, defaultCarouselIdx)
          );
          if (sHead > sTail + 0.05) {
            const samples = 36;
            let dPath = "";
            for (let sIdx = 0; sIdx <= samples; sIdx++) {
              const sSample = lerp(sTail, sHead, sIdx / samples);
              const pt = sampleIntroRibbonPose(
                sSample,
                N,
                stageW,
                stageH,
                introEnv,
                wavePhase,
                1
              );
              const mag = STAGE_PERSPECTIVE / (STAGE_PERSPECTIVE - pt.z);
              const sx = stageW * 0.5 + pt.x * mag;
              const sy = stageH * 0.5 + (CARD_ORIGIN_OFFSET_Y + pt.y) * mag;
              dPath += `${sIdx === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)} `;
            }
            silkRibbonPathRef.current.setAttribute("d", dPath);
            silkRibbonSvgRef.current.style.opacity = (
              Math.sin(ribbonRaw * Math.PI) * 0.46
            ).toFixed(3);
          } else {
            silkRibbonSvgRef.current.style.opacity = "0";
          }
        } else {
          silkRibbonSvgRef.current.style.opacity = "0";
        }
      }

      // Pass 1: Tính toạ độ 3D cơ sở & tìm thẻ phía trước nhất mà con trỏ nằm trong [khung thẻ + 20px]
      const TILT_HALO_PX = 20;
      let bestTiltIdx = -1;
      let bestTiltSortZ = -1e9;
      let bestTiltNX = 0;
      let bestTiltNY = 0;

      const cardPoses = new Array<{
        absD: number;
        isSelectedCard: boolean;
        hBias: number;
        baseX: number;
        baseY: number;
        baseZ: number;
        baseRZ: number;
        baseRY: number;
        baseRX: number;
        baseSc: number;
        introAlpha: number;
        dofBlur: number;
        extraDim: number;
      }>(N);

      for (let idx = 0; idx < N; idx++) {
        const dLive = getSignedDelta(idx, eng.currentProgress, N);
        const absD = Math.abs(dLive);
        const isSelectedCard = absD < 0.34;

        const isHoveredNonSelected =
          eng.hoveredCardIdx === idx && !isSelectedCard && isCarouselInteractive;

        eng.smoothHoverBias[idx] +=
          ((isHoveredNonSelected ? 1 : 0) - eng.smoothHoverBias[idx]) *
          hoverLerp;
        const hBias = eng.smoothHoverBias[idx];

        const breath =
          1 + Math.sin(elapsed * 1.05 + absD * 0.7) * 0.02 * dockT;

        let pose;
        let introAlpha = 1;
        let dofBlur = 0;
        let extraDim = 0;

        if (isIntro) {
          const s = introCardS(idx, ribbonE, N, defaultCarouselIdx);
          pose = sampleIntroRibbonPose(
            s,
            N,
            stageW,
            stageH,
            introEnv,
            wavePhase,
            breath
          );
          const atmos = sampleIntroCardAtmosphere(s);
          introAlpha = atmos.alpha;
          dofBlur = atmos.blur;
          extraDim = atmos.dim;
        } else {
          pose = sampleRingFlightPose(
            dLive,
            N,
            stageW,
            stageH,
            breath,
            0,
            manualFlightEnv
          );
        }

        const phase = elapsed * 1.15 + idx * 0.82;
        const carouselFloatY = Math.sin(phase) * 3.8 * dockT;
        const carouselFloatX =
          Math.cos(phase * 0.76) * 1.9 * dockT * (isSelectedCard ? 0.2 : 1);
        const carouselFloatRZ = Math.sin(phase * 0.84) * 0.85 * dockT;

        const baseX = pose.x + carouselFloatX;
        const baseY = pose.y + carouselFloatY;
        const baseZ = pose.z;
        const baseRZ = pose.rz + carouselFloatRZ;
        const baseRY = pose.ry;
        const baseRX = pose.rx;
        const baseSc = pose.sc;

        cardPoses[idx] = {
          absD,
          isSelectedCard,
          hBias,
          baseX,
          baseY,
          baseZ,
          baseRZ,
          baseRY,
          baseRX,
          baseSc,
          introAlpha,
          dofBlur,
          extraDim,
        };

        // Kiểm tra chuột trong phạm vi [khung thẻ + 20px] (chỉ kích hoạt khi vòng tròn đã sẵn sàng tương tác)
        if (eng.hasPointer && isCarouselInteractive) {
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

      // Đồng bộ React state khi thẻ trung tâm bật / tắt chế độ diorama 3D tách nền
      const frontPose = cardPoses[eng.activeIdx];
      const nextDioramaSlug =
        showUpU > 0.22 && frontPose && frontPose.absD < 0.36
          ? heroes[eng.activeIdx]?.slug || null
          : null;
      if (nextDioramaSlug !== eng.dioramaSlug) {
        eng.dioramaSlug = nextDioramaSlug;
        setActiveDioramaSlug(nextDioramaSlug);
      }

      // Pass 2: Áp dụng nghiêng 3D giới hạn [thẻ + 20px], tách nền 4 lớp & cập nhật DOM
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
          hBias,
          baseX,
          baseY,
          baseZ,
          baseRZ,
          baseRY,
          baseRX,
          baseSc,
          introAlpha,
          dofBlur,
          extraDim,
        } = cp;

        const targetTX = idx === bestTiltIdx ? bestTiltNX : 0;
        const targetTY = idx === bestTiltIdx ? bestTiltNY : 0;
        eng.cardTiltX[idx] += (targetTX - eng.cardTiltX[idx]) * tiltLerp;
        eng.cardTiltY[idx] += (targetTY - eng.cardTiltY[idx]) * tiltLerp;
        const localTiltX = eng.cardTiltX[idx];
        const localTiltY = eng.cardTiltY[idx];

        const rawTargetPop = isSelectedCard ? showUpU : 0;
        eng.cardPop[idx] += (rawTargetPop - eng.cardPop[idx]) * popLerp;
        const selectedPop =
          eng.cardPop[idx] < 0.004 && rawTargetPop === 0 ? 0 : eng.cardPop[idx];
        const showUpLiftY = -10 * selectedPop;
        const showUpBoostZ = 24 * selectedPop;
        const showUpScale = 1 + 0.055 * selectedPop;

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
          !isIntro && absD > wrapLimit - 0.45
            ? clamp01((wrapLimit - absD) / 0.45)
            : !isIntro && absD > 4.2
              ? 0.78
              : 0.95;

        // Giữ opacity = 1 tuyệt đối khi 3D tách nền mở (p > 0.03) để trình duyệt không làm phẳng preserve-3d!
        const opacity =
          selectedPop > 0.03
            ? 1
            : Math.min(
                1,
                carouselOpacity * introAlpha + 0.14 * hBias + 0.05 * selectedPop
              );

        const depthNorm = clamp01((finalZ + 235) / 420);
        const carouselDim = Math.max(
          0,
          (1 - depthNorm) * 0.34 - hBias * 0.24 - selectedPop * 0.35
        );
        const dimAlpha = Math.min(0.65, Math.max(carouselDim, extraDim));
        if (node.dimOverlay) node.dimOverlay.style.opacity = dimAlpha.toFixed(2);

        node.root.style.pointerEvents =
          opacity < 0.12 || !isCarouselInteractive ? "none" : "auto";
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

        // Hiệu ứng 3D tách nền nhiều lớp cho thẻ trung tâm + parallax theo chuột [thẻ + 20px]
        const p = clamp01(selectedPop);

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
            node.plate.style.transformOrigin = "50% 88%";
            node.plate.style.transform =
              "rotateX(0deg) translateY(0px) scale(1)";
          }
          if (node.frontFace) {
            node.frontFace.style.filter =
              dofBlur > 0.08 ? `blur(${dofBlur.toFixed(2)}px)` : "none";
            node.frontFace.style.borderColor =
              hBias > 0.15
                ? "rgba(255,228,156,0.92)"
                : "rgba(229,188,99,0.44)";
            node.frontFace.style.boxShadow =
              hBias > 0.15
                ? "0 18px 34px rgba(0,0,0,0.68), 0 0 16px rgba(229,188,99,0.28)"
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
            node.innerFrame.style.opacity = "0";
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
  }, [N, defaultCarouselIdx, heroes, revealChrome]);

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

  const chromeSlideTransition = chromeImmediate
    ? ""
    : "transition-[transform,opacity] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform";
  const atmosFadeTransition = chromeImmediate
    ? ""
    : "transition-opacity duration-[1100ms] ease-out";

  return (
    <div
      ref={stageRootRef}
      onClick={() => {
        if (engineRef.current.introPhase === "INTRO") {
          skipIntro(false);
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
      className="dvkt-stage-root relative w-full h-full overflow-hidden bg-transparent text-[#F8F8F4] select-none"
    >
      {/* HẠT ĐOM ĐÓM VÀNG BAY LƠ LỬNG (Hiện dần sau đoạn mở màn) */}
      <canvas
        ref={motesCanvasRef}
        className={`pointer-events-none absolute inset-0 w-full h-full z-[4] ${atmosFadeTransition} ${
          chromeVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "200ms" : "0ms",
        }}
      />

      {/* Vòng Tinh Đồ Astrolabe xoay chậm phía sau (Hiện dần sau đoạn mở màn) */}
      <svg
        className={`stage-astrolabe-spin pointer-events-none absolute left-1/2 top-[53%] w-[540px] h-[540px] xl:w-[640px] xl:h-[640px] 2xl:w-[720px] 2xl:h-[720px] z-[2] ${atmosFadeTransition} ${
          chromeVisible ? "opacity-[0.13]" : "opacity-0"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "240ms" : "0ms",
        }}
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

      {/* CHỮ CHÌM KHỔNG LỒ ĐỘNG THEO NHÂN VẬT (Hiện dần sau đoạn mở màn) */}
      <div
        className={`pointer-events-none absolute inset-0 z-[3] ${atmosFadeTransition} ${
          chromeVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "260ms" : "0ms",
        }}
      >
        <div
          ref={bgWatermarkWrapRef}
          className="pointer-events-none absolute inset-x-0 top-[49%] -translate-y-1/2 flex justify-center overflow-hidden transition-transform duration-500"
        >
          <div
            className={`watermark-transition font-serif font-black uppercase tracking-[0.12em] text-[60px] sm:text-[98px] lg:text-[126px] 2xl:text-[148px] leading-none text-[#E5BC63]/[0.055] whitespace-nowrap select-none ${
              titlePhase === "exit" ? "watermark-exit" : ""
            }`}
          >
            {displayedHero.watermark}
          </div>
        </div>
      </div>

      {/* MOBILE TABS (< lg) — Trượt từ trên xuống */}
      <div
        className={`lg:hidden relative z-40 flex items-center justify-center gap-1.5 pt-2.5 px-3 ${chromeSlideTransition} ${
          chromeVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-10 opacity-0 pointer-events-none"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "120ms" : "0ms",
        }}
      >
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

      {/* TIÊU ĐỀ NHÂN VẬT TRUNG TÂM — Trượt từ trên xuống */}
      <div
        className={`${
          mobileTab === "stage" ? "flex" : "hidden lg:flex"
        } pointer-events-none absolute inset-x-0 top-11 lg:top-3.5 z-30 flex-col items-center text-center px-4 ${chromeSlideTransition} ${
          chromeVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-14 opacity-0"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "120ms" : "0ms",
        }}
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
          LỚP Z-10: SÂN KHẤU 11 THẺ BÀI (DẢI LỤA MỞ MÀN → VÒNG TRÒN 3D)
          ===================================================================== */}
      <div
        className={`${
          mobileTab === "stage" ? "flex" : "hidden lg:flex"
        } perspective-stage absolute inset-0 z-10 items-center justify-center pointer-events-none`}
      >
        {/* Quầng sáng bệ trung tâm (Hiện dần sau đoạn mở màn) */}
        <div
          className={`pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-96 h-80 rounded-full blur-3xl ${atmosFadeTransition} ${
            chromeVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(229,188,99,0.26) 0%, rgba(31,68,41,0.08) 55%, transparent 76%)",
          }}
        />

        {/* Vùng Drag & Cuộn điều khiển Vòng Tròn 3D */}
        <div
          ref={hoverZoneRef}
          onPointerLeave={(e) => {
            if (e.pointerType === "touch") return;
            engineRef.current.hoveredCardIdx = null;
          }}
          onPointerDown={(e) => {
            const eng = engineRef.current;
            if (eng.introPhase === "INTRO") {
              skipIntro(false);
              return;
            }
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

                    if (eng.introPhase === "INTRO") {
                      skipIntro(false);
                      return;
                    }

                    const d = getSignedDelta(idx, eng.targetProgress, N);
                    if (Math.abs(d) < 0.28) {
                      router.push(`/nhan-vat/${hero.slug}`);
                    } else {
                      eng.targetProgress = Math.round(eng.targetProgress + d);
                    }
                  }}
                  className="preserve-3d absolute inset-0 cursor-pointer will-change-transform opacity-0 pointer-events-none"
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
          LỚP Z-30 (TRÁI): CRYSTAL LIQUID GLASS — BIÊN NIÊN SỬ VIỆT (Trượt từ trái sang)
          ===================================================================== */}
      <aside
        className={`${
          mobileTab === "left"
            ? "flex inset-x-4 top-12 bottom-20"
            : "hidden lg:flex left-4 xl:left-5 top-3.5 bottom-3.5 w-[316px] xl:w-[360px] 2xl:w-[382px]"
        } flex-col justify-between absolute z-30 rounded-[24px] p-3.5 xl:p-4 crystal-liquid-glass ${chromeSlideTransition} ${
          chromeVisible
            ? "translate-x-0 opacity-100"
            : "-translate-x-[115%] opacity-0 pointer-events-none"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "240ms" : "0ms",
        }}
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
          LỚP Z-30 (PHẢI): CRYSTAL LIQUID GLASS — TỦ SÁCH & ẤN PHẨM (Trượt từ phải sang)
          ===================================================================== */}
      <aside
        className={`${
          mobileTab === "right"
            ? "flex inset-x-4 top-12 bottom-20"
            : "hidden lg:flex right-4 xl:right-5 top-3.5 bottom-3.5 w-[304px] xl:w-[336px] 2xl:w-[356px]"
        } flex-col justify-between absolute z-30 rounded-[24px] p-3.5 xl:p-4 crystal-liquid-glass ${chromeSlideTransition} ${
          chromeVisible
            ? "translate-x-0 opacity-100"
            : "translate-x-[115%] opacity-0 pointer-events-none"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "340ms" : "0ms",
        }}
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
          THANH CHỌN NHANH NHÂN VẬT & NÚT MỞ TRANG PHÍA DƯỚI — Trượt từ dưới lên
          ===================================================================== */}
      <div
        className={`absolute inset-x-0 bottom-2.5 z-30 flex flex-col items-center gap-1.5 pointer-events-none ${chromeSlideTransition} ${
          chromeVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-[145%] opacity-0"
        }`}
        style={{
          transitionDelay: chromeVisible && !chromeImmediate ? "440ms" : "0ms",
        }}
      >
        <div
          className={`${
            chromeVisible ? "pointer-events-auto" : "pointer-events-none"
          } flex items-center gap-2 max-w-[92vw]`}
        >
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

        <div
          className={`${
            chromeVisible ? "pointer-events-auto" : "pointer-events-none"
          } flex flex-wrap items-center justify-center gap-3 text-xs px-3`}
        >
          <span className="font-mono text-[10.5px] sm:text-[11px] font-medium text-[#E5BC63]/95 text-center">
            {`${activeNumLabel} / ${totalNumLabel} • KÉO, CUỘN HOẶC CHỌN THẺ ĐỂ XOAY VÒNG TRÒN 3D`}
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
