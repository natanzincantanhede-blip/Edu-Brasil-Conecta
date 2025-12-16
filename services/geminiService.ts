import { GoogleGenAI, Type } from "@google/genai";
import { AiRecommendation } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const getAiCourseRecommendations = async (topic: string): Promise<AiRecommendation[]> => {
  try {
    const ai = getAiClient();
    
    // We use gemini-2.5-flash for speed and efficiency
    const modelId = "gemini-2.5-flash";
    
    const prompt = `
      O usuário está procurando cursos online gratuitos sobre: "${topic}".
      
      Atue como um especialista em educação brasileira.
      Liste 3 a 5 cursos gratuitos reais que existem sobre este tema ou temas muito próximos.
      Priorize plataformas confiáveis como EV.G, SENAI, SEBRAE, Coursera (audit), EDX (audit), Fundação Bradesco, etc.
      
      Retorne APENAS um JSON válido. Não adicione markdown ou explicações.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Nome exato do curso" },
              platform: { type: Type.STRING, description: "Nome da instituição ou plataforma" },
              description: { type: Type.STRING, description: "Breve resumo do que é ensinado (max 100 caracteres)" },
              estimatedDuration: { type: Type.STRING, description: "Duração estimada, ex: '20h'" }
            },
            required: ["title", "platform", "description", "estimatedDuration"]
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];

    return JSON.parse(jsonText) as AiRecommendation[];

  } catch (error) {
    console.error("Error fetching AI recommendations:", error);
    return [];
  }
};