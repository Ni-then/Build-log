  setInterval(()=>{
    console.log("RUN!!")
    response.push({
      title:"new_push",
      description:"new_description",
      username:"new_username"
    })
    console.log(response)
  },1000)



Response ki length increase ho rahi hai , pr woh update nahhi ho rahi 
(useState hook)