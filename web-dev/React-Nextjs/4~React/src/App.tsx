import { useState, useRef } from "react"

function App() {
  const [seconds, setSeconds] = useState(0)
  const interval = useRef(0)// it is behaving like the global var , means when this change so it will not render the components , like the state variable

  function start() {
    interval.current = setInterval(() => {
      setSeconds(s => s + 1)
    }, 1000)
  }

  function stop() {
    clearInterval(interval.current)
    setSeconds(0)
  }

  return (
    <div>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <div>{seconds}s</div>
    </div>
  )
}

export default App