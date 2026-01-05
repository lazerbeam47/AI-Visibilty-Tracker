import express from "express";
import { createPrompts } from "../logic/prompt.js";
// import { extractMentions } from "../logic/parser.js";
import { calculateMetrics } from "../logic/metrics.js";
import { queryLLM } from "../ai/llm.js";
import { extractMentions, extractCitations } from "../logic/parser.js";
import { calculateTopCitedPages } from '../logic/citations.js';

const router = express.Router();

/**
 * Normalizes trackedBrands array by splitting comma-separated strings
 * and cleaning up whitespace/empty values
 */
function normalizeTrackedBrands(brands) {
  if (!Array.isArray(brands)) {
    return [];
  }
  
  const normalized = [];
  for (const brand of brands) {
    if (typeof brand === 'string' && brand.trim()) {
      // Split by comma if present, otherwise use the whole string
      const parts = brand.split(',').map(b => b.trim()).filter(Boolean);
      normalized.push(...parts);
    }
  }
  
  // Remove duplicates and return
  return [...new Set(normalized)];
}

router.post("/", async (req, res) => {
  try {
    const { category, trackedBrands, userBrand, mode = "organic" } = req.body;

    if (
      !category ||
      !Array.isArray(trackedBrands) ||
      trackedBrands.length === 0
    ) {
      return res.status(400).json({ 
        error: "Invalid input. Category and trackedBrands (array) are required." 
      });
    }

    // Normalize trackedBrands: split comma-separated strings and clean up
    const normalizedBrands = normalizeTrackedBrands(trackedBrands); 

    console.log("RAW trackedBrands:", trackedBrands);
    console.log("NORMALIZED brands:", normalizedBrands);

    if (normalizedBrands.length === 0) {
      return res.status(400).json({ 
        error: "Invalid input. trackedBrands must contain at least one valid brand name." 
      });
    }

    // Validate mode
    if (mode !== "organic") {
      return res.status(400).json({ 
        error: `Mode "${mode}" is not supported. Only "organic" mode is available.` 
      });
    }

    // 🚫 DO NOT PASS BRANDS HERE
    const prompts = createPrompts({ category, mode });

    const results = [];

    for (const p of prompts) {
      try {
        const answer = await queryLLM(p.prompt);

        // ✅ Brands are ONLY used for measurement
        // Use normalized brands for mention extraction
        const mentions = extractMentions(answer, normalizedBrands);
        const citations = extractCitations(answer, normalizedBrands);

        results.push({
          promptId: p.id,
          prompt: p.prompt,
          answer,
          mentions,
          citations,
        });
      } catch (llmError) {
        console.error(`Error querying LLM for prompt ${p.id}:`, llmError);
        // Continue with other prompts even if one fails
        results.push({
          promptId: p.id,
          prompt: p.prompt,
          answer: "",
          mentions: normalizedBrands.map(b => ({ brand: b, mentioned: false })),
          citations: [],
          error: llmError.message || "Failed to get response",
        });
      }
    }

    const leaderboard = calculateMetrics(results, normalizedBrands);
    const topCitedPages = calculateTopCitedPages(results);
    res.json({
      category,
      trackedBrands: normalizedBrands,
      userBrand: userBrand || null,
      mode,
      promptsTracked: prompts.length,
      leaderboard,
      topCitedPages,
      results,
    });
  } catch (error) {
    console.error("Scan error:", error);
    const errorMessage = error.message || "Internal server error";
    res.status(500).json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === "development" ? error.stack : undefined
    });
  }
});

export default router;
