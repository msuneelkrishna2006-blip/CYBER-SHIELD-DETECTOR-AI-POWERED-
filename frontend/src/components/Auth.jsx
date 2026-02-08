import { useState } from 'react'

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isLogin) {
        // Login logic
        const users = JSON.parse(localStorage.getItem('cybershield_users') || '[]')
        const user = users.find(u => u.email === email && u.password === password)

        if (user) {
          onLogin({ email: user.email, id: user.id })
        } else {
          setError('Invalid email or password')
        }
      } else {
        // Signup logic
        if (password !== confirmPassword) {
          setError('Passwords do not match')
          setLoading(false)
          return
        }

        if (password.length < 6) {
          setError('Password must be at least 6 characters')
          setLoading(false)
          return
        }

        const users = JSON.parse(localStorage.getItem('cybershield_users') || '[]')
        
        if (users.some(u => u.email === email)) {
          setError('Email already registered')
          setLoading(false)
          return
        }

        const newUser = {
          id: Date.now(),
          email,
          password // In production, use bcrypt
        }

        users.push(newUser)
        localStorage.setItem('cybershield_users', JSON.stringify(users))
        setError('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
        setIsLogin(true)
        setError('✅ Account created! Now login with your credentials.')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyberblue to-cyberpurple">
            🛡️ CyberShield
          </h1>
          <p className="text-slate-400">AI Phishing & Fraud Detector</p>
        </div>

        {/* Card */}
        <div className="card border-2 border-slate-700">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {isLogin ? 'Login' : 'Create Account'}
          </h2>

          {error && (
            <div className={`mb-4 p-3 rounded-lg text-sm ${error.includes('✅') ? 'bg-green-900/30 text-green-400 border border-green-700' : 'bg-red-900/30 text-red-400 border border-red-700'}`}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input-field"
                  placeholder="••••••••"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              {' '}
              <button
                onClick={() => {
                  setIsLogin(!isLogin)
                  setError('')
                  setEmail('')
                  setPassword('')
                  setConfirmPassword('')
                }}
                className="text-cyberblue font-semibold hover:underline"
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        </div>

        {/* Features Preview */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center text-sm">
            <div className="text-2xl mb-2">🔐</div>
            <p className="text-slate-400">Secure Auth</p>
          </div>
          <div className="text-center text-sm">
            <div className="text-2xl mb-2">🤖</div>
            <p className="text-slate-400">AI Detection</p>
          </div>
          <div className="text-center text-sm">
            <div className="text-2xl mb-2">📝</div>
            <p className="text-slate-400">Task Manager</p>
          </div>
        </div>
      </div>
    </div>
  )
}
