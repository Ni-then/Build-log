import { useEffect, useState } from 'react'

const App = () => {
    const [secondPassed, setSecondPassed] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    useEffect(() => {
        if (!isRunning) return

        console.log('naya interval bana')
        const id = setInterval(() => {
            setSecondPassed(s => s + 1)
        }, 1000)

        return () => {
            console.log('cleanup, interval band')
            clearInterval(id)
        }
    }, [isRunning])
    function stopWatch() {
        setIsRunning(false)
        setSecondPassed(0)
    }
    return (
        <div>
            <button onClick={() => setIsRunning(true)}>Start clock</button>
            {/* <button onClick={() => setIsRunning(false)}>Stop clock</button> */}
            <button onClick={stopWatch}>Stop Watch</button>
            <div>{secondPassed}s</div>
        </div>
    )
}

export default App