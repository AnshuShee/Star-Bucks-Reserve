import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ReserveCollection } from "@/components/ReserveCollection";
import { HeritageSection } from "@/components/HeritageSection";
import { CraftShowcaseVideo } from "@/components/CraftShowcaseVideo";
import { MembershipSection } from "@/components/MembershipSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ReservationModal } from "@/components/ReservationModal";
import { ToastBanner } from "@/components/ToastBanner";
import { LuxuryPreloader } from "@/components/LuxuryPreloader";
import { Reserve3DCanvas } from "@/components/Reserve3DCanvas";
import { FallingCoffeeBeans } from "@/components/FallingCoffeeBeans";

export default function HomePage() {
  return (
    <>
      <LuxuryPreloader />
      <Reserve3DCanvas />
      <FallingCoffeeBeans />
      <Navbar />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <ReserveCollection />
        <HeritageSection />
        <CraftShowcaseVideo />
        <MembershipSection />
        <div id="final-section-wrapper">
          <Footer />
        </div>
      </main>
      <CartDrawer />
      <ReservationModal />
      <ToastBanner />
    </>
  );
}
