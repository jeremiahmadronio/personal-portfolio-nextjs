import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import TechWaveMarquee from "@/components/home/TechWaveMarquee";
import ContactSection from "@/components/home/ContactSection";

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
