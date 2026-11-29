import React, { useState, useEffect } from 'react'
import axios from "axios"

const App = () => {
  // const [currentTodo, setCurrentTodo] = useState("");
  const [todo, setTodo] = useState(1)
  const [title, setTitle] = useState("")
  // jb todo state variable change hoga , tb he 
  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/todos/${todo}`)
      .then(response => {
        setTitle(response.data.title)
      })
  }, [todo])

  return <div>
    {/* <button onClick={function () {
      axios.get("https://jsonplaceholder.typicode.com/todos/1")
        .then(response => {
          setCurrentTodo(response.data.title);
        })
    }}>1</button>
    <button onClick={function () {
      axios.get("https://jsonplaceholder.typicode.com/todos/2")
        .then(response => {
          setCurrentTodo(response.data.title);
        })
    }}>2</button>
    <button onClick={function () {
      axios.get("https://jsonplaceholder.typicode.com/todos/3")
        .then(response => {
          setCurrentTodo(response.data.title);
        })
    }}>3</button> */}

    {/* NOte : aagr parent component re-render hoga toh children component bhe re-render hoga */}

    <button onClick={() => setTodo(1)}>1</button>
    <button onClick={() => setTodo(2)}>2</button>
    <button onClick={() => setTodo(3)}>3</button>
    <button onClick={() => setTodo(4)}>4</button>

    {/* <div>{currentTodo}</div> */}
    <div>{title}</div>
  </div>
}

export default App