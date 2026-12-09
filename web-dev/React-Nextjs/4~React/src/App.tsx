import axios from 'axios'
import { useEffect, useState } from 'react'
import "../styles/globals.css"
type Post = {
  id: number
  userId: number
  title: string
}

const App = () => {
  const [todos, setTodos] = useState<Post[]>([])
  // problem : let suppose if new data coming , so how it will show in this 
  // sol : Aproch 1 : keep pooling every 10 seconds (Complex)
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts")
      .then(res => setTodos(res.data))
    
    let interval = setInterval(()=>{
      axios.get("https://jsonplaceholder.typicode.com/posts")
        .then(res => setTodos(res.data))
    },3000)
    // cleanup function
    return ()=>{
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-center text-3xl font-bold text-blue-700">
        Posts
      </h1>

      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {todos.map(ele => (
          <div
            key={ele.id}
            className="rounded-xl bg-blue-700 p-4 shadow transition hover:shadow-lg"
          >
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              User {ele.userId}
            </span>
            <p className="mt-3 font-medium capitalize text-gray-700">
              {ele.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App