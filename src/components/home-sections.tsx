"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft, Camera, Aperture, Film, Heart, Sparkles, Focus, MapPin, Check } from "lucide-react";
import { images, services, packages, studio } from "@/lib/studio";
import { Reveal, SectionHeading } from "./ui";
import { ServiceCard, PackageCard } from "./cards";
import Gallery from "./gallery";
import { WhatsApp } from "./icons";

export function Introduction() {
  return <section className="intro section-pad" id="introduction"><div className="container intro-grid"><Reveal className="intro-images"><div className="intro-image-main"><img src={images.bride} alt="Bridal portrait — editorial inspiration" loading="lazy" /><span className="image-credit">EDITORIAL INSPIRATION</span></div><div className="intro-image-small"><img src={images.ritual} alt="Wedding ceremony details — editorial inspiration" loading="lazy" /></div><div className="intro-stamp"><Aperture size={32} strokeWidth={1} /><span>ARTFULLY CAPTURED.<br />FOREVER CHERISHED.</span></div></Reveal><Reveal className="intro-copy"><span className="eyebrow"><i />THE ART OF PRESERVING MOMENTS</span><h2>More than photographs.<br /><em>A feeling that stays.</em></h2><p>Some moments deserve more than a memory. They deserve to be felt, again and again.</p><p>At Jha Jee Photowale Studio, we bring together thoughtful photography and cinematic storytelling to create images that feel as real as the moments themselves. From intimate beginnings to grand celebrations, your story is always at the heart of our lens.</p><div className="intro-signature"><span>Jha Jee</span><small>PHOTOWALE STUDIO · PATNA</small></div><Link href="/#about" className="text-link">Discover Our Story <ArrowUpRight size={17} /></Link></Reveal></div></section>;
}

export function ServicesSection() {
  return <section className="services-section section-pad" id="services"><div className="container"><SectionHeading eyebrow="EXPERIENCES, NOT JUST SERVICES" title="Your moments." italic="Our craft." description="From the first yes to a lifetime of memories — beautifully captured, thoughtfully told." link="Explore All 11 Services" href="/services" /><div className="cards-grid">{services.slice(0, 6).map((service, index) => <ServiceCard service={service} index={index} key={service.slug} />)}</div><div className="section-bottom"><span>There’s a story in every chapter.</span><Link className="button button-outline" href="/services">Explore All Services <ArrowUpRight size={17} /></Link></div></div></section>;
}

export function PortfolioSection() {
  return <section className="portfolio-section section-pad" id="portfolio"><div className="container"><SectionHeading eyebrow="THE INSPIRATION EDIT" title="Stories through" italic="our lens." description="A moodboard of love, light, and life. Discover the visual world that inspires our approach." link="View Full Gallery" href="/portfolio" /><Gallery /></div></section>;
}

export function PackagesSection() {
  return <section className="packages-section section-pad" id="packages"><div className="container"><SectionHeading eyebrow="THOUGHTFULLY CURATED. PERSONALLY YOURS." title="Extraordinary experiences." italic="Beautifully tailored." description="Choose a collection that speaks to you. We’ll make every detail your own." link="Explore All Packages" href="/packages" /><div className="cards-grid">{packages.slice(0, 3).map((item, i) => <PackageCard item={item} index={i} key={item.slug} />)}</div><p className="package-footnote"><Sparkles size={15} />Every story is unique. All packages are customized with a personal quote — no fixed prices or hidden commitments.</p></div></section>;
}

export function WhyUs() {
  const features = [ { icon: Heart, title: "Emotion comes first", text: "We look beyond the pose, finding the honest connections and fleeting emotions that make your story yours." }, { icon: Film, title: "A cinematic perspective", text: "Considered light, intentional composition, and thoughtful editing bring a timeless feeling to every frame." }, { icon: Focus, title: "Every detail, considered", text: "From our first conversation to the final selection, your vision guides a carefully personalized experience." } ];
  return <section className="why-section section-pad"><div className="container"><SectionHeading eyebrow="THE JHA JEE DIFFERENCE" title="An eye for detail." italic="A heart for stories." centered /><div className="why-grid">{features.map((f, i) => <Reveal key={f.title} delay={i * 0.1} className="why-card"><span className="why-number">0{i + 1}</span><f.icon size={34} strokeWidth={1} /><h3>{f.title}</h3><p>{f.text}</p></Reveal>)}</div></div></section>;
}

