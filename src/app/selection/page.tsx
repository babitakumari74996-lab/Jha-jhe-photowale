import type { Metadata } from "next";
import SelectionReview from "@/components/selection-review";
import { Breadcrumb } from "@/components/ui";
export const metadata: Metadata = { title: "My Selection", description: "Review your selected photography services and packages and request a personalized quote." };
export default function SelectionPage() { return <main><section className="page-hero"><div className="container"><Breadcrumb items={[{ label: "My Selection" }]} /><span className="eyebrow"><i />CURATED BY YOU</span><h1>Your story.<br /><em>Your selection.</em></h1><p>Bring your favorite experiences together. We’ll help you shape the perfect combination.</p></div></section><section className="section-pad"><div className="container"><SelectionReview /></div></section></main>; }
