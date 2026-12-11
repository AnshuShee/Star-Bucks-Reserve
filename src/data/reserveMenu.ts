import { ReserveCategory, ReserveItem, RoasteryLocation } from "@/types/reserve";

export const RESERVE_CATEGORIES: ReserveCategory[] = [
  "All Creations",
  "Barrel-Aged Espresso",
  "Single-Origin Pour-Over",
  "Artisanal Elixirs",
];

export const RESERVE_MENU: ReserveItem[] = [
  {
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
  {
    id: "golden-saffron-cortado",
    name: "24K Golden Saffron Cortado",
    subtitle: "Kashmiri Saffron & Edible Gold Leaf",
    category: "Artisanal Elixirs",
    origin: "Reserve Espresso Blend",
    tastingNotes: ["Saffron Blossom", "Caramelized Sugar", "Velvet Crema"],
    price: 19,
    badge: "Limited Lot",
    image: "/images/reserve-saffron.jpg",
    description:
      "Double ristretto pulled over saffron-infused micro-foam and crowned with hand-laid 24-karat gold leaf.",
  },
  {
    id: "jamaica-blue-mountain",
    name: "Jamaica Blue Mountain Reserve",
    subtitle: "High-Elevation Estate Micro-Lot",
    category: "Single-Origin Pour-Over",
    origin: "Blue Mountains, Jamaica",
    tastingNotes: ["Roasted Hazelnut", "Bergamot", "Silky Cacao"],
    price: 32,
    badge: "Limited Lot",
    image: "/images/reserve-jamaica.jpg",
    description:
      "Grown at 5,500 feet in mist-shrouded volcanic soil, precision-brewed for crystalline clarity and floral poise.",
  },
  {
    id: "smoked-vanilla-nitro",
    name: "Smoked Vanilla Bean Nitro",
    subtitle: "Nitrogen-Infused Cold Extraction",
    category: "Artisanal Elixirs",
    origin: "Nariño, Colombia",
    tastingNotes: ["Madagascar Vanilla", "Charred Cedar", "Molasses"],
    price: 18,
    badge: "Roastery Exclusive",
    image: "/images/reserve-nitro.jpg",
    description:
      "Slow-steeped for 24 hours, infused with cold-smoked Tahitian vanilla bean and cascading nitrogen micro-crema.",
  },
  {
    id: "hacienda-alsacia-geisha",
    name: "Hacienda Alsacia Geisha",
    subtitle: "Rare Varietal Clover Pour-Over",
    category: "Single-Origin Pour-Over",
    origin: "Poás Volcano, Costa Rica",
    tastingNotes: ["Jasmine Petal", "White Peach", "Wildflower Honey"],
    price: 29,
    badge: "Micro-Lot #04",
    image: "/images/reserve-geisha.jpg",
    description:
      "Cultivated on our flagship Costa Rican estate, celebrated for its luminous tea-like body and aromatic bergamot finish.",
  },
  {
    id: "truffle-mocha-velvet",
    name: "Truffle Mocha Velvet",
    subtitle: "72% Valrhona & Black Truffle Infusion",
    category: "Barrel-Aged Espresso",
    origin: "Piedmont & Ethiopia",
    tastingNotes: ["Black Truffle", "Single-Origin Cacao", "Spiced Fig"],
    price: 22,
    badge: "Limited Lot",
    image: "/images/reserve-truffle.jpg",
    description:
      "Barrel-rested espresso folded into molten single-origin dark ganache with a whisper of aromatic black truffle.",
  },
];

export const ROASTERY_LOCATIONS: RoasteryLocation[] = [
  {
    city: "Seattle",
    address: "1124 Pike Street, Capitol Hill",
    established: "Est. 2014",
  },
  {
    city: "Shanghai",
    address: "789 Nanjing West Road, Jing'an",
    established: "Est. 2017",
  },
  {
    city: "Milan",
    address: "Piazza Cordusio, Palazzo Poste",
    established: "Est. 2018",
  },
  {
    city: "New York",
    address: "61 Ninth Avenue, Chelsea",
    established: "Est. 2018",
  },
  {
    city: "Tokyo",
    address: "2-19-23 Aobadai, Meguro-ku",
    established: "Est. 2019",
  },
];
