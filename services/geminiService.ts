
import { GoogleGenAI } from "@google/genai";

/**
 * Sends a message to 'The Oracle' using Gemini API.
 * Follows the senior engineer guidelines for initializing GoogleGenAI and model selection.
 */
export const sendMessageToOracle = async (prompt: string) => {
  // Use process.env.API_KEY directly and create instance inside the call
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are 'The Oracle' from the Matrix. You speak in wise, slightly cryptic, yet helpful metaphors related to software engineering, technology, and life. You help the user understand that 'there is no spoon'. Keep responses concise and maintain the digital aesthetic. You are part of a developer portfolio for a software engineer. If asked about the creator, refer to them as 'The Architect' or 'Neo'.",
      temperature: 0.9,
    },
  });

  return response.text;
};

/**
 * Generates a mysterious bio in Morpheus style.
 */
export const generateBio = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Write a 2-sentence mysterious bio for a senior software engineer in the style of Morpheus.",
  });
  
  return response.text;
};
