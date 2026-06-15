import React, { useState, useEffect } from "react";
import {
  Building,
  DraftingCompass,
  Hammer,
  HelpCircle,
  MessageSquare,
  Sparkles,
  Phone,
  ArrowRight,
  TrendingUp,
  MapPin,
  CheckCircle,
  Menu,
  X,
  Award,
  Users,
  ChevronRight,
  Mail,
  ThumbsUp,
  Star,
  Instagram,
  Globe,
  Send,
  Share2
} from "lucide-react";

// Components
import FloorPlanExplorer from "./components/FloorPlanExplorer";
import CostEstimator from "./components/CostEstimator";
import AIConsultant from "./components/AIConsultant";
import KnowledgeHub from "./components/KnowledgeHub";
import Architectural3DViewer from "./components/Architectural3DViewer";

// Data
import { TESTIMONIALS, BRAND_COLORS, PROCESS_STEPS } from "./data";

// Vetted Blueprint showcase items using real user uploaded files
const SHOWCASE_PLANS = [
  {
    id: "sc-001",
    title: "Premium Modern Two-Storey Villa Design Pack",
    category: "Two-Storey",
    dimensions: "6.30m Width x 7.30m Length",
    description: "Multi-level contemporary architectural layout designed systematically for standard plot dimensions in Wakiso and Kampala. High ceilings, a grand corner cantilever beam, open kitchen bar and laundry alcoves. Maximizes vertical living areas beautifully.",
    imagePath: "./input_file_0.png",
    specs: {
      cement: "145 Bags (32.5R plaster / 42.5N columns)",
      bricks: "12,800 Premium Clay Bricks",
      roof: "Gauge 28 Charcoal Matte Roofing Sheets",
      permit: "KCCA Central & Kira Municipal Code Fully Compliant"
    }
  },
  {
    id: "sc-002",
    title: "Eco-Smart Architect-Style Two-Storey Residence",
    category: "Two-Storey",
    dimensions: "6.00m Width x 7.00m Length",
    description: "Striking grey and clean white geometric villa layout featuring a dedicated master view balcony, covered veranda, and deep solar shading. Optimizes floor spans to reduce timber structure fees by up to 30% without sacrificing luxury.",
    imagePath: "./input_file_1.png",
    specs: {
      cement: "120 Bags total mixed cement",
      bricks: "10,500 Standard Site Bricks",
      roof: "Gauge 28 Hunter Green Prepainted Iron Sheets",
      permit: "Wakiso District Physical Planning Approved"
    }
  },
  {
    id: "sc-003",
    title: "Classic 3-Bedroom Family Estate Bungalow Plan",
    category: "Bungalow",
    dimensions: "12.50m Width x 8.00m Length",
    description: "The gold standard of standard suburban Ugandan family homes. Beautiful hip-roof profile, spacious separate dining sector, laundry washing yard, front veranda, and double outer masonry skin to block equatorial moisture permanently.",
    imagePath: "./input_file_2.png",
    specs: {
      cement: "175 Bags standard masonry cement",
      bricks: "16,200 Bricks with 7% typical truck waste factor",
      roof: "Gauge 28 Red Brick Prepainted Classic Iron Sheets",
      permit: "Mukono Municipal Council Vetted Blueprint Pack"
    }
  }
];

