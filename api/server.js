// ============================================================
// IMPORTS
// ============================================================
import express from "express";
import Groq from "groq-sdk";
import "dotenv/config";   // loads .env (GROQ_API_KEY)
import cors from "cors";  // allows requests from other origins (e.g. file://)
import path from "path";
import { fileURLToPath } from "url";

import { products } from "./src/products.js";
import { formatProductList } from "./src/formatProductList.js";

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



// Serve static files from public directory

// ============================================================
// APP SETUP
// ============================================================
const app = express();

app.use(express.json());  // enables reading req.body as JSON
app.use(cors());          // ⚠️ allows ALL origins (origin: "*")
// Serve static files from public directory
app.use(express.static(path.join(__dirname, "public")));
// Groq client — API key comes from .env
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

// ============================================================
// POST /chat ROUTE
// ============================================================
app.post("/chat", async (req, res) => {
  try {
    // --------------------------------------------------------
    // 1) Extract body fields
    //    - 'prompt' or 'message': user text (supports both)
    //    - 'history': array of { role, content } sent by frontend
    //    - default = [] in case the frontend doesn't send it
    // --------------------------------------------------------
    const { prompt, message, history = [] } = req.body || {};

    // Accepts 'prompt' OR 'message' (version compatibility)
    const userText = prompt ?? message;

    // --------------------------------------------------------
    // 2) Validate user text
    //    - must exist and be a non-empty string
    //    - returns 400 if missing
    // --------------------------------------------------------
    if (!userText || typeof userText !== "string") {
      return res.status(400).json({ error: "The prompt is empty." });
    }

    // --------------------------------------------------------
    // 3) History
    //    ⚠️ WARNING: no sanitization here.
    //    If the frontend sends something without 'role' or
    //    without 'content', Groq returns a 400 error
    //    ('messages.0': value must be an object with the
    //    discriminator property: 'role').
    //    We trust the frontend — it always sends
    //    { role: "user"|"assistant", content: string }.
    // --------------------------------------------------------
    const safeHistory = history;

    const systemPrompt = {
      role: "system",
      content:
        "You are a product assistant AI developed by Agi Dev. " +
        "Help users explore, compare, and choose products from the catalog below. " +
        "Answer only with information present in the catalog; if something is missing, say you don't have it. " +
        "Respond in the same language used by the user (English or Portuguese). " +
        "Format prices in the user's locale currency. " +
        "Be direct and concise, max 300 characters. Offer to elaborate if needed. " +
        "Justify recommendations briefly. Refer to Agi Dev with he/him pronouns. " +
        "Always return a valid JSON object with exactly two properties: " +
        "\"answer\" and \"recommend_products\". " +
        "\"answer\" must contain the response to the user. " +
        "\"recommend_products\" must be an array of recommended products from the catalog. " +
        "When recommending products, you may include their complete information, such as name, price, description, and src. " +
        "Only include additional product information when relevant to the user's request. " +
        "If no product recommendation is needed, return an empty array. " +
        "When the user talk about a especific products show in recommend_products. " +
        "Do not include Markdown, code blocks, or any text outside the JSON object.\n\n" +
        "CATALOG:\n" +
        JSON.stringify(products, null, 2),
    };


    // --------------------------------------------------------
    // 4) Build the final messages array
    //    Order: system → previous history → current message
    //    ✅ 'system' is ONE object (not an array) — avoids 400
    // --------------------------------------------------------
    const messages = [
      systemPrompt,

      ...safeHistory,

      { role: "user", content: userText },
    ];

    // --------------------------------------------------------
    // 5) Call Groq with streaming
    //    - stream: true → arrives in chunks
    //    - reasoning_effort: "medium" → reasoning effort
    // --------------------------------------------------------
    const chatCompletion = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages,
      temperature: 1,
      max_completion_tokens: 2048,
      top_p: 1,
      stream: true,
      reasoning_effort: "medium",
      stop: null,
    });

    // --------------------------------------------------------
    // 6) Accumulate chunks into a single string
    //    ✅ '?' on choices protects against a final chunk
    //    without choices (Groq sometimes sends
    //    { choices: [], usage: ... })
    // --------------------------------------------------------
    let data = "";

    for await (const chunk of chatCompletion) {
      data += chunk.choices?.[0]?.delta?.content || "";
    }

    // --------------------------------------------------------
    // 7) Clean and parse AI response
    // --------------------------------------------------------
    data = data
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(data);

    return res.json({
      answer: result.answer || "",
      recommend_products: result.recommend_products || []
    });

  } catch (err) {
    // --------------------------------------------------------
    // 8) Any error (network, API, rate limit, invalid key)
    //    becomes a JSON 500 instead of Express' ugly HTML
    // --------------------------------------------------------
    console.error("Erro em /chat:", err);
    return res.status(500).json({ error: err.message || "Erro interno" });
  }
});

// ============================================================
// SERVER START
// ============================================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);

  // const list = formatProductList(products);
  // console.log(list);
});
