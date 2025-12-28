const express = require('express');
const { GoogleGenAI } = require('@google/genai');
const auth = require('../middleware/auth');

const router = express.Router();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.post('/generate', auth, async (req, res) => {
  try {
    const data = req.body;
    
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
          type: "object",
          properties: {
            whatsappScript: { type: "string" },
            miniWebsiteCopy: {
              type: "object",
              properties: {
                hero: { type: "string" },
                subHero: { type: "string" },
                features: { type: "array", items: { type: "string" } },
                cta: { type: "string" }
              },
              required: ["hero", "subHero", "features", "cta"]
            },
            adCopy: { type: "string" },
            videoAdScript: { type: "string" },
            businessDescription: { type: "string" },
            services: { type: "array", items: { type: "string" } }
          },
          required: ["whatsappScript", "miniWebsiteCopy", "adCopy", "videoAdScript", "businessDescription", "services"]
        }
      }
    });

    const assets = response.response.candidates[0].content.parts[0].text;
    const parsedAssets = JSON.parse(assets);

    res.json(parsedAssets);
  } catch (error) {
    console.error('Asset generation error:', error);
    res.status(500).json({ message: 'Failed to generate assets', error: error.message });
  }
});

module.exports = router;