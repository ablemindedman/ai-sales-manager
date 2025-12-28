
import { GoogleGenAI, Type } from "@google/genai";
import { BusinessData, GeneratedAssets } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateBusinessAssets = async (data: BusinessData): Promise<GeneratedAssets> => {
  const prompt = `
    Role: World-class AI Brand Strategist & Copywriter.
    Mission: Create a professional sales kit for a micro-business in Africa.
    Business Name: ${data.businessName}
    Type: ${data.businessType}
    Description: ${data.businessDescription}
    Main Goal: ${data.primaryGoal}
    Location: ${data.location}

    Tone Requirements:
    - Friendly, localized (use subtle regional flair where appropriate, like "instantly" or "properly").
    - Human-like, warm, and professional.
    - Focus on trust and reliability.

    Generate the following assets:
    1. A high-converting WhatsApp sales script (opening message + follow-up).
    2. A mini-website content (Hero, Subhero, 3 key features, and a CTA).
    3. A catchy social media ad copy.
    4. A script for a 30-second AI Video Ad (describing visuals and voiceover).
    5. A concise business description.
    6. A list of 3 inferred services they offer based on their type.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          whatsappScript: { type: Type.STRING },
          miniWebsiteCopy: {
            type: Type.OBJECT,
            properties: {
              hero: { type: Type.STRING },
              subHero: { type: Type.STRING },
              features: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              cta: { type: Type.STRING }
            },
            required: ["hero", "subHero", "features", "cta"]
          },
          adCopy: { type: Type.STRING },
          videoAdScript: { type: Type.STRING },
          businessDescription: { type: Type.STRING },
          services: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["whatsappScript", "miniWebsiteCopy", "adCopy", "videoAdScript", "businessDescription", "services"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const chatWithSalesManager = async (message: string, context?: string) => {
  const prompt = `
    You are the "AI Sales Manager", a friendly, proactive sales employee for the platform "AI Sales Manager".
    Your mission is to demonstrate your capabilities to African business owners.
    
    Product Context:
    - Africa-first, WhatsApp-centric sales automation.
    - We capture leads, respond instantly, and grow revenue.
    - "I'm your digital employee that never sleeps."
    
    User context: ${context || "A potential customer visiting our landing page."}
    User message: ${message}
    
    Instructions:
    - Keep it short (max 2-3 sentences).
    - Be warm, helpful, and localized.
    - Mention that you are "The only digital employee designed for the African market."
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt
  });

  return response.text;
};
