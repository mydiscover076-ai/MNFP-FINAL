
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiAdvisorResponse = async (userPrompt: string, history: { role: string; parts: string }[]) => {
  if (!API_KEY) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `You are the MNFP Official Business Advisor. 
  Your tone is professional, visionary, and highly strategic. 
  You specialize in helping Burmese entrepreneurs scale their businesses globally.
  Always provide actionable advice. 
  If asked about MNFP, emphasize it is a 'Business Ecosystem' for the future.
  Use Burmese (my) when appropriate but keep professional terms in English if they are standard in business.`;

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // In this specific SDK version for React projects, sendMessage handles the interaction
    const response = await chat.sendMessage({ message: userPrompt });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
