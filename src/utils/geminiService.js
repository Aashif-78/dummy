// src/utils/geminiService.js
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini with your API key from .env
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

// System prompt to guide Gemini’s behavior
const SYSTEM_PROMPT = `
You are SkillPath AI Assistant, a helpful educational chatbot for a learning platform. You help users with:
- Course recommendations and learning paths
- Assessment guidance and preparation
- Career advice and skill development
- Technical questions about programming and technologies
- Platform features and navigation

Keep responses concise, helpful, and encouraging. Use emojis where helpful.
`;

// Chat session to be reused across requests
let chatSession;

export const initGeminiChat = async () => {
  if (!chatSession) {
    // ✅ Use Gemini 2.0 Flash here
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    chatSession = await model.startChat({
      systemInstruction: {
        role: "system",
        parts: [{ text: SYSTEM_PROMPT }],
      },
    });
  }
};

export const getGeminiResponse = async (userInput) => {
  try {
    await initGeminiChat(); // ensure session is ready
    const result = await chatSession.sendMessage(userInput);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    return "⚠️ I'm having trouble accessing Gemini AI right now. Please try again later!";
  }
};
