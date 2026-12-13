import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/studio";
import DetailView from "@/components/detail-view";
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const s = services.find(s => s.slug === slug); return { title: s?.title || "Service", description: s?.description }; }
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const service = services.find(s => s.slug === slug); if (!service) notFound(); return <DetailView service={service} />; }
