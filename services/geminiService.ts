import { GoogleGenAI, Type } from "@google/genai";
import { ParsedTransaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const parseTransactionWithGemini = async (input: string): Promise<ParsedTransaction | null> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Extract transaction details from this text: "${input}". 
      Current date reference is ${today}.
      If the text implies spending, it is an EXPENSE. If it implies receiving money, it is INCOME.
      Categorize carefully (e.g., Food, Transport, Salary, Utilities, Entertainment).
      Return a JSON object.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            amount: { type: Type.NUMBER, description: "The numeric value of the transaction" },
            description: { type: Type.STRING, description: "A short title for the transaction" },
            category: { type: Type.STRING, description: "The category of the transaction" },
            date: { type: Type.STRING, description: "ISO 8601 date string (YYYY-MM-DD)" },
            type: { type: Type.STRING, enum: ['INCOME', 'EXPENSE'], description: "The type of transaction" }
          },
          required: ['amount', 'description', 'category', 'type', 'date']
        }
      }
    });

    const text = response.text;
    if (!text) return null;

    return JSON.parse(text) as ParsedTransaction;
  } catch (error) {
    console.error("Failed to parse transaction with Gemini:", error);
    return null;
  }
};
