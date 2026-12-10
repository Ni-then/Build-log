import { GoogleGenAI } from "@google/genai";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API,
});
// Streaming 
app.post("/chat", async (req, res) => {
    try {
        const { prompt } = req.body;
        const stream = await ai.models.generateContentStream({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
        });

        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        for await (const chunk of stream) {
            res.write(chunk.text ?? "");
        }
        res.end();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => {
    console.log("Server is running on the port no 3000");
});