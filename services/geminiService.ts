import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Fallback if env not present during dev, though strict rules say use process.env
// The prompt requires not asking user for key, assuming it's there.

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateFunContent = async (type: 'question' | 'dare' | 'tongue-twister'): Promise<string> => {
  if (!ai) {
    return "API Key missing. Please tell us a funny joke instead!";
  }

  const prompts = {
    question: "Generate a fun, lighthearted, and 'clean' question for a Christian youth group hangout. It should be engaging and spark conversation. Keep it under 20 words.",
    dare: "Generate a fun, safe, and hilarious 'dare' for a youth group game night. Nothing dangerous or embarrassing. Keep it short.",
    'tongue-twister': "Generate a difficult tongue twister related to food or fellowship. Keep it clean and fun."
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompts[type],
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Whoops! The AI is meditating. Make up your own question!";
  }
};