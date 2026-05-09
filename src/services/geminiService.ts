import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const geminiService = {
  async generateImageDescription(base64Image: string) {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent([
      "Describe this image in detail for a professional artist. Identify objects, lighting, and composition.",
      {
        inlineData: {
          data: base64Image.split(',')[1] || base64Image,
          mimeType: "image/png",
        },
      },
    ]);
    return result.response.text();
  },

  async suggestRecolor(base64Image: string) {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const prompt = `Act as a professional colorist. Analyze this image and provide 3 sophisticated hex color palette suggestions that would enhance its mood. Return ONLY a JSON array of arrays, e.g. [["#hex1", "#hex2"], ["#hex3", "#hex4"]]`;
    
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Image.split(',')[1] || base64Image,
          mimeType: "image/png",
        },
      },
    ]);
    
    try {
      const text = result.response.text();
      return JSON.parse(text.match(/\[.*\]/s)?.[0] || "[]");
    } catch (e) {
      return [];
    }
  },

  async getAITips(prompt: string, base64Image?: string) {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const parts: any[] = [prompt];
    
    if (base64Image) {
      parts.push({
        inlineData: {
          data: base64Image.split(',')[1] || base64Image,
          mimeType: "image/png",
        },
      });
    }

    const result = await model.generateContent(parts);
    return result.response.text();
  }
};
