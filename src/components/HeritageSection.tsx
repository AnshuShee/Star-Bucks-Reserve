"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERITAGE_STATS = [
  {
    target: 1,
    prefix: "< ",
    suffix: "%",
    label: "Global Harvest Selection",
    detail: "Only the top micro-lots earn the Reserve seal.",
  },
  {
    target: 18,
    prefix: "",
    suffix: " Mins",
    label: "Small-Batch Roast Profile",
    detail: "Hand-monitored in cast-iron & brass drums.",
  },
  {
    target: 24,
    prefix: "",
    suffix: "K",
    label: "Sensory Standard",
    detail: "Cupped at peak bloom for pristine clarity.",
  },
];

export function HeritageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoverVideoRef = useRef<HTMLVideoElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth GPU-composited scrub parallax
      gsap.fromTo(
        visualRef.current,
        { y: 36, force3D: true },
        {
          y: -36,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        textBlockRef.current,
        { y: 24, force3D: true },
        {
          y: -16,
          force3D: true,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Animated number counters on scroll into view
      HERITAGE_STATS.forEach((stat, idx) => {
        const el = statRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.target,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${stat.prefix}${Math.round(counter.val)}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    setIsHovering(true);
    const vid = hoverVideoRef.current;
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    const vid = hoverVideoRef.current;
    if (vid) {
      vid.pause();
    }
  };

  return (
    <section
      id="craft-origin"
      ref={sectionRef}
      className="relative bg-[#080808]/88 border-t border-[#D4AF37]/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
          {/* Left: Double-Gold Hairline Framed Brass Roastery Visual with Hover Video */}
          <div ref={visualRef} className="lg:col-span-6 relative will-change-transform">
            <div
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              data-cursor="pointer"
              className="relative p-3 border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 transition-colors duration-500 bg-[#111111] group"
            >
              <div className="relative p-2 border border-[#D4AF37]/20 overflow-hidden aspect-[4/5] bg-[#080808]">
                <Image
                  src="/images/roastery-reserve.jpg"
                  alt="Polished brass roasting drum and precision pour-over extraction"
                  fill
                  className={`object-cover transition-all duration-700 ease-out ${
                    isHovering ? "opacity-0 scale-[1.03]" : "opacity-100 scale-100"
                  }`}
                />

                {/* Hover-Activated Roastery Extraction Video */}
                <video
                  ref={hoverVideoRef}
                  src="/videos/craft-origin-hover.mp4"
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Roastery craft extraction video on hover"
                  className={`absolute inset-0 w-full h-full object-cover brightness-[0.94] contrast-[1.12] transition-opacity duration-700 ease-out pointer-events-none ${
                    isHovering ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent"
                />

                {/* Subtle Status Pill */}
                <div className="pointer-events-none absolute top-5 right-5 flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#080808]/75 backdrop-blur-sm border border-[#D4AF37]/35">
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                      isHovering ? "bg-[#FCF6BA] animate-pulse" : "bg-[#D4AF37]/60"
                    }`}
                  />
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#FCF6BA]/90">
                    {isHovering ? "Live Ritual" : "Hover to Reveal"}
                  </span>
                </div>

                <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-[#D4AF37]/25 pt-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#FCF6BA]">
                    Roastery Reserve Vault
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9E9A93]">
                    Batch No. 071
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Narrative & 3 Animated Stat Callouts */}
          <div ref={textBlockRef} className="lg:col-span-6 will-change-transform">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4AF37] mb-4">
              Craft &amp; Origin
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F2EB] leading-[1.12] tracking-wide mb-6">
              Obsessive Sourcing.{" "}
              <span className="text-gold-foil italic">Precision</span>{" "}
              Extraction.
            </h2>

            <p className="text-sm sm:text-base text-[#9E9A93] leading-relaxed mb-5">
              From high-altitude volcanic slopes in Costa Rica to bourbon-cask
              cellars in Seattle, our master roasters treat every micro-lot as
              a singular vintage. Each bean is profiled by acoustic crack,
              ambient humidity, and caramelized sugar development.
            </p>

            <p className="text-sm sm:text-base text-[#9E9A93] leading-relaxed mb-10">
              Extracted through custom brass-clad Clover brewers and
              velvet-pressure espresso systems, the result is coffee elevated to
              the ceremony of fine spirits.
            </p>

            {/* 3 Luxury Stat Callouts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-[#D4AF37]/20 pt-8">
              {HERITAGE_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-[#111111]/95 border border-[#D4AF37]/15 hover:border-[#D4AF37]/40 transition-colors"
                >
                  <div
                    ref={(el) => {
                      statRefs.current[idx] = el;
                    }}
                    className="font-serif text-3xl sm:text-4xl text-gold-foil mb-1.5 tabular-nums"
                  >
                    {`${stat.prefix}${stat.target}${stat.suffix}`}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#F5F2EB] mb-1.5">
                    {stat.label}
                  </div>
                  <p className="text-xs text-[#9E9A93] leading-relaxed">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
