"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MAX_STATIC_FRAMES = 150;
const EXTRACT_FRAME_COUNT = 120;

type FrameSource = HTMLImageElement | ImageBitmap;

function padFrame(n: number) {
  return String(n).padStart(4, "0");
}

function getSourceDimensions(src: FrameSource) {
  if (src instanceof HTMLImageElement) {
    return { w: src.naturalWidth || 1280, h: src.naturalHeight || 720 };
  }
  return { w: src.width || 1280, h: src.height || 720 };
}

function drawBlendedFrame(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  frameA: FrameSource,
  frameB: FrameSource | null,
  blendAlpha: number
) {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const rect = canvas.getBoundingClientRect();
  const targetW = Math.max(1, Math.round(rect.width * dpr));
  const targetH = Math.max(1, Math.round(rect.height * dpr));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, targetW, targetH);

  const { w: srcW, h: srcH } = getSourceDimensions(frameA);
  const imgRatio = srcW / Math.max(1, srcH);
  const canvasRatio = targetW / Math.max(1, targetH);

  let drawW = targetW;
  let drawH = targetH;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawW = targetH * imgRatio;
    offsetX = (targetW - drawW) / 2;
  } else {
    drawH = targetW / imgRatio;
    offsetY = (targetH - drawH) / 2;
  }

  ctx.drawImage(frameA, offsetX, offsetY, drawW, drawH);

  // Sub-frame optical cross-dissolve for ultra-fluid motion between discrete frames
  if (frameB && frameB !== frameA && blendAlpha > 0.02) {
    ctx.globalAlpha = blendAlpha;
    ctx.drawImage(frameB, offsetX, offsetY, drawW, drawH);
    ctx.globalAlpha = 1;
  }
}

