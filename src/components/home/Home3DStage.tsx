"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CANONICAL_11_ERAS,
  CANONICAL_11_HEROES,
  Home3DBookItem,
  Home3DEraItem,
  Home3DHeroItem,
} from "./home-3d-data";

interface CardDomRefs {
  root: HTMLDivElement | null;
  plate: HTMLDivElement | null;
  frontFace: HTMLDivElement | null;
  dimOverlay: HTMLDivElement | null;
  bgImg: HTMLImageElement | null;
  glare: HTMLDivElement | null;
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

function easeOutSilk(t: number) {
  return 1 - Math.pow(1 - t, 3.3);
}

function getSignedDelta(idx: number, prog: number, total: number) {
  let d = (idx - prog) % total;
  if (d < -total / 2) d += total;
  if (d >= total / 2) d -= total;
  return d;
}

function getClusterSlot(k: number) {
  const sp = 136;
  if (k === 0) return { x: 0, y: 18, z: 140, rz: 0, ry: 0, sc: 1.04 };
  if (k === 1)
    return { x: 1.04 * sp, y: 18 - 0.28 * sp, z: 42, rz: 11.0, ry: -14, sc: 0.94 };
  if (k === -1)
    return { x: -1.0 * sp, y: 18 - 0.06 * sp, z: 24, rz: -10.0, ry: 14, sc: 0.93 };
  if (k === 2)
    return { x: 0.14 * sp, y: 18 - 0.56 * sp, z: -35, rz: -4.5, ry: -5, sc: 0.88 };
  if (k === -2)
    return { x: -0.84 * sp, y: 18 + 0.35 * sp, z: -55, rz: -5.5, ry: 12, sc: 0.85 };
  if (k === 3)
    return { x: 0.88 * sp, y: 18 + 0.3 * sp, z: -92, rz: 7.5, ry: -12, sc: 0.81 };
  if (k === -3)
    return { x: -1.24 * sp, y: 18 - 0.32 * sp, z: -115, rz: -15.5, ry: 18, sc: 0.77 };

  const ang = k * 0.95;
  const rad = 80 + (Math.abs(k) - 4) * 14;
  return {
    x: Math.cos(ang) * rad,
    y: 18 + Math.sin(ang) * 26,
    z: -125 - (Math.abs(k) - 3) * 22,
    rz: (k % 2 === 0 ? 1 : -1) * 6.5,
    ry: -Math.cos(ang) * 14,
    sc: Math.max(0.74, 0.79 - (Math.abs(k) - 3) * 0.025),
  };
}

function sampleClusterPose(d: number, breath: number) {
  const k0 = Math.floor(d);
  const k1 = Math.ceil(d);
  const p0 = getClusterSlot(k0);
  const p1 = getClusterSlot(k1);
  const f = d - k0;
  return {
    x: lerp(p0.x, p1.x, f) * breath,
    y: 18 + (lerp(p0.y, p1.y, f) - 18) * breath,
    z: lerp(p0.z, p1.z, f),
    rz: lerp(p0.rz, p1.rz, f),
    ry: lerp(p0.ry, p1.ry, f),
    sc: lerp(p0.sc, p1.sc, f),
  };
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

const DEFAULT_HERO_INDEX = 8; // Mốc 09 • Nhà Tây Sơn — Quang Trung (Nguyễn Huệ)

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

  // UI state (only re-renders when active hero, book filter, or mobile tab changes)
  const [activeIdx, setActiveIdx] = useState<number>(
    Math.min(DEFAULT_HERO_INDEX, Math.max(0, N - 1))
  );
  const [displayedHero, setDisplayedHero] = useState<Home3DHeroItem>(
    heroes[Math.min(DEFAULT_HERO_INDEX, Math.max(0, N - 1))]
  );
  const [titlePhase, setTitlePhase] = useState<"idle" | "exit" | "prep">("idle");
  const [isFanOpenUI, setIsFanOpenUI] = useState<boolean>(false);
  const [bookTab, setBookTab] = useState<"ALL" | "SACH_CHINH_SU" | "KY_THU">("ALL");
  const [mobileTab, setMobileTab] = useState<"stage" | "left" | "right">("stage");

  // DOM refs for 60fps imperative 3D engine
  const stageRootRef = useRef<HTMLDivElement | null>(null);
  const motesCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const equatorOrbitRef = useRef<SVGSVGElement | null>(null);
  const fanArcGuideRef = useRef<SVGSVGElement | null>(null);
  const bgWatermarkWrapRef = useRef<HTMLDivElement | null>(null);
  const heroTitleParallaxRef = useRef<HTMLDivElement | null>(null);
  const hoverZoneRef = useRef<HTMLDivElement | null>(null);
  const cameraRigRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<CardDomRefs[]>([]);

  if (cardRefs.current.length !== N) {
    cardRefs.current = Array.from({ length: N }, (_, i) =>
      cardRefs.current[i] || {
        root: null,
        plate: null,
        frontFace: null,
        dimOverlay: null,
        bgImg: null,
        glare: null,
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

  // Mutable animation state for smooth 60fps RAF loop
  const engineRef = useRef({
    currentProgress: Math.min(DEFAULT_HERO_INDEX, Math.max(0, N - 1)),
    targetProgress: Math.min(DEFAULT_HERO_INDEX, Math.max(0, N - 1)),
    activeIdx: Math.min(DEFAULT_HERO_INDEX, Math.max(0, N - 1)),
    isHoveringZone: false,
    touchOpenedFan: false,
    deckState: "IDLE" as "IDLE" | "OPENING" | "OPEN" | "REOPENING" | "CLOSING",
    animClock: 0,
    totalDuration: 2.25, // ~1.22s gentle 360° Y-spin + ~1.03s silky center-outward card fan
    hoveredCardIdx: null as number | null,
    smoothHoverBias: new Array(N).fill(0) as number[],
    cardLocalX: 0,
    cardLocalY: 0,
    smoothTiltX: 0,
    smoothTiltY: 0,
    stageNormX: 0,
    stageNormY: 0,
    camRotX: 0,
    camRotY: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartProgress: 0,
    dragMoved: false,
    collapseTimer: 0 as unknown as ReturnType<typeof setTimeout>,
    wheelSnapTimer: 0 as unknown as ReturnType<typeof setTimeout>,
  });

  const activeHero = heroes[activeIdx] || heroes[0];
  const activeEra = useMemo(
    () => eras.find((e) => e.code === activeHero.eraCode) || eras[0],
    [eras, activeHero.eraCode]
  );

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
    }, 180);
    return () => clearTimeout(t1);
  }, [activeHero]);

