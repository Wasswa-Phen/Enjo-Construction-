import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FLOOR_PLANS } from "../data";
import { FloorPlan } from "../types";
import { SlidersHorizontal, Bed, Sparkles, Building, Ruler, CheckCircle, Smartphone, Layers, Maximize2, Shield, X, HelpCircle, Phone, ArrowUpRight } from "lucide-react";

export default function FloorPlanExplorer() {
  const [bedsFilter, setBedsFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [budgetFilter, setBudgetFilter] = useState<string>("All");
  
  const [selectedPlan, setSelectedPlan] = useState<FloorPlan | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<"render" | "blueprint" | "specs">("render");

  const filteredPlans = FLOOR_PLANS.filter((plan) => {
    const matchBeds = bedsFilter === "All" || plan.bedrooms.toString() === bedsFilter;
    const matchType = typeFilter === "All" || plan.type === typeFilter;
    
    let matchBudget = true;
    if (budgetFilter !== "All") {
      const isLow = plan.estimatedCostMinUGX < 20000000;
      const isMid = plan.estimatedCostMinUGX >= 20000000 && plan.estimatedCostMinUGX <= 45000000;
      const isHigh = plan.estimatedCostMinUGX > 45000000;

      if (budgetFilter === "Low" && !isLow) matchBudget = false;
      if (budgetFilter === "Medium" && !isMid) matchBudget = false;
      if (budgetFilter === "High" && !isHigh) matchBudget = false;
    }

    return matchBeds && matchType && matchBudget;
  });

  const getWhatsAppPrompt = (plan: FloorPlan) => {
    const text = `Hello Enjo Constructions, I am interested in your floor plan: "${plan.name}". I would like to inquire about the high-resolution drawing packs, pricing structure, and options for minor custom modifications. Let's arrange a consultation regarding my plot.`;
    return `https://wa.me/256757105857?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="space-y-8" id="floor-plan-marketplace">
      {/* Filtering Row */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-2 text-[#1A4731] font-semibold text-sm">
          <SlidersHorizontal className="w-4 h-4 text-brand-green" />
          <span>Filter Floor Plans</span>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          {/* Beds Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <span className="text-xs text-slate-500 font-medium">Beds:</span>
            <select
              value={bedsFilter}
              onChange={(e) => setBedsFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-700 font-bold outline-none cursor-pointer"
              id="filter-beds"
            >
              <option value="All">All Sizes</option>
              <option value="1">1 Bed</option>
              <option value="2">2 Beds</option>
              <option value="3">3 Beds</option>
              <option value="4">4 Beds</option>
            </select>
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <span className="text-xs text-slate-500 font-medium">Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-700 font-bold outline-none cursor-pointer"
              id="filter-type"
            >
              <option value="All">All Structures</option>
              <option value="Starter">Starter Cottages</option>
              <option value="Bungalow">Bungalows</option>
              <option value="Storey">Storey Buildings</option>
            </select>
          </div>

          {/* Budget Range */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <span className="text-xs text-slate-500 font-medium font-sans">Budget:</span>
            <select
              value={budgetFilter}
              onChange={(e) => setBudgetFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-700 font-bold outline-none cursor-pointer"
              id="filter-budget"
            >
              <option value="All">All Budgets</option>
              <option value="Low">Under 20 Million</option>
              <option value="Medium">20M – 45M</option>
              <option value="High">45M+</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-500">
          Showing <strong className="text-slate-800 font-semibold">{filteredPlans.length}</strong> active designs
        </div>
      </div>

      {/* Grid of plans */}
      {filteredPlans.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
          <Building className="w-12 h-12 stroke-slate-300 mx-auto mb-4" />
          <h4 className="font-semibold text-slate-700 text-base">No Matching Floor Plans</h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">We can custom design any layout matching your budget constraints. Contact stephen via WhatsApp for custom designs!</p>
          <a
            href="https://wa.me/256757105857?text=Hi%20Enjo%2C%20I%20have%20a%20custom%20budget%20limit%20for%20a%20home%20design."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white font-medium text-xs rounded-xl"
          >
            Request Custom Design
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="floor-plans-grid-viewport">
          {filteredPlans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-3xl border border-slate-200/70 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              {/* Image Frame */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-[#1A4731] text-white text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.2 rounded-full">
                    {plan.type}
                  </span>
                  <span className="bg-white text-slate-800 text-[10px] font-bold px-3 py-1.2 rounded-full shadow-sm">
                    {plan.recommendedPlotSize}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm shadow-sm md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 px-3 py-1.5 rounded-xl">
                  <button
                    onClick={() => { setSelectedPlan(plan); setActiveModalTab("render"); }}
                    className="text-xs font-bold text-brand-green flex items-center gap-1 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" /> See Blueprint Inside
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg leading-snug group-hover:text-brand-green transition-colors">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Estimated Cost</span>
                    <strong className="text-brand-green font-extrabold text-[#1A4731] text-base whitespace-nowrap block mt-0.5">
                      UGX {plan.estimatedCostMinUGX / 1000000}M - {plan.estimatedCostMaxUGX / 1000000}M
                    </strong>
                  </div>
                </div>

                {/* Meta stats */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl text-center text-slate-700 text-xs">
                  <span className="flex items-center justify-center gap-1.5 font-medium">
                    <Bed className="w-3.5 h-3.5 text-brand-green" /> {plan.bedrooms} Beds
                  </span>
                  <span className="flex items-center justify-center gap-1.5 border-x border-slate-200 font-medium">
                    <Layers className="w-3.5 h-3.5 text-brand-green" /> {plan.areaSqm} sqm
                  </span>
                  <span className="flex items-center justify-center gap-1.5 font-medium">
                    <Ruler className="w-3.5 h-3.5 text-brand-green" /> {plan.dimensions}
                  </span>
                </div>

                {/* Features highlights */}
                <div className="grid grid-cols-2 gap-1.5">
                  {plan.features.slice(0, 2).map((feat, idx) => (
                    <span key={idx} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sticky bottom CTA */}
              <div className="p-6 border-t border-slate-100 flex gap-3 bg-slate-50/50">
                <button
                  onClick={() => { setSelectedPlan(plan); setActiveModalTab("blueprint"); }}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs flex items-center justify-center gap-1 transition-all"
                >
                  Inspect Floor Layout
                </button>
                <a
                  href={getWhatsAppPrompt(plan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-[#1A4731] hover:bg-[#20573c] active:bg-[#123322] text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all outline-none"
                >
                  Get Drawing Pack
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PLAN Blueprints Inspect Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 bg-[#0F172A]/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 md:p-6" id="floor-blueprint-modal-overlay">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
              id="floor-plan-drawing-modal"
            >
              {/* Upper Header strip */}
              <div className="p-6 bg-[#1A4731] text-white flex justify-between items-center">
                <div>
                  <h3 className="font-extrabold text-xl">{selectedPlan.name}</h3>
                  <p className="text-xs text-slate-300 mt-1">Full construction layout specs for {selectedPlan.dimensions} houses</p>
                </div>
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs selector */}
              <div className="flex border-b border-slate-200 font-medium">
                <button
                  onClick={() => setActiveModalTab("render")}
                  className={`flex-1 py-3.5 text-center text-xs sm:text-sm transition-all border-b-2 font-bold ${
                    activeModalTab === "render"
                      ? "border-brand-green text-brand-green bg-emerald-50/20"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  3D Render Preview
                </button>
                <button
                  onClick={() => setActiveModalTab("blueprint")}
                  className={`flex-1 py-3.5 text-center text-xs sm:text-sm transition-all border-b-2 font-bold ${
                    activeModalTab === "blueprint"
                      ? "border-brand-green text-brand-green bg-emerald-50/20"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  2D Floor Blueprints
                </button>
                <button
                  onClick={() => setActiveModalTab("specs")}
                  className={`flex-1 py-3.5 text-center text-xs sm:text-sm transition-all border-b-2 font-bold ${
                    activeModalTab === "specs"
                      ? "border-brand-green text-brand-green bg-emerald-50/20"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Structural Specifications
                </button>
              </div>

              {/* Tab views scroll zone */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {activeModalTab === "render" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl overflow-hidden h-72 sm:h-96 md:h-[400px] bg-slate-100">
                      <img
                        src={selectedPlan.image}
                        alt="3D Front view Render"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl">
                      {selectedPlan.description}
                    </p>
                  </div>
                )}

                {activeModalTab === "blueprint" && (
                  <div className="space-y-4">
                    {/* Architectural Floorplan Grid Stage */}
                    <div className="rounded-2xl overflow-hidden bg-[#FAF9F5] border border-gray-200 shadow-inner flex flex-col p-4 relative blueprint-grid">
                      
                      {/* Storey floor toggles for multi-storey plans */}
                      {selectedPlan.id === "4br-storey-detached" && (
                        <div className="flex gap-2 self-start mb-4 bg-gray-200/60 p-1 rounded-xl border border-gray-300/40 z-10">
                          <button
                            onClick={() => setSelectedPlan({ ...selectedPlan, _selectedFloor: "ground" } as any)}
                            className={`px-3.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${(selectedPlan as any)._selectedFloor !== "first" ? "bg-[#1A4731] text-white shadow-sm" : "hover:bg-gray-200 text-slate-600"}`}
                          >
                            Ground Floor
                          </button>
                          <button
                            onClick={() => setSelectedPlan({ ...selectedPlan, _selectedFloor: "first" } as any)}
                            className={`px-3.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${(selectedPlan as any)._selectedFloor === "first" ? "bg-[#1A4731] text-white shadow-sm" : "hover:bg-gray-200 text-slate-600"}`}
                          >
                            First Floor (Balcony Level)
                          </button>
                        </div>
                      )}

                      {/* CAD Vector SVG */}
                      <div className="h-72 sm:h-96 md:h-[400px] flex items-center justify-center relative overflow-hidden bg-white rounded-xl border border-gray-200/80 p-2">
                        {selectedPlan.id === "3br-modern-bungalow" && (
                          <svg viewBox="0 0 520 340" className="w-full h-full max-w-lg select-none">
                            {/* Outer Dimension lines */}
                            <line x1="40" y1="20" x2="480" y2="20" stroke="#C1440E" strokeWidth="1.5" />
                            <text x="260" y="15" fill="#C1440E" fontSize="10" fontWeight="bold" textAnchor="middle">12.50 Meters (Total Span Width)</text>
                            <line x1="40" y1="18" x2="40" y2="22" stroke="#C1440E" strokeWidth="1.5" />
                            <line x1="480" y1="18" x2="480" y2="22" stroke="#C1440E" strokeWidth="1.5" />

                            <line x1="495" y1="40" x2="495" y2="300" stroke="#C1440E" strokeWidth="1.5" />
                            <text x="502" y="170" fill="#C1440E" fontSize="10" fontWeight="bold" textAnchor="middle" transform="rotate(90, 502, 170)">8.00 Meters (Depth)</text>
                            <line x1="493" y1="40" x2="497" y2="40" stroke="#C1440E" strokeWidth="1.5" />
                            <line x1="493" y1="300" x2="497" y2="300" stroke="#C1440E" strokeWidth="1.5" />

                            {/* Double Outer Wall (CAD Style) */}
                            <rect x="40" y="40" width="440" height="260" fill="none" stroke="#111827" strokeWidth="4" />
                            <rect x="42" y="42" width="436" height="256" fill="none" stroke="rgba(26, 71, 49, 0.1)" strokeWidth="1" />

                            {/* Internal Room Dividers */}
                            {/* Living & Dining Area (Right half) */}
                            <line x1="280" y1="40" x2="280" y2="300" stroke="#111827" strokeWidth="3" />
                            
                            {/* Master Bedroom (Top Left) */}
                            <line x1="40" y1="160" x2="280" y2="160" stroke="#111827" strokeWidth="3" />
                            
                            {/* Bedroom 2 & 3 splitting (Bottom Left split) */}
                            <line x1="160" y1="160" x2="160" y2="300" stroke="#111827" strokeWidth="3" />
                            
                            {/* Kitchen enclosure within living right */}
                            <line x1="280" y1="140" x2="480" y2="140" stroke="#111827" strokeWidth="3" />

                            {/* Room labels, labels, door swings */}
                            {/* Doors swings */}
                            <path d="M 280, 200 A 30,30 0 0,1 250,230" fill="none" stroke="#C1440E" strokeWidth="1.5" strokeDasharray="2 2" />
                            <line x1="280" y1="200" x2="280" y2="230" stroke="#111827" strokeWidth="2" /> {/* door panel */}

                            {/* Master Bed details */}
                            <rect x="55" y="55" width="60" height="50" fill="none" stroke="rgba(26, 71, 49, 0.15)" strokeWidth="1.5" rx="3" />
                            <text x="140" y="90" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Master Suite</text>
                            <text x="140" y="105" fill="#6B7280" fontSize="9" fontWeight="medium" textAnchor="middle">4.0m x 4.0m</text>

                            {/* Bedroom 2 */}
                            <text x="100" y="220" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Bedroom 2</text>
                            <text x="100" y="235" fill="#6B7280" fontSize="9" fontWeight="medium" textAnchor="middle">3.5m x 3.0m</text>

                            {/* Bedroom 3 */}
                            <text x="220" y="220" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Bedroom 3</text>
                            <text x="220" y="235" fill="#6B7280" fontSize="9" fontWeight="medium" textAnchor="middle">3.5m x 3.0m</text>

                            {/* Kitchen */}
                            <text x="380" y="90" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Kitchen & Store</text>
                            <text x="380" y="105" fill="#6B7280" fontSize="9" fontWeight="medium" textAnchor="middle">3.5m x 3.0m</text>

                            {/* Open Living / Salon Lounge */}
                            <text x="380" y="210" fill="#111827" fontSize="12" fontWeight="extrabold" textAnchor="middle">Grand Living / Dining</text>
                            <text x="380" y="225" fill="#1A4731" fontSize="9" fontWeight="extrabold" textAnchor="middle">6.0m x 4.2m</text>

                            {/* Veranda details */}
                            <rect x="340" y="298" width="80" height="15" fill="none" stroke="#C1440E" strokeWidth="1.5" />
                            <text x="380" y="310" fill="#C1440E" fontSize="8" fontWeight="bold" textAnchor="middle">FRONT VERANDA</text>
                          </svg>
                        )}

                        {selectedPlan.id === "2br-modern-home" && (
                          <svg viewBox="0 0 520 340" className="w-full h-full max-w-lg select-none">
                            {/* Outer Dimension lines */}
                            <line x1="60" y1="20" x2="460" y2="20" stroke="#C1440E" strokeWidth="1.5" />
                            <text x="260" y="15" fill="#C1440E" fontSize="10" fontWeight="bold" textAnchor="middle">9.50 Meters (Width)</text>
                            <line x1="60" y1="18" x2="60" y2="22" stroke="#C1440E" strokeWidth="1.5" />
                            <line x1="460" y1="18" x2="460" y2="22" stroke="#C1440E" strokeWidth="1.5" />

                            {/* Boundary wall */}
                            <rect x="60" y="40" width="400" height="250" fill="none" stroke="#111827" strokeWidth="4" />

                            {/* Internal rooms */}
                            <line x1="250" y1="40" x2="250" y2="290" stroke="#111827" strokeWidth="3" />
                            <line x1="60" y1="160" x2="250" y2="160" stroke="#111827" strokeWidth="3" />

                            {/* Furniture representations */}
                            <rect x="75" y="55" width="45" height="45" fill="none" stroke="rgba(26, 71, 49, 0.15)" strokeWidth="1.5" rx="2" />
                            
                            {/* Labels */}
                            <text x="155" y="95" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Master Bedroom</text>
                            <text x="155" y="110" fill="#6B7280" fontSize="9" textAnchor="middle">4.2m x 3.5m</text>

                            <text x="155" y="215" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Bedroom 2</text>
                            <text x="155" y="230" fill="#6B7280" fontSize="9" textAnchor="middle">3.5m x 3.0m</text>

                            <text x="355" y="140" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Living & Open Galley</text>
                            <text x="355" y="155" fill="#1A4731" fontSize="9" fontWeight="extrabold" textAnchor="middle">5.0m x 3.5m</text>

                            <text x="355" y="250" fill="#C1440E" fontSize="10" fontWeight="extrabold" textAnchor="middle">Utility Yard / Washroom</text>
                          </svg>
                        )}

                        {selectedPlan.id === "4br-storey-detached" && (
                          <svg viewBox="0 0 520 340" className="w-full h-full max-w-lg select-none">
                            <rect x="80" y="40" width="360" height="250" fill="none" stroke="#111827" strokeWidth="4" />
                            
                            {/* Display ground or first floor depending on internal state */}
                            {(selectedPlan as any)._selectedFloor !== "first" ? (
                              <g>
                                {/* Ground Floor custom CAD schema */}
                                <line x1="260" y1="40" x2="260" y2="290" stroke="#111827" strokeWidth="3" />
                                <line x1="80" y1="160" x2="260" y2="160" stroke="#111827" strokeWidth="3" />
                                
                                <rect x="90" y="48" width="30" height="6" fill="#C1440E" opacity="0.3" /> {/* concrete structural column */}
                                <text x="170" y="100" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Guest Wing (S1)</text>
                                <text x="170" y="115" fill="#6B7280" fontSize="9" textAnchor="middle">4.0m x 3.5m</text>

                                <text x="170" y="210" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Kitchen & Pantry</text>
                                <text x="350" y="150" fill="#111827" fontSize="12" fontWeight="extrabold" textAnchor="middle">Grand Lounge (Ground)</text>
                                <text x="350" y="165" fill="#1A4731" fontSize="9" fontWeight="extrabold" textAnchor="middle">6.0m x 4.5m</text>

                                <rect x="300" y="260" width="100" height="28" fill="none" stroke="#C1440E" strokeWidth="1.5" rx="3" />
                                <text x="350" y="278" fill="#C1440E" fontSize="9" fontWeight="bold" textAnchor="middle">STAIRCASE ENCLOSURE</text>
                              </g>
                            ) : (
                              <g>
                                {/* First Floor custom CAD schema */}
                                <line x1="240" y1="40" x2="240" y2="290" stroke="#111827" strokeWidth="3" />
                                <line x1="240" y1="170" x2="440" y2="170" stroke="#111827" strokeWidth="3" />
                                
                                <text x="160" y="100" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Penthouse Master</text>
                                <text x="160" y="115" fill="#6B7280" fontSize="9" textAnchor="middle">4.5m x 4.0m</text>

                                <text x="160" y="220" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Bedroom 3 (Children)</text>
                                <text x="340" y="100" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Bedroom 4 (Attached)</text>
                                
                                {/* Viewing deck / balcony */}
                                <rect x="310" y="185" width="110" height="100" fill="none" stroke="#C1440E" strokeWidth="1.5" strokeDasharray="3 3" rx="4" />
                                <text x="365" y="230" fill="#C1440E" fontSize="10" fontWeight="extrabold" textAnchor="middle">VIEWING BALCONY</text>
                                <text x="365" y="245" fill="#6B7280" fontSize="8" textAnchor="middle">Overhang Guardrails</text>
                              </g>
                            )}
                            
                            {/* General dimension markers */}
                            <line x1="80" y1="20" x2="440" y2="20" stroke="#C1440E" strokeWidth="1" />
                            <text x="260" y="14" fill="#C1440E" fontSize="9" fontWeight="bold" textAnchor="middle">10.0m Architectural Grid Span</text>
                          </svg>
                        )}

                        {selectedPlan.id === "1br-starter-cottage" && (
                          <svg viewBox="0 0 520 340" className="w-full h-full max-w-lg select-none">
                            {/* Dimensions */}
                            <line x1="100" y1="20" x2="420" y2="20" stroke="#C1440E" strokeWidth="1.5" />
                            <text x="260" y="15" fill="#C1440E" fontSize="10" fontWeight="bold" textAnchor="middle">7.0 Meters (Starter Span)</text>
                            
                            <rect x="100" y="40" width="320" height="240" fill="none" stroke="#111827" strokeWidth="4" />
                            
                            {/* Inner dividers */}
                            <line x1="260" y1="40" x2="260" y2="280" stroke="#111827" strokeWidth="3" />
                            
                            {/* Rooms */}
                            <text x="180" y="140" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Combined Salon / Dining</text>
                            <text x="180" y="155" fill="#6B7280" fontSize="9" textAnchor="middle">3.5m x 4.5m</text>

                            <text x="340" y="140" fill="#111827" fontSize="11" fontWeight="extrabold" textAnchor="middle">Ensuite Bedroom</text>
                            <text x="340" y="155" fill="#1A4731" fontSize="9" fontWeight="extrabold" textAnchor="middle">3.5m x 3.5m</text>

                            {/* Wet zone details */}
                            <circle cx="340" cy="230" r="10" fill="none" stroke="rgba(26,71,49,0.2)" strokeWidth="1.5" />
                            <text x="340" y="255" fill="#6B7280" fontSize="8" textAnchor="middle">Integrated Bathroom & WC</text>
                          </svg>
                        )}
                      </div>

                      {/* Technical specifications sub-caption */}
                      <div className="absolute bottom-4 right-4 bg-[#1A4731] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.2 rounded-lg">
                        CAD Vector View • High Scale
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 text-center italic leading-relaxed">
                      *Watermarked blueprint previews. High-resolution DWG (AutoCAD) & high-detail PDF packages with technical structural metrics (such as roof trusses configurations, load points, and column locations) are unlocked instantly inside the drawing pack.
                    </p>
                  </div>
                )}

                {activeModalTab === "specs" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                    <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-slate-800 text-sm">Site Parameters</h4>
                      <ul className="space-y-2.5 text-xs text-slate-600">
                        <li className="flex justify-between border-b pb-1">
                          <span>Ground footprint:</span>
                          <span className="font-semibold text-slate-900">{selectedPlan.areaSqm} sqm</span>
                        </li>
                        <li className="flex justify-between border-b pb-1">
                          <span>Ideal Plot size:</span>
                          <span className="font-semibold text-slate-900">{selectedPlan.recommendedPlotSize}</span>
                        </li>
                        <li className="flex justify-between border-b pb-1">
                          <span>Veranda depth:</span>
                          <span className="font-semibold text-slate-900">1.8 meters optimal</span>
                        </li>
                        <li className="flex justify-between">
                          <span>Recommended Foundation:</span>
                          <span className="font-semibold text-[#1A4731]">{selectedPlan.foundation}</span>
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-4 bg-emerald-50/40 p-5 rounded-2xl border border-[#1A4731]/10">
                      <h4 className="font-bold text-slate-800 text-sm">Financing & Material Guidelines</h4>
                      <ul className="space-y-2 text-xs text-slate-600">
                        {selectedPlan.features.map((feat, idx) => (
                          <li key={idx} className="flex gap-2 items-start">
                            <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2">
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Standard Estimate Range:</span>
                        <strong className="text-brand-green text-sm flex items-center gap-1.5 mt-0.5 text-[#1A4731]">
                          UGX {selectedPlan.estimatedCostMinUGX.toLocaleString()} - UGX {selectedPlan.estimatedCostMaxUGX.toLocaleString()}
                        </strong>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky bottom Checkout strip */}
              <div className="p-6 bg-slate-100 border-t border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="text-center sm:text-left mb-3 sm:mb-0">
                  <span className="text-xs text-slate-500 block font-medium">Standard drawing package price</span>
                  <strong className="text-[#1A4731] text-lg font-bold font-sans">UGX 850,000 / $225</strong>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <a
                    href={`https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20want%20to%20order%20the%20drawing%20pack%20for%20the%20house%20plan%20"${encodeURIComponent(selectedPlan.name)}"%20for%20my%20plot.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" /> Order Details on WhatsApp
                  </a>
                  <button
                    onClick={() => setSelectedPlan(null)}
                    className="px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
