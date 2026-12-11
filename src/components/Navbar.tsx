"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { GoldEmblem } from "@/components/GoldEmblem";
import { useTastingBag } from "@/context/TastingBagContext";

const NAV_LINKS = [
  { label: "The Roastery", href: "#hero" },
  { label: "Reserve Blends", href: "#reserve-collection" },
  { label: "3D Craft", href: "#craft-origin" },
  { label: "VIP Lounge", href: "#private-lounges" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openBag, openReservation } = useTastingBag();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#080808]/80 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-3 items-center">
          {/* Left: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.18em] text-[#F5F2EB]/80 hover:text-[#FCF6BA] transition-colors duration-300 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="p-2 text-[#F5F2EB] hover:text-[#D4AF37] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.25} />
            </button>
          </div>

          {/* Center: Gold-Foil Starbucks Emblem + STARBUCKS RESERVE tracking text */}
          <div className="flex justify-center">
            <a
              href="#hero"
              aria-label="Starbucks Reserve Home"
              className="group inline-flex items-center gap-3"
            >
              <GoldEmblem
                size={scrolled ? 38 : 44}
                glow
                className="transition-transform duration-500 group-hover:scale-105"
              />
              <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.26em] text-[#FCF6BA] font-medium whitespace-nowrap">
                Starbucks Reserve
              </span>
            </a>
          </div>

          {/* Right: Book Tasting CTA + Shopping Bag */}
          <div className="flex items-center justify-end gap-3 sm:gap-4">
            <button
              type="button"
              onClick={openReservation}
              className="hidden sm:inline-flex items-center justify-center h-10 px-5 text-[10px] uppercase tracking-[0.2em] font-medium text-[#FCF6BA] border border-[#D4AF37]/50 bg-transparent hover:bg-[#D4AF37]/12 hover:border-[#FCF6BA] transition-all duration-300 btn-gold-shimmer rounded-[4px] cursor-pointer whitespace-nowrap"
            >
              Book Tasting
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Open Private Reserve Tasting Bag (${totalItems} items)`}
              className="relative w-10 h-10 rounded-[4px] border border-[#D4AF37]/30 bg-transparent text-[#F5F2EB] hover:text-[#FCF6BA] hover:border-[#D4AF37]/65 transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.25} />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold-foil text-[#080808] text-[10px] font-semibold flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-xl flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between">
              <GoldEmblem size={44} glow />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full border border-[#D4AF37]/30 text-[#F5F2EB] hover:text-[#FCF6BA]"
              >
                <X className="w-5 h-5" strokeWidth={1.25} />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx }}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-3xl tracking-wide text-[#F5F2EB] hover:text-[#FCF6BA] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openReservation();
              }}
              className="w-full py-4 rounded-[4px] bg-gold-foil text-[#080808] text-xs uppercase tracking-[0.2em] font-semibold btn-gold-shimmer"
            >
              Book Tasting
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
