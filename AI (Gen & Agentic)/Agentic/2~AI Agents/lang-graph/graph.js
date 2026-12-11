import "dotenv/config";
import express from "express";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { MessagesAnnotation, messagesDeltaReducer, StateGraph } from "@langchain/langgraph";
import { gmailTool } from "../custom-tools/gmailTool.js";
const app = express();
app.use(express.json());
const model = new ChatGoogle("gemini-2.5-flash").bindTools(tools)

const toolNode = new ToolNode(gmailTool)
const agent = async (state) => {

    const result = await model.invoke(
        state.messages
    )

    return {
        messages: [result]
    }

}
const shouldContinue = async (state) => {
    console.log(state)
    if (state.messages[state.messages.length - 1].tool_calls.length > 0) {
        return "tool_node"
    } else {
        return "__end__"
    }
}
const graph = new StateGraph(MessagesAnnotation)
    .addNode("agent", agent)
    .addNode("tool_node", toolNode)
    .addEdge("__start__", "agent")
    .addConditionalEdges("agent", shouldContinue)
    .addEdge("tool_node", "agent")
    .compile()

app.post("/chat", async (req, res) => {
    const { prompt } = req.body
    const result = await graph.invoke({
        messages: [
            {
                role: "user",
                content: prompt
            }
        ]
    })
    console.log(result.messages)
    return res.json(result.messages[result.messages.length - 1].content)
})

app.listen(3000, () => console.log("Server is running on port 3000"));