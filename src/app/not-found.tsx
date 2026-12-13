import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function NotFound() { return <main className="not-found"><span className="eyebrow">A FRAME OUT OF PLACE</span><h1>This story hasn’t<br /><em>been captured yet.</em></h1><p>The page you’re looking for may have moved. Let’s get you back to the studio.</p><Link href="/" className="button button-gold">Back to Home <ArrowUpRight size={18} /></Link></main>; }
