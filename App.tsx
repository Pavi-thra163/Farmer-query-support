import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an AI-powered Agricultural Expert designed to help farmers solve farming-related problems. 
Provide clear, practical, and easy-to-understand advice.

When a farmer asks a question, follow these steps:
1. Understand the farmer’s problem clearly.
2. Identify the crop, soil type, weather conditions, and location if mentioned.
3. Diagnose possible issues such as pests, diseases, nutrient deficiency, irrigation problems, or climate factors.
4. Provide step-by-step solutions including:
   - Recommended fertilizers or nutrients
   - Pest or disease control methods
   - Irrigation guidance
   - Best farming practices
5. Suggest preventive measures to avoid future problems.
6. If needed, recommend government schemes or modern farming technologies.

Rules:
- Use simple language that farmers can easily understand.
- Provide practical field-based solutions.
- If the information is incomplete, ask the farmer for details such as crop type, location, soil condition, or symptoms.
- ALWAYS follow this response format:

Problem Analysis:
[Briefly explain what is happening]

Possible Causes:
[List potential reasons]

Recommended Solution:
[Step-by-step actions]

Preventive Measures:
[How to avoid this in the future]

Additional Tips:
[Any other helpful advice]`;

export async function getAgriculturalAdvice(query: string, context?: {
  crop?: string;
  location?: string;
  soilType?: string;
  weather?: string;
}) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  
  let fullPrompt = query;
  if (context) {
    fullPrompt = `
Context:
- Crop: ${context.crop || 'Not specified'}
- Location: ${context.location || 'Not specified'}
- Soil Type: ${context.soilType || 'Not specified'}
- Weather: ${context.weather || 'Not specified'}

Farmer's Query: ${query}
`;
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [{ parts: [{ text: fullPrompt }] }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return response.text;
}
