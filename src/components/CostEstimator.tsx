import React, { useState } from "react";
import { motion } from "motion/react";
import { Calculator, Hammer, MessageSquare, Sparkles, Building, Coins, HelpCircle, Layers, MapPin, CheckCircle, FileText } from "lucide-react";
import { EstimationResult } from "../types";

export default function CostEstimator() {
  const [beds, setBeds] = useState<number>(3);
  const [type, setType] = useState<string>("Bungalow");
  const [standards, setStandards] = useState<string>("Modern Premium");
  const [siteCondition, setSiteCondition] = useState<string>("Flat dry land");
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EstimationResult | null>({
    estimatedCostMin: 35000000,
    estimatedCostMax: 45000000,
    cementBags: 165,
    bricks: 11400,
    sandTrips: 27,
    ironSheets: 105,
    rebarTons: 0.6,
    consultantAdvice: "The Classic 3-Bedroom is optimal for a standard 50ft x 100ft plot. Building walls with local Pozzolana cement rather than full Ordinary Portland Cement can easily save you about 3.5M UGX (equivalent to 100 bags of cement). Additionally, buy iron sheets in Kampala direct block bundles to claim wholesale discounts."
  });

  const calculateBudget = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ beds, type, standards, siteCondition })
      });
      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        throw new Error("Local calculations triggered");
      }
    } catch {
      // Fallback client-side matching if backend fails
      const baseCost = beds * 14000000;
      const mult = standards === "Luxury" ? 1.7 : standards === "Modern Premium" ? 1.35 : 0.95;
      const condAdd = siteCondition === "Clay swampy terrain" ? 7500000 : siteCondition === "Hilly terrain" ? 11000000 : 0;
      const minCost = Math.round((baseCost * mult) + condAdd);
      const maxCost = Math.round(minCost * 1.3);

      setResult({
        estimatedCostMin: minCost,
        estimatedCostMax: maxCost,
        cementBags: beds * 50 + (type === "Storey" ? 75 : 0),
        bricks: beds * 3600,
        sandTrips: beds * 8 + (type === "Storey" ? 10 : 0),
        ironSheets: type === "Storey" ? beds * 18 : beds * 32,
        rebarTons: type === "Storey" ? 2.2 : 0.5,
        consultantAdvice: `Based on your selection of ${beds} beds as a ${type}, we approximate cement totals of ~${beds * 50} bags. Pozzolana cement costs ~31k per bag in Central Uganda, saving relative to premium OPC at ~35k.`
      });
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppMessage = () => {
    if (!result) return "";
    const msg = `Hello Enjo Constructions, I just ran a cost estimate session on your website with these specs:
- ${beds} Bedrooms, ${type}
- Class: ${standards}
- Terrain: ${siteCondition}

Enjo Cost Estimation Result:
* Budget Range: UGX ${result.estimatedCostMin.toLocaleString()} - UGX ${result.estimatedCostMax.toLocaleString()}
* Cement Bags: ~${result.cementBags} bags
* Bricks Needed: ~${result.bricks.toLocaleString()} bricks
* Sand Trips Needed: ~${result.sandTrips} trips
* Iron Sheets: ~${result.ironSheets} sheets
* Rebar: ~${result.rebarTons} tons

Could you please send me relevant floor plans matching this and guide my foreman?`;
    return `https://wa.me/256757105857?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-[#1A4731]/5 p-6 md:p-8 rounded-3xl border border-brand-green/10 shadow-sm" id="cost-estimator-container">
      {/* Upper Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-5 space-y-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <Calculator className="w-5 h-5 text-brand-green" />
            <h3 className="font-semibold text-slate-800 text-base">Select Building Specs</h3>
          </div>

          {/* Bedrooms */}
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
              Number of Bedrooms
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() => setBeds(num)}
                  className={`py-2 px-3 text-sm font-semibold rounded-xl transition-all ${
                    beds === num
                      ? "bg-[#1A4731] text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {num} Bed
                </button>
              ))}
            </div>
          </div>

          {/* House Type */}
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
              House Type / Layout
            </label>
            <div className="grid grid-cols-2 gap-2">
              {["Bungalow", "Storey"].map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`py-2 px-4 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 ${
                    type === t
                      ? "bg-[#1A4731] text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  <Building className="w-4 h-4" />
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Style Standards */}
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
              Aesthetic Standard Quality
            </label>
            <div className="space-y-2">
              {[
                { name: "Standard", desc: "Traditional, extremely cost-effective brick house" },
                { name: "Modern Premium", desc: "Polished tiles, multi-baths, glass verandas" },
                { name: "Luxury Elite", desc: "Spacious layout, highest range columns, bespoke styling" }
              ].map((std) => (
                <button
                  key={std.name}
                  onClick={() => setStandards(std.name)}
                  className={`w-full p-3 text-left rounded-xl transition-all border text-sm flex justify-between items-center ${
                    standards === std.name
                      ? "border-brand-green bg-[#1A4731]/5 text-slate-800"
                      : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
                  }`}
                >
                  <div>
                    <span className="font-semibold block">{std.name}</span>
                    <span className="text-xs text-slate-500">{std.desc}</span>
                  </div>
                  {standards === std.name && <CheckCircle className="w-4 h-4 text-brand-green" />}
                </button>
              ))}
            </div>
          </div>

          {/* Soil/Site Condition */}
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
              Site/Plot Terrain Condition
            </label>
            <div className="space-y-2">
              {[
                { name: "Flat dry land", desc: "Low cost strip/slab foundation" },
                { name: "Clay swampy terrain", desc: "Requires deep strip / raft foundation footing" },
                { name: "Hilly terrain", desc: "Requires stone retaining walls & stepping" }
              ].map((site) => (
                <button
                  key={site.name}
                  onClick={() => setSiteCondition(site.name)}
                  className={`w-full p-3 text-left rounded-xl transition-all border text-sm flex justify-between items-center ${
                    siteCondition === site.name
                      ? "border-brand-green bg-[#1A4731]/5 text-slate-800"
                      : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
                  }`}
                >
                  <div>
                    <span className="font-semibold block">{site.name}</span>
                    <span className="text-xs text-slate-500">{site.desc}</span>
                  </div>
                  {siteCondition === site.name && <CheckCircle className="w-4 h-4 text-brand-green" />}
                </button>
              ))}
            </div>
          </div>

          {/* Trigger Button */}
          <button
            onClick={calculateBudget}
            disabled={loading}
            className="w-full py-3 bg-[#1A4731] hover:bg-[#225e40] active:bg-[#123322] text-white font-medium rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
            id="recalculate-estimate-btn"
          >
            {loading ? "Re-simulating Materials..." : "Calculate Materials & Cost"}
          </button>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-7 space-y-6">
          {result && (
            <div className="animate-fade-in space-y-6">
              {/* Financial Box */}
              <div className="bg-gradient-to-br from-[#1A4731] to-[#2D6A4F] p-6 text-white rounded-2xl relative overflow-hidden shadow-md">
                <div className="absolute right-0 bottom-0 translate-y-6 translate-x-6 text-white/5 pointer-events-none">
                  <Coins className="w-48 h-48" />
                </div>
                <span className="text-xs text-emerald-300 uppercase font-medium tracking-wide">Estimated Budget Range</span>
                <div className="mt-1 flex flex-col md:flex-row md:items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    UGX {result.estimatedCostMin.toLocaleString()}
                  </span>
                  <span className="text-lg text-emerald-200 font-medium">to</span>
                  <span className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    UGX {result.estimatedCostMax.toLocaleString()}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-4 text-xs text-emerald-100">
                  <span>Approx. USD: ${(result.estimatedCostMin / 3750).toLocaleString(undefined, { maximumFractionDigits: 0 })} - ${(result.estimatedCostMax / 3750).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  <span className="opacity-40">|</span>
                  <span>Based in Kampala market rates</span>
                </div>
              </div>

              {/* Material Quantification Grid */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="font-semibold text-slate-800 text-sm flex items-center gap-1.5">
                    <Hammer className="w-4 h-4 text-brand-green" /> Approximate Material Estimates
                  </h4>
                  <span className="text-xs text-slate-500 font-mono">Qty calculated</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {/* Cement */}
                  <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Cement</span>
                    <strong className="text-slate-800 block text-lg font-bold mt-1">{result.cementBags}</strong>
                    <span className="text-slate-500 text-[10px]">Bags</span>
                  </div>
                  {/* Bricks */}
                  <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Bricks</span>
                    <strong className="text-slate-800 block text-lg font-bold mt-1">{result.bricks.toLocaleString()}</strong>
                    <span className="text-slate-500 text-[10px]">Pcs</span>
                  </div>
                  {/* Sand */}
                  <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Sand</span>
                    <strong className="text-slate-800 block text-lg font-bold mt-1">{result.sandTrips}</strong>
                    <span className="text-slate-500 text-[10px]">ELf Trips</span>
                  </div>
                  {/* Iron Sheets */}
                  <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Roofing</span>
                    <strong className="text-slate-800 block text-lg font-bold mt-1">{result.ironSheets}</strong>
                    <span className="text-slate-500 text-[10px]">Plates</span>
                  </div>
                  {/* Rebar Tons */}
                  <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-100 col-span-2 sm:col-span-1">
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Y12 Rebar</span>
                    <strong className="text-slate-800 block text-lg font-bold mt-1">{result.rebarTons}</strong>
                    <span className="text-slate-500 text-[10px]">Tons approx</span>
                  </div>
                </div>
              </div>

              {/* Advice */}
              <div className="bg-emerald-50 border-l-4 border-[#1A4731] p-5 rounded-r-2xl text-slate-700 text-sm leading-relaxed">
                <div className="flex items-center gap-1.5 font-bold text-[#1A4731] text-xs uppercase tracking-wider mb-1.5">
                  <Sparkles className="w-4 h-4 animate-spin" /> Enjo Consultant Savings Advice
                </div>
                <p>{result.consultantAdvice}</p>
              </div>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={getWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  id="whatsapp-chat-estimate"
                >
                  <MessageSquare className="w-4 h-4" /> Share Estimate on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
