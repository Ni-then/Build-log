import { tool } from "langchain";
import { z } from "zod";

export const additionTool = tool(
    ({ a, b }) => `Addition of ${a} and ${b} is ${a + b}`,
    {
        name: "addition_tool",
        description: "Use this tool to add two numbers",
        schema: z.object({
            a: z.number(),
            b: z.number(),
        }),
    }
);