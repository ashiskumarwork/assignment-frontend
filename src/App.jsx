import React from 'react'
import TodoList from './components/TodoList'
import Auth from './components/Auth'
import { useState, useEffect } from 'react'

export default function App() {
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    setAuthed(!!localStorage.getItem('token'))
  }, [])

  function logout() {
    localStorage.removeItem('token')
    setAuthed(false)
  }

  return (
    <div className="app-container">
      <h1>Task Manager App</h1>
      {authed ? (
        <>
          <div style={{ textAlign: 'right' }}>
            <button onClick={logout}>Logout</button>
          </div>
          <TodoList />
        </>
      ) : (
        <Auth onAuth={() => setAuthed(true)} />
      )}
    </div>
  )
}