  const selectCardByIndex = useCallback(
    (targetIdx: number) => {
      const eng = engineRef.current;
      const d = getSignedDelta(targetIdx, eng.targetProgress, N);
      eng.targetProgress = Math.round(eng.targetProgress + d);
    },
    [N]
  );

  const stepDeck = useCallback((delta: number) => {
    const eng = engineRef.current;
    eng.targetProgress = Math.round(eng.targetProgress + delta);
  }, []);

  const triggerYAxisSpinAndFan = useCallback(() => {
    const eng = engineRef.current;
    if (eng.deckState === "IDLE") {
      eng.deckState = "OPENING";
      eng.animClock = 0;
    } else if (eng.deckState === "CLOSING") {
      eng.deckState = eng.animClock < 0.12 ? "OPENING" : "REOPENING";
    }
    setIsFanOpenUI(true);
  }, []);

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
      clearTimeout(eng.collapseTimer);
      eng.isHoveringZone = true;
      setIsFanOpenUI(true);
      eng.targetProgress += e.deltaY * 0.0038;
      clearTimeout(eng.wheelSnapTimer);
      eng.wheelSnapTimer = setTimeout(() => {
        eng.targetProgress = Math.round(eng.targetProgress);
      }, 210);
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
  }, [stepDeck]);

  // 60FPS Silky 3D Engine (Beat 1: Gentle 360° Vertical Y-Axis Spin -> Beat 2: Center-Outward Card Fan)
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
        eng.isHoveringZone || eng.isDragging || eng.touchOpenedFan;

      if (wantOpen && eng.deckState === "IDLE") {
        eng.deckState = "OPENING";
        eng.animClock = 0;
      } else if (
        !wantOpen &&
        (eng.deckState === "OPEN" ||
          eng.deckState === "OPENING" ||
          eng.deckState === "REOPENING")
      ) {
        if (eng.deckState === "OPENING") {
          eng.animClock = clamp01((eng.animClock - 0.51) / 0.49);
        } else if (eng.deckState === "OPEN") {
          eng.animClock = 1.0;
        }
        eng.deckState = "CLOSING";
      }

      if (eng.deckState === "OPENING") {
        eng.animClock += dt / eng.totalDuration;
        if (eng.animClock >= 1.0) {
          eng.animClock = 1.0;
          eng.deckState = "OPEN";
        }
      } else if (eng.deckState === "REOPENING") {
        eng.animClock += dt / 0.72;
        if (eng.animClock >= 1.0) {
          eng.animClock = 1.0;
          eng.deckState = "OPEN";
        }
      } else if (eng.deckState === "CLOSING") {
        eng.animClock -= dt / 0.86;
        if (eng.animClock <= 0.0) {
          eng.animClock = 0.0;
          eng.deckState = "IDLE";
        }
      }

      const u = clamp01(eng.animClock);
      const isOpeningSeq = eng.deckState === "OPENING";

      // Beat 1: Gentle harmonic 360° horizontal rotation around central vertical Y-axis
      let turntableAngleRad = 0;
      let spinBell = 0;
      let gatherToCenterStack = 0;

      if (isOpeningSeq && u < 0.56) {
        const spinU = clamp01(u / 0.55);
        const easedSpin = easeInOutSine(spinU);
        turntableAngleRad = -easedSpin * Math.PI * 2;
        spinBell = Math.sin(spinU * Math.PI);
        gatherToCenterStack = easeInOutSine(clamp01((spinU - 0.36) / 0.64));
      } else if (isOpeningSeq && u >= 0.56) {
        gatherToCenterStack = 1.0;
      }

      if (equatorOrbitRef.current) {
        equatorOrbitRef.current.style.opacity = (spinBell * 0.78).toFixed(3);
        equatorOrbitRef.current.style.transform = `translate(-50%, -50%) scale(${(
          0.9 +
          spinBell * 0.16
        ).toFixed(3)})`;
      }

      // Beat 2: Global Fan Spread Phase [0..1]
      let globalFanPhase = 0;
      if (isOpeningSeq) {
        globalFanPhase = clamp01((u - 0.51) / 0.49);
      } else if (eng.deckState === "OPEN") {
        globalFanPhase = 1.0;
      } else {
        globalFanPhase = easeInOutSine(u);
      }

      if (fanArcGuideRef.current) {
        fanArcGuideRef.current.style.opacity = (
          clamp01((globalFanPhase - 0.25) / 0.75) * 0.85
        ).toFixed(3);
      }

      // Camera Rig Parallax & Holographic Tilt
      eng.camRotY +=
        (eng.stageNormX * (3.6 * globalFanPhase + 1.2) - eng.camRotY) * 0.065;
      eng.camRotX +=
        (-eng.stageNormY * (2.2 * globalFanPhase + 0.8) - eng.camRotX) * 0.065;
      if (cameraRigRef.current) {
        cameraRigRef.current.style.transform = `rotateX(${eng.camRotX.toFixed(
          2
        )}deg) rotateY(${eng.camRotY.toFixed(2)}deg)`;
      }

      const targetHoloX = eng.hoveredCardIdx !== null ? -eng.cardLocalY * 15 : 0;
      const targetHoloY = eng.hoveredCardIdx !== null ? eng.cardLocalX * 18 : 0;
      eng.smoothTiltX += (targetHoloX - eng.smoothTiltX) * 0.11;
      eng.smoothTiltY += (targetHoloY - eng.smoothTiltY) * 0.11;

      // Silky Active Card Interpolation
      eng.currentProgress += (eng.targetProgress - eng.currentProgress) * 0.078;
      let nearest = Math.round(eng.currentProgress) % N;
      if (nearest < 0) nearest += N;
      if (nearest !== eng.activeIdx) {
        eng.activeIdx = nearest;
        setActiveIdx(nearest);
      }

      const stageW = stageRootRef.current?.clientWidth || 1280;
      const halfCards = Math.floor((N - 1) / 2); // 5 left + 1 center + 5 right
      const maxFanReachX = Math.min(505, stageW * 0.41);
      const heroClearanceX = Math.min(144, maxFanReachX * 0.3);
      const shingleStepX =
        halfCards > 1
          ? (maxFanReachX - heroClearanceX) / (halfCards - 1)
          : 82;
      const maxFanAngleDeg = Math.min(32, 15 + halfCards * 3.2);

      const hoveredDelta =
        eng.hoveredCardIdx !== null
          ? getSignedDelta(eng.hoveredCardIdx, eng.currentProgress, N)
          : null;
      const Z_PIVOT = -12;

      for (let idx = 0; idx < N; idx++) {
        const node = cardRefs.current[idx];
        if (!node || !node.root) continue;

        const hero = heroes[idx];
        const hasCutout = Boolean(hero.cutoutUrl);

        const d = getSignedDelta(idx, eng.currentProgress, N);
        const absD = Math.abs(d);
        const signD = d === 0 ? 1 : d < 0 ? -1 : 1;
        const isFrontSpotlight = absD < 0.34;
        const normWing = absD / Math.max(1, halfCards);

        // Center-outward velvety card-fan sweep
        let s = 0;
        if (isOpeningSeq) {
          const ribbonLag = normWing * 0.14;
          const localU = clamp01((globalFanPhase - ribbonLag) / (1 - ribbonLag));
          s = easeOutSilk(localU);
        } else {
          s = globalFanPhase;
        }

        const isFanReady = globalFanPhase > 0.78;
        const isThisWingHovered =
          eng.hoveredCardIdx === idx && !isFrontSpotlight && isFanReady;
        const isCenterHovered =
          eng.hoveredCardIdx === idx && isFrontSpotlight && isFanReady;

        eng.smoothHoverBias[idx] +=
          ((isThisWingHovered ? 1 : 0) - eng.smoothHoverBias[idx]) * 0.11;
        const hBias = eng.smoothHoverBias[idx];

        // 1. Calm sinusoidal idle levitation
        const phase = elapsed * 1.25 + idx * 0.85;
        const idleAmp = lerp(1.0, 0.32, s) * (1 - spinBell * 0.85);
        const floatY = Math.sin(phase) * 4.8 * idleAmp;
        const floatX =
          Math.cos(phase * 0.76) *
          2.6 *
          idleAmp *
          (isFrontSpotlight ? 0.2 : 1);
        const floatRotZ = Math.sin(phase * 0.84) * 1.3 * idleAmp;

        // 2. Cluster Pose -> Gathered Center Deck Stack at end of Beat 1
        const breath =
          1 + Math.sin(elapsed * 1.15 + absD) * 0.028 * (1 - spinBell);
        const cPose = sampleClusterPose(d, breath);

        const stackPose = isFrontSpotlight
          ? { x: 0, y: 16, z: 150, rz: 0, ry: 0, sc: 1.05 }
          : {
              x: d * 2.2,
              y: 18 + absD * 0.8,
              z: 105 - absD * 18,
              rz: d * 0.5,
              ry: 0,
              sc: 0.96,
            };

        const startX = lerp(cPose.x, stackPose.x, gatherToCenterStack);
        const startY = lerp(cPose.y, stackPose.y, gatherToCenterStack);
        const startZ = lerp(cPose.z, stackPose.z, gatherToCenterStack);
        const startRZ = lerp(cPose.rz, stackPose.rz, gatherToCenterStack);
        const startRY = lerp(cPose.ry, stackPose.ry, gatherToCenterStack);
        const startSc = lerp(cPose.sc, stackPose.sc, gatherToCenterStack);

        // 3. Target 11-Card Royal Fan Pose (perspective-compensated bilateral symmetry)
        const fanZ = isFrontSpotlight
          ? 178
          : 96 - absD * (220 / Math.max(1, halfCards));
        const perspComp = (1280 - fanZ) / 1280;

        let fanScreenX = 0;
        if (absD > 0.01) {
          fanScreenX =
            absD <= 1
              ? signD * absD * heroClearanceX
              : signD * (heroClearanceX + (absD - 1) * shingleStepX);
        }

        // Accordion neighbor-parting on open fan hover
        let neighborLift = 0;
        if (
          hoveredDelta !== null &&
          Math.abs(hoveredDelta) >= 0.34 &&
          isFanReady
        ) {
          const diff = d - hoveredDelta;
          const absDiff = Math.abs(diff);
          if (eng.hoveredCardIdx !== idx && absDiff < 3.0) {
            const pushFalloff = 1 - absDiff / 3.0;
            fanScreenX += Math.sign(diff) * (38 * pushFalloff) * s;
            if (absDiff <= 1.2) neighborLift = (1 - absDiff / 1.3) * 0.32;
          }
        }

        const fanX = fanScreenX * perspComp;
        const fanY = 12 + Math.pow(normWing, 1.8) * 102;
        const fanRotZ = signD * normWing * maxFanAngleDeg;
        const fanRotY = -signD * normWing * 25;
        const fanScale = isFrontSpotlight ? 1.07 : lerp(0.97, 0.83, normWing);

        // 4. Natural wrist-arc sweep bow
        const arcBowY = isOpeningSeq
          ? -Math.sin(s * Math.PI) * (10 * normWing)
          : 0;

        const localX = lerp(startX, fanX, s) + floatX;
        const localY = lerp(startY, fanY, s) + floatY + arcBowY;
        const localZ = lerp(startZ, fanZ, s);
        const localRZ = lerp(startRZ, fanRotZ, s) + floatRotZ;
        const localRY = lerp(startRY, fanRotY, s);
        const localSc = lerp(startSc, fanScale, s);

        // 5. Beat 1 360° Y-axis globe rotation
        let worldX = localX;
        const worldY = localY;
        let worldZ = localZ;
        let worldRY = localRY;

        if (Math.abs(turntableAngleRad) > 0.0001) {
          const cosY = Math.cos(turntableAngleRad);
          const sinY = Math.sin(turntableAngleRad);
          const relZ = localZ - Z_PIVOT;

          worldX = localX * cosY + relZ * sinY;
          worldZ = Z_PIVOT - localX * sinY + relZ * cosY;
          worldRY = localRY + (turntableAngleRad * 180) / Math.PI;
        }

        // Radial shoot-out on hovered wing card
        const totalLift = hBias + neighborLift;
        const radFan = (fanRotZ * Math.PI) / 180;
        const shootX = Math.sin(radFan) * 32 * totalLift;
        const shootY = -Math.cos(radFan) * 34 * totalLift;
        const shootZ = 74 * hBias + 24 * neighborLift;

        const holoRotX =
          isThisWingHovered || isCenterHovered ? eng.smoothTiltX : 0;
        const holoRotY =
          isThisWingHovered || isCenterHovered ? eng.smoothTiltY : 0;

        const finalX = worldX + shootX;
        const finalY = worldY + shootY;
        const finalZ = worldZ + shootZ;
        const finalRZ = localRZ;
        const finalRY = worldRY + holoRotY;
        const finalSc = localSc * (1 + 0.08 * hBias + 0.025 * neighborLift);

        const wrapLimit = halfCards + 0.45;
        let opacity =
          absD > wrapLimit - 0.55
            ? clamp01((wrapLimit - absD) / 0.55)
            : spinBell > 0.05
              ? 0.96
              : lerp(
                  absD > 3.2 ? 0.62 : 0.93,
                  Math.max(0.88, 1 - normWing * 0.1),
                  s
                );
        opacity = Math.min(1, opacity + 0.22 * hBias);

        const depthNorm = clamp01((finalZ + 190) / 370);
        const dimAlpha = Math.max(0, (1 - depthNorm) * 0.38 - hBias * 0.28);
        if (node.dimOverlay) node.dimOverlay.style.opacity = dimAlpha.toFixed(2);

        node.root.style.pointerEvents = opacity < 0.12 ? "none" : "auto";
        node.root.style.opacity = opacity.toFixed(3);
        node.root.style.zIndex = String(
          Math.round(500 + finalZ) + (hBias > 0.2 ? 120 : 0)
        );
        node.root.style.transform = `translate3d(${finalX.toFixed(
          1
        )}px, ${finalY.toFixed(1)}px, ${finalZ.toFixed(
          1
        )}px) rotateY(${finalRY.toFixed(2)}deg) rotateZ(${finalRZ.toFixed(
          2
        )}deg) rotateX(${holoRotX.toFixed(2)}deg) scale(${finalSc.toFixed(3)})`;

        // Holographic Foil Glare
        if (node.glare) {
          if (eng.hoveredCardIdx === idx && isFanReady) {
            const gx = ((eng.cardLocalX + 0.5) * 100).toFixed(1);
            const gy = ((eng.cardLocalY + 0.5) * 100).toFixed(1);
            node.glare.style.opacity = "0.52";
            node.glare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,244,196,0.65) 0%, rgba(229,188,99,0.18) 38%, transparent 70%)`;
          } else {
            node.glare.style.opacity = "0";
          }
        }

        // 4-Layer 3D Diorama Pop-Out
        const popFactor = isOpeningSeq
          ? clamp01(1 - spinBell * 1.15) * lerp(0.25, 1.0, s) +
            (u < 0.15 ? (1 - u / 0.15) * 0.75 : 0)
          : 1.0;
        const p = clamp01(popFactor);

        if (isFrontSpotlight && p > 0.08) {
          const heroBreathY = (-19 - s * 4 + Math.sin(elapsed * 1.65) * 2.5) * p;
          // Full 25-31° pedestal tilt when hero has a standing .webp cutout; gentle 6-9° tilt when full-bleed portrait
          const tiltDeg = (hasCutout ? lerp(25, 31, s) : lerp(5, 8.5, s)) * p;

          if (node.plate) {
            node.plate.style.transform = `rotateX(${tiltDeg.toFixed(
              1
            )}deg) translateY(${((hasCutout ? 5 : 2) * p).toFixed(
              1
            )}px) scale(${hasCutout ? 0.985 : 1})`;
          }
          if (node.frontFace) {
            node.frontFace.style.borderColor = "#E5BC63";
            node.frontFace.style.boxShadow =
              "0 28px 46px rgba(0,0,0,0.8), 0 0 28px rgba(229,188,99,0.38)";
          }
          if (node.bgImg) {
            if (hasCutout) {
              node.bgImg.style.filter = `blur(${(1.2 * p).toFixed(
                1
              )}px) brightness(${(1 - 0.42 * p).toFixed(2)})`;
              node.bgImg.style.transform = `scale(${(1 + 0.035 * p).toFixed(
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
          if (node.aura) node.aura.style.opacity = p.toFixed(2);
          if (node.prop) {
            node.prop.style.opacity = (0.95 * p).toFixed(2);
            node.prop.style.transform = `translateZ(${(28 * p).toFixed(
              1
            )}px) translateY(${(heroBreathY * 0.55).toFixed(1)}px) scale(1.05)`;
          }
          if (node.cutout) {
            node.cutout.style.opacity = p.toFixed(2);
            node.cutout.style.transform = `translateZ(${(58 * p).toFixed(
              1
            )}px) translateY(${heroBreathY.toFixed(1)}px) scale(${(
              1 +
              0.1 * p
            ).toFixed(3)})`;
          }
          if (node.fx) node.fx.style.opacity = p.toFixed(2);
          if (node.popBadge) node.popBadge.style.opacity = p.toFixed(2);
        } else if (hBias > 0.12) {
          const wingTilt = (hasCutout ? 14 : 6) * hBias;
          if (node.plate) {
            node.plate.style.transform = `rotateX(${wingTilt.toFixed(
              1
            )}deg) scale(1)`;
          }
          if (node.frontFace) {
            node.frontFace.style.borderColor = "#FFE49C";
            node.frontFace.style.boxShadow =
              "0 22px 38px rgba(0,0,0,0.75), 0 0 22px rgba(229,188,99,0.44)";
          }
          if (node.bgImg && hasCutout) {
            node.bgImg.style.filter = `brightness(${(1 - 0.28 * hBias).toFixed(
              2
            )})`;
          }
          if (node.innerFrame) node.innerFrame.style.opacity = hBias.toFixed(2);
          if (node.flatFooter)
            node.flatFooter.style.opacity = (1 - hBias * 0.85).toFixed(2);
          if (node.aura)
            node.aura.style.opacity = (hBias * 0.72).toFixed(2);
          if (node.prop) {
            node.prop.style.opacity = (hBias * 0.85).toFixed(2);
            node.prop.style.transform = `translateZ(${(18 * hBias).toFixed(
              1
            )}px) translateY(${(-6 * hBias).toFixed(1)}px) scale(1.03)`;
          }
          if (node.cutout) {
            node.cutout.style.opacity = hBias.toFixed(2);
            node.cutout.style.transform = `translateZ(${(34 * hBias).toFixed(
              1
            )}px) translateY(${(-11 * hBias).toFixed(1)}px) scale(${(
              1 +
              0.065 * hBias
            ).toFixed(3)})`;
          }
          if (node.fx) node.fx.style.opacity = (hBias * 0.8).toFixed(2);
          if (node.popBadge) node.popBadge.style.opacity = hBias.toFixed(2);
        } else {
          if (node.plate) {
            node.plate.style.transform = "rotateX(0deg) translateY(0px) scale(1)";
          }
          if (node.frontFace) {
            node.frontFace.style.borderColor = "rgba(229,188,99,0.48)";
            node.frontFace.style.boxShadow = "0 12px 26px rgba(0,0,0,0.52)";
          }
          if (node.bgImg) {
            node.bgImg.style.filter = "none";
            node.bgImg.style.transform = "scale(1)";
          }
          if (node.innerFrame) node.innerFrame.style.opacity = "0";
          if (node.flatFooter) node.flatFooter.style.opacity = "1";
          if (node.aura) node.aura.style.opacity = "0";
          if (node.prop) {
            node.prop.style.opacity = "0";
            node.prop.style.transform = "translateZ(0px) scale(1)";
          }
          if (node.cutout) {
            node.cutout.style.opacity = "0";
            node.cutout.style.transform = "translateZ(0px) translateY(0px) scale(1)";
          }
          if (node.fx) node.fx.style.opacity = "0";
          if (node.popBadge) node.popBadge.style.opacity = "0";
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
        const aHero = a.linkedSlugs.includes(activeHero.slug) ? 2 : a.linkedEraCodes.includes(activeHero.eraCode) ? 1 : 0;
        const bHero = b.linkedSlugs.includes(activeHero.slug) ? 2 : b.linkedEraCodes.includes(activeHero.eraCode) ? 1 : 0;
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
        if (engineRef.current.touchOpenedFan) {
          engineRef.current.touchOpenedFan = false;
          setIsFanOpenUI(false);
        }
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        engineRef.current.stageNormX = nx;
        engineRef.current.stageNormY = ny;

        if (bgWatermarkWrapRef.current) {
          bgWatermarkWrapRef.current.style.transform = `translate3d(${(
            -nx * 22
          ).toFixed(1)}px, calc(-50% + ${(-ny * 12).toFixed(1)}px), 0)`;
        }
        if (heroTitleParallaxRef.current) {
          heroTitleParallaxRef.current.style.transform = `translate3d(${(
            nx * 8
          ).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 0)`;
        }
      }}
      onMouseLeave={() => {
        engineRef.current.stageNormX = 0;
        engineRef.current.stageNormY = 0;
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
        className="stage-astrolabe-spin pointer-events-none absolute left-1/2 top-[55%] w-[520px] h-[520px] xl:w-[580px] xl:h-[580px] opacity-[0.14] z-[2]"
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

      {/* Vòng Quỹ Đạo Ngang Trục Đứng Y (Sáng nhẹ khi cụm thẻ xoay 1 vòng ở Nhịp 1) */}
      <svg
        ref={equatorOrbitRef}
        className="pointer-events-none absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 w-[480px] h-[150px] z-[6] opacity-0"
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

      {/* Đường Cung Quạt Hoàng Kim (Hiện mượt khi 11 thẻ xòe ra từ tâm) */}
      <svg
        ref={fanArcGuideRef}
        className="pointer-events-none absolute left-1/2 top-[57%] -translate-x-1/2 -translate-y-1/2 w-[1060px] h-[350px] z-[3] opacity-0 transition-opacity duration-500"
        viewBox="0 0 1040 350"
        fill="none"
      >
        <defs>
          <linearGradient
            id="dvktFanRibbonGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#E5BC63" stopOpacity="0" />
            <stop offset="18%" stopColor="#E5BC63" stopOpacity="0.38" />
            <stop offset="50%" stopColor="#FFE8A3" stopOpacity="0.68" />
            <stop offset="82%" stopColor="#E5BC63" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#E5BC63" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 60 245 Q 520 40 980 245"
          stroke="url(#dvktFanRibbonGrad)"
          strokeWidth="1.4"
          strokeDasharray="5 6"
        />
        <path
          d="M 120 276 Q 520 92 920 276"
          stroke="url(#dvktFanRibbonGrad)"
          strokeWidth="0.9"
          strokeOpacity="0.48"
        />
      </svg>

      {/* CHỮ CHÌM KHỔNG LỒ ĐỘNG THEO NHÂN VẬT */}
      <div
        ref={bgWatermarkWrapRef}
        className="pointer-events-none absolute inset-x-0 top-[49%] -translate-y-1/2 flex justify-center overflow-hidden z-[3] transition-transform duration-500"
      >
        <div
          className={`watermark-transition font-serif font-black uppercase tracking-[0.12em] text-[60px] sm:text-[98px] lg:text-[122px] leading-none text-[#E5BC63]/[0.058] whitespace-nowrap select-none ${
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

      {/* TIÊU ĐỀ NHÂN VẬT TRUNG TÂM (Đung đưa nhẹ & Hiệu ứng chuyển chữ mượt) */}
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
              className={`hero-text-item hero-name-shimmer mt-1 font-serif font-bold text-2xl sm:text-[31px] xl:text-[34px] leading-tight tracking-tight ${titleAnimClass}`}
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
          LỚP Z-10: SÂN KHẤU 11 THẺ BÀI 3D (XOAY TRỤC ĐỨNG NHẸ -> XÒE BÀI TỪ TÂM)
          ===================================================================== */}
      <div
        className={`${
          mobileTab === "stage" ? "flex" : "hidden lg:flex"
        } perspective-stage absolute inset-0 z-10 items-center justify-center pointer-events-none`}
      >
        {/* Quầng sáng bệ trung tâm */}
        <div
          className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-80 h-72 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(229,188,99,0.26) 0%, rgba(31,68,41,0.08) 55%, transparent 76%)",
          }}
        />

        {/* Vùng tương tác chống giật (Anti-flicker Hover & Drag Zone) */}
        <div
          ref={hoverZoneRef}
          onPointerEnter={(e) => {
            if (e.pointerType === "touch") return;
            const eng = engineRef.current;
            clearTimeout(eng.collapseTimer);
            eng.isHoveringZone = true;
            triggerYAxisSpinAndFan();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "touch") return;
            const eng = engineRef.current;
            eng.hoveredCardIdx = null;
            clearTimeout(eng.collapseTimer);
            eng.collapseTimer = setTimeout(() => {
              eng.isHoveringZone = false;
              setIsFanOpenUI(false);
            }, 320);
          }}
          onPointerDown={(e) => {
            const eng = engineRef.current;
            eng.isDragging = true;
            eng.dragMoved = false;
            eng.dragStartX = e.clientX;
            eng.dragStartProgress = eng.targetProgress;
          }}
          className="preserve-3d pointer-events-auto relative flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
          style={{
            width: "min(1040px, 88vw)",
            height: "430px",
            marginTop: "20px",
          }}
        >
          <div
            ref={cameraRigRef}
            className="preserve-3d relative flex items-center justify-center"
          >
            {/* Khung neo 11 thẻ bài Full-Height tỉ lệ 1:1.70 (Không cắt chân tranh) */}
            <div className="preserve-3d relative w-[154px] h-[262px] xl:w-[162px] xl:h-[275px]">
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
                    onPointerMove={(e) => {
                      if (e.pointerType === "touch") return;
                      const eng = engineRef.current;
                      eng.hoveredCardIdx = idx;
                      const r = e.currentTarget.getBoundingClientRect();
                      eng.cardLocalX = Math.max(
                        -0.5,
                        Math.min(0.5, (e.clientX - r.left) / Math.max(1, r.width) - 0.5)
                      );
                      eng.cardLocalY = Math.max(
                        -0.5,
                        Math.min(0.5, (e.clientY - r.top) / Math.max(1, r.height) - 0.5)
                      );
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
                        eng.touchOpenedFan = true;
                        triggerYAxisSpinAndFan();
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

                        <div
                          ref={(el) => {
                            cardRefs.current[idx].dimOverlay = el;
                          }}
                          className="pointer-events-none absolute inset-0 bg-black opacity-0"
                        />
                        <div
                          ref={(el) => {
                            cardRefs.current[idx].glare = el;
                          }}
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 mix-blend-screen"
                        />

                        <div
                          className="card-sheen-sweep pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-[#FFE9A6]/28 to-transparent"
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

                    {/* LỚP 2: HÀO QUANG & ĐẠO CỤ 3D (.webp) */}
                    <div
                      ref={(el) => {
                        cardRefs.current[idx].aura = el;
                      }}
                      className="backface-hidden pointer-events-none absolute inset-0 flex items-center justify-center opacity-0"
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <div
                        className="w-36 h-36 rounded-full border-[1.5px] border-dashed"
                        style={{
                          borderColor: hero.accent,
                          boxShadow: `0 0 28px ${hero.accent}55`,
                        }}
                      />
                    </div>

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
                          className="w-full h-full object-cover object-center drop-shadow-[0_12px_16px_rgba(0,0,0,0.65)]"
                        />
                      </div>
                    )}

                    {/* LỚP 3: NHÂN VẬT TÁCH NỀN 3D POP-OUT (.webp) */}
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

                    {/* LỚP 4: HẠT HIỆU ỨNG TIỀN CẢNH & BẢNG TÊN NỔI 3D */}
                    <div
                      ref={(el) => {
                        cardRefs.current[idx].fx = el;
                      }}
                      className="backface-hidden pointer-events-none absolute inset-0 overflow-visible opacity-0 transition-opacity duration-300"
                    >
                      {hero.fx === "petals" ? (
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
      </div>

      {/* =====================================================================
          LỚP Z-30 (TRÁI): CRYSTAL LIQUID GLASS — BIÊN NIÊN SỬ VIỆT (11 MỐC)
          ===================================================================== */}
      <aside
        className={`${
          mobileTab === "left"
            ? "flex inset-x-4 top-12 bottom-20"
            : "hidden lg:flex left-4 xl:left-5 top-3.5 bottom-3.5 w-[312px] xl:w-[348px]"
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
                  className={`relative w-full text-left pl-5 pr-2 py-1 xl:py-1.5 rounded-xl transition flex items-center justify-between gap-1.5 cursor-pointer text-[11.5px] leading-snug ${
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
              className="hover:underline truncate max-w-[165px]"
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
            : "hidden lg:flex right-4 xl:right-5 top-3.5 bottom-3.5 w-[300px] xl:w-[330px]"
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
            {isFanOpenUI
              ? `${activeNumLabel} / ${totalNumLabel} • LƯỚT CHUỘT TRÊN QUẠT ĐỂ RẼ THẺ • LĂN CHUỘT HOẶC BẤM ĐỂ CHỌN`
              : `${activeNumLabel} / ${totalNumLabel} • RÊ CHUỘT VÀO CỤM THẺ ĐỂ XOAY NHẸ & XÒE BÀI TỪ TÂM`}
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
