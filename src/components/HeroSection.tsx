"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useTastingBag } from "@/context/TastingBagContext";
import { HeroPourVideo } from "@/components/HeroPourVideo";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { preloaderDone } = useTastingBag();
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preloaderDone) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.14,
          },
          "-=0.4"
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.85 },
          "-=0.65"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.55"
        );

      // Smoothly fade & slide out SCROLL cue as user begins scrolling down
      gsap.fromTo(
        scrollCueRef.current,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: 18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=140",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [preloaderDone]);

  return (
    <section
      id="hero-pin-wrapper"
      ref={sectionRef}
      className="relative h-[260vh] w-full bg-transparent"
    >
      {/* Anchor for #hero Navbar links */}
      <div id="hero" className="absolute top-0 left-0" aria-hidden="true" />

      {/* Sticky Pinned 100vh Viewport */}
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden pt-20 pb-10 lg:pt-24 lg:pb-16">
        {/* Subtle Radial Dark Vignette behind Left Editorial Column */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_52%,rgba(8,8,8,0.88)_0%,rgba(8,8,8,0.5)_48%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808] to-transparent"
        />

        {/* Right-Edge Subtle Scroll-Progress Hairline (0% -> 100%) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-5 top-1/2 -translate-y-1/2 z-20 w-px h-32 bg-[#D4AF37]/20 overflow-hidden"
        >
          <div
            ref={progressBarRef}
            className="w-full h-full bg-gradient-to-b from-[#FCF6BA] via-[#D4AF37] to-[#AA771C] origin-top scale-y-[0.04]"
          />
        </div>

        {/* Responsive Split Layout: Editorial Left + Scroll-Scrubbed Coffee Pour Right */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4">
          {/* Left Editorial Column */}
          <div className="w-full lg:w-[44%] z-20 flex flex-col items-start text-left">
            <div
              ref={badgeRef}
              className="opacity-0 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[4px] border border-[#D4AF37]/40 bg-[#111111]/75 backdrop-blur-md mb-5 lg:mb-7"
            >
              <Sparkles className="w-3 h-3 text-[#D4AF37]" strokeWidth={1.25} />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FCF6BA]/95 font-medium">
                STARBUCKS RESERVE • NOIR &amp; GOLD EDITION
              </span>
            </div>

            {/* Masked Line-by-Line GSAP Reveal */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[5.25rem] leading-[1.02] tracking-[0.02em] font-medium mb-5 lg:mb-7">
              <span className="block overflow-hidden py-1">
                <span ref={line1Ref} className="block text-gold-foil opacity-0">
                  Pure Gold.
                </span>
              </span>
              <span className="block overflow-hidden py-1">
                <span
                  ref={line2Ref}
                  className="block text-[#F5F2EB] italic opacity-0"
                >
                  Darkest Roast.
                </span>
              </span>
            </h1>

            <p
              ref={subRef}
              className="opacity-0 text-xs sm:text-sm md:text-base text-[#9E9A93] max-w-lg leading-relaxed tracking-wide mb-7 lg:mb-10"
            >
              An immersive sensory sanctuary of rare micro-lot coffees,
              barrel-aged espressos, and bespoke roastery craft.
            </p>

            <div
              ref={ctaRef}
              className="opacity-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
              <a
                href="#reserve-collection"
                className="btn-gold-shimmer inline-flex items-center justify-center gap-3 px-7 py-3.5 lg:py-4 rounded-[4px] bg-gold-foil text-[#080808] text-[11px] uppercase tracking-[0.2em] font-semibold border border-[#FCF6BA]/60 shadow-[0_0_30px_rgba(212,175,55,0.28)] hover:shadow-[0_0_44px_rgba(212,175,55,0.48)] transition-shadow duration-300"
              >
                Explore Reserve Menu
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </a>

              <a
                href="#craft-origin"
                className="inline-flex items-center justify-center px-7 py-3.5 lg:py-4 rounded-[4px] border border-[#D4AF37]/50 bg-[#111111]/55 backdrop-blur-md text-[#FCF6BA] text-[11px] uppercase tracking-[0.2em] font-medium hover:border-[#FCF6BA] hover:bg-[#D4AF37]/10 transition-all duration-300"
              >
                Experience 3D Craft
              </a>
            </div>
          </div>

          {/* Right Half: Apple-Style Scroll-Scrubbed Coffee Pour */}
          <div className="w-full lg:w-[56%] h-[44vh] sm:h-[52vh] lg:h-[88vh] relative z-10 flex items-center justify-center">
            <HeroPourVideo progressBarRef={progressBarRef} />
          </div>
        </div>

        {/* Bottom SCROLL Cue with Vertical 1px Animated Golden Gradient Line */}
        <div
          ref={scrollCueRef}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="flex flex-col items-center gap-2.5"
          >
            <span className="text-[9px] uppercase tracking-[0.32em] text-[#C5A059]">
              Scroll
            </span>
            <div className="relative w-px h-14 bg-gradient-to-b from-[#D4AF37]/45 via-[#D4AF37]/20 to-transparent overflow-hidden">
              <motion.span
                animate={{ y: ["-100%", "260%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="block w-full h-7 bg-gradient-to-b from-transparent via-[#FCF6BA] to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
