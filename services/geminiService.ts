
import { GoogleGenAI, Type } from "@google/genai";
import { YupooImage, ExtractionResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const extractImagesFromHtml = async (html: string): Promise<ExtractionResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analise este código HTML de um álbum do Yupoo e extraia:
    1. O título do álbum (geralmente em tags <span class="showalbumheader__title"> ou <h2>).
    2. Uma lista de objetos de imagem. 
    Para cada imagem, procure o link de ALTA RESOLUÇÃO (geralmente em data-origin-src ou data-src que aponta para photo.yupoo.com).
    Retorne também uma miniatura (thumbnail).

    HTML Snippet:
    ${html.substring(0, 60000)}
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          albumTitle: { type: Type.STRING },
          images: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                thumbnailUrl: { type: Type.STRING },
                originUrl: { type: Type.STRING },
                filename: { type: Type.STRING }
              },
              required: ["originUrl"]
            }
          }
        },
        required: ["images"]
      }
    }
  });

  const rawText = response.text;
  try {
    const data = JSON.parse(rawText);
    return {
      albumTitle: data.albumTitle || "Álbum Yupoo",
      images: data.images.map((img: any, index: number) => ({
        id: `img-${index}`,
        thumbnailUrl: img.thumbnailUrl || img.originUrl,
        originUrl: img.originUrl,
        filename: img.filename || `yupoo_img_${index + 1}.jpg`,
        selected: true
      }))
    };
  } catch (err) {
    console.error("Falha ao processar resposta do Gemini", err);
    throw new Error("Não foi possível extrair os dados. Verifique se colou o HTML completo do álbum.");
  }
};
