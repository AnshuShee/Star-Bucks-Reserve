"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { GoldEmblem } from "@/components/GoldEmblem";
import { useTastingBag } from "@/context/TastingBagContext";

const RING_RADIUS = 72;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const EMBERS = [
  { left: "18%", delay: "0s", duration: "3.4s", size: 3 },
  { left: "29%", delay: "0.6s", duration: "4.1s", size: 2 },
  { left: "42%", delay: "0.3s", duration: "3.1s", size: 3.5 },
  { left: "56%", delay: "0.9s", duration: "3.8s", size: 2.5 },
  { left: "68%", delay: "0.2s", duration: "3.3s", size: 3 },
  { left: "79%", delay: "0.7s", duration: "4.0s", size: 2 },
  { left: "34%", delay: "1.1s", duration: "3.6s", size: 2 },
  { left: "63%", delay: "1.3s", duration: "3.5s", size: 2.5 },
];

export function LuxuryPreloader() {
  const [percent, setPercent] = useState(0);
  const [unmounted, setUnmounted] = useState(false);
  const { markPreloaderDone } = useTastingBag();

  const containerRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerStageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setUnmounted(true);
        },
      });

      // Shimmer sweep across emblem
      if (shimmerRef.current) {
        gsap.fromTo(
          shimmerRef.current,
          { x: "-130%" },
          {
            x: "160%",
            duration: 1.5,
            ease: "power2.inOut",
            repeat: 1,
            repeatDelay: 0.25,
          }
        );
      }

      // Progress 0 -> 100% synced with SVG circular ring (~2.2s)
      tl.to(progress, {
        value: 100,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => {
          const current = Math.round(progress.value);
          setPercent(current);
          if (ringRef.current) {
            const offset =
              RING_CIRCUMFERENCE - (progress.value / 100) * RING_CIRCUMFERENCE;
            ringRef.current.style.strokeDashoffset = `${offset}`;
          }
        },
      });

      // Fade out counter & gently scale emblem
      tl.to(
        counterRef.current,
        {
          opacity: 0,
          y: -8,
          duration: 0.35,
          ease: "power2.out",
        },
        "+=0.08"
      );

      tl.to(
        centerStageRef.current,
        {
          scale: 1.08,
          opacity: 0,
          duration: 0.45,
          ease: "power3.inOut",
          onStart: () => {
            markPreloaderDone();
          },
        },
        "-=0.15"
      );

      // Split-curtain GSAP reveal
      tl.to(
        topCurtainRef.current,
        {
          yPercent: -100,
          duration: 0.95,
          ease: "power4.inOut",
        },
        "-=0.2"
      );

      tl.to(
        bottomCurtainRef.current,
        {
          yPercent: 100,
          duration: 0.95,
          ease: "power4.inOut",
        },
        "<"
      );
    }, containerRef);

    return () => ctx.revert();
  }, [markPreloaderDone]);

  if (unmounted) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-auto overflow-hidden"
    >
      {/* Top Split Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 inset-x-0 h-1/2 bg-[#080808] border-b border-[#D4AF37]/15"
      />

      {/* Bottom Split Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 inset-x-0 h-1/2 bg-[#080808] border-t border-[#D4AF37]/15"
      />

      {/* Rising Micro-Gold Embers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {EMBERS.map((ember, idx) => (
          <span
            key={idx}
            className="absolute bottom-0 rounded-full bg-[#FCF6BA] opacity-0 animate-ember-rise"
            style={{
              left: ember.left,
              width: ember.size,
              height: ember.size,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
              boxShadow: "0 0 8px rgba(212, 175, 55, 0.8)",
            }}
          />
        ))}
      </div>

      {/* Centerpiece Ring + Emblem + Counter */}
      <div
        ref={centerStageRef}
        className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6"
      >
        {/* Ambient Radial Gold Glow */}
        <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-gold-radial blur-2xl opacity-75" />

        <div className="relative flex items-center justify-center w-44 h-44 mb-7">
          {/* Animated SVG Golden Ring */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 160 160"
          >
            <circle
              cx="80"
              cy="80"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(212, 175, 55, 0.14)"
              strokeWidth="1.25"
            />
            <circle
              ref={ringRef}
              cx="80"
              cy="80"
              r={RING_RADIUS}
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>

          {/* Gold-Foil Emblem + Liquid Gold Shimmer Sweep */}
          <div className="relative rounded-full overflow-hidden">
            <GoldEmblem size={108} glow />
            <div
              ref={shimmerRef}
              className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-[#FCF6BA]/55 to-transparent skew-x-[-20deg]"
            />
          </div>
        </div>

        {/* Counter & Edition Label */}
        <div ref={counterRef} className="text-center">
          <div className="font-serif text-4xl sm:text-5xl text-gold-foil tracking-[0.12em] tabular-nums mb-2">
            {String(percent).padStart(2, "0")}%
          </div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#9E9A93]">
            Starbucks Reserve • Noir &amp; Gold
          </p>
        </div>
      </div>
    </div>
  );
}
