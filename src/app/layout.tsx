import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { TastingBagProvider } from "@/context/TastingBagContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Starbucks Reserve — Ultra-Luxury 3D Noir & Gold Edition",
  description:
    "An immersive 3D sensory sanctuary of rare micro-lot coffees, barrel-aged espressos, and bespoke roastery craft.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#080808] text-[#F5F2EB] flex flex-col relative selection:bg-[#D4AF37]/30 selection:text-[#FCF6BA]">
        <TastingBagProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </TastingBagProvider>
      </body>
    </html>
  );
}
