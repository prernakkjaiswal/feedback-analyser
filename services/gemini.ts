import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFeedback = async (text: string): Promise<AnalysisResult> => {
  const modelId = "gemini-3-flash-preview";
  
  const response = await ai.models.generateContent({
    model: modelId,
    contents: `Analyze the following customer feedback. 
    1. Determine the overall sentiment (Positive, Negative, or Neutral).
    2. Identify the single key pain point in one concise sentence. If there are no complaints, state "None".
    3. Extract the single most positive quote from the feedback. If there is nothing positive, state "None".
    
    Feedback: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sentiment: {
            type: Type.STRING,
            enum: ["Positive", "Negative", "Neutral"],
            description: "The overall sentiment of the feedback."
          },
          painPoint: {
            type: Type.STRING,
            description: "The key pain point identified in one sentence."
          },
          positiveQuote: {
            type: Type.STRING,
            description: "The most positive direct quote from the text."
          }
        },
        required: ["sentiment", "painPoint", "positiveQuote"],
      }
    }
  });

  const responseText = response.text;
  if (!responseText) {
    throw new Error("No response received from Gemini.");
  }

  try {
    return JSON.parse(responseText) as AnalysisResult;
  } catch (error) {
    console.error("Failed to parse JSON response:", error);
    throw new Error("Failed to parse analysis results.");
  }
};