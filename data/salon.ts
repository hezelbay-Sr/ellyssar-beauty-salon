// Data sourced from https://ellyssarbeautysalon.com/ (fetched 2026-07-05).
// Every block below is labeled REAL (pulled directly from their live site) or
// PLACEHOLDER (their real price list exists only as a PDF that couldn't be
// read — confirm real prices/services with the salon before pitching as fact).

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  initials: string;
}

export interface Review {
  name: string;
  text: string;
}

export const salon = {
  // REAL
  name: "Ellyssar Beauty Salon",
  shortName: "Ellyssar",
  tagline: "Step Into a World Where Elegance Meets Perfection",
  subTagline: "Inspired by beauty, perfected by experts",
  logo: "/images/logo.png",

  colors: {
    bg: "#1C1815",
    bgAlt: "#241F1A",
    surface: "#2B2520",
    border: "#3A322A",
    primary: "#1FA872",
    primaryDark: "#12563E",
    primaryLight: "#7FEFC0",
    onPrimary: "#0C2318",
    goldGlow: "#A69373",
    cream: "#F5EFE4",
    text: "#F5EFE4",
    textMuted: "#B7AB9A",
    charcoal: "#0E0D0C",
    cardBlack: "#1B1917",
    emerald: "#1B4332",
    plum: "#3D2354",
  },

  // REAL
  contact: {
    address: "Al Amiri Tower, 104, Tecom, Dubai, UAE",
    phone: "+971 55 667 4872",
    whatsappLink: "https://wa.me/971556674872",
    email: "info@ellyssarbeautysalon.com",
    hours: "Daily · 10:00 AM – 10:00 PM",
    instagram: "https://instagram.com/ellyssar.salon",
    facebook:
      "https://facebook.com/p/Ellyssar-Beauty-Bar-For-the-Love-of-Beauty-100077734370842",
    mapsUrl: "https://share.google/KcASGWbN9lMuHCD0J",
  },

  // REAL — photos downloaded from the salon's own site
  hero: {
    images: ["/images/gallery-2.jpg", "/images/gallery-3.jpg", "/images/gallery-1.jpg"],
  },
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ],

  // REAL — the 11 categories and branded icons are exactly what's on their site
  categories: [
    { id: "hair", name: "Hair Services", image: "/images/cat-hair.png" },
    { id: "facial", name: "Facial Treatments", image: "/images/cat-facial.png" },
    { id: "body", name: "Body Treatment", image: "/images/cat-body.png" },
    { id: "massage", name: "Massage Services", image: "/images/cat-massage.jpg" },
    { id: "headspa", name: "Head Spa", image: "/images/cat-headspa.png" },
    { id: "nails", name: "Nail Services", image: "/images/cat-nails.png" },
    { id: "lashes", name: "EyeLashes", image: "/images/cat-lashes.png" },
    { id: "brows", name: "Brows Services", image: "/images/cat-brows.png" },
    { id: "waxing", name: "Waxing Services", image: "/images/cat-waxing.png" },
    { id: "pmu", name: "Permanent Makeup", image: "/images/cat-pmu.png" },
    { id: "makeuphair", name: "Makeup + Hair", image: "/images/cat-makeuphair.png" },
  ] satisfies Category[],

  // PLACEHOLDER — categories are real, individual services/prices are estimates
  // (their real price list is a PDF too large to read). Confirm before quoting.
  services: {
    hair: [
      { id: "hair-1", name: "Haircut & Blow Dry", price: 180, duration: "60 min" },
      { id: "hair-2", name: "Balayage / Highlights", price: 650, duration: "180 min" },
      { id: "hair-3", name: "Keratin Treatment", price: 700, duration: "150 min" },
    ],
    facial: [
      { id: "facial-1", name: "Signature Hydrating Facial", price: 280, duration: "60 min" },
      { id: "facial-2", name: "Anti-Aging Facial", price: 420, duration: "75 min" },
      { id: "facial-3", name: "Gold Radiance Facial", price: 500, duration: "90 min" },
    ],
    body: [
      { id: "body-1", name: "Body Scrub & Polish", price: 250, duration: "60 min" },
      { id: "body-2", name: "Detox Body Wrap", price: 320, duration: "75 min" },
    ],
    massage: [
      { id: "massage-1", name: "Swedish Relaxation Massage", price: 300, duration: "60 min" },
      { id: "massage-2", name: "Deep Tissue Massage", price: 350, duration: "60 min" },
      { id: "massage-3", name: "Hot Stone Massage", price: 380, duration: "75 min" },
    ],
    headspa: [
      { id: "headspa-1", name: "Japanese Head Spa Ritual", price: 320, duration: "75 min" },
      { id: "headspa-2", name: "Scalp Detox Massage", price: 220, duration: "45 min" },
    ],
    nails: [
      { id: "nails-1", name: "Classic Mani-Pedi", price: 180, duration: "75 min" },
      { id: "nails-2", name: "Russian Manicure", price: 220, duration: "60 min" },
      { id: "nails-3", name: "Gel Extensions", price: 280, duration: "90 min" },
    ],
    lashes: [
      { id: "lashes-1", name: "Classic Lash Extensions", price: 250, duration: "90 min" },
      { id: "lashes-2", name: "Volume Lash Extensions", price: 350, duration: "120 min" },
      { id: "lashes-3", name: "Lash Lift & Tint", price: 180, duration: "60 min" },
    ],
    brows: [
      { id: "brows-1", name: "Brow Shaping & Tint", price: 90, duration: "30 min" },
      { id: "brows-2", name: "Henna Brows", price: 120, duration: "45 min" },
    ],
    waxing: [
      { id: "waxing-1", name: "Full Leg Wax", price: 150, duration: "45 min" },
      { id: "waxing-2", name: "Full Arm Wax", price: 100, duration: "30 min" },
      { id: "waxing-3", name: "Brazilian Wax", price: 180, duration: "30 min" },
    ],
    pmu: [
      { id: "pmu-1", name: "Microblading Brows", price: 800, duration: "120 min" },
      { id: "pmu-2", name: "Lip Blush", price: 900, duration: "120 min" },
    ],
    makeuphair: [
      { id: "mh-1", name: "Occasion Glam (Makeup + Hair)", price: 450, duration: "75 min" },
      { id: "mh-2", name: "Bridal Makeup & Hair", price: 900, duration: "120 min" },
    ],
  } as Record<string, Service[]>,

  // PLACEHOLDER — no staff names are published on the site (one customer review
  // names a real team member, "Henna" — kept below; the other two are generic
  // placeholders to fill out the stylist-selection step).
  stylists: [
    { id: "henna", name: "Henna", role: "Senior Beauty Specialist", initials: "H" },
    { id: "stylist-2", name: "Yasmine", role: "Hair Stylist & Colorist", initials: "Y" },
    { id: "stylist-3", name: "Camille", role: "Skin & Body Therapist", initials: "C" },
  ] satisfies Stylist[],

  // REAL — genuine reviews pulled from the salon's Client Stories page
  reviews: [
    {
      name: "Anika George",
      text: "Ellyssar Salon offers a relaxing vibe with beautiful décor and kind staff. Every detail shows care and effort, from the ambiance to the results — truly one of the best salons around!",
    },
    {
      name: "Omnia Talaat",
      text: "I'm so impressed! I've been coming here for over a year and never felt the need to go elsewhere. Henna is amazing — dedicated, passionate, and skilled. I'm always happy with the results!",
    },
    {
      name: "Xhyne Lacea",
      text: "A relaxing, elegant, and welcoming salon where beauty meets care. Their attention to detail, professionalism, and passion make every treatment exceptional.",
    },
    {
      name: "Lean Sasis",
      text: "Perfect for anyone who wants to feel beautiful and confident! Friendly staff, clean space, and services totally worth your money. Always a pleasant and refreshing experience!",
    },
    {
      name: "Dounia Taha",
      text: "A paradise of beauty! Ellyssar Beauty Salon offers top-quality services with skilled, caring staff. You'll feel like a queen and enjoy an unforgettable, pampering experience.",
    },
  ] satisfies Review[],

  // Fixed structural data — not salon-specific
  times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM", "8:30 PM"],
  steps: ["Category", "Service", "Stylist", "Date & Time", "Details", "Confirm"],
};