export function HeroPourVideo({
  progressBarRef,
}: {
  progressBarRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const [mode, setMode] = useState<"detecting" | "canvas" | "video">("detecting");
  const [canvasReady, setCanvasReady] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<string>("16 / 9");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const framesRef = useRef<FrameSource[]>([]);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);

  useEffect(() => {
    let cancelled = false;

    async function probeMode() {
      try {
        const res = await fetch("/frames/pour-0001.webp", { method: "HEAD" });
        if (cancelled) return;
        setMode(res.ok ? "canvas" : "video");
      } catch {
        if (!cancelled) setMode("video");
      }
    }

    probeMode();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (mode === "detecting") return;

    let cancelled = false;
    let lastDrawnFloat = -1;
    let duration = 0;
    let extractorVideo: HTMLVideoElement | null = null;

    const trigger = document.getElementById("hero-pin-wrapper");
    const st = ScrollTrigger.create({
      trigger: trigger || document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        targetProgressRef.current = self.progress;
      },
    });

    const onResize = () => {
      lastDrawnFloat = -1;
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Mode 1: Static /frames/pour-XXXX.webp sequence
    if (mode === "canvas") {
      const loadStaticFrames = async () => {
        const loaded: HTMLImageElement[] = [];
        for (let i = 1; i <= MAX_STATIC_FRAMES; i++) {
          if (cancelled) return;
          const ok = await new Promise<boolean>((resolve) => {
            const img = new Image();
            img.onload = () => {
              loaded.push(img);
              if (i === 1) {
                if (img.naturalWidth && img.naturalHeight) {
                  setAspectRatio(`${img.naturalWidth} / ${img.naturalHeight}`);
                }
                if (canvasRef.current) {
                  const ctx = canvasRef.current.getContext("2d");
                  if (ctx) drawBlendedFrame(canvasRef.current, ctx, img, null, 0);
                }
                setCanvasReady(true);
              }
              resolve(true);
            };
            img.onerror = () => resolve(false);
            img.src = `/frames/pour-${padFrame(i)}.webp`;
          });
          if (!ok) break;
        }
        if (!cancelled) {
          framesRef.current = loaded;
        }
      };
      loadStaticFrames();
    }

    // Mode 2: Live <video> immediate display + 120-frame ImageBitmap cache extraction
    const video = videoRef.current;
    const handleLiveMeta = () => {
      if (!video) return;
      duration = video.duration || 0;
      if (video.videoWidth && video.videoHeight) {
        setAspectRatio(`${video.videoWidth} / ${video.videoHeight}`);
      }
      video.pause();
      if (duration > 0.05) {
        video.currentTime = 0.01;
      }
    };

    if (mode === "video" && video) {
      if (video.readyState >= 1) {
        handleLiveMeta();
      } else {
        video.addEventListener("loadedmetadata", handleLiveMeta);
      }

      const extractVideoFrames = async () => {
        const ev = document.createElement("video");
        extractorVideo = ev;
        ev.src = "/videos/coffee-pour-hero.mp4";
        ev.muted = true;
        ev.playsInline = true;
        ev.preload = "auto";

        await new Promise<void>((resolve) => {
          if (ev.readyState >= 1) {
            resolve();
          } else {
            ev.addEventListener("loadedmetadata", () => resolve(), { once: true });
            ev.addEventListener("error", () => resolve(), { once: true });
          }
        });

        const totalDur = ev.duration || 0;
        if (cancelled || totalDur <= 0.1 || !ev.videoWidth) return;

        const targetW = Math.min(820, ev.videoWidth);
        const targetH = Math.round((targetW / ev.videoWidth) * ev.videoHeight);
        const extracted: ImageBitmap[] = [];

        for (let i = 0; i < EXTRACT_FRAME_COUNT; i++) {
          if (cancelled) break;
          const time = Math.min(
            totalDur - 0.03,
            Math.max(0.01, (i / (EXTRACT_FRAME_COUNT - 1)) * (totalDur - 0.03))
          );

          await new Promise<void>((resolve) => {
            let done = false;
            const finish = () => {
              if (done) return;
              done = true;
              resolve();
            };
            const timer = window.setTimeout(finish, 140);
            ev.addEventListener(
              "seeked",
              () => {
                window.clearTimeout(timer);
                finish();
              },
              { once: true }
            );
            ev.currentTime = time;
          });

          if (cancelled) break;
          try {
            const bitmap = await createImageBitmap(ev, {
              resizeWidth: targetW,
              resizeHeight: targetH,
              resizeQuality: "medium",
            });
            extracted.push(bitmap);
          } catch {
            break;
          }
        }

        if (!cancelled && extracted.length >= 24) {
          framesRef.current = extracted;
          lastDrawnFloat = -1;
          setCanvasReady(true);
        } else {
          extracted.forEach((b) => b.close());
        }

        ev.src = "";
        ev.load();
      };

      extractVideoFrames();
    }

    const tick = () => {
      // Silky exponential damping
      smoothProgressRef.current +=
        (targetProgressRef.current - smoothProgressRef.current) * 0.14;
      const p = smoothProgressRef.current;

      if (progressBarRef?.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.04, p)})`;
      }

      const frames = framesRef.current;
      const canvas = canvasRef.current;

      // Primary path: Sub-frame blended 60/120fps <canvas> draw
      if (canvas && frames.length > 0) {
        const exactFloat = clampIndex(p * (frames.length - 1), frames.length - 1);
        if (Math.abs(exactFloat - lastDrawnFloat) > 0.012) {
          const idxA = Math.floor(exactFloat);
          const idxB = Math.min(frames.length - 1, idxA + 1);
          const alpha = exactFloat - idxA;
          const ctx = canvas.getContext("2d");
          if (ctx && frames[idxA]) {
            drawBlendedFrame(canvas, ctx, frames[idxA], frames[idxB] ?? null, alpha);
            lastDrawnFloat = exactFloat;
          }
        }
        return;
      }

      // Initial fallback while background ImageBitmap extraction runs
      if (mode === "video" && video && duration > 0.05) {
        const targetTime = Math.min(
          duration - 0.04,
          Math.max(0.01, p * (duration - 0.04))
        );
        if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.015) {
          video.currentTime = targetTime;
        }
      }
    };

    gsap.ticker.add(tick);

    return () => {
      cancelled = true;
      st.kill();
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
      if (video) {
        video.removeEventListener("loadedmetadata", handleLiveMeta);
      }
      if (extractorVideo) {
        extractorVideo.src = "";
        extractorVideo.load();
      }
      framesRef.current.forEach((frame) => {
        if ("close" in frame && typeof frame.close === "function") {
          frame.close();
        }
      });
      framesRef.current = [];
    };
  }, [mode, progressBarRef]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Subtle Ambient Warm Champagne-Gold Backlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,transparent_68%)]"
      />

      {/* Tight Aspect-Matched Media Frame */}
      <div
        style={{
          aspectRatio,
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 78% at 50% 50%, #000000 46%, rgba(0,0,0,0.72) 68%, transparent 96%)",
          maskImage:
            "radial-gradient(ellipse 78% 78% at 50% 50%, #000000 46%, rgba(0,0,0,0.72) 68%, transparent 96%)",
        }}
        className="relative w-full max-h-full overflow-hidden mix-blend-lighten"
      >
        {mode !== "canvas" && (
          <video
            ref={videoRef}
            src="/videos/coffee-pour-hero.mp4"
            muted
            playsInline
            preload="auto"
            aria-label="Scroll-scrubbed Starbucks Reserve coffee pour"
            className={`w-full h-full object-cover scale-[1.14] pointer-events-none select-none brightness-[0.9] contrast-[1.22] saturate-[1.06] transition-opacity duration-300 ${
              canvasReady ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        <canvas
          ref={canvasRef}
          aria-label="Scroll-scrubbed Starbucks Reserve coffee pour"
          className={`absolute inset-0 w-full h-full block scale-[1.14] brightness-[0.9] contrast-[1.22] saturate-[1.06] transition-opacity duration-300 ${
            canvasReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Directional #080808 Edge Feathering Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#080808] via-[#080808]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#080808] via-[#080808]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#080808] via-[#080808]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-28 h-24 bg-[radial-gradient(circle_at_100%_100%,#080808_28%,transparent_75%)]"
        />
      </div>
    </div>
  );
}

function clampIndex(value: number, max: number) {
  return Math.min(max, Math.max(0, value));
}
