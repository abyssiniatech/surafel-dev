import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { Hero } from "@/components/sections/Hero";
import { AboutServices } from "@/components/sections/AboutServices";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { ExperienceEducation } from "@/components/sections/ExperienceEducation";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { InteractiveWidgets } from "@/components/widgets/InteractiveWidgets";
import { Writings } from "@/components/sections/Writings";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutServices />
        <InteractiveWidgets />
        <TechStack />
        <Projects />
        <ExperienceEducation />
        <Certifications />
        <Writings />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
