"use client"

import dynamic from "next/dynamic";
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
} from "@/app/components";
import { useEffect } from "react";
import { config } from "./constants/config";
import CalendlyEmbed from "./components/layout/CalendlyEmbed";
import BackToTop from "./components/layout/BackToTop";

declare global {
  interface Window {
    Calendly?: {
      initBadgeWidget: (options: any) => void;
    };
  }
}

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
  useEffect(() => {
    if (typeof document !== "undefined" && document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (

    <div className="bg-primary relative z-0">
      <link
        rel="icon"
        href="/icon?<generated>"
        type="image/<generated>"
        sizes="<generated>"
      />
      <div className="relative min-h-screen">
        <ParticlesBackground className="absolute inset-0 z-0 h-full w-full min-h-screen" />
        <div className="relative z-10">
          <Navbar />
          <Hero />
        </div>
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
      <BackToTop />
      <CalendlyEmbed />
    </div>
  );
};

export default App;
