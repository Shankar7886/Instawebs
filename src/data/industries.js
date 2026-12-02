export const INDUSTRIES = [
  { slug: "professional-services", name: "Professional services", icon: "Briefcase", summary: "Agencies, consultancies and firms that bill for expertise." },
  { slug: "retail", name: "Retail", icon: "Store", summary: "Stores, chains and brands selling in person and online." },
  { slug: "education", name: "Education", icon: "GraduationCap", summary: "Schools, universities and training providers." },
  { slug: "finance", name: "Finance", icon: "Landmark", summary: "Banks, lenders, insurers and accounting firms." },
  { slug: "marketing", name: "Marketing", icon: "Megaphone", summary: "Agencies and in-house marketing teams." },
  { slug: "hospitality", name: "Hospitality", icon: "ConciergeBell", summary: "Hotels, restaurants and travel businesses." },
  { slug: "healthcare", name: "Healthcare", icon: "Stethoscope", summary: "Clinics and providers handling sensitive data." },
  { slug: "manufacturing", name: "Manufacturing", icon: "Factory", summary: "Producers planning materials, floors and supply." },
  { slug: "real-estate", name: "Real estate", icon: "Building2", summary: "Brokers, developers and property managers." },
  { slug: "transportation", name: "Transportation", icon: "Truck", summary: "Carriers, fleets and logistics providers." },
  { slug: "construction", name: "Construction", icon: "HardHat", summary: "Contractors managing crews, sites and bids." },
  { slug: "legal", name: "Legal", icon: "Scale", summary: "Law firms and in-house legal teams." },
];

export const industryBySlug = (slug) => INDUSTRIES.find((i) => i.slug === slug);

export const COMPANY_SIZES = [
  { id: "solo", name: "Freelancers & solo", detail: "1 person" },
  { id: "small", name: "Small business", detail: "2–50 people" },
  { id: "mid", name: "Mid-market", detail: "51–1,000 people" },
  { id: "enterprise", name: "Enterprise", detail: "1,000+ people" },
];

export const PRICING_MODELS = [
  { id: "free", name: "Free" },
  { id: "freemium", name: "Freemium" },
  { id: "subscription", name: "Subscription" },
  { id: "usage", name: "Usage-based" },
  { id: "quote", name: "Custom quote" },
];

export const DEPLOYMENTS = [
  { id: "cloud", name: "Cloud" },
  { id: "on-premise", name: "On-premise" },
];

export const PLATFORMS = ["Web", "iOS", "Android", "Windows", "macOS", "Linux", "API"].map((p) => ({ id: p, name: p }));
