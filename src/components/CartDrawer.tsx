"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useTastingBag } from "@/context/TastingBagContext";

export function CartDrawer() {
  const {
    items,
    isBagOpen,
    closeBag,
    updateQuantity,
    removeItem,
    giftBox,
    toggleGiftBox,
    subtotal,
    clearBag,
    showToast,
  } = useTastingBag();

  const [checkoutConfirmed, setCheckoutConfirmed] = useState(false);

  const handleCheckout = () => {
    setCheckoutConfirmed(true);
    showToast(
      "Reserve Order Curated",
      "Your small-lot selection is being prepared."
    );
    setTimeout(() => {
      clearBag();
      setCheckoutConfirmed(false);
      closeBag();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBag}
            className="fixed inset-0 z-50 bg-[#080808]/80 backdrop-blur-sm"
          />

          {/* Slide-Over Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            aria-label="Private Reserve Tasting Bag"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#0C0C0C] border-l border-[#D4AF37]/25 flex flex-col shadow-[-20px_0_60px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D4AF37]/18 flex items-center justify-between bg-[#111111]">
              <div className="flex items-center gap-3">
                <ShoppingBag
                  className="w-4 h-4 text-[#D4AF37]"
                  strokeWidth={1.25}
                />
                <div>
                  <h2 className="font-serif text-xl text-[#F5F2EB] tracking-wide">
                    Private Reserve Tasting Bag
                  </h2>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9A93]">
                    Small-Lot Dispatch
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close Tasting Bag"
                className="p-2 rounded-full border border-[#D4AF37]/25 text-[#9E9A93] hover:text-[#FCF6BA] hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
              {checkoutConfirmed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="w-14 h-14 rounded-full bg-gold-foil flex items-center justify-center text-[#080808] mb-5 shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                    <Check className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="font-serif text-3xl text-[#FCF6BA] mb-2">
                    Order Confirmed
                  </h3>
                  <p className="text-sm text-[#9E9A93] max-w-xs leading-relaxed">
                    Our Roastery sommeliers are preparing your Reserve tasting
                    selection with gold-embossed packaging.
                  </p>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-12 h-12 rounded-full border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37]/60 mb-4">
                    <ShoppingBag className="w-5 h-5" strokeWidth={1.25} />
                  </div>
                  <p className="font-serif text-2xl text-[#F5F2EB] mb-2">
                    Your Tasting Bag is Empty
                  </p>
                  <p className="text-xs text-[#9E9A93] max-w-xs leading-relaxed">
                    Explore our barrel-aged espressos and single-origin
                    pour-overs to begin your curation.
                  </p>
                </div>
              ) : (
                items.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-[#111111] border border-[#D4AF37]/18 flex gap-4"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#080808] border border-[#D4AF37]/20 shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg text-[#F5F2EB] leading-tight truncate">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#9E9A93] hover:text-[#FCF6BA] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.25} />
                        </button>
                      </div>

                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#9E9A93] mt-0.5 mb-3">
                        {item.origin}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#080808]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#9E9A93] hover:text-[#FCF6BA] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                          <span className="px-2.5 text-xs text-[#F5F2EB] font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#9E9A93] hover:text-[#FCF6BA] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                        </div>

                        <span className="font-serif text-lg text-gold-foil">
                          ${item.price * quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && !checkoutConfirmed && (
              <div className="p-6 border-t border-[#D4AF37]/20 bg-[#111111] space-y-4">
                {/* Complimentary Gift-Box Packaging Toggle */}
                <button
                  type="button"
                  onClick={toggleGiftBox}
                  className="w-full p-3.5 rounded-xl bg-[#080808] border border-[#D4AF37]/25 flex items-center justify-between text-left cursor-pointer hover:border-[#D4AF37]/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Gift
                      className="w-4 h-4 text-[#D4AF37] shrink-0"
                      strokeWidth={1.25}
                    />
                    <div>
                      <p className="text-xs text-[#F5F2EB] font-medium">
                        Gold-Foil Reserve Gift Box
                      </p>
                      <p className="text-[10px] text-[#9E9A93]">
                        Complimentary obsidian presentation coffret
                      </p>
                    </div>
                  </div>
                  <div
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                      giftBox ? "bg-[#D4AF37]" : "bg-[#262626]"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-[#080808] transition-transform ${
                        giftBox ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </div>
                </button>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#9E9A93]">
                    <span>Courier White-Glove Delivery</span>
                    <span className="text-[#C5A059]">Complimentary</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-[#D4AF37]/15">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB]">
                      Estimated Total
                    </span>
                    <span className="font-serif text-2xl text-gold-foil">
                      ${subtotal}.00
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-gold-shimmer w-full py-4 rounded-[4px] bg-gold-foil text-[#080808] text-xs uppercase tracking-[0.2em] font-semibold border border-[#FCF6BA]/60 cursor-pointer shadow-[0_0_25px_rgba(212,175,55,0.25)]"
                >
                  Proceed to Reserve Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
