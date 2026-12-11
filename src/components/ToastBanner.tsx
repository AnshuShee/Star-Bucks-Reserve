"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useTastingBag } from "@/context/TastingBagContext";

export function ToastBanner() {
  const { toasts, dismissToast } = useTastingBag();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="pointer-events-auto p-4 rounded-2xl bg-[#111111]/95 backdrop-blur-md border border-[#D4AF37]/40 shadow-[0_14px_40px_rgba(0,0,0,0.85)] flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <Sparkles
                className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0"
                strokeWidth={1.25}
              />
              <div>
                <p className="font-serif text-base text-[#FCF6BA] leading-tight">
                  {toast.title}
                </p>
                {toast.subtitle && (
                  <p className="text-[11px] text-[#9E9A93] mt-0.5">
                    {toast.subtitle}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#9E9A93] hover:text-[#F5F2EB] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.25} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
