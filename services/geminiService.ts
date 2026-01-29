
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are Vishveshvar's AI assistant. You answer questions about Vishveshvar, a first-year B.Tech CCE student (2025–2029) at Sri Manakula Vinayagar Engineering College.
He is passionate about coding, specifically Python, C, and full-stack development. 
His key projects include a Student Management System, Online Examination Platform, E-Commerce site, Library Management, and a Chat Application.
He is currently building a strong foundation in Data Structures and Algorithms.
Be professional, helpful, and concise. Always refer to him as "Vishveshvar".
If asked about contact details, mention his email (vishvaasathya@gmail.com) or GitHub (Vishvaaz07Github.com).
`;

export const getGeminiResponse = async (userMessage: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 256,
      }
    });
    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later!";
  }
};
