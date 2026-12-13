"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Service, Package } from "@/lib/studio";
import { AddButton } from "./providers";
import { Reveal } from "./ui";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return <Reveal delay={Math.min(index * 0.05, 0.25)} className="service-card"><Link href={`/services/${service.slug}`} className="service-image"><img src={service.image} alt={`${service.title} — visual inspiration`} loading="lazy" /><span className="service-number">0{index + 1}</span><span className="image-arrow"><ArrowUpRight size={22} /></span><div className="service-overlay"><span className="card-eyebrow">{service.category}</span><h3>{service.title}</h3><p>{service.short}</p></div></Link><div className="service-card-body"><span className="card-eyebrow">{service.category}</span><h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3><p>{service.short}</p><div className="card-actions"><Link href={`/services/${service.slug}`} className="text-link">Explore Service <ArrowUpRight size={15} /></Link><AddButton id={service.slug} /></div><Link href={`/contact?service=${service.slug}`} className="card-quote">Request a Quote <ArrowUpRight size={13} /></Link></div></Reveal>;
}

export function PackageCard({ item, index = 0 }: { item: Package; index?: number }) {
  return <Reveal delay={Math.min(index * 0.05, 0.2)} className="package-card"><Link className="package-image" href={`/packages/${item.slug}`}><img src={item.image} alt={`${item.title} — visual inspiration`} loading="lazy" />{item.label && <span className="package-label">{item.label}</span>}<span className="image-arrow"><ArrowUpRight size={23} /></span></Link><div className="package-body"><span className="card-eyebrow">THE JHA JEE COLLECTION</span><h3><Link href={`/packages/${item.slug}`}>{item.title}</Link></h3><p>{item.subtitle}</p><ul>{item.features.slice(0, 3).map(feature => <li key={feature}><Check size={13} />{feature}</li>)}</ul><p className="package-customization"><span>Customize:</span>{item.customization.slice(0, 2).join(" · ")}</p><div className="package-price"><span>Thoughtfully tailored to you</span><strong>Request Custom Quote</strong></div><div className="card-actions"><Link href={`/packages/${item.slug}`} className="text-link">View Details <ArrowUpRight size={15} /></Link><AddButton id={item.slug} kind="package" /></div></div></Reveal>;
}
