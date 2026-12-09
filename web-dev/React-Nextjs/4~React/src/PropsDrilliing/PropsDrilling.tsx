import "../styles/globals.css"
import { useTodosWithoutPolling } from '../hooks/useTodosWithoutPolling'

const App = () => {
  const {todos,setTodos} = useTodosWithoutPolling()

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
        Todos
      </h1>

      <div className="mx-auto flex max-w-xl flex-col gap-3">
        {todos.map(t => (
          <Todo key={t.id} title={t.title} id={t.id} setTodos = {setTodos}/>
        ))}
      </div>
    </div>
  )
}

type TodoType = { title: string; id: string | number , setTodos:any }

function Todo({ title, id ,setTodos}: TodoType) {
  // const { todos, setTodos } = useTodosWithoutPolling() 
  // doubt : hm yaha pr bhe to use kr skte hai , pr aise yeh do baar chalega (bad approch)
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow transition hover:shadow-lg">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          #{id}
        </span>
        <p className="font-medium capitalize text-gray-700">{title}</p>
      </div>

      <button 
        onClick={() => {setTodos(todos=>todos.filter(x=>x.id != id))}}
      className="rounded-lg bg-red-500 px-3 py-1 text-sm font-semibold text-white transition hover:bg-red-600">
        Delete
      </button>
    </div>
  )
}

export default App