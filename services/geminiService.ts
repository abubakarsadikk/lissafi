
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const explainMath = async (expression: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain the following math problem/result clearly: "${expression}". Break it down into logical steps and provide a brief conceptual explanation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            alternativeForms: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["explanation", "steps"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      explanation: "Sorry, I couldn't process this math explanation right now.",
      steps: ["Please check your internet connection or try again later."]
    };
  }
};
