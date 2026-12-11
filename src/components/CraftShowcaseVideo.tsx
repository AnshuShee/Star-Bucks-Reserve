"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function CraftShowcaseVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!section || !video || !frame) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { opacity: 0.35, scale: 0.985 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 15%",
            onEnter: () => {
              video.play().catch(() => {});
            },
            onEnterBack: () => {
              video.play().catch(() => {});
            },
            onLeave: () => {
              video.pause();
            },
            onLeaveBack: () => {
              video.pause();
            },
          },
        }
      );
    }, sectionRef);

    return () => {
      video.pause();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Roastery Craft Showcase Film"
      className="relative w-full bg-[#080808] overflow-hidden py-8 sm:py-12"
    >
      {/* Subtle Ambient Gold Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,rgba(212,175,55,0.1)_0%,transparent_72%)]"
      />

      {/* Full-Width Seamless Blended Video Stage */}
      <div
        ref={frameRef}
        className="relative w-full h-[54vh] sm:h-[68vh] lg:h-[80vh] overflow-hidden mix-blend-lighten will-change-transform"
      >
        <video
          ref={videoRef}
          src="/videos/craft-roastery-showcase.mp4"
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover pointer-events-none select-none brightness-[0.92] contrast-[1.18] saturate-[1.06]"
        />

        {/* Top, Bottom & Side #080808 Edge Feathering Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-32 bg-gradient-to-b from-[#080808] via-[#080808]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#080808] via-[#080808]/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#080808] via-[#080808]/65 to-transparent"
        />
        {/* Soft Bottom-Right Corner Blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-36 h-28 bg-[radial-gradient(circle_at_100%_100%,#080808_30%,transparent_75%)]"
        />

        {/* Subtle Editorial Micro-Label */}
        <div className="pointer-events-none absolute bottom-6 left-6 sm:bottom-10 sm:left-12 z-10 flex items-center gap-3">
          <span className="w-6 h-px bg-[#D4AF37]/70" />
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#FCF6BA]/85">
            Roastery Extraction • Small-Batch Ritual
          </span>
        </div>
      </div>
    </section>
  );
}
