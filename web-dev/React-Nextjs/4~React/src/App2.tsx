import axios from 'axios'
import { useEffect, useState } from 'react'
import "../styles/globals.css"
import { useTodos } from './hooks/useTodos'
type Post = {
  id: number
  userId: number
  title: string
}
const App = () => {
  const todos = useTodos()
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