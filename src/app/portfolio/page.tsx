import type { Metadata } from "next";
import Gallery from "@/components/gallery";
import { Breadcrumb } from "@/components/ui";
import { BookingCTA } from "@/components/home-sections";
export const metadata: Metadata = { title: "The Inspiration Edit", description: "Explore a curated visual moodboard of weddings, portraits, cinematic moments, and creative photography inspiration." };
export default function PortfolioPage() { return <main><section className="page-hero"><div className="container"><Breadcrumb items={[{ label: "Portfolio" }]} /><span className="eyebrow"><i />THE INSPIRATION EDIT</span><h1>Stories through<br /><em>our lens.</em></h1><p>A celebration of love, light, and life. Explore the visual world that inspires our photography and cinematic approach.</p></div><span className="page-hero-number">03 / INSPIRATION</span></section><section className="section-pad"><div className="container"><Gallery full /></div></section><BookingCTA /></main>; }
