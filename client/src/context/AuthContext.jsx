import { useState } from 'react'
import { AuthContext } from './contextValue'
import { authApi } from '../services/api'

function readStoredSession() {
  const token = localStorage.getItem('taskflow_token')
  const storedUser = localStorage.getItem('taskflow_user')

  if (!token || !storedUser) return { token: null, user: null }

  try {
    return { token, user: JSON.parse(storedUser) }
  } catch {
    localStorage.removeItem('taskflow_token')
    localStorage.removeItem('taskflow_user')
    return { token: null, user: null }
  }
}

function AuthProvider({ children }) {
  const [session, setSession] = useState(readStoredSession)

  function saveSession(data) {
    const nextSession = { token: data.token, user: data.user }
    localStorage.setItem('taskflow_token', nextSession.token)
    localStorage.setItem('taskflow_user', JSON.stringify(nextSession.user))
    setSession(nextSession)
    return nextSession.user
  }

  async function login(credentials) {
    const { data } = await authApi.login(credentials)
    return saveSession(data)
  }

  async function register(details) {
    const { data } = await authApi.register(details)
    return saveSession(data)
  }

  function logout() {
    localStorage.removeItem('taskflow_token')
    localStorage.removeItem('taskflow_user')
    setSession({ token: null, user: null })
  }

  const value = { ...session, login, register, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export { AuthProvider }
