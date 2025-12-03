import { GoogleGenAI, Type, Schema } from "@google/genai";
import { WikiProfileData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using a simplified schema to ensure reliable JSON output
const profileSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The name of the person or subject." },
    biography: { 
      type: Type.STRING, 
      description: "A 3-paragraph encyclopedic biography in English based on the infobox data. Use neutral tone. Do not include markdown formatting like **bold**." 
    },
    imageFilename: { type: Type.STRING, description: "The filename of the image if present in the wikitext (e.g., 'File.jpg'), without 'File:' or 'Dosya:' prefix." },
    infobox: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: "The localized label for the field (e.g., 'Born')." },
          value: { type: Type.STRING, description: "The cleaned value (remove wiki syntax like [[ ]])." }
        }
      }
    }
  },
  required: ["title", "biography", "infobox"]
};

export const parseAndGenerateWiki = async (rawWikitext: string): Promise<WikiProfileData> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a MediaWiki parser and content generator. 
      Analyze the following raw Wikitext. 
      1. Extract key facts into a structured infobox list.
      2. Write a professional, neutral, encyclopedic biography (in English) based ONLY on the provided facts.
      3. Clean up the values (remove [[ ]] link syntax).
      
      Raw Wikitext:
      ${rawWikitext}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: profileSchema,
        temperature: 0.3, // Low temperature for factual extraction
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as WikiProfileData;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

// Helper to convert Wikimedia filenames to usable URLs
export const getWikimediaUrl = (filename: string): string => {
  if (!filename) return "https://picsum.photos/200/300";
  
  // Basic cleaning
  const cleanName = filename.replace(/ /g, '_');
  // Hash calculation logic for Wikimedia paths is complex in frontend only.
  // We will use a proxy or a best-effort direct link pattern, 
  // or simply the dedicated commons render endpoint which is more reliable for hotlinking demos.
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${cleanName}?width=300`;
};