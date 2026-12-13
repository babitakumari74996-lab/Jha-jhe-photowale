"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, ShoppingBag } from "lucide-react";
import { Instagram } from "./icons";
import { studio, navigation } from "@/lib/studio";
import { useSelection } from "./providers";

export function Logo({ footer = false }: { footer?: boolean }) {
  return <Link href="/" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="Jha Jee Photowale Studio home"><span className="brand-monogram">J<span>J</span><i /></span><span className="brand-type">Jha Jee<span>PHOTOWALE STUDIO</span></span></Link>;
}
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  useEffect(() => { if (pathname !== "/") return; const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); }); }, { rootMargin: "-20% 0px -55% 0px" }); ["introduction", "services", "packages", "about"].forEach(id => { const node = document.getElementById(id); if (node) observer.observe(node); }); return () => observer.disconnect(); }, [pathname]);
  const { selections, setDrawer } = useSelection();
  useEffect(() => { const scroll = () => setScrolled(window.scrollY > 30); scroll(); window.addEventListener("scroll", scroll, { passive: true }); return () => window.removeEventListener("scroll", scroll); }, []);
  useEffect(() => { if (!mobile) return; const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobile(false); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [mobile]);
  return <header className={`site-header ${scrolled ? "scrolled" : ""} ${pathname !== "/" ? "inner-header" : ""}`}><div className="nav-wrap"><Logo /><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(link => <Link key={link.label} href={link.href} className={pathname === link.href || (link.href === "/" && pathname === "/" && (activeSection === "" || activeSection === "introduction")) || (pathname === "/" && link.href === `/#${activeSection}`) ? "active" : ""}>{link.label}</Link>)}</nav><div className="nav-actions"><button className="selection-trigger" onClick={() => setDrawer(true)} aria-label={`My selection, ${selections.length} items`}><ShoppingBag size={19} strokeWidth={1.5} />{selections.length > 0 && <span>{selections.length}</span>}</button><Link href="/contact" className="button button-gold nav-book">Book Now <ArrowUpRight size={15} /></Link><button className="mobile-toggle icon-button" onClick={() => setMobile(!mobile)} aria-label={mobile ? "Close navigation" : "Open navigation"}>{mobile ? <X /> : <Menu />}</button></div></div>{mobile && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map((link, i) => <Link href={link.href} key={link.label} onClick={() => setMobile(false)}><small>0{i + 1}</small>{link.label}<ArrowUpRight size={22} /></Link>)}<div className="mobile-nav-bottom"><a href={studio.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={18} />{studio.instagram}</a><a href={`tel:${studio.phoneRaw}`}>{studio.phone}</a></div></nav>}</header>;
}
