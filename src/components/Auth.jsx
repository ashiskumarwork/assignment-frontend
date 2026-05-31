import React, { useState } from 'react'
import { register, login } from '../api'

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)

  async function submit(e) {
    e.preventDefault()
    setError(null)
    const fn = mode === 'login' ? login : register
    const res = await fn(email, password)
    if (res.token) {
      localStorage.setItem('token', res.token)
      onAuth(true)
    } else {
      setError(res.error || 'Unknown error')
    }
  }

  return (
    <div className="auth">
      <h3>{mode === 'login' ? 'Login' : 'Register'}</h3>
      <form onSubmit={submit} className="auth-form">
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
        <button type="submit">{mode === 'login' ? 'Login' : 'Create account'}</button>
      </form>
      {error && <div className="error">{error}</div>}
      <p>
        {mode === 'login' ? 'No account?' : 'Already have an account?'}{' '}
        <button className="link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Register' : 'Login'}</button>
      </p>
    </div>
  )
}
