import { Navbar } from "@/components/Navbar";
import { HeroDoctor } from "@/components/HeroDoctor";
import { Stats } from "@/components/Stats";
import { Statement } from "@/components/Statement";
import { Steps } from "@/components/Steps";
import { Services } from "@/components/Services";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { Resilience } from "@/components/Resilience";
import { Reviews } from "@/components/Reviews";
import { Videos } from "@/components/Videos";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { VisitUs } from "@/components/VisitUs";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-coal text-ivory">
      <Navbar />
      <HeroDoctor />
      <Stats />
      <Statement />
      <Steps />
      <Services />
      <Features />
      <About />
      <Resilience />
      <Reviews />
      <Videos />
      <AppointmentCTA />
      <VisitUs />
      <Faq />
      <Footer />
    </main>
  );
}
