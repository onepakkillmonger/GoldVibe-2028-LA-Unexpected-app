/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { USA_HISTORICAL_DATA } from "../data/historicalData";
import { PredictionResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getLAPredictions(): Promise<PredictionResult[]> {
  const prompt = `
    Analyze the following historical Olympic and Paralympic performance data for Team USA.
    Focus on sports that require qualification and identify which sports are likely to perform "unexpectedly better" (breakout performance) in the Los Angeles 2028 Games.
    
    Historical Data:
    ${JSON.stringify(USA_HISTORICAL_DATA)}
    
    Consider factors like:
    1. Home court advantage in LA.
    2. Participation growth trends.
    3. Recent momentum in medal counts.
    
    Predict for at least 5 sports.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              sportName: { type: Type.STRING },
              expectedMedals: {
                type: Type.OBJECT,
                properties: {
                  gold: { type: Type.NUMBER },
                  silver: { type: Type.NUMBER },
                  bronze: { type: Type.NUMBER },
                  total: { type: Type.NUMBER },
                },
                required: ["gold", "silver", "bronze", "total"],
              },
              confidence: { type: Type.NUMBER },
              reasoning: { type: Type.STRING },
              isBreakout: { type: Type.BOOLEAN },
              isParalympic: { type: Type.BOOLEAN },
            },
            required: ["sportName", "expectedMedals", "confidence", "reasoning", "isBreakout", "isParalympic"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Prediction Error:", error);
    // Return mock data for fallback
    return [
      {
        sportName: "Skateboarding",
        expectedMedals: { gold: 2, silver: 1, bronze: 2, total: 5 },
        confidence: 0.85,
        reasoning: "Home court in LA, the birthplace of modern skateboarding culture, will provide unprecedented momentum.",
        isBreakout: true,
        isParalympic: false
      },
      {
        sportName: "Surfing",
        expectedMedals: { gold: 2, silver: 1, bronze: 0, total: 3 },
        confidence: 0.75,
        reasoning: "California surfing culture and familiar waters at Huntington Beach will boost US performance.",
        isBreakout: true,
        isParalympic: false
      },
      {
        sportName: "Para swimming",
        expectedMedals: { gold: 12, silver: 15, bronze: 10, total: 37 },
        confidence: 0.8,
        reasoning: "Increased investment and home crowd support for Paralympic athletes will drive a resurgence.",
        isBreakout: false,
        isParalympic: true
      }
    ];
  }
}
