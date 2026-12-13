import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { StudioProvider } from "@/components/providers";
import { WhatsApp } from "@/components/icons";
import { studio } from "@/lib/studio";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Jha Jee Photowale Studio | Cinematic Photography in Patna", template: "%s | Jha Jee Photowale Studio" },
  description: "Premium wedding photography, cinematic films, portraits, and personalized photography experiences in Kankarbagh, Patna. Every frame tells a story.",
  keywords: ["Jha Jee Photowale Studio", "wedding photographer Patna", "cinematic wedding films", "photography Kankarbagh", "photography Bihar"],
  openGraph: { title: "Jha Jee Photowale Studio — Every Frame Tells a Story", description: "Photography. Cinema. Emotion. Thoughtfully captured in Patna, Bihar.", type: "website", locale: "en_IN" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link rel="preconnect" href="https://images.pexels.com" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Manrope:wght@400;450;500;550;600;650;700;750&display=swap" /></head><body id="top"><StudioProvider><Header />{children}<Footer /><a className="floating-whatsapp" href={`https://wa.me/${studio.phoneRaw.replace("+", "")}?text=${encodeURIComponent("Hello Jha Jee Photowale Studio! I would love to discuss a photography experience.")}`} target="_blank" rel="noreferrer" aria-label="Chat with the studio on WhatsApp"><WhatsApp size={24} /><span>Let’s talk</span></a></StudioProvider></body></html>;
}
