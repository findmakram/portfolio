"use client"

import dynamic from "next/dynamic";
import {
  About,
  AuditModal,
  Contact,
  Hero,
  Navbar,
  Pricing,
  Process,
  Works,
} from "@/app/components";
import CalendlyEmbed from "./components/layout/CalendlyEmbed";
import BackToTop from "./components/layout/BackToTop";

const ParticlesBackground = dynamic(
  () =>
    import("@/app/components").then((mod) => ({
      default: mod.ParticlesBackground,
    })),
  { ssr: false }
);

const StarsCanvas = dynamic(
  () =>
    import("@/app/components").then((mod) => ({
      default: mod.StarsCanvas,
    })),
  { ssr: false }
);

const App = () => {
  return (

    <div className="bg-primary relative z-0">
      <div className="relative min-h-screen">
        <ParticlesBackground className="absolute inset-0 z-0 h-full w-full min-h-screen" />
        <div className="relative z-10">
          <Navbar />
          <Hero />
        </div>
      </div>
      <About />
      <Works />
      <Pricing />
      <Process />
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
      <BackToTop />
      <AuditModal />
      <CalendlyEmbed />
    </div>
  );
};

export default App;
