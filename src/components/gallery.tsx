"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X, Expand, Search } from "lucide-react";
import { gallery } from "@/lib/studio";

export default function Gallery({ full = false }: { full?: boolean }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const categories = ["All", "Weddings", "Couples", "Portraits", "Maternity", "Newborn", "Fashion", "Films", "Events"];
  const filtered = gallery.filter(g => (category === "All" || g.category === category) && (g.title + g.category).toLowerCase().includes(query.toLowerCase()));
  const visible = full ? filtered : filtered.slice(0, 6);
  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const previous = document.body.style.overflow; document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); if (e.key === "ArrowRight") setActive(i => i === null ? null : (i + 1) % visible.length); if (e.key === "ArrowLeft") setActive(i => i === null ? null : (i - 1 + visible.length) % visible.length); if (e.key === "Tab") { const buttons = document.querySelectorAll<HTMLButtonElement>(".lightbox button"); const first = buttons[0]; const last = buttons[buttons.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); } } };
    window.addEventListener("keydown", key); return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", key); };
  }, [active, visible.length]);
  const current = active === null ? null : visible[active];
  return <><div className="gallery-toolbar"><div className="filter-tabs">{categories.map(c => <button key={c} className={category === c ? "active" : ""} onClick={() => { setCategory(c); setActive(null); }}>{c === "All" ? "All Stories" : c}</button>)}</div>{full && <div className="search-field"><Search size={16} /><input aria-label="Search gallery" placeholder="Find inspiration..." value={query} onChange={e => setQuery(e.target.value)} /></div>}</div><div className={`gallery-grid ${full ? "gallery-full" : ""}`}>{visible.map((item, index) => <button key={item.id} className={`gallery-item gallery-item-${index + 1}`} onClick={() => setActive(index)} aria-label={`View ${item.title}`}><img src={item.image} alt={`${item.title} — ${item.category} inspiration`} loading="lazy" /><div className="gallery-overlay"><span>{item.category}</span><h3>{item.title}</h3><Expand size={20} /></div></button>)}</div>{visible.length === 0 && <div className="empty-state"><h3>No images found.</h3><button className="button button-outline" onClick={() => { setQuery(""); setCategory("All"); }}>Reset filters</button></div>}<p className="image-disclaimer">A curated inspiration edit. These photographs are editorial references, not studio client work. Photographer credits appear in the full-screen view.</p><AnimatePresence>{current && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="lightbox-top"><span>THE INSPIRATION EDIT <i> / </i> {String((active || 0) + 1).padStart(2, "0")} — {String(visible.length).padStart(2, "0")}</span><button ref={closeRef} className="icon-button" aria-label="Close gallery" onClick={() => setActive(null)}><X size={27} /></button></div><button className="lightbox-prev icon-button" aria-label="Previous photograph" onClick={() => setActive(i => i === null ? null : (i - 1 + visible.length) % visible.length)}><ArrowLeft size={29} /></button><motion.img key={current.id} src={current.image} alt={current.title} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} /><button className="lightbox-next icon-button" aria-label="Next photograph" onClick={() => setActive(i => i === null ? null : (i + 1) % visible.length)}><ArrowRight size={29} /></button><div className="lightbox-bottom"><div><span className="eyebrow">{current.category}</span><h3>{current.title}</h3></div><a href={current.source} target="_blank" rel="noreferrer">{current.credit} ↗<small>Editorial inspiration · Not studio client work</small></a></div></motion.div>}</AnimatePresence></>;
}
