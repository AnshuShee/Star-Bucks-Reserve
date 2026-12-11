"use client";

import { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Check, MapPin, Users, X } from "lucide-react";
import { ROASTERY_LOCATIONS } from "@/data/reserveMenu";
import { useTastingBag } from "@/context/TastingBagContext";
import { GoldEmblem } from "@/components/GoldEmblem";

export function ReservationModal() {
  const { isReservationOpen, closeReservation, showToast } = useTastingBag();
  const [city, setCity] = useState(ROASTERY_LOCATIONS[0].city);
  const [guests, setGuests] = useState("2 Guests");
  const [date, setDate] = useState("2026-12-18");
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
    showToast(
      `Roastery Tasting Confirmed — ${city}`,
      `${guests} • ${date} • Private Mezzanine`
    );
    setTimeout(() => {
      setConfirmed(false);
      closeReservation();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isReservationOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-lg rounded-3xl bg-[#111111] border border-[#D4AF37]/35 p-7 sm:p-9 shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
          >
            <button
              type="button"
              onClick={closeReservation}
              aria-label="Close reservation modal"
              className="absolute top-6 right-6 p-2 rounded-full border border-[#D4AF37]/25 text-[#9E9A93] hover:text-[#FCF6BA] cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.25} />
            </button>

            <div className="flex items-center gap-3.5 mb-6">
              <GoldEmblem size={44} glow />
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
                  Private Roastery Concierge
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F2EB]">
                  Book a Sensory Tasting
                </h2>
              </div>
            </div>

            {confirmed ? (
              <div className="py-10 text-center">
                <div className="w-12 h-12 rounded-full bg-gold-foil text-[#080808] flex items-center justify-center mx-auto mb-4">
                  <Check className="w-5 h-5" strokeWidth={2} />
                </div>
                <p className="font-serif text-2xl text-[#FCF6BA] mb-1">
                  Table Reserved in {city}
                </p>
                <p className="text-xs text-[#9E9A93]">
                  {guests} on {date}. Our head roaster awaits your arrival.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E9A93] mb-2">
                    <MapPin className="w-3 h-3 inline mr-1.5 text-[#D4AF37]" />
                    Flagship Roastery
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#D4AF37]/30 text-sm text-[#F5F2EB] focus:outline-none focus:border-[#FCF6BA]"
                  >
                    {ROASTERY_LOCATIONS.map((loc) => (
                      <option
                        key={loc.city}
                        value={loc.city}
                        className="bg-[#080808] text-[#F5F2EB]"
                      >
                        {loc.city} — {loc.address}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E9A93] mb-2">
                      <Calendar className="w-3 h-3 inline mr-1.5 text-[#D4AF37]" />
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#D4AF37]/30 text-sm text-[#F5F2EB] focus:outline-none focus:border-[#FCF6BA]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#9E9A93] mb-2">
                      <Users className="w-3 h-3 inline mr-1.5 text-[#D4AF37]" />
                      Party Size
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#D4AF37]/30 text-sm text-[#F5F2EB] focus:outline-none focus:border-[#FCF6BA]"
                    >
                      <option className="bg-[#080808]">1 Guest</option>
                      <option className="bg-[#080808]">2 Guests</option>
                      <option className="bg-[#080808]">4 Guests</option>
                      <option className="bg-[#080808]">6 Guests (Private Salon)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-gold-shimmer w-full mt-2 py-4 rounded-[4px] bg-gold-foil text-[#080808] text-xs uppercase tracking-[0.2em] font-semibold border border-[#FCF6BA]/60 cursor-pointer"
                >
                  Confirm Private Tasting
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
