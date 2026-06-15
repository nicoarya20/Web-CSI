import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HeroSection } from "./sections/HeroSection";
import { ManifestoSection } from "./sections/ManifestoSection";
import { ChallengeSection } from "./sections/ChallengeSection";
import { ShiftSection } from "./sections/ShiftSection";
import { ArchitectureSection } from "./sections/ArchitectureSection";
import { DeploymentsSection } from "./sections/DeploymentsSection";
import { PhilosophySection } from "./sections/PhilosophySection";
import { CareersSection } from "./sections/CareersSection";
import { ContactSection } from "./sections/ContactSection";

export default function App() {
  return (
    <div className="bg-[#050816] text-white overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <HeroSection />
      <ManifestoSection />
      <ChallengeSection />
      <ShiftSection />
      <ArchitectureSection />
      <DeploymentsSection />
      <PhilosophySection />
      <CareersSection />
      <ContactSection />
      <Footer />

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050816; }
        ::-webkit-scrollbar-thumb { background: rgba(0,216,255,0.2); border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(0,216,255,0.4); }
      `}</style>
    </div>
  );
}
