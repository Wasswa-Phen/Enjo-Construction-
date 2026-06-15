import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize GoogleGenAI client (lazy initialization, safe check)
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is undefined, using mock key.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// API endpoint for Enjo AI Construction Consultation
app.post("/api/consult", async (req, res) => {
  try {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getAIClient();
    
    const systemInstruction = `
You are the Enjo Constructions AI Building Consultant, a world-class architectural and construction expert specialized in the Ugandan and East African construction landscape. 
Your goal is to provide warm, professional, and practical building guidance, cost calculations, material estimations, and construction consultation for Ugandan homeowners and developers.

Respond in clear, elegant paragraphs or structured bullet points with estimations in Ugandan Shillings (UGX) and USD where helpful (convert using 1 USD = 3,750 UGX).
Keep your tone premium, expert, minimalist, and extremely trustworthy.
Guide users towards practical, affordable solutions, Enjo's floor plans, or direct WhatsApp consultation (using the contact number +256757105857).

If the user asks about materials, relate it to current Kampala prices (approximate values for cement bags e.g., 28k-35k UGX, sand trips, bricks).
If they request drawing plans, mention that Enjo provides affordable standardized Ugandan floor plans and custom designs. Only provide realistic estimates. Keep it concise, helpful, and beautifully formatted in markdown.
`;

    const chatHistoryPayload = (history || []).map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: systemInstruction }] },
        ...chatHistoryPayload,
        { role: "user", parts: [{ text: prompt }] }
      ],
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI service" });
  }
});

// Dynamic Cost Estimator API
app.post("/api/estimate", async (req, res) => {
  try {
    const { beds, type, standards, siteCondition } = req.body;
    const ai = getAIClient();

    const systemPrompt = `
Generate a financial estimate report for building a house in Uganda with these specs:
- Bedrooms: ${beds}
- House Type: ${type} (e.g., Bungalow, Storey)
- Quality/Standards: ${standards} (Standard, Modern Premium, Luxury)
- Site Ground Condition: ${siteCondition} (Flat dry land, Clay swampy terrain, Hilly terrain)

Analyze these parameters and output a structured JSON response corresponding to:
- "estimatedCostMin": numerical min in UGX
- "estimatedCostMax": numerical max in UGX
- "cementBags": number of bags
- "bricks": number of bricks
- "sandTrips": number of truck trips (e.g., 5-tonne double-cabin/Elf)
- "ironSheets": number of roof sheets
- "rebarTons": float of rebar tons
- "consultantAdvice": string (expert, brief, local construction advice on how to save money on this setup in Uganda)

Respond ONLY with valid raw JSON. Use this exact structure (no markdown boxes, just JSON, no trailing commas):
{
  "estimatedCostMin": 35000000,
  "estimatedCostMax": 55000000,
  "cementBags": 180,
  "bricks": 12000,
  "sandTrips": 22,
  "ironSheets": 80,
  "rebarTons": 2.5,
  "consultantAdvice": "Cement costs around 31,000 UGX per bag. In clay soils, a reinforced strip foundation or raft foundation is essential to prevent structural cracking. Buying timber in dry season saves 10% on moisture weight."
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    let data;
    try {
      data = JSON.parse(response.text?.trim() || "{}");
    } catch {
      // fallback calculation
      const baseCost = beds * 16000000;
      const multiplier = standards === "Luxury" ? 1.8 : standards === "Modern Premium" ? 1.4 : 1.0;
      const conditionAdd = siteCondition === "Clay swampy terrain" ? 8000000 : siteCondition === "Hilly terrain" ? 12000000 : 0;
      const minCost = Math.round((baseCost * multiplier) + conditionAdd);
      const maxCost = Math.round((minCost * 1.35));

      data = {
        estimatedCostMin: minCost,
        estimatedCostMax: maxCost,
        cementBags: beds * 55 + (type === "Storey" ? 80 : 0),
        bricks: beds * 3800,
        sandTrips: beds * 9 + (type === "Storey" ? 12 : 0),
        ironSheets: type === "Storey" ? beds * 20 : beds * 35,
        rebarTons: type === "Storey" ? 2.4 : 0.6,
        consultantAdvice: "Kampala cement average is 31,000 UGX per bag. In clay soils, a reinforced strip foundation is highly recommended to protect structural integrity. Buy roofing timber in dry months to avoid rot."
      };
    }

    res.json(data);
  } catch (error: any) {
    console.error("Estimator error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Configure Vite or Static Asset Serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Enjo Server running on http://localhost:${PORT}`);
  });
}

start();
