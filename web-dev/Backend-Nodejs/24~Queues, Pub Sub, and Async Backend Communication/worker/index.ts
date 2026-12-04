import { createClient } from "redis"
import fs from "fs"
import { spawn } from "child_process";
import { prisma } from "./src/prisma/db"
const client = createClient({
    url: process.env.REDIS_URL!
})

client.connect()
    .then(async () => {
        while (1) {
            const response = await client.rPop("problems");
            if (!response) {
                // if queue is empty then wait for 1 second and check again
                await new Promise((resolve) => setTimeout(resolve, 1000))
                continue;
            }
            const parsedResponse = JSON.parse(response);
            const code = parsedResponse.code;
            const language = parsedResponse.language;
            console.log("processing question for user" + parsedResponse.userId)
            // const userId = parsedResponse.userId;
            const submissionId = parsedResponse.submissionId;
            // simulations
            let output = "";
            if (language === "cpp") {
                console.log("Running users c++ code")
                const filePath = __dirname + "/code/a.cpp"
                fs.writeFileSync(filePath, code)
                spawn("g++", [filePath, "-o", __dirname + "/code/a.exe"])
                await new Promise((resolve) => setTimeout(resolve, 3000))
                const response = spawn(__dirname + "/code/a.exe")
                response.stdout.on("data", (chunk) => {
                    // console.log("chunk is ", chunk.toString())
                    output += chunk.toString();
                })
                await new Promise<void>((resolve) => {
                    response.on("exit", async () => {
                        await prisma.orm.public.Submissions
                            .where({ id: submissionId })
                            .update({
                                status: "Success",
                                output: output
                            })
                    })
                    resolve()
                })
            }
            if (language === "js") {
                console.log("Running users js code")
                const filePath = __dirname + "/code/a.js"
                fs.writeFileSync(filePath, code)
                const response = spawn("node", [filePath])
                response.stdout.on("data", (chunk) => {
                    // console.log("chunk is ",chunk.toString())
                    output += chunk.toString();
                })
                await new Promise<void>((resolve) => {
                    response.on("exit", async () => {
                        await prisma.orm.public.Submissions
                            .where({ id: submissionId })
                            .update({
                                status: "Success",
                                output: output
                            })
                    })
                    resolve()
                })
            }
            // update the status in the db 
        }
    })