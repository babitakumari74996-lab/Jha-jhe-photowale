import type { Metadata } from "next";
import Catalogue from "@/components/catalogue";
import { Breadcrumb } from "@/components/ui";
import { BookingCTA } from "@/components/home-sections";
export const metadata: Metadata = { title: "Photography Packages", description: "Explore curated wedding, portrait, maternity, newborn, fashion, and album collections. Every package is tailored with a custom quote." };
export default function PackagesPage() { return <main><section className="page-hero"><div className="container"><Breadcrumb items={[{ label: "Packages" }]} /><span className="eyebrow"><i />THE JHA JEE COLLECTION</span><h1>Extraordinary experiences.<br /><em>Beautifully tailored.</em></h1><p>Thoughtful collections, flexible possibilities. Choose your starting point — we’ll make every detail your own.</p></div><span className="page-hero-number">02 / COLLECTIONS</span></section><section className="section-pad catalogue-section"><div className="container"><Catalogue type="packages" /></div></section><BookingCTA /></main>; }
