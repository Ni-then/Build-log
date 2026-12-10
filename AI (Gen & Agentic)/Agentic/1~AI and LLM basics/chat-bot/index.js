import { GoogleGenAI } from "@google/genai";
import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { initChatModel } from "langchain";
const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY,
});
// Streaming 
// app.post("/chat", async (req, res) => {
//     try {
//         const { prompt } = req.body;
//         const stream = await ai.models.generateContentStream({
//             model: "gemini-3.5-flash-lite",
//             contents: prompt,
//         });

//         res.setHeader("Content-Type", "text/plain; charset=utf-8");
//         for await (const chunk of stream) {
//             res.write(chunk.text ?? "");
//         }
//         res.end();
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });


// langchain implementation
app.post("/chat", async (req, res) => {
    try {
        // temperature : 0 seh 1 : focus answer
        // 1 seh 2 : creative answer
        // maxOutputToken : max kitne tokens output meh send kr skta hai 
        const { prompt } = req.body;
        const model = await initChatModel("google-genai:gemini-3.5-flash-lite");
        // const response = await model.invoke(prompt);
        const response = await model.invoke([
            // ai behave kaise krega
            {
                role:"system",
                content:"you are my lawyer"
            },{
                // user 
                role:"human",
                content:prompt
            }
        ]);
        return res.json({
            result : response.content
        })
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.listen(3000, () => {
    console.log("Server is running on the port no 3000");
});