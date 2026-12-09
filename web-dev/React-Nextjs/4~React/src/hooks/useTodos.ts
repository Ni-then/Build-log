import axios from "axios"
import { useEffect, useRef, useState } from "react"

// custom hook
export function useTodos(){
    const [todos, setTodos] = useState<Post[]>([])
    let interval = useRef("")
    // problem : let suppose if new data coming , so how it will show in this 
    // sol : Aproch 1 : keep pooling every 10 seconds (Complex)
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then(res => setTodos(res.data))

        interval.current = setInterval(() => {
            axios.get("https://jsonplaceholder.typicode.com/posts")
                .then(res => setTodos(res.data))
        }, 3000)
        // cleanup function
        return () => {
            clearInterval(interval.current)
        }
    }, [])

    return todos;
}