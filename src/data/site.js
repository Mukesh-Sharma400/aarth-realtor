// Everything about the business lives here. Change a price, phone number or
// name once and every page picks it up.

export const site = {
  name: "Aarth Realtor",
  parent: "A division of Shlok Enterprises",
  // Set NEXT_PUBLIC_SITE_URL in Vercel if the site moves to its own domain.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aarth-realtor.vercel.app",
  experience: "over 30 years",
  area: "Navi Mumbai",
  phone: "+918976630666",
  phoneLabel: "+91 89766 30666",
  email: "aarthrealtor@gmail.com",
  instagram: "https://www.instagram.com/aarthrealtor/",
  facebook: "https://www.facebook.com/profile.php?id=61587821705370",
  address: {
    lines: [
      "Shree Siddhivinayak CHS Pvt Ltd",
      "Shop No. 02, Plot No. 31, Sector 24",
      "Ulwe, Navi Mumbai 410206",
    ],
    street: "Shree Siddhivinayak CHS Pvt Ltd, Shop No. 02, Plot No. 31, Sector 24",
    locality: "Ulwe, Navi Mumbai",
    postcode: "410206",
  },
  description:
    "Buy or rent flats and offices in Navi Mumbai with Aarth Realtor. Over 30 years of experience helping home buyers, tenants and investors.",
};

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address.lines.join(", "),
)}`;

export const pages = [
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const strengths = [
  {
    title: "Consulting",
    text: "We study the market with you, so you know when to buy, when to sell and what a property is really worth.",
  },
  {
    title: "Sales",
    text: "We handle the whole sale of homes and commercial property: a fair price, low costs and a clear title.",
  },
  {
    title: "Investment advice",
    text: "We point you to reliable developers and good locations, with the long term in mind.",
  },
];

export const jobs = [
  "Sales Executive",
  "Pre-sales",
  "Closing Manager",
  "Sourcing Manager",
  "CRM Executive",
  "Sales Manager",
];

export const services = [
  "Property sales",
  "Property leasing",
  "Investment advisory",
  "Property valuation",
  "Legal assistance",
  "Property management",
  "Project marketing",
  "Tenant screening",
];

export const director = { name: "Tushar Khatri", role: "Managing Director" };

export const team = [
  { name: "Tannu Sharma", role: "Director" },
  { name: "Shlok Khatri", role: "Digital Marketing" },
  { name: "Tejas Kaushik", role: "Sales Executive" },
  { name: "Kushal Gandhi", role: "Sales Executive & IT" },
];

export const reviews = [
  {
    name: "Anjali Gupta",
    role: "Home owner",
    text: "Transparent, honest, and efficient. I highly recommend Aarth Realtor for anyone looking for residential properties in the city.",
  },
  {
    name: "Sunil Verma",
    role: "Business owner",
    text: "Aarth Realtor helped me find the perfect commercial space for my business. Their advisory team is exceptional and very professional.",
  },
  {
    name: "Robert D'Souza",
    role: "Investor",
    text: "Strategic advice that actually works. My real estate portfolio has grown significantly since I started consulting with Tushar and his team.",
  },
];
