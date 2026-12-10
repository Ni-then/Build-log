import { tool } from "langchain";
import { z } from "zod";

export const getCurrentTime = tool(
    async () => new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    {
        name: "get_current_time",
        description: "India ka current date aur time deta hai. Date/time/aaj/abhi wale har sawaal pe use karo.",
        schema: z.object({}),
    }
);