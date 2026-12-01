import {createClient} from "redis"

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
            const questionId = parsedResponse.questionId;
            const userId = parsedResponse.userId;
            // simulations
            if(language === "c++"){
                console.log("Running users c++ code")
                await new Promise((resolve)=>setTimeout(resolve,3000))
            }
            if(language === "js"){
                console.log("Running users js code")
                await new Promise((resolve)=>setTimeout(resolve,1000))
            }
            // update the status in the db 



        }
})