import { useCallback, useState } from "react";
import { AboutSection } from "../components/AboutSection";
import { AmbientBackground } from "../components/AmbientBackground";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { HeroSection } from "../components/HeroSection";
import { NavBar } from "../components/Navbar";
import { ProjectsSection } from "../components/ProjectsSection";
import { SkillsSection } from "../components/SkillsSection";

export const Home = () => {
  const [inquirySelection, setInquirySelection] = useState({
    scopeIndex: 0,
    contextNote: "",
    pulseKey: 0,
  });

  const handleSelectInquiry = useCallback((scopeIndex, contextNote = "") => {
    setInquirySelection((prev) => ({
      scopeIndex,
      contextNote,
      pulseKey: prev.pulseKey + 1,
    }));

    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/25 selection:text-foreground">
      <AmbientBackground />
      <NavBar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection onSelectService={handleSelectInquiry} />
        <ProjectsSection onBuildSimilar={handleSelectInquiry} />
        <SkillsSection />
        <ContactSection
          selectedScopeIndex={inquirySelection.scopeIndex}
          contextNote={inquirySelection.contextNote}
          pulseKey={inquirySelection.pulseKey}
          onChangeScope={(scopeIndex) =>
            setInquirySelection((prev) => ({ ...prev, scopeIndex, contextNote: "" }))
          }
        />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};
