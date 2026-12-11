"use client";

import Image from "next/image";

interface GoldEmblemProps {
  size?: number;
  glow?: boolean;
  className?: string;
}

export function GoldEmblem({
  size = 48,
  glow = false,
  className = "",
}: GoldEmblemProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {glow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-gold-radial blur-md opacity-90"
        />
      )}
      <div
        className="relative w-full h-full rounded-full overflow-hidden ring-1 ring-[#D4AF37]/40 bg-[#080808] shadow-[0_0_24px_rgba(212,175,55,0.22)]"
      >
        <Image
          src="/images/starbucks-gold-logo.png"
          alt="Starbucks Reserve Gold-Foil Emblem"
          width={size}
          height={size}
          priority
          className="w-full h-full object-cover scale-[1.18]"
        />
      </div>
    </div>
  );
}
