"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { services, packages } from "@/lib/studio";
import { ServiceCard, PackageCard } from "./cards";

export default function Catalogue({ type }: { type: "services" | "packages" }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = type === "services" ? ["All", "Weddings", "Couples", "Films", "Portraits", "Fashion", "Events", "Albums"] : ["All", "Weddings", "Couples", "Portraits", "Fashion", "Albums"];
  const filteredServices = services.filter(s => (category === "All" || s.category === category) && `${s.title} ${s.description}`.toLowerCase().includes(query.toLowerCase()));
  const filteredPackages = packages.filter(p => (category === "All" || (category === "Weddings" ? p.slug.includes("wedding") && !p.slug.includes("pre") : category === "Couples" ? p.slug.includes("pre-wedding") : category === "Portraits" ? p.slug.includes("maternity") || p.slug.includes("newborn") : category === "Fashion" ? p.slug.includes("fashion") : p.slug.includes("album"))) && `${p.title} ${p.description}`.toLowerCase().includes(query.toLowerCase()));
  const count = type === "services" ? filteredServices.length : filteredPackages.length;
  return <><div className="catalogue-toolbar"><div className="filter-tabs" aria-label="Filter categories">{categories.map(c => <button key={c} className={category === c ? "active" : ""} onClick={() => setCategory(c)}>{c}</button>)}</div><div className="search-field"><Search size={17} /><input aria-label={`Search ${type}`} placeholder={`Search ${type}...`} value={query} onChange={e => setQuery(e.target.value)} />{query && <button onClick={() => setQuery("")} aria-label="Clear search"><X size={15} /></button>}</div></div><div className="catalogue-count"><SlidersHorizontal size={14} />{count} thoughtfully curated {type === "services" ? "experiences" : "collections"}</div>{count ? <div className="cards-grid">{type === "services" ? filteredServices.map((s, i) => <ServiceCard key={s.slug} service={s} index={services.indexOf(s)} />) : filteredPackages.map((p, i) => <PackageCard key={p.slug} item={p} index={i} />)}</div> : <div className="empty-state"><Search size={36} strokeWidth={1} /><h3>No matches, just yet.</h3><p>Try another search or explore a different category.</p><button className="button button-outline" onClick={() => { setQuery(""); setCategory("All"); }}>Reset filters</button></div>}</>;
}
