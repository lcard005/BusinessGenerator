
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, GeneratedIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateBusinessIdeas(profile: UserProfile): Promise<GeneratedIdea[]> {
  const prompt = `
    Act as a world-class entrepreneur and business strategist. 
    Generate 3 highly personalized, validated business ideas for a user with the following profile:
    - Skills: ${profile.skills.join(', ')}
    - Industry Experience: ${profile.industry} (${profile.experienceYears} years)
    - Available Time: ${profile.availableTime} hours/week
    - Startup Capital: $${profile.capital}
    - Risk Tolerance: ${profile.riskTolerance}
    - Preferred Models: ${profile.businessModels.join(', ')}
    - Geographic Focus: ${profile.geographicFocus}

    Use Google Search to find current market trends on Reddit, Product Hunt, and TechCrunch relevant to these skills and industries.
    Provide a confidence score for each idea based on current market demand.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            oneLiner: { type: Type.STRING },
            problemStatement: { type: Type.STRING },
            solutionOverview: { type: Type.STRING },
            targetCustomer: { type: Type.STRING },
            marketOpportunity: { type: Type.STRING },
            revenueModel: { type: Type.STRING },
            competitiveLandscape: { type: Type.STRING },
            mvpScope: { type: Type.STRING },
            actionPlan: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            whyItFits: { type: Type.STRING },
            confidenceScore: { type: Type.NUMBER }
          },
          required: [
            "id", "name", "oneLiner", "problemStatement", "solutionOverview", 
            "targetCustomer", "marketOpportunity", "revenueModel", 
            "competitiveLandscape", "mvpScope", "actionPlan", "whyItFits", "confidenceScore"
          ]
        }
      }
    }
  });

  try {
    const ideas: GeneratedIdea[] = JSON.parse(response.text || "[]");
    return ideas.map(idea => ({
      ...idea,
      createdAt: new Date().toISOString()
    }));
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return [];
  }
}
