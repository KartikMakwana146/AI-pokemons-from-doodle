import * as fs from "node:fs";

// Colab ngrok API endpoint - add the ngrok URL here
const COLAB_API_URL = "https://debi-unamplifiable-alphonso.ngrok-free.dev";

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

    return {
      base64Image: data.pokemon_b64,
      promptUsed: data.prompt_used,
    };
  } catch (error) {
    console.error("Error generating Pokémon from doodle:", error);
    throw error;
  }
}

async function generateAImon({ doodleB64 }) {
  if (!process.env.GEMINI_API_KEY) {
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
        `Gemini API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();

    // Save the generated image to file
    fs.writeFileSync("gemini-aimon-image.png", data.pokemon_b64, "base64");
    console.log("Image saved as gemini-aimon-image.png");

    return {
      base64Image: data.pokemon_b64,
    };
  } catch (error) {
    console.error("Error generating Pokémon from doodle:", error);
    throw error;
  }
}

export default { generatePokemonFromDoodle , generateAImon }