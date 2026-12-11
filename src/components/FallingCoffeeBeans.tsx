"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type BeanType = "roasted" | "gold";

interface BeanParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  angularVelocity: number;
  scaleX: number;
  scaleY: number;
  size: number;
  radius: number;
  type: BeanType;
  bounceCount: number;
  settled: boolean;
  countedInPile: boolean;
  restingY: number;
  layer: 0 | 1 | 2; // 0: background, 1: midground, 2: foreground
  tumblePhase: number;
  tumbleSpeed: number;
  windPhase: number;
  spriteIndex: number;
  lastHoverBounceAt: number;
}

const TOTAL_BURST_BEANS = 110;
const SPAWN_DURATION_MS = 3500;
const NAVBAR_SPAWN_Y = 72;
const SPRITE_VARIANTS = 8;

/* Build 8 pre-rotated & scale-varied high-DPI offscreen canvas sprites for a photographic bean */
function createSpriteVariants(
  img: HTMLImageElement,
  isGold: boolean,
  dpr: number
): HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = [];
  const baseCanvasSize = 128;
  const pxSize = Math.round(baseCanvasSize * dpr);

  for (let i = 0; i < SPRITE_VARIANTS; i++) {
    const off = document.createElement("canvas");
    off.width = pxSize;
    off.height = pxSize;
    const ctx = off.getContext("2d")!;
    ctx.scale(dpr, dpr);

    const rot = (i / SPRITE_VARIANTS) * Math.PI * 2;
    const scaleVar = 0.88 + (i % 3) * 0.06;
    const drawDim = 98 * scaleVar;

    ctx.save();
    ctx.translate(baseCanvasSize / 2, baseCanvasSize / 2);
    ctx.rotate(rot);

    ctx.shadowColor = isGold
      ? "rgba(212, 175, 55, 0.45)"
      : "rgba(0, 0, 0, 0.68)";
    ctx.shadowBlur = isGold ? 11 : 7;
    ctx.shadowOffsetY = 2;

    if (i === 0) {
      ctx.filter = "blur(0.5px)";
    }

    ctx.drawImage(img, -drawDim / 2, -drawDim / 2, drawDim, drawDim);
    ctx.restore();

    sprites.push(off);
  }

  return sprites;
}

function loadBeanImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function FallingCoffeeBeans() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const triggerEl = document.getElementById("final-section-wrapper");
    if (!canvas || !triggerEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    let roastedImg: HTMLImageElement | null = null;
    let goldImg: HTMLImageElement | null = null;
    let roastedSprites: HTMLCanvasElement[] = [];
    let goldSprites: HTMLCanvasElement[] = [];
    let assetsReady = false;

    let rafId: number | null = null;
    let isRunning = false;
    let pendingStart = false;
    let burstStartTime = 0;
    let lastFrameTime = 0;
    let spawnedCount = 0;
    let beans: BeanParticle[] = [];

    const getBinWidth = (w: number) => Math.max(24, Math.round(w / 40));
    let binWidth = getBinWidth(width);
    let pileHeight = new Float32Array(Math.ceil(width / binWidth) + 2);

    const rebuildSprites = () => {
      if (roastedImg) roastedSprites = createSpriteVariants(roastedImg, false, dpr);
      if (goldImg) goldSprites = createSpriteVariants(goldImg, true, dpr);
    };

    const syncCanvasSize = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextDpr !== dpr) {
        dpr = nextDpr;
        rebuildSprites();
      }
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      binWidth = getBinWidth(width);
      const neededBins = Math.ceil(width / binWidth) + 2;
      if (pileHeight.length !== neededBins) {
        const nextPile = new Float32Array(neededBins);
        nextPile.set(pileHeight.subarray(0, Math.min(pileHeight.length, neededBins)));
        pileHeight = nextPile;
      }
    };

    syncCanvasSize();

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
      if (!isRunning && beans.length > 0 && assetsReady) {
        drawAllBeans();
      }
    });
    resizeObserver.observe(document.documentElement);

    const spawnOneBean = (index: number): BeanParticle => {
      const layer = (index % 3) as 0 | 1 | 2;
      const type: BeanType = Math.random() < 0.25 ? "gold" : "roasted";
      // Larger, sculptural coffee beans across 3 depth layers
      const size =
        layer === 0
          ? 38 + Math.random() * 8
          : layer === 1
            ? 50 + Math.random() * 10
            : 64 + Math.random() * 12;

      // Gentle initial fall velocity for smooth slow-motion feel
      const vy =
        layer === 0
          ? 0.9 + Math.random() * 0.7
          : layer === 1
            ? 1.3 + Math.random() * 0.9
            : 1.7 + Math.random() * 1.1;

      return {
        x: width * (0.05 + Math.random() * 0.9),
        y: NAVBAR_SPAWN_Y + Math.random() * 8,
        vx: (Math.random() - 0.5) * 1.4,
        vy,
        angle: Math.random() * Math.PI * 2,
        angularVelocity: (Math.random() - 0.5) * 0.05,
        scaleX: 1,
        scaleY: 1,
        size,
        radius: size * 0.34,
        type,
        bounceCount: 0,
        settled: false,
        countedInPile: false,
        restingY: 0,
        layer,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.032 + Math.random() * 0.04,
        windPhase: Math.random() * Math.PI * 2,
        spriteIndex: Math.floor(Math.random() * SPRITE_VARIANTS),
        lastHoverBounceAt: 0,
      };
    };

    function drawAllBeans() {
      if (!ctx || !assetsReady) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < beans.length; i++) {
        const b = beans[i];
        const list = b.type === "gold" ? goldSprites : roastedSprites;
        const sprite = list[b.spriteIndex];
        if (!sprite) continue;

        ctx.save();
        ctx.globalAlpha = b.layer === 0 ? 0.82 : b.layer === 1 ? 0.94 : 1;
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        ctx.scale(b.scaleX, b.scaleY);
        ctx.drawImage(sprite, -b.size / 2, -b.size / 2, b.size, b.size);
        ctx.restore();
      }
    }

    const stepPhysics = (now: number) => {
      if (!isRunning || !assetsReady) return;

      // Delta-time normalization for locked smoothness across 60Hz/120Hz/144Hz displays
      const rawDt = lastFrameTime ? (now - lastFrameTime) / 1000 : 1 / 60;
      lastFrameTime = now;
      const dtScale = Math.min(2.2, Math.max(0.25, rawDt * 60));

      const elapsed = now - burstStartTime;
      const timeSec = now * 0.001;

      if (elapsed <= SPAWN_DURATION_MS && spawnedCount < TOTAL_BURST_BEANS) {
        const targetSpawned = Math.min(
          TOTAL_BURST_BEANS,
          Math.floor((elapsed / SPAWN_DURATION_MS) * TOTAL_BURST_BEANS) + 4
        );
        while (spawnedCount < targetSpawned) {
          beans.push(spawnOneBean(spawnedCount));
          spawnedCount += 1;
        }
      }

      const floorY = height - 16;
      let anyMoving =
        spawnedCount < TOTAL_BURST_BEANS && elapsed <= SPAWN_DURATION_MS;

      for (let i = 0; i < beans.length; i++) {
        const b = beans[i];
        if (b.settled) continue;

        anyMoving = true;

        // Smooth velvet gravity & soft terminal velocity
        b.vy = Math.min(8.2, b.vy + 0.16 * dtScale);
        b.vx =
          b.vx * Math.pow(0.992, dtScale) +
          Math.sin(timeSec * 1.6 + b.windPhase) * 0.012 * dtScale;
        b.x += (b.vx + Math.sin(timeSec + b.windPhase) * 0.28) * dtScale;
        b.y += b.vy * dtScale;
        b.angle += b.angularVelocity * dtScale;
        b.tumblePhase += b.tumbleSpeed * dtScale;
        b.scaleX = 0.28 + Math.abs(Math.cos(b.tumblePhase)) * 0.72;

        if (b.x < b.radius) {
          b.x = b.radius;
          b.vx = Math.abs(b.vx) * 0.55;
        } else if (b.x > width - b.radius) {
          b.x = width - b.radius;
          b.vx = -Math.abs(b.vx) * 0.55;
        }

        const bin = Math.min(
          pileHeight.length - 1,
          Math.max(0, Math.floor(b.x / binWidth))
        );
        const surfaceY = b.countedInPile
          ? b.restingY
          : floorY - pileHeight[bin] - b.radius * 0.52;

        if (b.y >= surfaceY) {
          b.y = surfaceY;

          if (b.bounceCount < 2 && Math.abs(b.vy) >= 0.85) {
            b.vy = -b.vy * 0.34;
            b.vx = b.vx * 0.68 + (Math.random() - 0.5) * 1.4;
            b.angularVelocity *= 0.75;
            b.bounceCount += 1;
          } else if (Math.abs(b.vy) < 0.85 || b.bounceCount >= 2) {
            b.vy = 0;
            b.vx = 0;
            b.angularVelocity = 0;
            b.scaleX = 0.88 + (b.spriteIndex % 3) * 0.05;
            b.settled = true;

            if (!b.countedInPile) {
              b.countedInPile = true;
              b.restingY = surfaceY;
              const addH = b.radius * 0.52;
              pileHeight[bin] = Math.min(height * 0.26, pileHeight[bin] + addH);
              if (bin > 0) {
                pileHeight[bin - 1] = Math.min(
                  height * 0.26,
                  pileHeight[bin - 1] + addH * 0.48
                );
              }
              if (bin < pileHeight.length - 1) {
                pileHeight[bin + 1] = Math.min(
                  height * 0.26,
                  pileHeight[bin + 1] + addH * 0.48
                );
              }
            }
          }
        }
      }

      drawAllBeans();

      if (!anyMoving && spawnedCount >= TOTAL_BURST_BEANS) {
        isRunning = false;
        rafId = null;
        lastFrameTime = 0;
        return;
      }

      rafId = window.requestAnimationFrame(stepPhysics);
    };

    const ensureLoopRunning = () => {
      if (!isRunning && assetsReady) {
        isRunning = true;
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(stepPhysics);
      }
    };

    const startBurst = () => {
      if (!assetsReady) {
        pendingStart = true;
        return;
      }
      beans = [];
      spawnedCount = 0;
      pileHeight.fill(0);
      burstStartTime = performance.now();
      gsap.to(canvas, { opacity: 1, duration: 0.4, ease: "power2.out", overwrite: true });
      ensureLoopRunning();
    };

    const resetAndHide = () => {
      pendingStart = false;
      gsap.to(canvas, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        overwrite: true,
        onComplete: () => {
          isRunning = false;
          lastFrameTime = 0;
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
          beans = [];
          spawnedCount = 0;
          pileHeight.fill(0);
          ctx.clearRect(0, 0, width, height);
        },
      });
    };

    Promise.all([
      loadBeanImage("/images/bean-roasted.png"),
      loadBeanImage("/images/bean-gold.png"),
    ]).then(([rImg, gImg]) => {
      if (cancelled || !rImg || !gImg) return;
      roastedImg = rImg;
      goldImg = gImg;
      rebuildSprites();
      assetsReady = true;
      if (pendingStart) {
        pendingStart = false;
        startBurst();
      }
    });

    // Cursor Hover Bounce: subtle in-place hop where the bean sits (never flies away)
    const onMouseMove = (e: MouseEvent) => {
      if (beans.length === 0 || !assetsReady) return;
      const now = performance.now();
      const mx = e.clientX;
      const my = e.clientY;

      let disturbed = false;
      for (let i = 0; i < beans.length; i++) {
        const b = beans[i];
        const hoverRadius = b.size * 0.65 + 24;
        const dx = b.x - mx;
        const dy = b.y - my;
        const distSq = dx * dx + dy * dy;

        if (distSq < hoverRadius * hoverRadius && now - b.lastHoverBounceAt > 240) {
          // Small grounded hop in-place (~10-18px) without horizontal scatter
          b.vy = -(1.75 + Math.random() * 0.85);
          b.vx = (Math.random() - 0.5) * 0.25;
          b.angularVelocity = (Math.random() - 0.5) * 0.05;
          b.tumbleSpeed = 0.025;
          b.lastHoverBounceAt = now;

          if (b.settled) {
            b.settled = false;
            b.bounceCount = 2; // Land cleanly back onto its resting spot
          }

          disturbed = true;
        }
      }

      if (disturbed && spawnedCount > 0) {
        ensureLoopRunning();
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: "top 88%",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      onEnter: () => startBurst(),
      onEnterBack: () => startBurst(),
      onLeaveBack: () => resetAndHide(),
    });

    return () => {
      cancelled = true;
      isRunning = false;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      st.kill();
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      roastedSprites = [];
      goldSprites = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-30 pointer-events-none opacity-0"
    />
  );
}
