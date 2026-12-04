import express from "express"
import { createClient } from "redis"
import {prisma} from "./src/prisma/db"
const app = express()
app.use(express.json())
const client = createClient({
    url:process.env.REDIS_URL!
})
client.connect()
app.post("/submission",async (req,res)=>{
    const code = req.body.code;
    const language = req.body.language;
    // we need to put this entry in the DB 
    // Txns
    const response = await prisma.orm.public.Submissions.create({
            code,
            language,
            status:"Processing"
    })
    client.lPush("problems",JSON.stringify({code,language,submissionId:response.id}))
    res.json({
        message:"processing",
        id:response.id
    })
})
app.get("/submission/:submissionId",(req,res)=>{

})

app.listen(3000,()=>{
    console.log("server started at port 3000")
})