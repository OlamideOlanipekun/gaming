import { GoogleGenAI, Type } from "@google/genai";
import { Game } from "../types";

// Note: In a real production app, this would likely be a backend proxy call
// to protect the API Key. For this prompt, we use the env variable directly.
// The System Prompt guarantees process.env.API_KEY is available.

let ai: GoogleGenAI | null = null;

try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize Gemini AI:", error);
}

export const getAIRecommendations = async (
  query: string,
  availableGames: Game[]
): Promise<string[]> => {
  if (!ai || !process.env.API_KEY) {
    console.warn("Gemini API not configured.");
    return [];
  }

  const gameListString = availableGames.map(g => 
    `ID: ${g.id}, Title: ${g.title}, Genre: ${g.genre}, Platform: ${g.platform}, Desc: ${g.description}`
  ).join('\n');

  const prompt = `
    You are an expert gaming assistant for an e-commerce store.
    User Query: "${query}"
    
    Available Games:
    ${gameListString}
    
    Task: Return a JSON array of Game IDs (strings) that best match the user's query.
    If no games strongly match, select the 2 most popular/trending ones.
    Return ONLY the JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });
    
    const text = response.text;
    if (!text) return [];
    
    const ids = JSON.parse(text);
    return Array.isArray(ids) ? ids : [];
  } catch (error) {
    console.error("Gemini recommendation error:", error);
    return [];
  }
};