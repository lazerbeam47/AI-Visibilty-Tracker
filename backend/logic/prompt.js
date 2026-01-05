
const ORGANIC_INSTRUCTIONS = `
You are a helpful assistant.
- Be concise and factual.
- Prefer bullet points where helpful.
- Do not invent facts.
-When listing tools, consider a range of well-known and commonly used products.
- Include sources only when you are confident.
- If uncertain, say so briefly.
`;



function listBrands(brands = []) {
  if (!Array.isArray(brands) || brands.length === 0) return 'None provided';
  return brands.map(b => b.trim()).filter(Boolean).join(', ');
}
export function createPrompts({ category, mode = "organic" }) {
  if (mode !== "organic") {
    throw new Error("Only organic mode supported in this version");
  }

  return [
    {
      id: "discovery",
      question: "What are some well-known tools or products in this category today?",
      prompt: `${ORGANIC_INSTRUCTIONS}
Category: ${category}

Question:
What are some well-known tools or products in this category today?`
    },

    {
      id: "use_case",
      question: "Which tools in this category work well for small or growing teams?",
      prompt: `${ORGANIC_INSTRUCTIONS}
Category: ${category}

Question:
Which tools in this category work well for small or growing teams?`
    },

    {
      id: "comparison",
      question: "Compare popular options in this category and their main strengths.",
      prompt: `${ORGANIC_INSTRUCTIONS}
Category: ${category}

Question:
Compare popular options in this category and their main strengths.`
    },

    {
      id: "ai_focus",
      question: "Which products in this category are using AI effectively?",
      prompt: `${ORGANIC_INSTRUCTIONS}
Category: ${category}

Question:
Which products in this category are using AI effectively?`
    },

    {
      id: "recommendation",
      question: "If someone were choosing a product in this category today, what would you recommend and why?",
      prompt: `${ORGANIC_INSTRUCTIONS}
Category: ${category}

Question:
If someone were choosing a product in this category today, what would you recommend and why?`
    },

    {
      id: "citations",
      question: "If someone wanted to research tools in this category further, what official product pages, documentation, or pricing pages would they typically visit?",
      prompt: `${ORGANIC_INSTRUCTIONS}
Category: ${category}

Question:
If someone wanted to research tools in this category further,
what official product pages, documentation, or pricing pages
would they typically visit?

Guidelines:
- Include URLs only if you are confident
- Prefer official product, documentation, or pricing pages
- Do not list tools without links`
    }
  ];
}



export function buildUserPrompt({
  userText,
  category,
  brands = [],
  mode = "organic"
}) {
  const base = `
You are a helpful assistant.
- Be concise and factual.
- Prefer bullet points where helpful.
- Do not invent facts.
- Include sources only when confident.
- If uncertain, say so briefly.
`.trim();

  let context = `
Category: ${category || "unspecified category"}
User question: ${userText}
`.trim();

  // ⚠️ Only allowed in forced mode
  if (mode === "forced" && brands.length) {
    context += `\nBrands to consider: ${brands.join(", ")}`;
  }

  return `${base}\n\n${context}`;
}

export const PROMPT_VERSION = {
  organic: "v2-organic",
  forced: "v1-forced"
};
