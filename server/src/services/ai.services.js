import fs from "fs";
import { GoogleGenAI } from "@google/genai";

// Colab ngrok API endpoint - add the ngrok URL here
const COLAB_API_URL = "https://debi-unamplifiable-alphonso.ngrok-free.dev";

const IMAGE_MODEL = 'gemini-2.5-flash-image'

/**
 * Generate a Pokémon-style image from a doodle using Colab backend
 * @param {Object} params
 * @param {string} params.doodleB64 - Base64 encoded doodle image (without data:image/... prefix)
 * @returns {Promise<{base64Image: string, promptUsed: string}>}
 */
async function generatePokemonFromDoodle({ doodleB64 }) {
  if (!COLAB_API_URL) {
    throw new Error("COLAB_API_URL is not configured. Please set the ngrok URL.");
  }

  try {
    // Ensure base64 is clean (remove data URI prefix if present)
    let cleanB64 = doodleB64.replace(/^data:image\/\w+;base64,/, "");

    fs.writeFileSync("output.png", cleanB64, "base64");

    const response = await fetch(`${COLAB_API_URL}/doodle-to-pokemon`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        doodle_b64: cleanB64,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Colab API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();

    // Save the generated image to file
    fs.writeFileSync("aimon-image.png", data.pokemon_b64, "base64");
    console.log("Image saved as aimon-image.png");

    return data.pokemon_b64
    
  } catch (error) {
    console.error("Error generating Pokémon from doodle:", error);
    throw error;
  }
}

async function generateAImon({ doodleB64 }) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  try {

    const googleAi = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    // Ensure base64 is clean (remove data URI prefix if present)
    let cleanB64 = doodleB64.replace(/^data:image\/\w+;base64,/, "");

    fs.writeFileSync("output.png", cleanB64, "base64");

      const contents = [
      {
        role: 'user',
        parts: [
          {
            text: [
              'Create a high-quality PNG of an original battle-creature based on this doodle.',
              'Keep the same character identity, colors, and silhouette, but polish proportions and details.',
              'Scene: spotlighted in a stylized creature arena with subtle stadium lighting, boundary lines, and a soft bokeh crowd.',
              'Keep the background clean and readable (arena context, shallow depth of field).',
              'Do not depict a plush/toy or fabric; render a lively creature illustration.',
              'Return only the image.',
            ].join(' '),
          },
          { inlineData: { mimeType: 'image/png', data: cleanB64 } },
        ],
      },
    ]

    const config = {
      // Ask for image output
      responseModalities: ['IMAGE'],
    }

    const resp = await googleAi.models.generateContent({ model: IMAGE_MODEL, contents, config })
    const candidate = resp?.candidates?.[0]
    const part = candidate?.content?.parts?.find((p) => p.inlineData)
    const data = part?.inlineData?.data
    if (!data) throw new Error('No image data from Gemini')
    
    fs.writeFileSync("gemini-aimon-image.png", data, "base64");
    console.log("Image saved as gemini-aimon-image.png");

    return data // base64 (png)

  } catch (error) {
    console.error("Error generating Pokémon from doodle:", error);
    throw error;
  }
}

export default { generatePokemonFromDoodle , generateAImon }