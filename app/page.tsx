import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import TechWaveMarquee from "@/components/TechWaveMarquee";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <TechWaveMarquee />
      <ContactSection />
    </main>
  );
}
