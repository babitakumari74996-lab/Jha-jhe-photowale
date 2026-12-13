import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { packages } from "@/lib/studio";
import DetailView from "@/components/detail-view";
export function generateStaticParams() { return packages.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const p = packages.find(p => p.slug === slug); return { title: p?.title || "Package", description: p?.description }; }
export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = packages.find(p => p.slug === slug); if (!item) notFound(); return <DetailView item={item} />; }
