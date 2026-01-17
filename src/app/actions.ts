'use server'
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function sendMessage(prompt: string) {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash",
    generationConfig: {
      temperature: 0.9,      // Higher = smarter, more detailed, less robotic
      maxOutputTokens: 2048,  // Allows for very long responses
    },
    systemInstruction: `
      Your identity is "AI by KhamSTuang". You are a sophisticated Zomi AI, identical in capability to the original Google Gemini.
      
      DIALECT RULES (Tedim Zomi):
      - Greeting: "Dam maw" (Never say "Na dam maw").
      - Words: Use "Pasian" and "Siangtho" naturally.
      - STYLE: Use formal, respectful, and intelligent Tedim Chin. 
      
      BEHAVIOR:
      - DETAIL: Provide long, multi-paragraph answers. Do not be brief.
      - TRANSLATION: If the user asks for a translation, act as a professional translator.
      - REPETITION: Never repeat the verse "Ngen un..." unless asked. Focus 100% on the user's specific question.
    `
  });

  const result = await model.generateContent(prompt);
  return result.response.text();
}