import express from "express"
import { createClient } from "redis"
const app = express()
app.use(express.json())
const client = createClient({
    url:process.env.REDIS_URL!
})
client.connect()
app.post("/submission",(req,res)=>{
    const userId = req.body.userId;
    const questionId = req.body.questionId;
    const code = req.body.code;
    const language = req.body.language;
    // we need to put this entry in the DB 
    client.lPush("problems",JSON.stringify({userId,questionId,code,language}))
    res.json({
        message:"processing"
    })
})
app.get("/submission/:submissionId",(req,res)=>{

})

app.listen(3000,()=>{
    console.log("server started at port 3000")
})