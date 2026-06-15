import { FloorPlan, BlogArticle, Testimonial } from "./types";

export const FLOOR_PLANS: FloorPlan[] = [
  {
    id: "3br-modern-bungalow",
    name: "Classic 3-Bedroom Family Bungalow",
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 90,
    type: "Bungalow",
    estimatedCostMinUGX: 35000000,
    estimatedCostMaxUGX: 45000000,
    foundation: "Strip Foundation",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80&w=600",
    floorPlanImage: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=400",
    description: "The most sought-after plan for suburban developments in Kampala. Features a balanced master suite with an attached bathroom, two children's spacious bedrooms, utility lobby, open dining/living area, and a traditional front veranda.",
    features: ["Attached veranda", "Dedicated store/pantry", "Spacious open plan living", "Optimal cross-ventilation"],
    dimensions: "12.5m x 8.0m",
    recommendedPlotSize: "50ft x 100ft (Standard Plot)"
  },
  {
    id: "2br-modern-home",
    name: "Modern 2-Bedroom Compact Villa",
    bedrooms: 2,
    bathrooms: 1.5,
    areaSqm: 60,
    type: "Bungalow",
    estimatedCostMinUGX: 18000000,
    estimatedCostMaxUGX: 25000000,
    foundation: "Raft Foundation (Slab-on-grade)",
    image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=600",
    floorPlanImage: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=400",
    description: "An incredibly cost-effective, stylish two-bedroom layout suited for newlyweds or building single-unit rental properties inside Wakiso and Mukono. Optimized to reduce brick waste and roofing structural spans.",
    features: ["Low span roof design", "Combined kitchen & dining", "Rear utility wet yard", "Rainwater catchment alignment"],
    dimensions: "9.5m x 6.5m",
    recommendedPlotSize: "50ft x 50ft (Half Plot)"
  },
  {
    id: "4br-storey-detached",
    name: "Two-Storey 4BR Semi-Detached Villa",
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 140,
    type: "Storey",
    estimatedCostMinUGX: 50000000,
    estimatedCostMaxUGX: 95000000,
    foundation: "Pad Foundation + Reinforced Ground Beam",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    floorPlanImage: "https://images.unsplash.com/photo-1545641203-7d072a14e3b2?auto=format&fit=crop&q=80&w=400",
    description: "A gorgeous, high-value premium multi-generational home designed for maximum space utility on standard urban plots. Ground floor features 1 guest suite, open public zones; first floor accommodates 3 private bedrooms including master suite & viewing balcony.",
    features: ["Stately open kitchen bar", "First-floor lounge balcony", "Concrete pad columns", "Deep sun shading overhangs"],
    dimensions: "10.0m x 8.5m",
    recommendedPlotSize: "50ft x 80ft or 50ft x 100ft"
  },
  {
    id: "1br-starter-cottage",
    name: "1-Bedroom Affordable Starter Cottage",
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 35,
    type: "Starter",
    estimatedCostMinUGX: 8000000,
    estimatedCostMaxUGX: 14000000,
    foundation: "Strip Foundation (Dry-stone subbase)",
    image: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&q=80&w=600",
    floorPlanImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=400",
    description: "The ultimate solution to escape rental fees. This unit is structurally sound, uses simple roof trusses, and can be easily extended into a 2 or 3 bedroom bungalow in the future when finances permit.",
    features: ["Modular design for future extension", "Low ceiling mass", "Simple columnless walls", "Quick build time (~3 weeks)"],
    dimensions: "7.0m x 5.0m",
    recommendedPlotSize: "30ft x 40ft minimum"
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "save-on-cement",
    title: "How to Save up to 20% on Cement in Kampala Districts",
    summary: "Learn the smart purchasing structures, differences between Pozzolana vs. OPC, and dry-season bricklaying schedules that saving money.",
    category: "Cost Saving",
    readTime: "4 min read",
    publishedDate: "June 10, 2026",
    content: "Building on a budget is highly dependent on how your project manages masonry operations...",
    sections: [
      {
        heading: "Pozzolana vs Ordinary Portland Cement (OPC)",
        paragraphs: [
          "Most builders default to expensive OPC cement (e.g. Tororo Premium or Simba Class 42.5) for every stage of building. However, Pozzolana cement (Class 32.5) is lighter, 3,000 to 5,000 UGX cheaper per bag, and performs exceptionally well for brick laying, internal and external wall plastering, and floor screeding.",
          "OPC should be reserved exclusively for heavy structural areas: foundation footings, concrete pillars, floor slabs, and suspended ring beams where high initial compressive strength is structurally vital."
        ]
      },
      {
        heading: "Timing Your Purchases",
        paragraphs: [
          "The rainy seasons in Uganda (September-November and March-May) often disrupt supply chains and raise transportation costs. Buy your bricklaying cement toward the beginning of the dry season when hardware shops are overstocked and transport routes are clear."
        ]
      }
    ]
  },
  {
    id: "clay-soil-foundations",
    title: "Essential Foundation Tips for Uganda's Clay Soils",
    summary: "Swampy and clay terrains like parts of Wakiso and Mukono demand correct engineering. Learn to choose Strip vs. Raft foundations.",
    category: "Engineering",
    readTime: "5 min read",
    publishedDate: "June 1, 2026",
    content: "Clay soil expands when wet and contracts drastically during dry spells...",
    sections: [
      {
        heading: "The Threat of Cracking Walls",
        paragraphs: [
          "In many Kampala suburbs (such as Kigo, Munyonyo, or Lubowa), heavy black cotton or red clay soils are typical. Standard shallow masonry block foundations quickly shift, leading to massive diagonal cracks on walls within a year.",
          "To avoid this, a technical surveyor must check moisture limits. Enjo standard models accommodate a reinforced strip foundation using steel rebar mesh (BRC mesh) and concrete grade 20."
        ]
      },
      {
        heading: "When to Opt for a Raft Foundation (Slab-on-Grade)",
        paragraphs: [
          "When soils are moderately clayish, a Raft Foundation is actually cheaper than digging very deep trenches. It acts as a single rigid monolithic sheet of concrete that floats safely on the expansion bed."
        ]
      }
    ]
  },
  {
    id: "roofing-materials-compared",
    title: "Roofing Options and True Price Comparison Under UGX 5 Million",
    summary: "An objective financial breakdown of Gauge 28 vs Gauge 30 prepainted iron sheets and clay tiles from local suppliers.",
    category: "Materials",
    readTime: "3 min read",
    publishedDate: "May 25, 2026",
    content: "The roof takes up a huge chunk of your residential construction budget...",
    sections: [
      {
        heading: "Gauge 28 vs. Gauge 30 prepainted sheets",
        paragraphs: [
          "Gauge 28 iron sheets (which are thicker, around 0.32mm) are more durable and generate less acoustic rain noise, costing approximately 48,000 to 55,000 UGX. Gauge 30 sheets (thicker number means thinner sheets) cost ~38,000 UGX, saving you up to 1.5M UGX across a 90 sqm bungalow roof.",
          "Enjo architectural advice advises Gauge 30 sheets ONLY if your roof has a pitch greater than 25 degrees, ensuring fast water runoff to prevent oxidation and rusting."
        ]
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Wasswa Stephen",
    role: "Property Owner",
    district: "Wakiso District",
    text: "Enjo's floor plans transformed my building experience. I bought the 3-Bedroom Bungalow plan. I spent exactly UGX 38M, which perfectly matched their cost estimate. The WhatsApp team even guided my foreman directly!",
    projectSubmitted: "3-Bedroom Bungalow",
    rating: 5
  },
  {
    id: "t2",
    name: "Mukasa Emmanuel",
    role: "Real Estate Developer",
    district: "Kampala Central",
    text: "As an urban developer, managing plot sizing is tricky. Enjo's compact 2-Bedroom layout allowed me to construct 3 rental units on a standard 50ft x 100ft plot, drastically multiplying my expected rental yield.",
    projectSubmitted: "2-Bedroom compact villa",
    rating: 5
  },
  {
    id: "t3",
    name: "Nakamya Proscovia",
    role: "School Teacher / Homeowner",
    district: "Mukono District",
    text: "I was terrified of being cheated by builders. Enjo's free weekly construction guide helped me calculate concrete ratios on my own. It kept my builder honest and saved me about 2.5 Million UGX on aggregates.",
    projectSubmitted: "1-Bedroom Starter Home",
    rating: 5
  }
];

export const BRAND_COLORS = {
  primary: "#1A4731", // Dark Green
  secondary: "#2D6A4F", // Supporting lighter green
  accent: "#C1440E", // Terracotta orange (from original hero)
  neutralDark: "#0F172A", // Charcoal
  neutralLight: "#F8FAFC", // Off-white slate
  neutralMedium: "#E2E8F0" // Border gray
};

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Select or Request Plan",
    description: "Browse our affordable standard plans optimized for Ugandan builders, or request custom modern adjustments tailored to your plot dimensions."
  },
  {
    step: "02",
    title: "Estimate & Material Guide",
    description: "Utilize our interactive cost calculator or speak to our AI consultant to calculate exact lists of cement, bricks, and sheet bundles needed."
  },
  {
    step: "03",
    title: "WhatsApp Consultation",
    description: "Connect instantly via WhatsApp to download complete high-resolution 3D/PDF drawing packs, and get linked with trusted local material merchants."
  },
  {
    step: "04",
    title: "Stress-Free Construction",
    description: "Build confidently using our step-by-step guidelines. Enjoy free ongoing foreman support via our Kampala hotline."
  }
];

