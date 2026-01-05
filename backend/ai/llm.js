import 'dotenv/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import fetch from 'node-fetch';

const PROVIDER = (process.env.LLM_PROVIDER || 'gemini').toLowerCase();

// Config
const GEMINI_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash'; // balance of speed and quality
const GROQ_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.1-8b-instant'; // pick a fast model

// Gemini client
let geminiModel;
if (GEMINI_KEY) {
  const genAI = new GoogleGenerativeAI(GEMINI_KEY);
  geminiModel = genAI.getGenerativeModel({ model: GEMINI_MODEL });
}

async function callGemini(prompt) {
  if (!GEMINI_KEY) {
    throw new Error('Gemini API key not configured. Set GEMINI_API_KEY or GOOGLE_API_KEY environment variable.');
  }
  if (!geminiModel) {
    throw new Error('Gemini model not initialized. Check your API key and model configuration.');
  }
  try {
    const result = await geminiModel.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    // Log the actual error for debugging
    console.error('Gemini API error:', error.message || error);
    
    if (error.message?.includes('API_KEY') || error.message?.includes('API key')) {
      throw new Error('Invalid Gemini API key. Please check your GEMINI_API_KEY environment variable.');
    }
    // Check for rate limit specifically
    if (error.message?.includes('429') || 
        error.message?.includes('RESOURCE_EXHAUSTED') ||
        error.message?.includes('quota') ||
        error.message?.includes('rate limit') ||
        error.message?.includes('Rate limit')) {
      const rateLimitError = new Error('Rate limit exceeded');
      rateLimitError.status = 429;
      throw rateLimitError;
    }
    throw error;
  }
}

async function callGroq(prompt, { temperature = 0.2, maxTokens = 600 } = {}) {
  if (!GROQ_KEY) {
    throw new Error('Groq API key not configured. Set GROQ_API_KEY environment variable.');
  }
  const body = {
    model: GROQ_MODEL,
    messages: [{ role: 'user', content: prompt }],
    temperature,
    max_tokens: maxTokens,
  };
  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_KEY}`,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const errorText = await res.text();
      if (res.status === 401) {
        throw new Error('Invalid Groq API key. Please check your GROQ_API_KEY environment variable.');
      }
      throw new Error(`Groq API error (${res.status}): ${errorText}`);
    }
    const data = await res.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    if (error.message?.includes('API key')) {
      throw error;
    }
    throw new Error(`Groq request failed: ${error.message}`);
  }
}

/**
 * Query LLM with fallback:
 * - Primary: provider from env (LLM_PROVIDER)
 * - Fallback: switch to the other provider on rate limit (429) or network errors
 */
export async function queryLLM(prompt, { retries = 1 } = {}) {
  const tryGeminiFirst = PROVIDER === 'gemini';
  const primary = tryGeminiFirst ? callGemini : callGroq;
  const fallback = tryGeminiFirst ? callGroq : callGemini;

  try {
    return await primary(prompt);
  } catch (err) {
    // More specific rate limit detection
    const is429 = err?.status === 429 || 
                  err?.message?.includes('429') ||
                  err?.message?.includes('RESOURCE_EXHAUSTED') ||
                  (err?.message && /rate limit|quota exceeded|too many requests/i.test(err.message));
    
    // Log the actual error for debugging
    console.error(`Primary provider (${PROVIDER}) error:`, err.message || err);
    
    if (is429 && retries > 0 && fallback) {
      console.warn(`Primary rate-limited (${PROVIDER}). Falling back to ${tryGeminiFirst ? 'Groq' : 'Gemini'}...`);
      try {
        return await fallback(prompt);
      } catch (fallbackErr) {
        console.error('Fallback also failed:', fallbackErr.message || fallbackErr);
        throw err; // Throw original error
      }
    }
    
    // If primary failed (key invalid, config), attempt fallback once
    if (retries > 0 && fallback) {
      console.warn(`Primary failed (${PROVIDER}). Trying fallback to ${tryGeminiFirst ? 'Groq' : 'Gemini'}...`);
      try {
        return await fallback(prompt);
      } catch (e2) {
        console.error('Fallback also failed:', e2.message || e2);
        throw err; // bubble original error if fallback also fails
      }
    }
    throw err;
  }
}