"use client";

import React, { useEffect, useRef } from "react";

interface GoldenMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  age: number;
  maxAge: number;
}

const DRAGON_IMG_SRC = "/images/ly-tran-dragon-lineart.png";

/**
 * Tạo bản sao canvas đã nhuộm màu nét vẽ (giữ nguyên độ trong suốt alpha của từng nét)
 * giúp tự động tối ưu sắc độ cho Light mode (vàng đồng cổ) và Dark mode (nhũ vàng sáng dịu).
 */
function buildTintedDragonCanvas(
  img: HTMLImageElement,
  tintColor: string
): HTMLCanvasElement {
  const off = document.createElement("canvas");
  off.width = img.naturalWidth;
  off.height = img.naturalHeight;
  const octx = off.getContext("2d");
  if (!octx) return off;

  octx.drawImage(img, 0, 0);
  octx.globalCompositeOperation = "source-in";
  octx.fillStyle = tintColor;
  octx.fillRect(0, 0, off.width, off.height);
  octx.globalCompositeOperation = "source-over";
  return off;
}

export function LyTranDragonBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isDark = document.documentElement.classList.contains("dark");

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Tải ảnh nét vẽ Rồng thời Lý–Trần nền trong suốt
    let lightDragon: HTMLCanvasElement | null = null;
    let darkDragon: HTMLCanvasElement | null = null;
    let imgReady = false;
    let imgAspect = 1293 / 553;

    const img = new Image();
    img.decoding = "async";
    img.src = DRAGON_IMG_SRC;
    img.onload = () => {
      imgAspect = img.naturalWidth / img.naturalHeight;
      // Light mode: vàng đồng cổ (#9A6E22) rõ nét trên nền trắng/kem lẫn banner xanh đậm
      lightDragon = buildTintedDragonCanvas(img, "#9A6E22");
      // Dark mode: nhũ vàng hoàng cung (#E6BE68) dịu sáng trên nền xanh đêm
      darkDragon = buildTintedDragonCanvas(img, "#E6BE68");
      imgReady = true;
    };

    const getDragonSize = () => {
      const targetW =
        width < 640
          ? Math.min(390, width * 0.92)
          : width < 1024
            ? Math.min(580, width * 0.68)
            : Math.max(600, Math.min(820, width * 0.54));
      return {
        w: targetW,
        h: targetW / imgAspect,
      };
    };

    // Trạng thái bay lượn toàn trang: khởi đầu ngay giữa khung nhìn để thấy trọn vẹn con rồng
    let dir = 1; // 1: bay từ trái sang phải, -1: bay từ phải sang trái
    let posX = width * 0.36;
    let baseBandY = height * 0.48;
    let prevY = baseBandY;
    let passCount = 0;

    // Parallax nhẹ khi người dùng cuộn trang
    let lastScrollY = window.scrollY;
    let scrollOffsetY = 0;
    const onScroll = () => {
      const curr = window.scrollY;
      const delta = curr - lastScrollY;
      lastScrollY = curr;
      scrollOffsetY = Math.max(-55, Math.min(55, scrollOffsetY - delta * 0.09));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);

    // Các đốm bụi vàng mờ thoảng bay theo đuôi rồng tăng cảm giác chuyển động nhẹ nhàng
    const motes: GoldenMote[] = [];
    let moteTimer = 0;

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    const SLICES = 68;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);

      if (document.hidden || !imgReady) {
        lastTs = now;
        return;
      }

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      elapsed += dt;

      const { w: dragonW, h: dragonH } = getDragonSize();
      const sprite = isDark ? darkDragon : lightDragon;
      if (!sprite) return;

      // 1. Tính quỹ đạo bay lượn êm ái xuyên suốt toàn bộ giao diện
      const speedX = (width < 640 ? 44 : 58) * dir;
      posX += speedX * dt;

      const marginOff = dragonW * 0.58;
      if (dir === 1 && posX > width + marginOff) {
        dir = -1;
        passCount++;
        // Luân phiên độ cao lượn trên / giữa / dưới trang một cách tự nhiên
        const bands = [0.32, 0.56, 0.42, 0.66];
        baseBandY = height * bands[passCount % bands.length];
        posX = width + marginOff - 2;
      } else if (dir === -1 && posX < -marginOff) {
        dir = 1;
        passCount++;
        const bands = [0.36, 0.6, 0.46, 0.3];
        baseBandY = height * bands[passCount % bands.length];
        posX = -marginOff + 2;
      }

      // Quỹ đạo lượn lên xuống hình sin mềm mại
      const glideArcY =
        Math.sin(elapsed * 0.52) * Math.min(115, height * 0.16) +
        Math.cos(elapsed * 0.29) * Math.min(48, height * 0.07);
      const posY = Math.max(
        dragonH * 0.32,
        Math.min(height - dragonH * 0.3, baseBandY + glideArcY + scrollOffsetY)
      );

      // Hồi dần độ lệch parallax sau khi dừng cuộn
      scrollOffsetY *= Math.pow(0.18, dt);

      const vy = dt > 0.0001 ? (posY - prevY) / dt : 0;
      prevY = posY;

      // Độ nghiêng nhẹ của thân rồng theo chiều bay lên / lượn xuống
      const rawPitch = Math.atan2(vy, Math.abs(speedX)) * 0.42;
      const pitch = Math.max(-0.22, Math.min(0.22, rawPitch));

      // 2. Sinh các hạt bụi vàng rất nhỏ trôi nhẹ theo luồng gió của rồng
      moteTimer += dt;
      if (moteTimer > 0.38 && motes.length < 18) {
        moteTimer = 0;
        const tailOffsetX = -dir * dragonW * (0.15 + Math.random() * 0.32);
        motes.push({
          x: posX + tailOffsetX,
          y: posY + (Math.random() - 0.5) * dragonH * 0.42,
          vx: -dir * (10 + Math.random() * 14),
          vy: -4 + (Math.random() - 0.5) * 9,
          r: 1.1 + Math.random() * 1.4,
          age: 0,
          maxAge: 2.8 + Math.random() * 2.2,
        });
      }

      // 3. Vẽ khung hình
      ctx.clearRect(0, 0, width, height);

      // Vẽ bụi vàng mảnh
      const moteColor = isDark
        ? "rgba(230, 190, 104, 0.28)"
        : "rgba(168, 122, 36, 0.24)";
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.age += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.age >= m.maxAge) {
          motes.splice(i, 1);
          continue;
        }
        const a = Math.sin((m.age / m.maxAge) * Math.PI);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = moteColor;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 4. Vẽ Rồng thời Lý–Trần với kỹ thuật uốn sóng lụa theo lát cắt dọc (Living Wave Deformation)
      // Độ mờ tinh tế + nhịp thở nhẹ, giữ nguyên 100% độ dễ đọc của chữ & thẻ phía dưới
      const baseOpacity = isDark ? 0.22 : 0.24;
      const breathOpacity = baseOpacity + Math.sin(elapsed * 0.95) * 0.025;

      // Mờ dần mượt mà khi tiến vào / rời khỏi mép màn hình
      const edgeDist = Math.min(posX + marginOff, width + marginOff - posX);
      const edgeFade = Math.max(0, Math.min(1, edgeDist / (dragonW * 0.28)));

      ctx.save();
      ctx.globalAlpha = breathOpacity * edgeFade;
      ctx.translate(posX, posY);
      ctx.scale(dir, 1);
      ctx.rotate(pitch);

      const srcW = sprite.width;
      const srcH = sprite.height;
      const sliceSrcW = srcW / SLICES;
      const sliceDstW = dragonW / SLICES;
      const waveAmp = dragonH * 0.055; // Biên độ uốn lượn mềm mại như rồng bay trong mây

      for (let i = 0; i < SLICES; i++) {
        // u = 0 ở chóp đuôi (trái), u = 1 ở đầu rồng (phải)
        const u = (i + 0.5) / SLICES;
        // Đầu rồng giữ thế uy nghi, thân & đuôi uốn sóng mềm mại dần về phía sau
        const flexibility = 0.16 + Math.pow(1 - u, 1.15) * 0.94;
        const phase = elapsed * 2.4 - (1 - u) * 5.2;
        const offsetY = Math.sin(phase) * waveAmp * flexibility;
        const offsetX = Math.cos(phase) * 2.2 * flexibility;

        const sx = i * sliceSrcW;
        // Chồng mép 1px để triệt tiêu hoàn toàn đường kẻ giữa các lát cắt
        const sw = i === SLICES - 1 ? srcW - sx : sliceSrcW + 1.2;
        const dx = -dragonW * 0.5 + i * sliceDstW + offsetX;
        const dw = i === SLICES - 1 ? sliceDstW : sliceDstW + 1.1;
        const dy = -dragonH * 0.5 + offsetY;

        ctx.drawImage(sprite, sx, 0, sw, srcH, dx, dy, dw, dragonH);
      }

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none select-none"
    />
  );
}
