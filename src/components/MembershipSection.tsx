"use client";

import { useState, FormEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { GoldEmblem } from "@/components/GoldEmblem";
import { useTastingBag } from "@/context/TastingBagContext";

export function MembershipSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useTastingBag();

  // 3D Tilt Motion Values for Starbucks Reserve Black Card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    setGlarePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    showToast("Private Reserve Circle", `Concierge invitation sent to ${email}`);
    setEmail("");
  };

  return (
    <section
      id="private-lounges"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#080808]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl bg-[#111111] border border-[#D4AF37]/25 p-8 sm:p-14 lg:p-16 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        >
          {/* Brushed-Gold Geometric Watermark Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #D4AF37 0px, #D4AF37 1px, transparent 1px, transparent 28px), repeating-linear-gradient(-45deg, #D4AF37 0px, #D4AF37 1px, transparent 1px, transparent 28px)",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gold-radial blur-3xl opacity-60"
          />

          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Invitation & Concierge Form */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D4AF37] mb-4">
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.25} />
                <span>Private Reserve Circle</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl text-[#F5F2EB] leading-[1.12] mb-5">
                Access the{" "}
                <span className="text-gold-foil italic">Black Card</span>{" "}
                Lounges.
              </h2>

              <p className="text-sm sm:text-base text-[#9E9A93] leading-relaxed mb-8 max-w-xl">
                Members receive private keycard entry to our Flagship Roastery
                Mezzanines, first allocation on micro-lot releases, and
                sommelier-led barrel-aged espresso flights.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-2xl border border-[#D4AF37]/40 bg-[#080808]/80 text-[#FCF6BA]"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#D4AF37] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-xs sm:text-sm tracking-wide">
                    Your Private Reserve Circle dossier has been queued by our
                    concierge.
                  </span>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-lg"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter private email for concierge invite"
                    aria-label="Email address for Private Reserve Circle"
                    className="flex-1 px-5 py-4 rounded-[4px] bg-[#080808] border border-[#D4AF37]/35 text-sm text-[#F5F2EB] placeholder:text-[#9E9A93]/70 focus:outline-none focus:border-[#FCF6BA] transition-colors"
                  />
                  <button
                    type="submit"
                    className="btn-gold-shimmer inline-flex items-center justify-center gap-2 px-7 py-4 rounded-[4px] bg-gold-foil text-[#080808] text-xs uppercase tracking-[0.2em] font-semibold border border-[#FCF6BA]/60 shrink-0 cursor-pointer"
                  >
                    Request Invite
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </form>
              )}
            </div>

            {/* Right: Interactive 3D Tilt Starbucks Reserve Black Card */}
            <div
              className="lg:col-span-6 flex justify-center"
              style={{ perspective: 1100 }}
            >
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative w-full max-w-[420px] aspect-[1.586/1] rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-[#1A1A1A] via-[#0B0B0B] to-[#050505] border border-[#D4AF37]/45 shadow-[0_28px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(212,175,55,0.16)] flex flex-col justify-between select-none cursor-pointer"
              >
                {/* Brushed Metal Specular Sheen + Holographic Gold-Foil Light Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(125deg,rgba(252,246,186,0.12)_0%,transparent_38%,transparent_65%,rgba(212,175,55,0.1)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
                  style={{
                    opacity: glarePos.active ? 1 : 0,
                    background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(252, 246, 186, 0.28) 0%, rgba(212, 175, 55, 0.12) 32%, transparent 62%)`,
                  }}
                />

                {/* Top Row: Gold Emblem + Edition Label */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <GoldEmblem size={42} />
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.28em] text-[#C5A059]">
                        Starbucks Reserve
                      </p>
                      <p className="font-serif text-base text-[#FCF6BA] tracking-wider">
                        BLACK TIER
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#9E9A93]">
                    No. 1971 • 004
                  </span>
                </div>

                {/* Middle: Metallic EMV Chip Accent */}
                <div className="relative z-10 flex items-center justify-between my-auto">
                  <div className="w-11 h-8 rounded-md bg-gold-foil opacity-85 border border-[#FCF6BA]/50 shadow-inner flex items-center justify-center">
                    <div className="w-6 h-4 border border-[#080808]/35 rounded-sm" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]/75">
                    Private Roastery Key
                  </span>
                </div>

                {/* Bottom Row: Simulated Member Name */}
                <div className="relative z-10 flex items-end justify-between border-t border-[#D4AF37]/20 pt-3.5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#9E9A93] mb-0.5">
                      Member
                    </p>
                    <p className="font-serif text-lg tracking-[0.14em] text-gold-foil uppercase">
                      Alexander Vance
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#9E9A93] mb-0.5">
                      Valid Thru
                    </p>
                    <p className="text-xs tracking-[0.2em] text-[#F5F2EB]">
                      12 / 29
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
