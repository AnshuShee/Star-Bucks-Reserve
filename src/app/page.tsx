import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ReserveCollection } from "@/components/ReserveCollection";
import { HeritageSection } from "@/components/HeritageSection";
import { MembershipSection } from "@/components/MembershipSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ReservationModal } from "@/components/ReservationModal";
import { ToastBanner } from "@/components/ToastBanner";
import { LuxuryPreloader } from "@/components/LuxuryPreloader";
import { Reserve3DCanvas } from "@/components/Reserve3DCanvas";

export default function HomePage() {
  return (
    <>
      <LuxuryPreloader />
      <Reserve3DCanvas />
      <Navbar />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <ReserveCollection />
        <HeritageSection />
        <MembershipSection />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <CartDrawer />
      <ReservationModal />
      <ToastBanner />
    </>
  );
}
