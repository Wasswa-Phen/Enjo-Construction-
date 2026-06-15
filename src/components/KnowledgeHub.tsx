import React, { useState } from "react";
import { BLOG_ARTICLES } from "../data";
import { BlogArticle } from "../types";
import { BookOpen, Calendar, Clock, ChevronRight, ArrowLeft, Sparkles, Check, Bookmark, Heart } from "lucide-react";

export default function KnowledgeHub() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [saves, setSaves] = useState<Record<string, boolean>>({});
  const [likes, setLikes] = useState<Record<string, number>>({});

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSaves((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <div className="space-y-6" id="knowledge-education-hub">
      {selectedArticle ? (
        /* Full Article Detail View */
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm animate-fade-in space-y-6">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-green transition-colors mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Construction Guides
          </button>

          <div className="space-y-3">
            <span className="text-[10px] bg-emerald-50 text-emerald-800 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {selectedArticle.category}
            </span>
            <h3 className="font-extrabold text-slate-800 text-2xl sm:text-3xl leading-tight font-sans">
              {selectedArticle.title}
            </h3>

            <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {selectedArticle.publishedDate}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {selectedArticle.readTime}
              </span>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6 space-y-6 text-sm text-slate-600 leading-relaxed max-w-3xl">
            {selectedArticle.sections.map((sect, idx) => (
              <div key={idx} className="space-y-3">
                {sect.heading && (
                  <h4 className="font-bold text-slate-800 text-lg sm:text-xl border-l-4 border-brand-green pl-3">
                    {sect.heading}
                  </h4>
                )}
                {sect.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={(e) => handleLike(selectedArticle.id, e)}
                className="bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-current" /> Liked ({likes[selectedArticle.id] || 12})
              </button>
              <button
                onClick={(e) => toggleSave(selectedArticle.id, e)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Bookmark className={`w-3.5 h-3.5 ${saves[selectedArticle.id] ? 'fill-emerald-600 text-emerald-600' : ''}`} />
                {saves[selectedArticle.id] ? "Saved Article" : "Save Guide"}
              </button>
            </div>

            <a
              href={`https://wa.me/256757105857?text=Hi%20Stephen%2C%20I%20just%20read%20your%20expert%20guide%20"${encodeURIComponent(selectedArticle.title)}".%20Can%20I%27ve%20a%20consultation%20regarding%20planning%20my%20house%3F`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-850 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-sm"
            >
              Consult an Engineer about this
            </a>
          </div>
        </div>
      ) : (
        /* Blog Catalog Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_ARTICLES.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-brand-green/30 hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2.5 py-1 rounded-full uppercase">
                    {art.category}
                  </span>
                  <button
                    onClick={(e) => toggleSave(art.id, e)}
                    className="text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${saves[art.id] ? "fill-emerald-600 text-emerald-600" : ""}`} />
                  </button>
                </div>

                <h3 className="font-extrabold text-slate-800 text-base leading-snug group-hover:text-[#1A4731] transition-all line-clamp-2">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                  {art.summary}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 mt-5 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {art.readTime}
                </span>

                <span className="text-xs font-bold text-brand-green flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                  Read Guide <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
