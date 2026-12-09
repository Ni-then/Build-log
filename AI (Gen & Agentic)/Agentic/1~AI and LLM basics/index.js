import { GoogleGenAI } from "@google/genai";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API,
});


const main = async () => {
    // generateContent : llm neh res jo token meh diya hai useh detokenize kr raha hai and proper human readable text de raha hai , means jb pure token generate ho gaye tb combine krke answer diya hai
    const response = await ai.models.generateContentStream({
        model: "gemini-3.5-flash-lite",
        contents: "what is blockchain",
    });
    // console.log(response.text)
    // streaming the response
    for await (const event of response) {
        console.log(event.text);
    }
};
main()

app.listen(3000, () => {
    console.log("Server is running on the port no 3000");
});