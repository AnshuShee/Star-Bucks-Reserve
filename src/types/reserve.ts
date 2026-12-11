export type ReserveCategory =
  | "All Creations"
  | "Barrel-Aged Espresso"
  | "Single-Origin Pour-Over"
  | "Artisanal Elixirs";

export interface ReserveItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ReserveCategory, "All Creations">;
  origin: string;
  tastingNotes: string[];
  price: number;
  badge: string;
  image: string;
  description: string;
}

export interface CartItem {
  item: ReserveItem;
  quantity: number;
}

export interface RoasteryLocation {
  city: string;
  address: string;
  established: string;
}

export interface ToastNotification {
  id: string;
  title: string;
  subtitle?: string;
}
