"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { CartItem, ReserveItem, ToastNotification } from "@/types/reserve";

interface TastingBagContextValue {
  items: CartItem[];
  isBagOpen: boolean;
  isReservationOpen: boolean;
  preloaderDone: boolean;
  giftBox: boolean;
  toasts: ToastNotification[];
  totalItems: number;
  subtotal: number;
  openBag: () => void;
  closeBag: () => void;
  openReservation: () => void;
  closeReservation: () => void;
  markPreloaderDone: () => void;
  addItem: (item: ReserveItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  toggleGiftBox: () => void;
  clearBag: () => void;
  showToast: (title: string, subtitle?: string) => void;
  dismissToast: (id: string) => void;
}

const TastingBagContext = createContext<TastingBagContextValue | undefined>(
  undefined
);

export function TastingBagProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([
    {
      item: {
        id: "whiskey-barrel-sulawesi",
        name: "Whiskey Barrel-Aged Sulawesi",
        subtitle: "Small-Batch Bourbon Cask Rested",
        category: "Barrel-Aged Espresso",
        origin: "Toraja, Indonesia",
        tastingNotes: ["Dark Chocolate", "Toasted Oak", "Amber Honey"],
        price: 24,
        badge: "Limited Lot",
        image: "/images/reserve-sulawesi.jpg",
        description:
          "Hand-turned in charred Kentucky oak barrels for 60 days, yielding velvety cocoa depth and lingering bourbon warmth.",
      },
      quantity: 1,
    },
  ]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [giftBox, setGiftBox] = useState(true);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, subtitle?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, subtitle }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3400);
    },
    [dismissToast]
  );

  const openBag = useCallback(() => setIsBagOpen(true), []);
  const closeBag = useCallback(() => setIsBagOpen(false), []);
  const openReservation = useCallback(() => setIsReservationOpen(true), []);
  const closeReservation = useCallback(() => setIsReservationOpen(false), []);
  const markPreloaderDone = useCallback(() => setPreloaderDone(true), []);

  const addItem = useCallback(
    (item: ReserveItem) => {
      setItems((prev) => {
        const existing = prev.find((entry) => entry.item.id === item.id);
        if (existing) {
          return prev.map((entry) =>
            entry.item.id === item.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [...prev, { item, quantity: 1 }];
      });
      showToast(item.name, "Added to Private Reserve Tasting Bag");
    },
    [showToast]
  );

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const toggleGiftBox = useCallback(() => {
    setGiftBox((prev) => !prev);
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [items]
  );

  const value = useMemo<TastingBagContextValue>(
    () => ({
      items,
      isBagOpen,
      isReservationOpen,
      preloaderDone,
      giftBox,
      toasts,
      totalItems,
      subtotal,
      openBag,
      closeBag,
      openReservation,
      closeReservation,
      markPreloaderDone,
      addItem,
      removeItem,
      updateQuantity,
      toggleGiftBox,
      clearBag,
      showToast,
      dismissToast,
    }),
    [
      items,
      isBagOpen,
      isReservationOpen,
      preloaderDone,
      giftBox,
      toasts,
      totalItems,
      subtotal,
      openBag,
      closeBag,
      openReservation,
      closeReservation,
      markPreloaderDone,
      addItem,
      removeItem,
      updateQuantity,
      toggleGiftBox,
      clearBag,
      showToast,
      dismissToast,
    ]
  );

  return (
    <TastingBagContext.Provider value={value}>
      {children}
    </TastingBagContext.Provider>
  );
}

export function useTastingBag(): TastingBagContextValue {
  const ctx = useContext(TastingBagContext);
  if (!ctx) {
    throw new Error("useTastingBag must be used within a TastingBagProvider");
  }
  return ctx;
}
