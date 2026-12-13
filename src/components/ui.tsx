"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
export function SectionHeading({ eyebrow, title, italic, description, link, href, centered = false }: { eyebrow: string; title: string; italic?: string; description?: string; link?: string; href?: string; centered?: boolean }) {
  return <Reveal className={`section-heading ${centered ? "centered" : ""}`}><div><span className="eyebrow"><i />{eyebrow}</span><h2>{title} {italic && <em>{italic}</em>}</h2>{description && <p>{description}</p>}</div>{link && href && <Link className="text-link" href={href}>{link}<ArrowUpRight size={18} /></Link>}</Reveal>;
}
export function Photo({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return <img className={className} src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} />;
}
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link>{items.map((item, i) => <span key={i}><span>/</span>{item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}</span>)}</nav>;
}
