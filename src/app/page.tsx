import { MotionConfig } from "framer-motion";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { FloatingBackToTop } from "@/components/ui/FloatingBackToTop";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CompaniesSection } from "@/components/sections/CompaniesSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <main className="relative w-full overflow-x-clip bg-void">
          <HeroSection />
          <AboutSection />
          <JourneySection />
          <ExperienceSection />
          <CompaniesSection />
          <ExpertiseSection />
          <ProjectsSection />
          <CertificationsSection />
          <HighlightsSection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingBackToTop />
      </SmoothScroll>
    </MotionConfig>
  );
}
