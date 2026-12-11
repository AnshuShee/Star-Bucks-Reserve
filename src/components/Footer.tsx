import { GoldEmblem } from "@/components/GoldEmblem";
import { ROASTERY_LOCATIONS } from "@/data/reserveMenu";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#080808] border-t border-[#D4AF37]/20 pt-20 pb-12 px-5 sm:px-8">
      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Top Crest & Brand Statement */}
        <div className="flex flex-col items-center text-center mb-16">
          <GoldEmblem size={60} glow className="mb-5" />
          <p className="font-serif text-3xl text-gold-foil tracking-wide mb-2">
            Starbucks Reserve
          </p>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E9A93]">
            Noir &amp; Gold Edition • Flagship Roasteries
          </p>
        </div>

        {/* Gold Hairline Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent mb-12" />

        {/* Flagship Roastery Locations */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-14 text-center sm:text-left">
          {ROASTERY_LOCATIONS.map((loc) => (
            <div key={loc.city} className="space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                {loc.established}
              </p>
              <h3 className="font-serif text-xl text-[#F5F2EB]">{loc.city}</h3>
              <p className="text-xs text-[#9E9A93] leading-relaxed">
                {loc.address}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Hairline & Legal */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[#9E9A93]">
          <span>© {new Date().getFullYear()} Starbucks Reserve Roastery</span>
          <span className="text-[#C5A059]">Crafted in Obsidian &amp; 24K Gold</span>
        </div>
      </div>
    </footer>
  );
}
