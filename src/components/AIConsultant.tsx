import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, MessageSquare, ArrowRight, User, HelpCircle, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
}

export default function AIConsultant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Hello! I am your **Enjo AI Building Consultant**. I can help you calculate construction costs in Uganda, compare building materials, analyze foundation requirements, or estimate exact material lists (cement bags, bricks, iron sheets) for your plot. What are you planning to build?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const starterChips = [
    "Estimate cost for 3BR Bungalow in Mukono",
    "How to save money on wall plastering?",
    "Foundation advice for clay soil in Wakiso",
    "Calculate brick count for a 60 sqm slab"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMessage: Message = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          history: messages.slice(1) // skip the initial greeting
        })
      });

      if (!response.ok) {
        throw new Error("Unable to contact AI server");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", text: data.text || "I was unable to formulate a response at this time. Please try again or contact Enjo direct." }]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: `**Connection Error**: Failed to consult the AI. This is likely because the server is getting set up or key is missing. For direct expert advice, please contact our engineer on **WhatsApp +256757105857**!`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppLink = () => {
    const chatHistory = messages
      .map((msg) => `${msg.role === "user" ? "Client" : "AI"}: ${msg.text}`)
      .join("\n\n");
    const text = encodeURIComponent(
      `Hello Enjo, I was consulting your AI about my building plan. Here is my discussion:\n\n${chatHistory.substring(0, 800)}...`
    );
    return `https://wa.me/256757105857?text=${text}`;
  };

  return (
    <div className="bg-white rounded-3xl border border-brand-green/10 shadow-xl overflow-hidden flex flex-col md:flex-row h-[600px] md:h-[650px]" id="ai-consultant-card">
      {/* Consultant Bio Column */}
      <div className="w-full md:w-80 bg-gradient-to-br from-[#1A4731] to-[#0F172A] p-6 text-white flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="p-2.5 bg-white/10 rounded-xl text-emerald-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </span>
            <div>
              <h3 className="font-semibold text-lg leading-tight">Enjo AI Advisor</h3>
              <p className="text-xs text-emerald-300">Uganda Construction Expert</p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-slate-300">
            <p>
              Tested on local Kampala price dynamics, this AI parses construction ratios, brick counts, concrete grading, and foundation specifications.
            </p>
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-white font-medium text-xs mb-1.5 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-emerald-400" /> Grounded in Uganda:
              </h4>
              <ul className="list-disc pl-4 space-y-1 text-xs">
                <li>Pozzolana vs OPC brick rates</li>
                <li>Red Clay soil foundations</li>
                <li>Kampala timber & sheet gauges</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="text-xs text-slate-400 mb-3">Satisfied with the guidance? Export this discussion directly to our engineering team:</p>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-medium rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-900/40"
            id="export-ai-discussion"
          >
            <MessageSquare className="w-4 h-4" /> Export to WhatsApp
          </a>
        </div>
      </div>

      {/* Chat Column */}
      <div className="flex-1 flex flex-col h-full bg-slate-50 relative blueprint-grid">
        {/* Chat History Panel */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${msg.role === "user" ? "bg-emerald-100 text-brand-green" : "bg-[#1A4731] text-white"}`}>
                  {msg.role === "user" ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                </div>
                <div
                  className={`p-4 rounded-3xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-emerald-600 text-white rounded-tr-none"
                      : "bg-white text-slate-800 shadow-sm border border-slate-100 rounded-tl-none"
                  }`}
                >
                  <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                    {/* Render basic bold formatting manually to keep it fast, simple, responsive */}
                    {msg.text.split("\n").map((line, lIdx) => {
                      // Process basic markdown bold strings **text**
                      const parts = line.split("**");
                      return (
                        <p key={lIdx} className={lIdx > 0 ? "mt-2" : ""}>
                          {parts.map((part, pIdx) => (pIdx % 2 === 1 ? <strong key={pIdx} className={msg.role === 'user' ? "text-white font-bold" : "text-brand-green font-bold"}>{part}</strong> : part))}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <div className="flex gap-3 max-w-[80%] mr-auto items-center">
              <div className="p-2.5 rounded-xl bg-slate-200 text-slate-500 animate-pulse">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl shadow-sm border border-slate-100 text-slate-500 text-xs flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                AI is compiling material estimates...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Floating suggestion chips */}
        {messages.length === 1 && (
          <div className="px-6 py-2 bg-slate-50 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2">
            {starterChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip)}
                className="text-left text-xs bg-white border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50 text-slate-700 p-2.5 rounded-xl transition-all flex items-center justify-between group"
              >
                <span>{chip}</span>
                <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-600 transition-colors" />
              </button>
            ))}
          </div>
        )}

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="p-4 bg-white border-t border-slate-100 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder="e.g. estimate brick and cement requirements for standard 3-bedroom..."
            className="flex-1 bg-slate-50 border border-slate-200 focus:border-emerald-600 focus:bg-white text-slate-800 text-sm px-4 py-3 rounded-2xl outline-none transition-all placeholder:text-slate-400"
            id="ai-consultant-input"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#1A4731] hover:bg-[#256344] active:bg-[#123322] text-white px-5 rounded-2xl font-medium transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            id="ai-consultant-send-btn"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
