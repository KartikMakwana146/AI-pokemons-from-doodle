import express from "express";
import cors from "cors";
import aiService from "./services/ai.services.js";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate-pokemon", async (req, res) => {
    try {
        const { doodle } = req.body;
        if (!doodle) {
            return res.status(400).json({ error: "Missing doodle in request body" });
        }

        const result = await aiService.generateAImon({ doodleB64: doodle });

        return res.status(200).json({
            image: result
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: error?.message || "Something went wrong generating Pokémon image"
        })
    }
})

export default app;