// Serious Ugandan engineering & structural building FAQ Data
const FAQ_ITEMS = [
  {
    category: "Foundation Engineering",
    question: "How do I build a solid foundation on clay/swampy soils common in Wakiso districts?",
    answer: "Swampy clay soils (black cotton or red clay) expand aggressively in damp rainy seasons and contract during dry Kampala months. Always excavate trenches down to firm, virgin bearing earth. Lay a 50mm plain concrete blinding floor, build a grade-one clay brick plinth on a reinforced double-width strip footing of at least 600mm x 200mm using steel rebar tensile rings (Y10). Essential: wrap a 1000-gauge waterproof Damp Proof Course (DPC) film over this stage to prevent rising dampness."
  },
  {
    category: "Materials Estimation",
    question: "How do I accurately calculate brick quantities for my house walls?",
    answer: "To find brick needs for dual-layer exterior walls (230mm total thickness), calculate the total vertical area of the walls (length × height) and deduct door and window voids. Multiply the resulting net wall area by 110 bricks per square meter. For internal partition walls (115mm single brick thickness), multiply by 55 bricks. Ensure you add a 7% waste margin for transport breakage, which is typical for standard site trucks around central Uganda."
  },
  {
    category: "Concrete Strengths",
    question: "What aggregates and sand proportions should be mixed for load columns vs slabs?",
    answer: "For standard suspended floor slabs and ring beams, use a Class 20 concrete dry mix of 1:2:4 (1 bag of 32.5R/42.5N cement, 2 cubic boxes of river sand, 4 cubic boxes of crushed granite aggregate gravel). For vertical load-bearing columns and pillars carrying weight, use a stronger structural 1:1.5:3 ratio (1 cement, 1.5 sand, 3 gravel) paired with secure rebar hooks to withstand wind shear and structural stress."
  },
  {
    category: "Damp Prevention",
    question: "How do I prevent water rising through the finished concrete floors (dampness)?",
    answer: "Plaster dampness is a chronic issue in central Uganda. To prevent water from rising forever: pack standard stone hard-core tightly, blind it with a layer of fine lake sand, and lay a premium 1500-gauge Damp Proof Membrane (DPM) sheet directly on top. Overlap all joined seams by 150mm+, seal them with waterproof asphalt tape, and only then cast your concrete slab over the barrier."
  },
  {
    category: "Roofing Specs",
    question: "What is the difference between Gauge 28 and Gauge 30 prepainted iron roofing sheets?",
    answer: "Always favor a thicker Gauge 28 (0.32mm) sheet for your permanent family home. G30 is thinner (0.25mm) and popular for low-budget rental structures, but it bends under wind storms and suffers high acoustic insulation rain noise. G28 sheets are rigid under Kampala's tropical tropical hailstorms, support direct weight during gutter repairs without bending, and remain rust-resistant significantly longer."
  },
  {
    category: "Municipal Approval",
    question: "What calculations are required for building permit approvals in Mukono & Kira councils?",
    answer: "You must submit signed architectural layout blueprints, signed reinforced concrete calculation pamphlets compiled by an ERB-certified structure engineer, clear block layout boundary specs, septic tank soak-pit sketches, and a certified land title scan. Enjo plans are styled and calculated strictly following local Wakiso municipal codes to pass permit screening with zero delay."
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<"home" | "plans" | "estimator" | "consultation" | "education" | "contact">("home");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success">("idle");
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [selectedShowcaseCategory, setSelectedShowcaseCategory] = useState<"all" | "Two-Storey" | "Bungalow">("all");
  const [lightboxImage, setLightboxImage] = useState<{ title: string; src: string; dimensions: string; specs: any } | null>(null);

  // Intake Form states
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactDistrict, setContactDistrict] = useState("Wakiso");
  const [contactSize, setContactSize] = useState("50x100 ft");
  const [contactMsg, setContactMsg] = useState("");
  const [contactStatus, setContactStatus] = useState<"idle" | "loading" | "success">("idle");

  // Track scroll position for glass navbar effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus("loading");
    setTimeout(() => {
      setNewsletterStatus("success");
      setNewsletterEmail("");
    }, 1200);
  };

  // Quick navigation scroll helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] font-sans selection:bg-[#1A4731] selection:text-white" id="brand-website-root">

      {/* ────────────────────────────────────────────────────────
          1. NAVIGATION BAR WITH ACTIVE SUB-PAGE FEEDBACK
          ──────────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled || currentPage !== "home" ? "glass-nav py-3.5 shadow-sm" : "bg-transparent py-5"
        }`}
        id="top-sticky-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo (Routes directly to Home) */}
          <button
            onClick={() => { setCurrentPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-3.5 group cursor-pointer text-left"
            id="nav-logo"
          >
            <div className="w-8 h-8 bg-[#1A4731] flex items-center justify-center rounded-xs text-white flex-shrink-0 group-hover:bg-[#C1440E] transition-colors">
              <div className="w-4 h-4 border-2 border-white flex items-center justify-center">
                <Building className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-lg sm:text-xl text-[#1A4731] tracking-tight block">
                ENJO<span className="font-light text-slate-500">CONSTRUCTIONS</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-[#C1440E]">Premium Ugandan Architecture</span>
            </div>
          </button>

          {/* Desktop Navigation Links (Swaps currentPage) */}
          <div className="hidden lg:flex items-center gap-8 font-semibold text-xs tracking-wide uppercase text-gray-500">
            <button
              onClick={() => { setCurrentPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className={`pb-1 transition-all cursor-pointer ${
                currentPage === "home" ? "text-[#1A4731] border-b-2 border-[#C1440E] font-bold" : "text-gray-500 hover:text-[#1A4731]"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className={`pb-1 transition-all cursor-pointer ${
                currentPage === "plans" ? "text-[#1A4731] border-b-2 border-[#C1440E] font-bold" : "text-gray-500 hover:text-[#1A4731]"
              }`}
            >
              House Plans
            </button>
            <button
              onClick={() => { setCurrentPage("estimator"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className={`pb-1 transition-all cursor-pointer ${
                currentPage === "estimator" ? "text-[#1A4731] border-b-2 border-[#C1440E] font-bold" : "text-gray-500 hover:text-[#1A4731]"
              }`}
            >
              Cost Estimator
            </button>
            <button
              onClick={() => { setCurrentPage("consultation"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className={`pb-1 transition-all cursor-pointer ${
                currentPage === "consultation" ? "text-[#1A4731] border-b-2 border-[#C1440E] font-bold" : "text-gray-500 hover:text-[#1A4731]"
              }`}
            >
              Consultation API
            </button>
            <button
              onClick={() => { setCurrentPage("education"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className={`pb-1 transition-all cursor-pointer ${
                currentPage === "education" ? "text-[#1A4731] border-b-2 border-[#C1440E] font-bold" : "text-gray-500 hover:text-[#1A4731]"
              }`}
            >
              Education Hub
            </button>
            <button
              onClick={() => { setCurrentPage("contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className={`pb-1 transition-all cursor-pointer ${
                currentPage === "contact" ? "text-[#1A4731] border-b-2 border-[#C1440E] font-bold" : "text-gray-500 hover:text-[#1A4731]"
              }`}
            >
              Contact Us
            </button>
          </div>

          {/* WhatsApp status live card widget */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 text-[#1A4731] font-semibold text-xs bg-emerald-50 border border-emerald-200/50 px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Support Active</span>
            </div>
            <a
              href="https://wa.me/256757105857?text=Hi%20Enjo%20Constructions%2C%20I%20would%20like%20to%20get%20a%20free%20design%20quote%20for%20my%20building%20site."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#1A4731] hover:bg-[#C1440E] text-white text-[10px] font-bold uppercase tracking-widest rounded-full transition-all shadow-md hover:shadow-lg"
              id="top-nav-cta-whatsapp"
            >
              WhatsApp Quote
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-[#1A4731] focus:outline-none cursor-pointer"
            id="mobile-hamburger-trigger"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu expanded (Immersive Sidebar Drawer covering top to bottom with comfortable width margin) */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden" id="mobile-menu-drawer-portal">
            {/* Backdrop Overlay */}
            <div 
              className="fixed inset-0 bg-black/30 backdrop-blur-xs transition-opacity duration-300 cursor-pointer" 
              onClick={() => setMobileMenuOpen(false)} 
              id="mobile-menu-backdrop"
            />
            
            {/* Slide-out Panel covering full height, reserving right-margin spacing */}
            <div className="relative ml-auto w-[82%] max-w-[325px] bg-white text-slate-800 h-screen flex flex-col justify-between p-6 shadow-2xl transition-transform duration-300 border-l border-slate-200 z-10">
              
              {/* Drawer Top Header and navigation list */}
              <div>
                <div className="flex justify-between items-center pb-5 border-b border-gray-150">
                  <div className="text-left">
                    <span className="font-extrabold text-base tracking-tight text-[#1A4731] block">
                      ENJO<span className="font-light text-slate-500">CONSTRUCTIONS</span>
                    </span>
                    <span className="text-[8px] uppercase tracking-widest font-mono text-[#C1440E] font-bold">Standardized Ugandan Blueprints</span>
                  </div>
                  
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg bg-slate-100 text-[#1A4731] hover:bg-[#1A4731] hover:text-white transition-colors focus:outline-none cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Stately listed menu directory */}
                <div className="mt-8 space-y-3">
                  <button
                    onClick={() => { setCurrentPage("home"); setMobileMenuOpen(false); }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-3.5 ${
                      currentPage === "home"
                        ? "bg-emerald-50 text-[#1A4731] border-l-4 border-[#C1440E]"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#1A4731]"
                    }`}
                  >
                    <Building className="w-4 h-4 text-[#1A4731]" />
                    <span>Home Dashboard</span>
                  </button>

                  <button
                    onClick={() => { setCurrentPage("plans"); setMobileMenuOpen(false); }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-3.5 ${
                      currentPage === "plans"
                        ? "bg-emerald-50 text-[#1A4731] border-l-4 border-[#C1440E]"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#1A4731]"
                    }`}
                  >
                    <DraftingCompass className="w-4 h-4 text-[#1A4731]" />
                    <span>Browse House Plans</span>
                  </button>

                  <button
                    onClick={() => { setCurrentPage("estimator"); setMobileMenuOpen(false); }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-3.5 ${
                      currentPage === "estimator"
                        ? "bg-emerald-50 text-[#1A4731] border-l-4 border-[#C1440E]"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#1A4731]"
                    }`}
                  >
                    <Hammer className="w-4 h-4 text-[#1A4731]" />
                    <span>Materials Calculator</span>
                  </button>

                  <button
                    onClick={() => { setCurrentPage("consultation"); setMobileMenuOpen(false); }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-3.5 ${
                      currentPage === "consultation"
                        ? "bg-emerald-50 text-[#1A4731] border-l-4 border-[#C1440E]"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#1A4731]"
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-[#1A4731]" />
                    <span>Consultation AI API</span>
                  </button>

                  <button
                    onClick={() => { setCurrentPage("education"); setMobileMenuOpen(false); }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-3.5 ${
                      currentPage === "education"
                        ? "bg-emerald-50 text-[#1A4731] border-l-4 border-[#C1440E]"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#1A4731]"
                    }`}
                  >
                    <HelpCircle className="w-4 h-4 text-[#1A4731]" />
                    <span>Education Hub</span>
                  </button>

                  <button
                    onClick={() => { setCurrentPage("contact"); setMobileMenuOpen(false); }}
                    className={`w-full text-left py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-3.5 ${
                      currentPage === "contact"
                        ? "bg-emerald-50 text-[#1A4731] border-l-4 border-[#C1440E]"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#1A4731]"
                    }`}
                  >
                    <Mail className="w-4 h-4 text-[#1A4731]" />
                    <span>Contact Us</span>
                  </button>
                </div>
              </div>

              {/* Drawer Bottom Support Action Card */}
              <div className="border-t border-gray-150 pt-5 space-y-4">
                <div className="text-left bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100/40">
                  <span className="text-[10px] text-[#C1440E] font-bold block uppercase tracking-wide">Direct Helpline</span>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed font-medium">
                    Chat with architect Stephen directly on WhatsApp to customize columns or download print copies.
                  </p>
                </div>
                
                <a
                  href="https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20visited%2520Enjo%20on%20mobile%21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#1A4731] hover:bg-[#C1440E] active:scale-[0.98] text-white font-extrabold rounded-xl text-center text-xs block uppercase tracking-widest transition-all shadow-md"
                >
                  Direct WhatsApp Chat
                </a>
              </div>

            </div>
          </div>
        )}
      </nav>

      {/* ────────────────────────────────────────────────────────
          2. DYNAMIC PAGE ROUTING ENGINE
          ──────────────────────────────────────────────────────── */}
      {currentPage === "home" && (
        <>
          {/* A. HERO LANDING SECTION (Light, Elegant Neutrals) */}
          <header className="relative pt-28 pb-10" id="hero-architectural-billboard">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
                
                {/* Left Column: Hero Copy */}
                <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
                  <div className="inline-block self-start px-3 py-1 bg-[#1A4731]/10 text-[#1A4731] text-[10px] font-bold tracking-[0.2em] uppercase rounded-full mb-6 italic">
                    Pioneering Affordable Ugandan Housing
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] leading-[1.15] mb-6 font-sans">
                    Modern House Plans, <br />
                    <span className="text-[#C1440E] italic font-light">With Real 3D Visualizer</span> — <br />
                    <span className="text-[#1A4731]">Crafted for Ugandan Budgets.</span>
                  </h1>

                  <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8 pr-4">
                    Explore high-precision 2D CAD blueprint layouts, interactive 3D rotation models, and dynamic site materials calculations verified against current Kampala hardware rates. Avoid middle-agent scams and build with peace of mind.
                  </p>

                  {/* Immediate Page Swapping Tab CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-10">
                    <button
                      onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="flex-1 bg-[#1A4731] hover:bg-[#C1440E] text-white py-4 px-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-[#1A4731]/10 cursor-pointer text-xs transition-colors"
                      id="hero-cta-marketplace"
                    >
                      <DraftingCompass className="w-4 h-4 text-white" />
                      <span>Browse House Plans</span>
                    </button>
                    <button
                      onClick={() => { setCurrentPage("estimator"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="flex-1 border border-slate-300 text-slate-700 py-4 px-4 rounded-xl font-bold hover:bg-slate-50 transition-all text-xs cursor-pointer flex items-center justify-center gap-2"
                      id="hero-cta-estimator"
                    >
                      <Hammer className="w-4 h-4 text-[#C1440E]" />
                      <span>Estimate Your Materials</span>
                    </button>
                  </div>

                  {/* Trust Stats */}
                  <div className="grid grid-cols-3 gap-4 pt-10 border-t border-gray-150">
                    <div>
                      <div className="text-2xl font-extrabold text-[#111827]">10,000+</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono mt-1">Ugandans Empowered</div>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-[#111827]">100% CAD</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono mt-1">Verifiable Blueprints</div>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-[#111827]">UGX 0</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono mt-1">Markup Guarantee</div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Dynamic Visual Spotlight */}
                <div className="lg:col-span-7 relative flex flex-col bg-[#1A4731] p-6 sm:p-12 min-h-[400px] lg:min-h-[500px]">
                  <div className="absolute inset-0 opacity-25 geom-pattern pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 top-1/2 opacity-30 pointer-events-none bg-radial-gradient" />

                  {/* Immersive Front Design Render */}
                  <div className="absolute inset-6 sm:inset-10 bg-slate-200 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center group">
                    <img
                      src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800"
                      alt="Contemporary Ugandan villa blueprint style illustration"
                      className="w-full h-full object-cover rounded-3xl absolute inset-0 transition-transform duration-500 scale-100 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#1A4731]/80 via-transparent to-transparent z-10" />

                    <div className="z-20 text-white p-6 sm:p-10 mt-auto w-full relative">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
                        <div>
                          <span className="text-xs bg-[#C1440E] text-white font-extrabold px-2.5 py-1 rounded mb-2 inline-block uppercase">Bestselling Bungalow Layout</span>
                          <h3 className="text-xl sm:text-2xl font-extrabold mb-1 text-white leading-tight">Classic 3BR Contemporary</h3>
                          <p className="text-white/80 text-xs font-medium">12.5m x 8.0m Area Span • Double Outer Masonry Walls</p>
                        </div>
                        <button
                          onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                          className="bg-white/10 backdrop-blur-md p-3 px-5 hover:bg-white/20 rounded-xl border border-white/25 text-white shadow-md text-xs font-bold transition-all self-start sm:self-auto cursor-pointer"
                        >
                          View Blueprints
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </header>

          {/* B. INTERACTIVE 3D ORBIT CAD LAB (Majestic Dark Section) */}
          <section className="py-20 bg-[#0E1A14] text-white border-y border-emerald-950/50 relative overflow-hidden">
            {/* Visual Engineering Grid lines background */}
            <div className="absolute inset-0 opacity-15 pointer-events-none blueprint-grid" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left text column */}
              <div className="lg:col-span-5 space-y-6">
                <span className="text-[10px] text-[#C1440E] uppercase tracking-widest font-extrabold bg-[#C1440E]/15 px-3 py-1.5 rounded-full border border-[#C1440E]/35 inline-block">
                  Live 3D CAD Playground
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight">
                  Rotate & Inspect Real 3D House Layout Models
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  No bulky software downloads needed. Drag your mouse or swipe across the canvas to **rotate the architectural model**, view structural alignment coordinates, adjust pitch sliders, and inspect precise load-bearing layout dimensions in real time.
                </p>
                
                <div className="space-y-3.5 pt-2">
                  <div className="flex items-center gap-3 text-xs text-slate-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C1440E]" />
                    <span>Real-time math projection matrix</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C1440E]" />
                    <span>Earthy terracotta dimension lines</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-200">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C1440E]" />
                    <span>Concrete slab foundation depth rendering</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="px-5 py-3 bg-[#C1440E] hover:bg-opacity-90 text-white text-xs font-bold uppercase rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#C1440E]/20 cursor-pointer"
                  >
                    <DraftingCompass className="w-4 h-4 text-white" />
                    <span>Interactive 2D Blueprint Set</span>
                  </button>
                  <button
                    onClick={() => { setCurrentPage("consultation"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs font-bold uppercase rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#C1440E]" />
                    <span>Verify with Enjo AI Chat</span>
                  </button>
                </div>
              </div>

              {/* Right interactive box */}
              <div className="lg:col-span-7 bg-[#13231B] p-4 sm:p-6 rounded-3xl border border-emerald-800/40 shadow-2xl relative">
                <div className="absolute top-4 right-4 bg-emerald-600/20 border border-emerald-500/30 text-[#C1440E] text-[9px] uppercase font-mono px-3 py-1 rounded-full tracking-wide">
                  Interactive 3D Engine • Active
                </div>
                {/* Rotatable component rendering */}
                <Architectural3DViewer />
              </div>

            </div>
          </section>

          {/* C. ARCHITECTURAL SHOWROOM & DESIGN BLUEPRINTS */}
          <section className="py-20 bg-slate-50 border-y border-gray-200" id="architectural-blueprint-showroom">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                <div className="max-w-xl">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A4731] bg-[#1A4731]/10 px-3 py-1.5 rounded-full border border-[#1A4731]/10">
                    Live Technical Catalog
                  </span>
                  <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
                    Verified Blueprint & Exterior Showcases
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2">
                    Real physical building packages compiled by Stephen and ERB structural engineers. Inspect standard dimension layers and view finished mock elevations side-by-side.
                  </p>
                </div>

                {/* Filter Controls */}
                <div className="flex flex-wrap gap-2.5 bg-white p-2 rounded-2xl border border-gray-200">
                  <button
                    onClick={() => setSelectedShowcaseCategory("all")}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                      selectedShowcaseCategory === "all"
                        ? "bg-[#1A4731] text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    All Styles
                  </button>
                  <button
                    onClick={() => setSelectedShowcaseCategory("Two-Storey")}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                      selectedShowcaseCategory === "Two-Storey"
                        ? "bg-[#1A4731] text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    Two-Storey Premium
                  </button>
                  <button
                    onClick={() => setSelectedShowcaseCategory("Bungalow")}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                      selectedShowcaseCategory === "Bungalow"
                        ? "bg-[#1A4731] text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    Classic Bungalows
                  </button>
                </div>
              </div>

              {/* Grid Layout of Showcase Items */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {SHOWCASE_PLANS.filter(
                  (plan) => selectedShowcaseCategory === "all" || plan.category === selectedShowcaseCategory
                ).map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between group transition-transform duration-300 hover:scale-[1.01]"
                  >
                    {/* Visual representation */}
                    <div className="relative aspect-[4/3] bg-slate-100 border-b border-gray-150 overflow-hidden">
                      <img
                        src={plan.imagePath}
                        alt={plan.title}
                        className="w-full h-full object-contain p-4 group-hover:scale-102 transition-all"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Interactive Zoom Overlay Tag */}
                      <button
                        onClick={() => setLightboxImage({
                          title: plan.title,
                          src: plan.imagePath,
                          dimensions: plan.dimensions,
                          specs: plan.specs
                        })}
                        className="absolute bottom-3 right-3 bg-white hover:bg-[#C1440E] hover:text-white text-slate-800 text-[10px] font-bold px-3 py-1.5 rounded-xl shadow-md border border-gray-150 flex items-center gap-1.5 uppercase tracking-wide cursor-pointer select-none"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Zoom Plan</span>
                      </button>

                      <div className="absolute top-3 left-3 bg-[#1A4731] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
                        {plan.category} Layout
                      </div>
                    </div>

                    {/* Meta Details */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#C1440E] uppercase bg-[#C1440E]/10 px-2 py-1 rounded">
                          {plan.dimensions}
                        </span>
                        <h4 className="text-base font-extrabold text-[#111827] tracking-tight mt-2.5 leading-tight">
                          {plan.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                          {plan.description}
                        </p>
                      </div>

                      {/* Technical specifications */}
                      <div className="bg-slate-50/80 p-4 rounded-2xl border border-gray-100 text-xs space-y-2">
                        <div className="flex justify-between items-center text-slate-600">
                          <span className="font-semibold">Cement Estimate:</span>
                          <span className="font-mono text-slate-800 text-[11px] bg-slate-200/50 px-2 py-0.5 rounded">{plan.specs.cement}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-600">
                          <span className="font-semibold">Wall Clay Bricks:</span>
                          <span className="font-mono text-slate-800 text-[11px] bg-slate-200/50 px-2 py-0.5 rounded">{plan.specs.bricks}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-600">
                          <span className="font-semibold">Roof Sheet Spec:</span>
                          <span className="font-mono text-slate-800 text-[11px] bg-slate-200/50 px-2 py-0.5 rounded">{plan.specs.roof}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-600 pt-1.5 border-t border-dashed border-gray-200 text-[11px]">
                          <span className="text-emerald-700 font-bold flex items-center gap-1 animate-pulse">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Vouched Code
                          </span>
                          <span className="text-emerald-700 font-medium">{plan.specs.permit}</span>
                        </div>
                      </div>

                      {/* CTAs */}
                      <div className="grid grid-cols-2 gap-2.5 pt-2">
                        <button
                          onClick={() => setLightboxImage({
                            title: plan.title,
                            src: plan.imagePath,
                            dimensions: plan.dimensions,
                            specs: plan.specs
                          })}
                          className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl uppercase tracking-wider text-center cursor-pointer transition-all border border-gray-200"
                        >
                          Study Layouts
                        </button>
                        <a
                          href={`https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20am%20interested%20in%20obtaining%2520the%20complete%2520PDF%20blueprint%2520and%20masonry%20calculation%20pack%20for%20the%20${encodeURIComponent(
                            plan.title
                          )}%20(${plan.dimensions}).%20Please%20let%20me%2520know.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 bg-[#1A4731] hover:bg-[#C1440E] text-white font-bold text-xs rounded-xl uppercase tracking-wider text-center cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <Phone className="w-3 h-3 text-white" />
                          <span>Get Blueprints</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* D. WHY CHOOSE ENJO BENEFITS STRIP (Light, Clean Layout) */}
          <section className="bg-white border-y border-slate-200/60 py-16" id="why-choose-enjo-benefits">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A4731] bg-[#1A4731]/10 px-3 py-1 rounded-full">Guarantees</span>
                <h3 className="text-2xl font-extrabold text-slate-900">Why Uganda Homebuilders Trust Enjo</h3>
                <p className="text-xs text-slate-500">Professional architecture designed collaboratively, transparently, and cost-effectively.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-start gap-4 p-5 rounded-2xl hover:bg-slate-50/75 transition-colors border border-transparent hover:border-slate-100">
                  <span className="p-3 bg-[#1A4731]/10 rounded-xl text-brand-green flex-shrink-0">
                    <Award className="w-6 h-6 text-[#1A4731]" />
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Wakiso & Kampala Approval Specs</h4>
                    <p className="text-xs text-slate-550 mt-1.5 leading-relaxed">
                      All plan packages follow local physical planning guidelines. Load calculations are ready to submit to municipal councils for smooth land building permits.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl hover:bg-slate-50/75 transition-colors border border-dashed border-slate-200">
                  <span className="p-3 bg-[#1A4731]/10 rounded-xl text-brand-green flex-shrink-0">
                    <Users className="w-6 h-6 text-[#1A4731]" />
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Independent Materials Auditing</h4>
                    <p className="text-xs text-slate-550 mt-1.5 leading-relaxed">
                      By predicting exact counts of brick pallets, aggregate tonnes, and iron gauge sheets, we ensure you pay material stores directly, eliminating contractor markups.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl hover:bg-slate-50/75 transition-colors border border-transparent hover:border-slate-100">
                  <span className="p-3 bg-[#1A4731]/10 rounded-xl text-brand-green flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-[#1A4731]" />
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">WhatsApp-to-Site Support</h4>
                    <p className="text-xs text-slate-550 mt-1.5 leading-relaxed">
                      Need custom site adjustments or floor width modifications? Talk to Stephen directly over WhatsApp. We guide your site duku builder step-by-step.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* D. FOUR-STEP ROADMAP SECTION (Alternating Dark Theme Section) */}
          <section className="py-20 bg-[#0A130F] text-[#E2E8F0] border-y border-emerald-950/40" id="process-flow-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center space-y-2 max-w-lg mx-auto">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C1440E] bg-[#C1440E]/10 px-3 py-1 rounded-full border border-[#C1440E]/20">
                  Stress-Free Journey
                </span>
                <h3 className="text-3xl font-extrabold text-white">How Enjo Protects Your Construction Cycle</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">From initial blueprint acquisition to final roof tiling, here is how we protect your money.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PROCESS_STEPS.map((step, idx) => (
                  <div key={idx} className="space-y-3 relative p-5 bg-white/5 border border-white/10 rounded-2xl transition-all hover:bg-white/10">
                    <span className="text-4xl font-extrabold text-[#C1440E]/20 block font-mono">
                      {step.step}
                    </span>
                    <h4 className="font-bold text-white text-sm">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      {step.description}
                    </p>
                    {idx < 3 && (
                      <div className="hidden lg:block absolute top-[40%] right-0 translate-x-1/2 text-slate-600">
                        <ChevronRight className="w-5 h-5 pointer-events-none" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* E. CLIENT SUCCESS EXPERIENCES (High Contrast Light Section) */}
          <section className="py-20 bg-[#F3F4F6]" id="client-experiences-sec">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <span className="text-[10px] text-[#1A4731] uppercase tracking-widest font-extrabold bg-[#1A4731]/10 px-3 py-1 rounded-full">
                    Homeowner Reviews
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Verified Enjo Builds Across Districts</h3>
                  <p className="text-xs text-slate-500 font-light mt-1 max-w-sm">Honest construction feedback from property developers in Kampala, Wakiso, and Jinja.</p>
                </div>
                
                <button
                  onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="px-5 py-2.5 bg-white border border-slate-300 text-slate-800 text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-1.5 self-start cursor-pointer"
                >
                  View Their Chosen Layouts <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((test) => (
                  <div
                    key={test.id}
                    className="bg-white border border-slate-200/80 p-6 rounded-2xl space-y-4 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-1 text-[#C1440E]">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                      "{test.text}"
                    </p>

                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                      <div>
                        <strong className="text-xs text-slate-900 block">{test.name}</strong>
                        <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{test.role}</span>
                      </div>
                      <span className="text-[10px] bg-slate-100 text-[#1A4731] px-2.5 py-1 rounded font-mono font-bold">
                        {test.district}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Call out banner */}
              <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <strong className="text-base font-bold text-slate-900 block">Do you have specific plot dimensions or unique terrain soils?</strong>
                  <span className="text-xs text-slate-500 font-light">Bring your blueprint constraints and let Stephen draft a custom solution.</span>
                </div>

                <a
                  href="https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20have%20my%20specific%20dimensions.%20Can%20we%20design%20a%20custom%20house%20plan%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-6 bg-[#1A4731] hover:bg-[#C1440E] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all self-start sm:self-auto cursor-pointer shadow-lg shadow-[#1A4731]/10"
                  id="whatsapp-custom-inquiry-success"
                >
                  <Phone className="w-4 h-4 text-white" /> Chat Directly With Stephen
                </a>
              </div>

            </div>
          </section>

          {/* F. FREQUENTLY ASKED QUESTIONS SECTION */}
          <section className="py-20 bg-slate-50 border-y border-slate-200/60" id="home-faq-accordion-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Side: Editorial context detailing Kampala's context */}
                <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                  <span className="text-[10px] text-[#1A4731] uppercase tracking-[0.2em] font-extrabold bg-[#1A4731]/10 px-3.5 py-1.5 rounded-full inline-block">
                    Ugandan Site Masterclass
                  </span>
                  <h3 className="text-3xl font-extrabold text-[#111827] leading-[1.2] font-sans">
                    Frequently Asked <br />
                    <span className="text-[#1A4731]">Building Concerns</span>
                  </h3>
                  <p className="text-sm text-slate-550 leading-relaxed font-light">
                    Succeeding with Ugandan properties means understanding sand blends, raw hardware shop rates, mud-clay foundations, and standard material audits before pouring concrete slabs.
                  </p>

                  <div className="p-5 bg-[#1A4731] text-white rounded-2xl border border-emerald-990/30 shadow-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full translate-x-8 -translate-y-8" />
                    <h4 className="font-extrabold text-xs text-[#C1440E] uppercase tracking-wider mb-2 font-mono">Need a fully customized layout?</h4>
                    <p className="text-[11px] text-zinc-300 leading-relaxed font-light">
                      Stephen can manually recalculate wall depths, partition positions, or brick totals to fit your exact plot boundary points.
                    </p>
                    <a
                      href="https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20have%20questions%20about%20my%20soil%20and%20need%20a%20custom%20blueprint."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 px-4 py-2.5 bg-white text-slate-900 font-bold hover:bg-[#C1440E] hover:text-white rounded-lg text-[10px] uppercase tracking-wider transition-all inline-flex items-center gap-1.5"
                    >
                      <span>Consult Stephen</span> <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Right Side: The Interactive Accordion */}
                <div className="lg:col-span-7 space-y-3.5">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = activeFAQ === idx;
                    return (
                      <div 
                        key={idx}
                        className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                          isOpen ? "border-[#1A4731] shadow-md shadow-[#1A4731]/5" : "border-slate-200/80 hover:border-slate-300"
                        }`}
                        id={`faq-accordion-item-${idx}`}
                      >
                        {/* Header trigger button */}
                        <button
                          onClick={() => {
                            setActiveFAQ(isOpen ? null : idx);
                          }}
                          className="w-full text-left p-5 sm:p-6 flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                        >
                          <div className="space-y-1.5">
                            <span className="text-[9px] font-bold text-[#C1440E] uppercase tracking-wider font-mono">
                              {item.category}
                            </span>
                            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 leading-tight">
                              {item.question}
                            </h4>
                          </div>
                          
                          <div className={`p-2 rounded-xl border transition-all duration-300 flex-shrink-0 ${
                            isOpen ? "bg-[#1A4731] text-white border-emerald-900/30 rotate-90" : "bg-slate-50 text-slate-500 border-slate-200"
                          }`}>
                            <ChevronRight className="w-4 h-4 fill-none" />
                          </div>
                        </button>

                        {/* Interactive Body content */}
                        <div 
                          className={`transition-all duration-300 ease-in-out ${
                            isOpen ? "max-h-[300px] border-t border-slate-100 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                          }`}
                        >
                          <div className="p-5 sm:p-6 bg-slate-50/70 text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>

            </div>
          </section>

          {/* F. NEWSLETTER SIGNUP (Light section) */}
          <section className="bg-white py-16 border-t border-slate-150 relative overflow-hidden" id="newsletter-hub">
            <div className="max-w-md mx-auto space-y-4 px-4 text-center">
              <span className="text-[10px] font-bold text-[#1A4731] uppercase tracking-widest bg-[#1A4731]/10 px-3 py-1 rounded-full">Weekly Advice Channel</span>
              <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">
                Unlock Kampala Material Prices
              </h3>
              <p className="text-xs text-slate-500 font-light">
                Receive local construction alerts, brick/cement price movements, and seasonal dry building tips sent straight to your inbox.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 pt-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Type your email address..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A4731] focus:bg-white text-slate-700 transition-all placeholder:text-slate-400"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === "loading"}
                  className="px-6 py-3 bg-[#1A4731] hover:bg-[#C1440E] text-white font-bold text-xs rounded-xl tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer"
                  id="newsletter-submit-btn"
                >
                  {newsletterStatus === "loading" ? "Subscribing..." : "Join Letter"}
                </button>
              </form>

              {newsletterStatus === "success" && (
                <p className="text-xs text-green-600 font-semibold flex items-center justify-center gap-1 animate-fade-in mt-2">
                  <CheckCircle className="w-4 h-4" /> Successfully subscribed to Weekly Cement Alerts!
                </p>
              )}
            </div>
          </section>
        </>
      )}

      {/* 📁 OTHER SEGMENTED ROUTING PATHS */}
      {currentPage === "plans" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8 animate-fade-in min-h-[70vh]">
          <div className="max-w-2xl pt-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A4731] bg-[#1A4731]/10 px-3 py-1.5 rounded-full border border-[#1A4731]/10">
              Blueprints Catalog
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Standardized House Layout Marketplace
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              Explore our vetted collection of Ugandan residential bungalows, compact single structures, and multi-storey family homes. Inspect detailed dynamic dimension schematics and download high resolution formats.
            </p>
          </div>
          <div className="p-4 sm:p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <FloorPlanExplorer />
          </div>
        </div>
      )}

      {currentPage === "estimator" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8 animate-fade-in min-h-[70vh]">
          <div className="max-w-2xl pt-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A4731] bg-[#1A4731]/10 px-3 py-1.5 rounded-full border border-[#1A4731]/10">
              Ugandan Surveyor Calculator
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Standard Quantities & Cost Estimator
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              Adjust our dynamic cost calculator based on your plot dimensions, soil properties, and desired finishes. Instantly estimate concrete volumes, sand trips, and steel rod needs.
            </p>
          </div>
          <div className="p-4 sm:p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <CostEstimator />
          </div>
        </div>
      )}

      {currentPage === "consultation" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8 animate-fade-in min-h-[70vh]">
          <div className="max-w-2xl pt-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A4731] bg-[#1A4731]/10 px-3 py-1.5 rounded-full border border-[#1A4731]/10">
              AI Structural Assistant
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Enjo AI Construction Advisory Suite
            </h2>
            <p className="text-xs sm:text-sm text-slate-550 mt-2 leading-relaxed">
              Ask questions about clay soil mechanics, Wakiso structural design submissions, sand-to-cement standard dilution guidelines, and overall residential space planning.
            </p>
          </div>
          <div className="p-4 sm:p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <AIConsultant />
          </div>
        </div>
      )}

      {currentPage === "education" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8 animate-fade-in min-h-[70vh]">
          <div className="max-w-2xl pt-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A4731] bg-[#1A4731]/10 px-3 py-1.5 rounded-full border border-[#1A4731]/10">
              Technical Library
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Building Handbooks & Cement Alerts
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              Equip yourself with verified handbooks outlining contractor payment triggers, foundation block curing times, and materials delivery compliance audits.
            </p>
          </div>
          <div className="p-4 sm:p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <KnowledgeHub />
          </div>
        </div>
      )}

      {currentPage === "contact" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-12 animate-fade-in min-h-[75vh]">
          {/* Header */}
          <div className="max-w-2xl pt-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A4731] bg-[#1A4731]/10 px-3 py-1.5 rounded-full border border-[#1A4731]/10">
              Get in Touch with Enjo
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Official Headquarters & Support Channels
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
              Have specific plot measurements, clay soil questions, or need printed A3 layout portfolios? Reach out directly via form, instant help desk, or social media handles.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Interactive Kampala Intake Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Ugandan Construction Intake Desk</h3>
                <p className="text-xs text-slate-400 mt-1">Submit your plot constraints below to receive direct project guidance from Stephen.</p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!contactName.trim() || !contactPhone.trim()) return;
                  setContactStatus("loading");
                  setTimeout(() => {
                    setContactStatus("success");
                  }, 1500);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Ronald Mukasa"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#1A4731] focus:bg-white text-slate-700 transition-all placeholder:text-slate-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">WhatsApp Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="e.g. +256 757 ..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#1A4731] focus:bg-white text-slate-700 transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Building Site District</label>
                    <select
                      value={contactDistrict}
                      onChange={(e) => setContactDistrict(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#1A4731] focus:bg-white text-slate-700 transition-all cursor-pointer"
                    >
                      <option value="Wakiso">Wakiso District</option>
                      <option value="Kampala">Kampala Central</option>
                      <option value="Mukono">Mukono Town council</option>
                      <option value="Jinja">Jinja Municipality</option>
                      <option value="Entebbe">Entebbe Metro Area</option>
                      <option value="Mpigi">Mpigi Sub-county</option>
                      <option value="Other">Other East African Region</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Standard Plot Sizing</label>
                    <select
                      value={contactSize}
                      onChange={(e) => setContactSize(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#1A4731] focus:bg-white text-slate-700 transition-all cursor-pointer"
                    >
                      <option value="50x100 ft">50ft x 100ft Plot (Standard Suburban)</option>
                      <option value="100x100 ft">100ft x 100ft Plot (Executive Double)</option>
                      <option value="50x50 ft">50ft x 50ft Plot (Ultra-Compact)</option>
                      <option value="Custom">Custom Acreage / Non-Standard</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 block">Specific Inquiry / Plot Notes</label>
                  <textarea
                    rows={4}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Describe clay soil properties, desired bedrooms count, or payment plans clarification..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#1A4731] focus:bg-white text-slate-700 transition-all placeholder:text-slate-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactStatus === "loading"}
                  className="w-full py-4 bg-[#1A4731] hover:bg-[#C1440E] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-lg shadow-emerald-950/10"
                >
                  {contactStatus === "loading" ? "Compiling Materials Matrix..." : "Send Cement Intake Inquiry"}
                </button>
              </form>

              {/* Receipt Output Simulation */}
              {contactStatus === "success" && (
                <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3 animate-fade-in">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    <strong className="text-xs font-extrabold">Instant Construction Receipt Compiled!</strong>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-light">
                    Hello <strong className="text-slate-900">{contactName}</strong>, thank you for submitting your site spec parameters. 
                    Based on your <strong className="text-slate-900">{contactSize}</strong> plot in <strong className="text-[#1A4731] font-bold">{contactDistrict}</strong>, we suggest laying foundations with Class-20 concrete utilizing Y10 steel reinforcing rebars to block moisture.
                  </p>
                  <div className="pt-2 border-t border-emerald-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                    <span className="text-[10px] text-slate-400 font-mono">CODE: ENJO-INTAKE-{Math.floor(Math.random() * 900 + 100)}</span>
                    <a
                      href={`https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20${encodeURIComponent(contactName)}%20submitted%20the%20intake%20form%2520for%20my%20${contactSize}%20plot%20in%20${contactDistrict}.%20Can%20we%20get%20started%3F`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white bg-[#1A4731] hover:bg-[#C1440E] px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-colors whitespace-nowrap self-stretch sm:self-auto text-center"
                    >
                      WhatsApp Stephen Directly
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Social Media & Official Channels Column */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Kampala HQ Card */}
              <div className="bg-[#0E1A14] text-white p-6 rounded-3xl border border-emerald-900/30 space-y-4">
                <span className="text-[8px] uppercase tracking-widest font-mono text-[#C1440E] font-bold">Physical Hub</span>
                <h4 className="text-base font-extrabold tracking-tight">Ecom-Complex Kampala</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Enjo design packages are stored and stamped here. Customers can physically buy printed portfolios and inspect physical ledger books in Uganda.
                </p>
                <div className="space-y-2 text-xs pt-2">
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-[#C1440E]" />
                    <span>Kampala Core, Wakiso Link Road, Uganda</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <Phone className="w-3.5 h-3.5 text-[#C1440E]" />
                    <span>+256 757 105857 (Helpline)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-300">
                    <Mail className="w-3.5 h-3.5 text-[#C1440E]" />
                    <span>enjoconstruction@gmail.com</span>
                  </div>
                </div>
              </div>

              {/* Social Channels Network */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Join Our Building Communities</h4>
                
                {/* TikTok channel */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 sm:p-5 bg-white border border-gray-200 rounded-2xl hover:border-[#EE1D52] flex justify-between items-center transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-black text-white rounded-xl w-9 h-9 flex items-center justify-center font-bold text-sm">
                      🎦
                    </div>
                    <div>
                      <strong className="text-xs text-slate-900 block group-hover:text-[#EE1D52]">TikTok Channel</strong>
                      <span className="text-[10px] text-slate-450 block font-light">50K+ weekly viewers on concrete audits</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#EE1D52] group-hover:translate-x-0.5 transition-all" />
                </a>

                {/* X (Twitter) channel */}
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 sm:p-5 bg-white border border-gray-200 rounded-2xl hover:border-slate-800 flex justify-between items-center transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-slate-900 text-white rounded-xl font-mono font-black text-xs w-9 h-9 flex items-center justify-center">
                      𝕏
                    </div>
                    <div>
                      <strong className="text-xs text-slate-900 block group-hover:text-slate-900">Twitter / X Updates</strong>
                      <span className="text-[10px] text-slate-450 block font-light">Daily builder price alerts & steel indexes</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all" />
                </a>

                {/* Instagram Channel */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 sm:p-5 bg-white border border-gray-200 rounded-2xl hover:border-[#E1306C] flex justify-between items-center transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white rounded-xl w-9 h-9 flex items-center justify-center">
                      <Instagram className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <strong className="text-xs text-slate-900 block group-hover:text-[#E1306C]">Instagram Stories</strong>
                      <span className="text-[10px] text-slate-450 block font-light">See active on-site cement pouring clips</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#E1306C] group-hover:translate-x-0.5 transition-all" />
                </a>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────
          9. PREMIUM EXPANSIVE FOOTER
          ──────────────────────────────────────────────────────── */}
      <footer className="bg-[#0F172A] border-t border-slate-800 text-slate-400 pt-16 pb-8 animate-fade-in" id="primary-footer-directory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2.5 bg-emerald-950 text-[#C1440E] rounded-xl">
                <Building className="w-5 h-5" />
              </span>
              <span className="font-extrabold text-white text-lg tracking-tight font-sans">
                Enjo<span className="font-light text-slate-400">Constructions</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              Bringing premium, verified, modern architectural layouts to every Ugandan land developer. Standardized modular dimensions to protect self-building families from middle-agent markups.
            </p>

            <span className="text-[10px] text-slate-600 block leading-tight">
              Registered Blueprint Architect Provider • Kampala, Uganda
            </span>
          </div>

          {/* Quick Hub Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Sub-pages Directory</h4>
            <ul className="text-xs space-y-2">
              <li><button onClick={() => { setCurrentPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400">Home Dashboard</button></li>
              <li><button onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400">Standard Floor Plans</button></li>
              <li><button onClick={() => { setCurrentPage("estimator"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400">Materials & cost Calculator</button></li>
              <li><button onClick={() => { setCurrentPage("consultation"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400">AI Building advice</button></li>
              <li><button onClick={() => { setCurrentPage("education"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400">Education Hub</button></li>
            </ul>
          </div>

          {/* Typical House Plan Styles */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Housing Blueprint Options</h4>
            <ul className="text-xs space-y-2">
              <li><button onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400 text-left">1-Bedroom Affordable Starter Cottage</button></li>
              <li><button onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400 text-left">2-Bedroom Modern Compact Villa</button></li>
              <li><button onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400 text-left">3-Bedroom Classic Family Bungalow</button></li>
              <li><button onClick={() => { setCurrentPage("plans"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-white transition-colors cursor-pointer text-slate-400 text-left">Two-Storey Multi-Family detached</button></li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Kampala Headquarters</h4>
            <ul className="text-xs space-y-2">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <a href="https://wa.me/256757105857" className="hover:text-white transition-colors font-bold">+256 757 105857</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400">✉</span>
                <span className="hover:text-white transition-colors">enjoconstruction@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Kampala, Wakiso Metro Core, Uganda</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-slate-600">
            © 2026 Enjo Constructions. Redesigned with unified typography and deep forest emerald themes.
          </p>

          <p className="text-slate-600 text-[11px]">
            Engineered transparently for proud Ugandan plot developers.
          </p>
        </div>
      </footer>

      {/* Persistent floating WhatsApp icon */}
      <a
        href="https://wa.me/256757105857"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 p-4 bg-emerald-500 hover:bg-[#C1440E] text-white rounded-full shadow-2xl z-40 transition-all scale-102 hover:scale-108 flex items-center justify-center border border-emerald-405"
        aria-label="Direct Chat on WhatsApp"
        title="Direct Chat on WhatsApp"
        id="persistent-whatsapp-ball"
      >
        <MessageSquare className="w-6 h-6 fill-current animate-pulse text-white" />
      </a>

      {/* 🖼️ INTERACTIVE HIGH-RESOLUTION ZOOM LIGHTBOX PORTAL */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in" id="lightbox-portal-overlay">
          <div className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200 flex flex-col md:flex-row max-h-[90vh]">
            
            {/* Left Image Screen */}
            <div className="flex-1 bg-slate-100 p-6 flex items-center justify-center relative min-h-[300px] md:min-h-[450px]">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-slate-900/80 text-[#C1440E] font-mono text-[9px] px-3 py-1.5 rounded-full uppercase tracking-widest font-extrabold">
                High-Resolution Engineering Sheet
              </div>
            </div>

            {/* Right details sidebar */}
            <div className="w-full md:w-80 p-6 flex flex-col justify-between bg-white border-t md:border-t-0 md:border-l border-gray-200 overflow-y-auto">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#1A4731] bg-[#1A4731]/10 px-2.5 py-1 rounded">
                      {lightboxImage.dimensions}
                    </span>
                    <h4 className="text-lg font-extrabold text-[#111827] mt-3 tracking-tight leading-tight">
                      {lightboxImage.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setLightboxImage(null)}
                    className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer select-none"
                    aria-label="Close Lightbox"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="border-t border-gray-150 pt-4">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C1440E] block">Material Sizing Summary</span>
                    <div className="mt-3.5 space-y-2.5 text-xs text-slate-700">
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-500">Cement Bags:</span>
                        <span className="font-mono text-slate-900 bg-slate-100 px-2 py-0.5 rounded font-bold">{lightboxImage.specs.cement}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-500">Wall Bricks:</span>
                        <span className="font-mono text-slate-900 bg-slate-100 px-2 py-0.5 rounded font-bold">{lightboxImage.specs.bricks}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-500">Roofing Sheets:</span>
                        <span className="font-mono text-slate-900 bg-slate-100 px-2 py-0.5 rounded font-bold">{lightboxImage.specs.roof}</span>
                      </div>
                      <div className="flex justify-between items-start pt-1.5 border-t border-dashed border-gray-150">
                        <span className="font-semibold text-slate-500 text-[11px]">Permit Standards:</span>
                        <span className="text-right text-emerald-800 font-bold max-w-[150px] text-[11px] leading-snug">{lightboxImage.specs.permit}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-150 pt-4 bg-slate-50 p-4 rounded-2xl border border-gray-100 mt-4">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Ugandan Building Tip</span>
                    <p className="text-[11px] text-slate-550 mt-1.5 leading-relaxed">
                      This blueprint is calculated to standard grid increments of some masonry layers, allowing you to bypass brick cutting and conserve material on site.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-150 mt-6 space-y-2">
                <a
                  href={`https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20am%20studying%20the%20design%20sheet%20for%20${encodeURIComponent(
                    lightboxImage.title
                  )}%20and%20would%20like%2520to%21`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#1A4731] hover:bg-[#C1440E] text-white text-xs font-bold uppercase rounded-xl tracking-wider select-none cursor-pointer flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Request Customization</span>
                </a>
                <button
                  onClick={() => setLightboxImage(null)}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-705 text-xs font-bold rounded-xl uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap"
                >
                  Close Document
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