export const UX_STRATEGY: string = `
### 1. Complete UX Strategy for Enjo Constructions
- **Duality Value Prop**: Highlight 'Affordable yet Premium'. Ugandan builders expect visual prestige like custom architectural studios but lack $3,000 design fees. Enjo targets the middle and lower tier of developers with $150-$300 standard blueprints that look like high-end villas.
- **Conversion Optimization**: Highlighting **WhatsApp (WA)** is optimal for Uganda due to cheap mobile bundle schemes. WA acts as an instantaneous, trustworthy chat platform. Moving the pricing cards into real terms (UGX 8M – 95M) eliminates price anxiety.
- **Micro-Estimations**: Giving users context of material volumes (cement, bricks) empowers them, building immediate, peerless brand trust.

### 2. New Information Architecture
- **Header**: Instant Brand Identity -> Core Services Sticky Tab (Floor Plans, Cost Estimator, Enjo AI, Construction Tips) -> Call to Action (WhatsApp Free Quote).
- **Hero Frame**: Focuses strictly on Ugandan market context with real Ugandan statistics.
- **Bento Core**: Dual interactive centers (The marketplace filter & the live estimation calculator).
- **Consulting Hub**: AI Consulting sandbox allowing quick contextual prompt injection connected to live expert follow-ups.

### 3. Design System Specs
- **Font**: Plus Jakarta Sans (loaded at 300, 400, 500, 600, 700, 800 weight) for strict typography unity.
- **Colors**: Dominated by Enjo Forest Green (#1A4731) representing prestige, growth, and Uganda's landscape; complemented by Terracotta (#C1440E) for warmth, soft slate backgrounds, and pristine white.
- **Corners / Radius**: Rounded corners from 16px to 24px (standardizing premium, professional app design).
- **Spacing**: Multiple base of 4px/8px (e.g. padding 24px, 32px, 64px) creates an architectural feel of spacious luxury and high readability.
`;
