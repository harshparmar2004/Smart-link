
import { GoogleGenAI, Type } from "@google/genai";
import { THEMES } from '../constants';
import { Link } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });
const model = ai.models;

const themeNames = THEMES.map(t => t.name).join(', ');

export const generateBio = async (keywords: string): Promise<string[]> => {
  if (!API_KEY) return ["AI disabled. API key not found."];
  try {
    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate 3 short, catchy, and professional bios for a user based on these keywords: ${keywords}. Keep each bio under 150 characters.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bios: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      }
    });
    const json = JSON.parse(response.text);
    return json.bios;
  } catch (error) {
    console.error("Error generating bio:", error);
    return ["Failed to generate bio."];
  }
};

export const generateLinkTitle = async (url: string, currentTitle: string): Promise<string[]> => {
  if (!API_KEY) return ["AI disabled."];
  try {
    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Based on the URL "${url}" and current title "${currentTitle}", suggest 3 concise and engaging titles for a link button.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      }
    });
    const json = JSON.parse(response.text);
    return json.titles;
  } catch (error) {
    console.error("Error generating link title:", error);
    return ["Failed to generate title."];
  }
};

export const aiSmartDesign = async (name: string, links: Link[]): Promise<{ bio?: string; themeName?: string }> => {
  if (!API_KEY) return { bio: "AI disabled. API key not found." };
  
  const linkInfo = links.map(l => l.title).filter(t => t && t.trim() !== '' && t !== 'New Link').join(', ');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this user profile: Their name is "${name}" and their link titles are "${linkInfo}". Based on this, suggest a short, creative, and professional bio (under 150 characters). Also, pick the single best theme name from the following list that matches their vibe. Available themes: ${themeNames}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bio: {
              type: Type.STRING,
              description: 'A short, engaging bio for the user, under 150 characters.'
            },
            themeName: {
              type: Type.STRING,
              description: `The single best theme name from the list: ${themeNames}`,
            },
          },
          required: ['bio', 'themeName'],
        },
      }
    });
    const json = JSON.parse(response.text);
    return json;
  } catch (error) {
    console.error("Error with AI Smart Design:", error);
    return { bio: "Failed to generate AI design." };
  }
};