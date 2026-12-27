
import { useState } from 'react'
import API from './api'

function Login({ onLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      if (isRegister) {
        await API.post('/register', {
          name,
          email,
          password
        })

        alert('Registration successful! Please login.')
        setIsRegister(false)
        setName('')
        setPassword('')
      } else {
        const formData = new URLSearchParams()
        formData.append('username', email)
        formData.append('password', password)

        const response = await API.post('/login', formData, {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        })

        localStorage.setItem('token', response.data.access_token)
        onLogin()
      }
    } catch (error) {
      alert(
        error.response?.data?.detail || 'Something went wrong!'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div
        className="content-card"
        style={{ maxWidth: '450px', margin: '60px auto' }}
      >
        <h2>{isRegister ? 'Create Account' : 'Login'}</h2>

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isRegister
                ? 'Register'
                : 'Login'}
          </button>

        </form>

        <p style={{ marginTop: '20px' }}>
          {isRegister
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            style={{ marginLeft: '10px' }}
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>

      </div>
    </div>
  )
}

export default Login
