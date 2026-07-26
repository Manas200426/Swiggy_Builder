import { geminiClient } from "../config/gemini.js";
import { buildScorePrompt } from "../utils/promptBuilder.js";
import { parseJsonResponse } from "../utils/jsonParser.js";

const MODEL = "gemini-2.5-flash";

export async function scoreCart({ restaurantName, restaurantId, items, menu }) {
  const prompt = buildScorePrompt({ restaurantName, restaurantId, items, menu });

  if (process.env.NODE_ENV !== "production") {
    console.log("[gemini.service] prompt:\n", prompt);
  }

  const response = await geminiClient.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {
      temperature: 0.2,
      responseMimeType: "application/json",
    },
  });

  const text = response.text;
  console.log("[gemini.service] raw response:", text);

  return parseJsonResponse(text);
}