export function AboutSection() {
  return <section className="about-section section-pad" id="about"><div className="container about-grid"><Reveal className="about-copy"><span className="eyebrow"><i />ROOTED IN PATNA. INSPIRED BY YOU.</span><h2>A studio with vision.<br /><em>A personal touch.</em></h2><p>Jha Jee Photowale Studio is a photography and cinematography studio based in Kankarbagh, Hanuman Nagar, Patna. Our philosophy is simple: meaningful images begin with real connection.</p><p>We listen first, plan thoughtfully, and make room for the unexpected. Whether it’s a wedding celebration or an intimate portrait session, we approach each experience with care, creativity, and attention to detail.</p><div className="about-values"><span><Check size={15} />Creative storytelling</span><span><Check size={15} />Personalized planning</span><span><Check size={15} />Thoughtful direction</span><span><Check size={15} />Bespoke experiences</span></div><div className="team-note"><Camera size={23} strokeWidth={1} /><div><h4>The people behind the lens</h4><p>Meet your creative team and discuss your vision in a personal studio consultation.</p></div></div>{studio.team.length > 0 && <div className="verified-team">{studio.team.map(member => <div key={member.name}><img src={member.image} alt={member.name} loading="lazy" /><h4>{member.name}</h4><span>{member.role}</span><p>{member.bio}</p></div>)}</div>}<Link href="/contact" className="button button-outline">Let’s Get to Know Each Other <ArrowUpRight size={17} /></Link></Reveal><Reveal className="about-image"><img src={images.camera} alt="Behind-the-scenes photography inspiration — not the studio team" loading="lazy" /><div className="about-image-caption"><span><MapPin size={14} />PATNA, BIHAR</span><p>Made with intention.<br /><em>Captured with feeling.</em></p><small>EDITORIAL BEHIND-THE-SCENES INSPIRATION</small></div></Reveal></div></section>;
}

export function ClientExperiences() {
  const [index, setIndex] = useState(0);
  const verified = studio.testimonials.filter(t => t.verified);
  const statements = verified.length ? verified.map(t => ({ title: t.occasion, text: t.quote, label: `${t.name} · VERIFIED CLIENT` })) : [ { title: "It starts with a conversation.", text: "Tell us what matters to you. We'll listen, understand your vision, and shape a photography experience around it.", label: "PERSONAL CONNECTION" }, { title: "Room to be yourself.", text: "From gentle direction to thoughtful planning, we create space for real emotion, natural moments, and your own kind of beautiful.", label: "A COMFORTABLE EXPERIENCE" }, { title: "Something to hold on to.", text: "A story that feels like you, thoughtfully curated into photographs and films you can return to for years to come.", label: "TIMELESS MEMORIES" } ];

  // Auto-rotate every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % statements.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [statements.length]);

  return <section className="experience-section section-pad"><div className="container"><div className="experience-heading"><span className="eyebrow">THE CLIENT EXPERIENCE</span><span className="small-caps">{verified.length ? "REAL STORIES, SHARED WITH PERMISSION" : "A PERSONAL APPROACH, FROM FIRST HELLO"}</span></div><div className="experience-slider"><button className="circle-button" aria-label="Previous experience philosophy" onClick={() => setIndex((index + statements.length - 1) % statements.length)}><ArrowLeft size={20} /></button><div key={index} className="experience-slide"><span className="quote-mark">"</span><h2>{statements[index].title}</h2><p>{statements[index].text}</p><span className="eyebrow">{statements[index].label}</span><div className="slider-dots">{statements.map((s, i) => <button key={s.label} className={i === index ? "active" : ""} aria-label={`Show philosophy ${i + 1}`} onClick={() => setIndex(i)} />)}</div></div><button className="circle-button" aria-label="Next experience philosophy" onClick={() => setIndex((index + 1) % statements.length)}><ArrowRight size={20} /></button></div><p className="experience-disclaimer">{verified.length ? "Verified client experiences, shared with permission." : "Our approach, not a client testimonial. Verified client experiences are shared only with permission."}</p></div></section>;
}

export function BookingCTA() {
  return <section className="booking-cta"><img src={images.sunset} alt="Romantic sunset inspiration" loading="lazy" /><div className="booking-cta-shade" /><Reveal className="container booking-cta-content"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Let’s Create Something<br /><em>Timeless.</em></h2><p>Your story deserves to be beautifully told. Let’s begin.</p><div className="hero-actions"><Link href="/contact" className="button button-gold">Book Your Session <ArrowUpRight size={18} /></Link><a href={`https://wa.me/${studio.phoneRaw.replace("+", "")}?text=${encodeURIComponent("Hello! I would like to discuss my event with Jha Jee Photowale Studio.")}`} target="_blank" rel="noreferrer" className="button button-outline"><WhatsApp size={18} />Discuss Your Event</a></div></Reveal></section>;
}
