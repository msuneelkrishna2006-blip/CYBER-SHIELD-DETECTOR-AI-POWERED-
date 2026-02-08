import { useState, useEffect } from 'react'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  // Check if user is already logged in on mount
  useEffect(() => {
    const session = localStorage.getItem('cybershield_session')
    if (session) {
      try {
        const sessionData = JSON.parse(session)
        setUser(sessionData)
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Session parse error:', error)
      }
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('cybershield_session', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('cybershield_session')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyberdark to-slate-900">
      {!isAuthenticated ? (
        <Auth onLogin={handleLogin} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  )
}

export default App
