import type { Metadata } from "next";
import Catalogue from "@/components/catalogue";
import { Breadcrumb } from "@/components/ui";
import { BookingCTA } from "@/components/home-sections";
export const metadata: Metadata = { title: "Photography Services", description: "Explore wedding photography, cinematic films, portraits, maternity, newborn, fashion, and event experiences." };
export default function ServicesPage() { return <main><section className="page-hero"><div className="container"><Breadcrumb items={[{ label: "Services" }]} /><span className="eyebrow"><i />EVERY CHAPTER, BEAUTIFULLY CAPTURED</span><h1>Your moments.<br /><em>Our craft.</em></h1><p>Eleven thoughtful ways to tell your story. Explore, personalize, and create an experience that feels entirely yours.</p></div><span className="page-hero-number">01 / EXPERIENCES</span></section><section className="section-pad catalogue-section"><div className="container"><Catalogue type="services" /></div></section><BookingCTA /></main>; }
