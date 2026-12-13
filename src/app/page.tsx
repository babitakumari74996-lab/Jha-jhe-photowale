import Hero from "@/components/hero";
import { Introduction, ServicesSection, PortfolioSection, PackagesSection, WhyUs, AboutSection, ClientExperiences, BookingCTA } from "@/components/home-sections";

export default function HomePage() {
  return <main><Hero /><div className="craft-strip"><span>WEDDINGS</span><i>✧</i><span>PORTRAITS</span><i>✧</i><span>CINEMATIC FILMS</span><i>✧</i><span>TIMELESS STORIES</span></div><Introduction /><ServicesSection /><PortfolioSection /><PackagesSection /><WhyUs /><AboutSection /><ClientExperiences /><BookingCTA /></main>;
}
