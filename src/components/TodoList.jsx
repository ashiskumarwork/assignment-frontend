import React, { useEffect, useState } from 'react'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../api'

export default function TodoList() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)

  async function load() {
    setLoading(true)
    const data = await fetchTodos()
    setTodos(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function handleAdd(e) {
    e.preventDefault()
    if (!title.trim()) return
    const newTodo = await createTodo({ title })
    setTitle('')
    setTodos((t) => [newTodo, ...t])
  }

  async function toggle(todo) {
    const updated = await updateTodo(todo._id, { completed: !todo.completed })
    setTodos((t) => t.map(x => x._id === updated._id ? updated : x))
  }

  async function remove(id) {
    await deleteTodo(id)
    setTodos((t) => t.filter(x => x._id !== id))
  }

  return (
    <div className="todo">
      <form onSubmit={handleAdd} className="todo-form">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Add task..." />
        <button type="submit">Add</button>
      </form>

      {loading ? <div>Loading...</div> : (
        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo._id} className={todo.completed ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} />
                <span className="title">{todo.title}</span>
              </label>
              <button className="delete" onClick={() => remove(todo._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
