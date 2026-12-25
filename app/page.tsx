import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import MyLatestWorkShowcase from "@/components/home/MyLatestWorkShowcase";
import TechWaveMarquee from "@/components/home/TechWaveMarquee";
import HighlightsCarousel from "@/components/home/HighlightsCarousel";
import StatsSplitSection from "@/components/home/StatsSplitSection";
import FeaturedProjectsSlider from "@/components/home/FeaturedProjectsSlider";
import CleanContactCard from "@/components/home/CleanContactCard";

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <ServicesSection />
      <MyLatestWorkShowcase />
      <TechWaveMarquee />
      <HighlightsCarousel />
      <StatsSplitSection />
      <FeaturedProjectsSlider />
      <CleanContactCard />
    </main>
  );
}
