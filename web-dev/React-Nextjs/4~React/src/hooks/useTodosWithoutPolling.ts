import axios from "axios"
import { useEffect, useRef, useState } from "react"

// custom hook
export function useTodosWithoutPolling() {
    const [todos, setTodos] = useState<Post[]>([])
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then(res => setTodos(res.data))
    }, [])

    return {todos,setTodos};
}