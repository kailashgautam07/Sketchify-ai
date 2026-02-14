
import { GoogleGenAI } from "@google/genai";
import { SketchStyle } from '../types';

const getStylePrompt = (style: SketchStyle): string => {
  switch (style) {
    case 'pencil':
      return "Transform this image into a hyper-realistic graphite pencil drawing. Focus on the 'tooth' of the heavyweight cold-pressed paper. Use a range of pencil grades from 2H for fine details to 6B for deep, rich shadows. Every stroke should be visible but perfectly blended. Ensure photorealistic accuracy with artistic soul.";
    case 'notebook-mockup':
      return "Create a photorealistic top-down view of an artist's workspace. In the center is a high-quality spiral-bound notebook with a hyper-realistic pencil sketch of the provided photo. On the page and around the book, include a hand-held pencil, a metal sharpener with graphite shavings, a kneaded eraser, and some charcoal dust. Use cinematic shallow depth of field and warm studio lighting to make it look like a real physical photograph of a drawing.";
    case 'charcoal':
      return "Transform this into a dramatic, high-contrast charcoal and white chalk drawing on grey toned paper. Emphasize the bold, expressive textures of raw charcoal sticks. Include realistic smudging, stump-blending effects, and sharp highlights created with a white chalk pencil. The blacks should be deep and velvety.";
    case 'fine-art':
      return "Render this photo as a classical fine art masterpiece. Use a combination of silverpoint and fine graphite. Incorporate delicate, professional cross-hatching and stippling to build volume and form. The lighting should follow the 'Chiaroscuro' technique, with a soft, museum-quality glow and intricate details in the textures.";
    case 'architectural':
      return "Transform this into a precise architectural technical sketch. Combine sharp 0.05mm technical ink pens for outlines with soft 4H graphite for subtle shading. Include faint construction lines and geometric precision. The result should look like a professional draft rendered on vellum paper.";
    default:
      return "Transform this image into a hyper-realistic, professional hand-drawn sketch with high-quality paper textures and masterful shading.";
  }
};

export const transformToSketch = async (
  base64Image: string,
  style: SketchStyle
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Using gemini-2.5-flash-image for high-quality image-to-image synthesis
  const model = 'gemini-2.5-flash-image';
  const prompt = getStylePrompt(style);

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image.split(',')[1] || base64Image,
            },
          },
          { text: prompt },
        ],
      },
    });

    let imageUrl = '';
    
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      throw new Error("The AI artist was unable to render the sketch. Please try another photo.");
    }

    return imageUrl;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
