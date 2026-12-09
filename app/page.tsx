import { BootLoader } from "@/components/BootLoader";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ContactSection } from "@/components/ContactSection";
import { CustomCursor } from "@/components/CustomCursor";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { LightingLayer } from "@/components/LightingLayer";
import { ManifestoSection } from "@/components/ManifestoSection";
import { Navbar } from "@/components/Navbar";
import { WorkSection } from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      <BootLoader />
      <LightingLayer />
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <ManifestoSection />
        <WorkSection />
        <CapabilitiesSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
