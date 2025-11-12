import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">📝 Lista de Tarefas</h1>
        <TodoForm />
        <TodoFilter />
        <TodoList />
      </div>
    </div>
  )
}

export default App
