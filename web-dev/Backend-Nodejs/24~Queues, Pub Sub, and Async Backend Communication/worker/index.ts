import {createClient} from "redis"
import fs from "fs"
import { spawn } from "child_process";
const client = createClient({
    url: process.env.REDIS_URL!
})

client.connect()
    .then(async()=>{
        while(1){
            const response = await client.rPop("problems");
            if(!response){
                // if queue is empty then wait for 1 second and check again
                await new Promise((resolve)=>setTimeout(resolve,1000))
                continue;
            }
            const parsedResponse = JSON.parse(response);
            const code = parsedResponse.code;
            const language = parsedResponse.language;
            console.log("processing question for user" + parsedResponse.userId)
            const userId = parsedResponse.userId;
            // simulations
            if(language === "cpp"){
                console.log("Running users c++ code")
                const filePath = __dirname + "/code/a.cpp"
                fs.writeFileSync(filePath,code)
                spawn("g++",[filePath,"-o",__dirname + "/code/a.exe"])
                await new Promise((resolve)=>setTimeout(resolve,3000))
                const response = spawn(__dirname + "/code/a.exe")
                response.stdout.on("data",(chunk)=>{
                    console.log("chunk is ",chunk.toString())
                })
            }
            if(language === "js"){
                console.log("Running users js code")
                const filePath = __dirname + "/code/a.js"
                fs.writeFileSync(filePath,code)
                const response = spawn("node",[filePath])
                response.stdout.on("data",(chunk)=>{
                    console.log("chunk is ",chunk.toString())
                })

                await new Promise((resolve)=>setTimeout(resolve,1000))
            }
            // update the status in the db 
        }
})