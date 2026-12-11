"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, MapPin } from "lucide-react";
import { RESERVE_CATEGORIES, RESERVE_MENU } from "@/data/reserveMenu";
import { ReserveCategory, ReserveItem } from "@/types/reserve";
import { useTastingBag } from "@/context/TastingBagContext";

gsap.registerPlugin(ScrollTrigger);

function TiltSpotlightCard({
  item,
  isAdded,
  onAdd,
}: {
  item: ReserveItem;
  isAdded: boolean;
  onAdd: (item: ReserveItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -9;
    const ry = ((x / rect.width) - 0.5) * 9;

    card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(212, 175, 55, 0.22), transparent 65%)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform =
        "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="reserve-card reserve-stagger-card relative rounded-2xl overflow-hidden flex flex-col group will-change-transform"
    >
      {/* Dynamic Gold Radial Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />

      {/* Dark Studio Visual + Realistic Rising Aroma & Smoke */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B] border-b border-[#D4AF37]/15">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover contrast-[1.05] saturate-[1.06] transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Warm Amber Studio Backlight Glow on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 group-hover:opacity-85 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_62%,rgba(212,175,55,0.16),transparent_65%)]"
        />

        {/* Realistic Rising Aroma & Smoke Plumes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-65 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen"
        >
          {/* Soft Central Warm Steam Plume */}
          <div
            className="aroma-wisp-1 absolute bottom-10 left-1/2 -translate-x-1/2 w-20 h-28 rounded-full blur-xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(252,246,186,0.34) 0%, rgba(212,175,55,0.12) 48%, transparent 75%)",
            }}
          />
          {/* Secondary Swirling Aroma Ribbon */}
          <div
            className="aroma-wisp-2 absolute bottom-12 left-[46%] -translate-x-1/2 w-16 h-32 rounded-full blur-lg"
            style={{
              animationDelay: "1.6s",
              background:
                "radial-gradient(ellipse at center, rgba(245,242,235,0.28) 0%, rgba(212,175,55,0.1) 52%, transparent 78%)",
            }}
          />
          {/* Delicate Wispy Smoke Curl */}
          <div
            className="aroma-wisp-3 absolute bottom-14 left-[54%] -translate-x-1/2 w-14 h-28 rounded-full blur-lg"
            style={{
              animationDelay: "3.1s",
              background:
                "radial-gradient(ellipse at center, rgba(252,246,186,0.25) 0%, rgba(197,160,89,0.08) 50%, transparent 76%)",
            }}
          />
          {/* Subtle Rising Golden Aroma Micro-Motes */}
          <span
            className="aroma-wisp-2 absolute bottom-14 left-[44%] w-1 h-1 rounded-full bg-[#FCF6BA]/70 blur-[0.5px]"
            style={{ animationDelay: "0.7s" }}
          />
          <span
            className="aroma-wisp-1 absolute bottom-16 left-[55%] w-1 h-1 rounded-full bg-[#D4AF37]/75 blur-[0.5px]"
            style={{ animationDelay: "2.4s" }}
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80"
        />

        {/* Gold Corner Badge */}
        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#080808]/85 backdrop-blur-md border border-[#D4AF37]/45 text-[10px] uppercase tracking-[0.18em] text-[#FCF6BA]">
          {item.badge}
        </span>

        {/* Origin Micro-Label */}
        <div className="absolute bottom-3.5 left-5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#C5A059]">
          <MapPin className="w-3 h-3" strokeWidth={1.25} />
          <span>{item.origin}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-10 p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className="font-serif text-2xl text-[#F5F2EB] leading-snug group-hover:text-[#FCF6BA] transition-colors">
              {item.name}
            </h3>
            <span className="font-serif text-2xl text-gold-foil shrink-0">
              ${item.price}
            </span>
          </div>

          <p className="text-[11px] uppercase tracking-[0.16em] text-[#9E9A93] mb-3">
            {item.subtitle}
          </p>

          <p className="text-xs text-[#9E9A93]/90 leading-relaxed mb-4">
            {item.description}
          </p>

          {/* Tasting Notes */}
          <div className="flex flex-wrap gap-1.5">
            {item.tastingNotes.map((note) => (
              <span
                key={note}
                className="px-2.5 py-1 rounded-full border border-[#D4AF37]/20 bg-[#080808]/60 text-[10px] tracking-[0.08em] text-[#C5A059]"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAdd(item)}
          className={`w-full py-3.5 px-5 rounded-[4px] text-[11px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
            isAdded
              ? "bg-gold-foil text-[#080808] font-semibold border border-[#FCF6BA]"
              : "border border-[#D4AF37]/50 bg-[#080808]/75 text-[#FCF6BA] hover:bg-gold-foil hover:text-[#080808] hover:border-transparent"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
              Added to Tasting Bag
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
              Add to Tasting Bag
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}

export function ReserveCollection() {
  const [activeCategory, setActiveCategory] =
    useState<ReserveCategory>("All Creations");
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const { addItem } = useTastingBag();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reserve-stagger-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const filteredItems =
    activeCategory === "All Creations"
      ? RESERVE_MENU
      : RESERVE_MENU.filter((item) => item.category === activeCategory);

  const handleAdd = (item: ReserveItem) => {
    addItem(item);
    setRecentlyAddedId(item.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="reserve-collection"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#080808]/86"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4AF37] mb-3">
              Curated Roastery Menu
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F5F2EB] tracking-wide">
              Signature <span className="text-gold-foil italic">Reserve</span>{" "}
              Creations
            </h2>
          </div>
          <p className="text-sm text-[#9E9A93] max-w-md leading-relaxed">
            Each small-lot offering is roasted to order at our flagship
            Roasteries and extracted for maximum aromatic complexity.
          </p>
        </motion.div>

        {/* Category Filter Tabs with Sliding Gold Underline */}
        <div
          role="tablist"
          aria-label="Reserve Collection Categories"
          className="flex flex-wrap items-center gap-2 sm:gap-6 border-b border-[#D4AF37]/15 pb-1 mb-12 overflow-x-auto"
        >
          {RESERVE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative pb-4 px-2 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "text-[#FCF6BA] font-medium"
                    : "text-[#9E9A93] hover:text-[#F5F2EB]"
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="activeReserveTab"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-gold-foil"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 3-Column Bento/Editorial Grid */}
        <motion.div
          ref={gridRef}
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <TiltSpotlightCard
                key={item.id}
                item={item}
                isAdded={recentlyAddedId === item.id}
                onAdd={handleAdd}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
