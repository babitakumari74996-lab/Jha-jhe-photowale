"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown, ArrowLeft, ArrowRight, Camera } from "lucide-react";
import { Instagram } from "./icons";
import { images, studio } from "@/lib/studio";

const slides = [
  { image: images.hero, title: "Every Frame", second: "Tells a", accent: "Story.", eyebrow: "PHOTOGRAPHY. CINEMA. EMOTION.", note: "A little magic. A lifetime of memories." },
  { image: images.wedding, title: "Your Love.", second: "Our", accent: "Lens.", eyebrow: "YOUR FOREVER, BEAUTIFULLY FRAMED", note: "The moments that become your forever." },
  { image: images.sunset, title: "Some Moments", second: "Live", accent: "Forever.", eyebrow: "TIMELESS STORIES. HONEST EMOTIONS.", note: "Stories worth feeling, again and again." },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const frame = useRef<HTMLDivElement>(null);

  // Auto-rotate hero slides every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  const reduced = useReducedMotion();
  const slide = slides[index];
  const change = (step: number) => setIndex(i => (i + step + slides.length) % slides.length);
  const tilt = (e: React.MouseEvent<HTMLDivElement>) => { if (reduced || !frame.current || window.innerWidth < 900) return; const rect = e.currentTarget.getBoundingClientRect(); frame.current.style.transform = `rotateY(${((e.clientX - rect.left) / rect.width - 0.5) * 18}deg) rotateX(${((e.clientY - rect.top) / rect.height - 0.5) * -15}deg) rotateZ(-7deg)`; };
  return <section className="hero" aria-label="Cinematic photography"><AnimatePresence mode="sync"><motion.img key={slide.image} src={slide.image} alt={index === 0 ? "Romantic Indian wedding inspiration under warm lantern light" : index === 1 ? "A joyful couple in traditional Indian wedding attire" : "Wedding couple silhouetted in golden sunset light"} className="hero-image" initial={{ opacity: 0, scale: reduced ? 1 : 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }} fetchPriority="high" /></AnimatePresence><div className="hero-shade" /><div className="hero-grain" /><div className="hero-content"><AnimatePresence mode="wait"><motion.div key={index} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45 }}><span className="eyebrow hero-eyebrow"><i />{slide.eyebrow}</span><h1>{slide.title}<br />{slide.second} <em>{slide.accent}</em></h1><p>We don’t just capture moments.<br />We turn your most beautiful memories into timeless art.</p></motion.div></AnimatePresence><div className="hero-actions"><Link href="/portfolio" className="button button-gold">Explore Our Work <ArrowUpRight size={18} /></Link><Link href="/contact" className="button button-outline">Book Your Experience <ArrowUpRight size={18} /></Link></div><div className="hero-location"><span className="location-dot" />PATNA, BIHAR <span className="separator">/</span> STORIES BEYOND BOUNDARIES</div></div>
    <div className="hero-photo-scene" onMouseMove={tilt} onMouseLeave={() => { if (frame.current) frame.current.style.transform = "rotateY(-9deg) rotateX(5deg) rotateZ(-7deg)"; }}><div className="photo-frame-back" /><div className="floating-photo" ref={frame}><img src={images.bride} alt="Editorial bridal portrait inspiration" /><div className="frame-caption"><Camera size={13} /><span>EDITORIAL INSPIRATION</span></div></div><span className="floating-note">{slide.note}</span></div>
    <div className="hero-bottom"><a className="hero-instagram" href={studio.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={16} />{studio.instagram}<ArrowUpRight size={13} /></a></div>
  </section>;
}
