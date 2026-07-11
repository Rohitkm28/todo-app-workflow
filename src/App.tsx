import { TodoFilter } from './components/TodoFilter'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { useTodos } from './hooks/useTodos'
import './App.css'

function App() {
  const {
    todos,
    filter,
    activeCount,
    completedCount,
    totalCount,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos()

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo App</h1>
        <p className="app-subtitle">Stay organized, one task at a time</p>
      </header>

      <main className="todo-app">
        <TodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        {totalCount > 0 && (
          <TodoFilter
            filter={filter}
            activeCount={activeCount}
            completedCount={completedCount}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
          />
        )}
      </main>
    </div>
  )
}

export default App
