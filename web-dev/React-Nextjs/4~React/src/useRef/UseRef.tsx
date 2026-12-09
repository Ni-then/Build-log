import { useRef, useState } from "react"
// let interval 
const App = () => {
  const [secondPassed,setSecondPassed] = useState(0)
  // const [interval,setIntervalVar] = useState(0)
  let interval = useRef(0)
  // means jb hme button click kiya 
  // useState phle hi 0 store tha
  // useState update huya
  // but button render huya first time meh tb value 0 thi
  // and startClock fun neh yahi yaad rakha value 0 means setIntrval sirf ek baar set hota hai and wo 0 pr set tha
  // so now 0 + 1 yeh har ek second baad call hoga and our time is stuck in the 1
  function startClock(){
    interval.current = setInterval(()=>{
      // setSecondPassed(secondPassed+1)
      // console.log(secondPassed) 
      setSecondPassed(current => current+1)
    },1000)

    // setIntervalVar(i) //  re-render ho raha hai , to optomised useRef : sara kaam useState jaisa but without causing a re-render
  }
  function stopWatch(){
    // clearInterval(interval)
    clearInterval(interval.current)
    interval.current = 0;
  }
  return (
    <div className="bg-black ">
      <button onClick={startClock}>Start watch</button>
      <button onClick={stopWatch}>Stop watch</button>
      <div>
        {secondPassed}s
      </div>
    </div>
  )
}

export default App