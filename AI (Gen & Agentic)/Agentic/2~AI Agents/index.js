import "dotenv/config";
import { ChatGoogle } from "@langchain/google";
import { TavilySearch } from "@langchain/tavily";
import express from "express";
import { createAgent, tool } from "langchain";
import { z } from "zod";
import { getCurrentTime } from "./custom-tools/getCurrentTime.js";
import { additionTool } from "./custom-tools/additionTool.js";
import { gmailTool } from "./custom-tools/gmailTool.js";
const app = express();
app.use(express.json());

const webSearch = new TavilySearch({ maxResults: 5, topic: "general" });
const agent = createAgent({
    model: new ChatGoogle("gemini-3.6-flash"),
    tools: [webSearch, getCurrentTime,additionTool,gmailTool],
    systemPrompt: "Tumhare paas real-time knowledge nahi hai. Date/time ke liye get_current_time tool use karo. News, prices ya koi bhi latest info ke liye web search tool use karo. Kabhi guess mat karo.",
});

app.post("/chat", async (req, res) => {
    try {
        const { prompt } = req.body || {};
        if (!prompt) return res.status(400).json({ error: "prompt required" });
        const response = await agent.invoke({
            messages: [{ role: "user", content: prompt }],
        });
        response.messages.forEach(m =>
            console.log(m.constructor.name, "→", JSON.stringify(m.content).slice(0, 150))
        );
        return res.json({ message: response.messages.at(-1).content });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("Server is running on port 3000"));