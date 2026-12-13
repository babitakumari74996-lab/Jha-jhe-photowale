"use client";

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { X, Check, ArrowUpRight, ShoppingBag, Trash2, Plus } from "lucide-react";
import Link from "next/link";
import { packages, services } from "@/lib/studio";

export type Selection = { key: string; kind: "service" | "package"; title: string; options: string[] };
type SelectionContextType = {
  selections: Selection[]; ready: boolean; toggle: (key: string, kind: "service" | "package") => void;
  remove: (key: string) => void; clear: () => void; setOptions: (key: string, options: string[]) => void;
  drawer: boolean; setDrawer: (open: boolean) => void; toast: string; notify: (message: string) => void;
};
const SelectionContext = createContext<SelectionContextType | null>(null);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [selections, setSelections] = useState<Selection[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem("jjp-selection") || "[]"); if (Array.isArray(saved)) setSelections(saved.filter((s: Selection) => s && typeof s.key === "string" && typeof s.title === "string" && Array.isArray(s.options) && (s.kind === "service" || s.kind === "package"))); } catch { /* A blocked storage setting should not prevent browsing. */ }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) { try { localStorage.setItem("jjp-selection", JSON.stringify(selections)); } catch { /* Selection remains available in memory. */ } } }, [selections, hydrated]);
  useEffect(() => { if (!toast) return; const timeout = setTimeout(() => setToast(""), 3500); return () => clearTimeout(timeout); }, [toast]);
  useEffect(() => { if (!drawer) return; const previousFocus = document.activeElement as HTMLElement | null; const close = document.querySelector<HTMLButtonElement>(".selection-drawer .icon-button"); close?.focus(); const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDrawer(false); if (e.key === "Tab") { const nodes = document.querySelectorAll<HTMLElement>(".selection-drawer button, .selection-drawer a"); const first = nodes[0]; const last = nodes[nodes.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); } } }; document.addEventListener("keydown", onKey); const prev = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; previousFocus?.focus(); }; }, [drawer]);
  const notify = useCallback((message: string) => setToast(message), []);
  const toggle = useCallback((key: string, kind: "service" | "package") => {
    const item = kind === "service" ? services.find(s => s.slug === key) : packages.find(p => p.slug === key);
    if (!item) return;
    setSelections(current => current.some(s => s.key === key) ? current.filter(s => s.key !== key) : [...current, { key, kind, title: item.title, options: [] }]);
  }, []);
  const remove = useCallback((key: string) => setSelections(current => current.filter(s => s.key !== key)), []);
  const clear = useCallback(() => setSelections([]), []);
  const setOptions = useCallback((key: string, options: string[]) => setSelections(current => current.map(s => s.key === key ? { ...s, options } : s)), []);
  return <MotionConfig reducedMotion="user"><SelectionContext.Provider value={{ selections, ready: hydrated, toggle, remove, clear, setOptions, drawer, setDrawer, toast, notify }}>
    {children}
    <AnimatePresence>
      {drawer && <><motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} /><motion.aside className="selection-drawer" role="dialog" aria-modal="true" aria-label="My selection" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.3 }}>
        <div className="drawer-heading"><div><span className="eyebrow">CURATED BY YOU</span><h2>My selection <span>({selections.length})</span></h2></div><button className="icon-button" aria-label="Close selection" onClick={() => setDrawer(false)}><X size={22} /></button></div>
        <p className="muted">A little of everything you love. Review your choices and tell us about your occasion.</p>
        <div className="drawer-items">{selections.length ? selections.map(s => { const item = s.kind === "service" ? services.find(i => i.slug === s.key) : packages.find(i => i.slug === s.key); return <div className="drawer-item" key={s.key}><img src={item?.image} alt={s.title} /><div><small>{s.kind === "service" ? "PHOTOGRAPHY SERVICE" : "CURATED PACKAGE"}</small><h3>{s.title}</h3><p>Request Custom Quote</p>{s.options.length > 0 && <p className="muted">{s.options.join(" · ")}</p>}</div><button className="icon-button" aria-label={`Remove ${s.title}`} onClick={() => remove(s.key)}><Trash2 size={17} /></button></div>; }) : <div className="empty-selection"><ShoppingBag size={42} strokeWidth={1} /><h3>Your story starts here.</h3><p>Explore our services and add what speaks to you.</p><Link href="/services" className="button button-gold" onClick={() => setDrawer(false)}>Explore Services <ArrowUpRight size={16} /></Link></div>}</div>
        {selections.length > 0 && <div className="drawer-bottom"><div className="selection-note"><Check size={16} /><span>Everything is tailored. No payment required.</span></div><Link href="/contact" className="button button-gold" onClick={() => setDrawer(false)}>Request a Quote <ArrowUpRight size={18} /></Link><Link href="/selection" className="text-link" onClick={() => setDrawer(false)}>Review my selection <ArrowUpRight size={15} /></Link><button className="text-link muted" onClick={clear}>Clear selection</button></div>}
      </motion.aside></>}
      {toast && <motion.div role="status" className="toast" style={{ x: "-50%" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><Check size={18} />{toast}<button onClick={() => setToast("")} aria-label="Dismiss notification"><X size={15} /></button></motion.div>}
    </AnimatePresence>
  </SelectionContext.Provider></MotionConfig>;
}

export function useSelection() { const context = useContext(SelectionContext); if (!context) throw new Error("useSelection must be inside StudioProvider"); return context; }

export function AddButton({ id, kind = "service", className = "", children }: { id: string; kind?: "service" | "package"; className?: string; children?: ReactNode }) {
  const { selections, toggle, notify } = useSelection();
  const selected = selections.some(s => s.key === id);
  return <button className={`add-button ${selected ? "is-added" : ""} ${className}`} onClick={() => { toggle(id, kind); notify(selected ? "Removed from your selection" : "Added to your selection"); }}>{selected ? <Check size={15} /> : <Plus size={15} />}{children || (selected ? "Added to Enquiry" : "Add to Enquiry")}</button>;
}
