import express from "express"
import { createClient } from "redis"
import {prisma} from "./src/prisma/db"
import cors from "cors"
const app = express()
app.use(express.json())
app.use(cors())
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
app.get("/submission/:submissionId",async(req,res)=>{
    const response = await prisma.orm.public.Submissions
    .where({id:req.params.submissionId})
    .first()
    res.json(response)

})

app.listen(3001,()=>{
    console.log("server started at port 3001")
})