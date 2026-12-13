export const studio = {
  name: "Jha Jee Photowale Studio",
  shortName: "Jha Jee",
  tagline: "PHOTOWALE STUDIO",
  phone: "+91 91550 84488",
  phoneRaw: "+919155084488",
  instagram: "@jhajeephotowale",
  instagramUrl: "https://www.instagram.com/jhajeephotowale/",
  address: "Kankarbagh, Hanuman Nagar, Patna, Bihar, India",
  city: "Patna, Bihar",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kankarbagh+Hanuman+Nagar+Patna+Bihar+India",
  team: [] as { name: string; role: string; bio: string; image: string }[],
  testimonials: [] as { name: string; occasion: string; quote: string; verified: boolean }[],
};

export const photo = (id: string, width = 1200, height = 800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${height}`;
export const images = {
  hero: photo("38823745", 2000, 1300),
  wedding: photo("16632447", 1000, 1200),
  bride: photo("29370687", 900, 1200),
  ritual: photo("4128977", 900, 1100),
  couple: photo("27443852", 1000, 1200),
  sunset: photo("39925063", 1200, 900),
  hands: photo("18897125", 900, 1000),
  event: photo("17312688", 1200, 900),
  maternity: photo("28286325", 900, 1200),
  newborn: photo("37298569", 900, 1200),
  fashion: photo("38290945", 900, 1200),
  bw: photo("11516390", 1200, 900),
  album: photo("4553502", 1000, 800),
  camera: photo("11157593", 1200, 900),
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  category: string;
  highlights: string[];
  customization: string[];
  faq: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "wedding-photography", title: "Wedding Photography", short: "Your forever, beautifully framed.",
    description: "From the quiet anticipation before the ceremony to the last dance, we approach your wedding as a story worth telling beautifully. Our photography balances heartfelt candid moments, thoughtful portraits, and the traditions that make your celebration yours.",
    image: images.wedding, category: "Weddings", highlights: ["Thoughtful bridal and groom portraits", "Authentic ceremony and family moments", "Candid celebrations and meaningful details"],
    customization: ["Single or multiple event coverage", "Photography team size", "Pre-wedding consultation", "Album design and print options"],
    faq: [{ question: "Can you cover multiple wedding events?", answer: "Yes. Tell us about your ceremonies, dates, and venues. We will recommend a tailored coverage plan for your celebration." }, { question: "Do you travel outside Patna?", answer: "Travel can be discussed for destination weddings and events. Any travel requirements will be included in your custom quote." }],
  },
  {
    slug: "pre-wedding-photography", title: "Pre-Wedding Photography", short: "A little adventure. A lot of love.",
    description: "Make space for the two of you before the celebration begins. We plan a relaxed, personality-led shoot around your connection, with creative direction, considered locations, and natural moments you will love looking back on.",
    image: images.couple, category: "Couples", highlights: ["Location and mood-board planning", "Natural posing guidance", "A mix of editorial and candid portraits"],
    customization: ["Outdoor or studio location", "Multiple outfit changes", "Sunrise or sunset sessions", "Save-the-date image selection"],
    faq: [{ question: "We are not comfortable posing. Can you help?", answer: "Absolutely. We guide you with gentle prompts and movement so you can feel at ease and look like yourselves." }, { question: "Can we suggest a location?", answer: "Yes. Share your ideas and we will discuss permissions, light, travel, and the best time to shoot." }],
  },
  {
    slug: "cinematic-wedding-films", title: "Cinematic Wedding Films", short: "Not just a film. A feeling.",
    description: "Your wedding deserves more than a recording. We shape an emotive film around voices, atmosphere, music, and the moments between moments—so you can relive not only what happened, but how it felt.",
    image: images.sunset, category: "Films", highlights: ["Story-led cinematic coverage", "Atmospheric sound and detail shots", "Thoughtful editing and color grading"],
    customization: ["Highlight film and longer edits", "Drone coverage subject to permissions", "Ceremony and speech coverage", "Photography and film combinations"],
    faq: [{ question: "Can photography and film be booked together?", answer: "Yes. We can coordinate a combined team and discuss a cohesive creative direction for both." }, { question: "What does a film include?", answer: "Film length, coverage, revisions, and delivery are agreed in your custom proposal. Nothing is assumed or guaranteed before confirmation." }],
  },
  {
    slug: "candid-photography", title: "Candid Photography", short: "The moments in between.",
    description: "The spontaneous laugh, a quiet glance, the embrace you did not see coming. Our candid approach stays unobtrusive while looking for genuine emotion and the little details that make a day unforgettable.",
    image: images.bw, category: "Weddings", highlights: ["Unobtrusive, observational coverage", "Natural expressions and real emotion", "Beautifully composed in-between moments"],
    customization: ["Dedicated candid photographer", "Family and guest coverage", "Black-and-white selections", "Combined traditional coverage"],
    faq: [{ question: "Is candid photography the same as documentary photography?", answer: "It shares the same intention: authentic moments. We combine observation with gentle creative direction when needed." }, { question: "Will family portraits still be covered?", answer: "Yes. We can include a planned portrait window alongside candid coverage." }],
  },
  {
    slug: "traditional-photography", title: "Traditional Photography", short: "Every ritual. Every loved one.",
    description: "A considered record of your most meaningful traditions, family groups, and ceremonial details. We help organize the important portraits without losing the warmth and energy of the celebration.",
    image: images.ritual, category: "Weddings", highlights: ["Ceremony and ritual documentation", "Organized family group portraits", "Well-lit formal images"],
    customization: ["Family portrait list planning", "Additional event days", "On-site lighting setup", "Print-ready image selections"],
    faq: [{ question: "Can you work with a family portrait list?", answer: "Yes. Share your list before the event and nominate a family member to help bring groups together." }, { question: "Can this be combined with candid photography?", answer: "Yes. Many couples prefer a blend of formal family portraits and spontaneous storytelling." }],
  },
  {
    slug: "maternity-photography", title: "Maternity Photography", short: "A beautiful new beginning.",
    description: "Celebrate the anticipation, strength, and tenderness of becoming a parent. Our maternity sessions are calm, unhurried, and thoughtfully styled to reflect your own sense of beauty and connection.",
    image: images.maternity, category: "Portraits", highlights: ["Comfort-first posing and lighting", "Partner and family portraits", "Soft, timeless color or monochrome"],
    customization: ["Studio or outdoor portraits", "Partner and sibling inclusion", "Wardrobe and styling guidance", "Fine-art print options"],
    faq: [{ question: "When should I plan a maternity session?", answer: "Many clients choose the later second or early third trimester, but your comfort comes first. We will plan around your preferences and advice from your healthcare provider." }, { question: "Can my partner join the session?", answer: "Of course. Partners and children are welcome; let us know who will attend when you enquire." }],
  },
  {
    slug: "newborn-baby-photography", title: "Newborn & Baby Photography", short: "Small moments. Infinite love.",
    description: "Tiny fingers, sleepy smiles, and your first days together. We create gentle, baby-led portraits with a focus on comfort, safety, and the quiet magic of this fleeting chapter.",
    image: images.newborn, category: "Portraits", highlights: ["Baby-led, unhurried sessions", "Simple, gentle styling", "Parent and sibling portraits"],
    customization: ["At-home or studio session", "Family portraits", "Neutral styling palette", "Newborn keepsake albums"],
    faq: [{ question: "How do you plan around a baby's routine?", answer: "We allow room for feeding, settling, and breaks. Your baby's comfort guides the pace of the session." }, { question: "Is there an ideal age for a newborn shoot?", answer: "Tell us your baby's age and preferences. We can discuss a suitable approach for newborns and older babies alike." }],
  },
  {
    slug: "fashion-model-portfolio", title: "Fashion & Model Portfolio", short: "Your presence. Your perspective.",
    description: "Build a portfolio that feels unmistakably you. From expressive headshots to full-length editorial looks, we help models and creatives create a cohesive visual identity with intentional styling and confident direction.",
    image: images.fashion, category: "Fashion", highlights: ["Editorial and full-length portraits", "Headshots and expressive close-ups", "Creative lighting and art direction"],
    customization: ["Multiple looks and outfit changes", "Studio or location concepts", "Styling and mood-board planning", "Portfolio image selections"],
    faq: [{ question: "Can you help plan a concept for my portfolio?", answer: "Yes. Share your inspiration and intended use, and we can shape a creative direction together." }, { question: "Do you offer commercial usage?", answer: "Usage requirements should be discussed before the session and clearly included in your custom agreement." }],
  },
  {
    slug: "engagement-photography", title: "Engagement Photography", short: "The beginning of forever.",
    description: "An intimate celebration deserves an equally thoughtful story. We capture the excitement, family connections, and beautiful details of your engagement with a blend of candid storytelling and polished portraits.",
    image: images.hands, category: "Couples", highlights: ["Ring exchange and ceremony moments", "Couple portraits and family groups", "Decor, styling, and celebration details"],
    customization: ["Event coverage hours", "Couple portrait session", "Photo and film combination", "Engagement announcement images"],
    faq: [{ question: "Can we include a portrait session before the event?", answer: "Yes. We can plan a separate portrait window if the venue and schedule allow." }, { question: "Can you cover a small, intimate engagement?", answer: "Absolutely. We tailor the coverage to the scale and atmosphere of your celebration." }],
  },
  {
    slug: "event-photography", title: "Event Photography", short: "Big occasions. Lasting impressions.",
    description: "From milestone celebrations to brand gatherings, we document the people, atmosphere, and details that bring an event to life. Every coverage plan is shaped around your schedule and what matters most to you.",
    image: images.event, category: "Events", highlights: ["Event atmosphere and key moments", "Guest and group portraits", "Venue, decor, and detail coverage"],
    customization: ["Coverage duration", "Additional photographers", "Corporate or personal events", "Social-ready image selections"],
    faq: [{ question: "What types of events do you cover?", answer: "We discuss private celebrations, cultural events, and brand gatherings. Share your event details so we can recommend the right approach." }, { question: "Can you follow a detailed event schedule?", answer: "Yes. We encourage sharing a schedule and key moments in advance so coverage is carefully coordinated." }],
  },
  {
    slug: "premium-photo-albums", title: "Premium Photo Albums", short: "Memories, made to be held.",
    description: "Give your photographs a beautiful home. We help curate, sequence, and design an album that feels personal, tactile, and timeless, with material and layout options discussed as part of your custom quote.",
    image: images.album, category: "Albums", highlights: ["Story-led image selection and layout", "Thoughtfully curated cover options", "Print and material consultation"],
    customization: ["Album size and page count", "Cover materials and finishes", "Parent and companion albums", "Custom text and presentation box"],
    faq: [{ question: "Can you design an album from our studio photographs?", answer: "Yes. We can discuss image selection and design for photographs from your session with us." }, { question: "Are materials and delivery times fixed?", answer: "No. Material availability, design approval, and production timelines are confirmed in your custom proposal." }],
  },
];

export type Package = { slug: string; title: string; subtitle: string; description: string; image: string; features: string[]; customization: string[]; serviceSlugs: string[]; label?: string };
export const packages: Package[] = [
  { slug: "wedding-photography-collection", title: "Wedding Photography Collection", subtitle: "For your once-in-a-lifetime story", description: "A thoughtfully planned photography experience for the people, traditions, and moments that make your wedding yours.", image: images.wedding, features: ["Wedding consultation and planning", "Candid and traditional coverage options", "Editing and gallery consultation"], customization: ["Events and coverage hours", "Photography team size", "Album and print add-ons"], serviceSlugs: ["wedding-photography"], label: "SIGNATURE COLLECTION" },
  { slug: "wedding-photo-cinematic-film", title: "Wedding Photography + Cinematic Film", subtitle: "See it. Feel it. Relive it.", description: "A coordinated photography and film experience that tells your story through stills, movement, and sound.", image: images.ritual, features: ["Coordinated photo and film team", "Story-led creative direction", "Custom film and photography scope"], customization: ["Film length and formats", "Coverage days", "Drone and album options"], serviceSlugs: ["wedding-photography", "cinematic-wedding-films"], label: "THE COMPLETE STORY" },
  { slug: "pre-wedding-experience", title: "Pre-Wedding Experience", subtitle: "Just you, and your story", description: "A relaxed, creatively directed couple session at a location that reflects your connection.", image: images.couple, features: ["Creative consultation", "Location and styling guidance", "Curated portrait selection"], customization: ["Outdoor or studio", "Outfit changes", "Cinematic short film add-on"], serviceSlugs: ["pre-wedding-photography"] },
  { slug: "maternity-portrait-experience", title: "Maternity Portrait Experience", subtitle: "An extraordinary new chapter", description: "An unhurried session celebrating motherhood, connection, and the anticipation of what comes next.", image: images.maternity, features: ["Comfort-first portrait session", "Partner and family inclusion", "Natural and editorial portraits"], customization: ["Location and styling", "Family participation", "Fine-art prints"], serviceSlugs: ["maternity-photography"] },
  { slug: "newborn-photography-session", title: "Newborn Photography Session", subtitle: "Little details, lasting memories", description: "Gentle, baby-led portraits that preserve your family's first chapter with warmth and care.", image: images.newborn, features: ["Baby-led session planning", "Family and sibling portraits", "Simple, timeless styling"], customization: ["At-home or studio", "Album options", "Sibling inclusion"], serviceSlugs: ["newborn-baby-photography"] },
  { slug: "fashion-portfolio-experience", title: "Fashion Portfolio Experience", subtitle: "Make your presence unmistakable", description: "A visually cohesive portfolio for models and creatives, shaped by a clear concept and confident direction.", image: images.fashion, features: ["Creative direction and mood board", "Headshots and full-length looks", "Portfolio image curation"], customization: ["Looks and outfit changes", "Location or studio", "Commercial usage requirements"], serviceSlugs: ["fashion-model-portfolio"] },
  { slug: "premium-album-collection", title: "Premium Album Collection", subtitle: "A story worth holding", description: "Beautifully sequenced photographs, considered materials, and a tangible keepsake made to last.", image: images.album, features: ["Image curation and album layout", "Material and cover consultation", "Custom design approval"], customization: ["Size and page count", "Cover and finish", "Parent album copies"], serviceSlugs: ["premium-photo-albums"] },
];

export type GalleryItem = { id: string; title: string; category: string; image: string; credit: string; source: string };
export const gallery: GalleryItem[] = [
  { id: "1", title: "A moment, forever", category: "Weddings", image: images.wedding, credit: "Rupinder Korpal / Pexels", source: "https://www.pexels.com/photo/16632447/" },
  { id: "2", title: "The quiet before forever", category: "Portraits", image: images.bride, credit: "SKG Photography / Pexels", source: "https://www.pexels.com/photo/29370687/" },
  { id: "3", title: "Where our story begins", category: "Couples", image: images.couple, credit: "Sabir Khan Shourov / Pexels", source: "https://www.pexels.com/photo/27443852/" },
  { id: "4", title: "A promise, in the details", category: "Weddings", image: images.ritual, credit: "Rani Sahu / Pexels", source: "https://www.pexels.com/photo/4128977/" },
  { id: "5", title: "The light between us", category: "Films", image: images.sunset, credit: "Chuot Anhls / Pexels", source: "https://www.pexels.com/photo/39925063/" },
  { id: "6", title: "A new kind of love", category: "Maternity", image: images.maternity, credit: "Chris wade NTEZICIMPA / Pexels", source: "https://www.pexels.com/photo/28286325/" },
  { id: "7", title: "Little beginnings", category: "Newborn", image: images.newborn, credit: "CAMERA TREASURE / Pexels", source: "https://www.pexels.com/photo/37298569/" },
  { id: "8", title: "An expression of you", category: "Fashion", image: images.fashion, credit: "Esra Saltürk / Pexels", source: "https://www.pexels.com/photo/38290945/" },
  { id: "9", title: "The joy of together", category: "Events", image: images.event, credit: "Suraj galgale / Pexels", source: "https://www.pexels.com/photo/17312688/" },
  { id: "10", title: "Timeless in black and white", category: "Couples", image: images.bw, credit: "Mihai / Pexels", source: "https://www.pexels.com/photo/11516390/" },
  { id: "11", title: "The smallest traditions", category: "Weddings", image: images.hands, credit: "Keyur Mali / Pexels", source: "https://www.pexels.com/photo/18897125/" },
  { id: "12", title: "Under the evening lights", category: "Couples", image: images.hero, credit: "Ajay Gill / Pexels", source: "https://www.pexels.com/photo/38823745/" },
];

export const navigation = [
  { label: "Home", href: "/" }, { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/portfolio" }, { label: "Packages", href: "/#packages" },
  { label: "About Studio", href: "/#about" }, { label: "Contact", href: "/contact" },
];
export const eventTypes = ["Wedding", "Pre-Wedding", "Engagement", "Maternity", "Newborn & Baby", "Fashion & Portfolio", "Event", "Album", "Other"];
