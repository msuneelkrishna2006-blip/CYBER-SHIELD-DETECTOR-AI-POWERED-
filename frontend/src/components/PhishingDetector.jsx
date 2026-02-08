import { useState } from 'react'

const API_URL = 'http://localhost:3000'

export default function PhishingDetector({ userEmail }) {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleDetect = async (e) => {
    e.preventDefault()
    
    if (!input.trim()) {
      setError('Please enter text or URL to analyze')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/api/detect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: input,
          userEmail
        })
      })

      if (!response.ok) {
        throw new Error('Failed to analyze text')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('Error connecting to detection service. Make sure backend is running.')
      console.error('Detection error:', err)
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (score) => {
    if (score < 30) return 'cybersafe'
    if (score < 70) return 'warning'
    return 'cyberdanger'
  }

  const getRiskLevel = (score) => {
    if (score < 30) return 'Safe'
    if (score < 70) return 'Suspicious'
    return 'Likely Phishing'
  }

  return (
    <div className="max-w-2xl">
      {/* Input Section */}
      <div className="card mb-6">
        <h2 className="text-2xl font-bold mb-4">Analyze Text or URL</h2>
        
        <form onSubmit={handleDetect} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Enter the text, email, or URL you want to analyze
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="input-field resize-none h-24"
              placeholder="Paste suspicious email text, URL, or message here..."
            />
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-700 text-red-400 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '🔍 Analyzing...' : '🔍 Analyze Now'}
          </button>
        </form>
      </div>

      {/* Results Section */}
      {result && (
        <div className="card fade-in">
          <h2 className="text-2xl font-bold mb-6">Analysis Results</h2>

          {/* Risk Score */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold">Risk Score</span>
              <span className="text-2xl font-bold">{result.score}%</span>
            </div>
            <div className="risk-bar">
              <div
                className={`risk-bar-fill ${getRiskColor(result.score)}`}
                style={{ width: `${result.score}%` }}
              ></div>
            </div>
          </div>

          {/* Verdict */}
          <div className="mb-6 p-4 rounded-lg bg-slate-700/50 border-l-4" 
               style={{ borderColor: getRiskColor(result.score) === 'cybersafe' ? '#22c55e' : getRiskColor(result.score) === 'warning' ? '#f59e0b' : '#ef4444' }}>
            <p className="font-semibold text-lg">
              {getRiskColor(result.score) === 'cybersafe' && '✅ Safe'}
              {getRiskColor(result.score) === 'warning' && '⚠️ Suspicious'}
              {getRiskColor(result.score) === 'cyberdanger' && '🚨 Likely Phishing'}
            </p>
            <p className="text-slate-300 mt-1 text-sm">
              {getRiskColor(result.score) === 'cybersafe' && 'This content appears to be legitimate.'}
              {getRiskColor(result.score) === 'warning' && 'This content has some suspicious indicators. Be cautious.'}
              {getRiskColor(result.score) === 'cyberdanger' && 'This content exhibits strong phishing characteristics. Do not click links or share personal info.'}
            </p>
          </div>

          {/* Detected Keywords */}
          {result.reasons && result.reasons.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Detected Red Flags:</h3>
              <div className="flex flex-wrap gap-2">
                {result.reasons.map((reason, idx) => (
                  <span
                    key={idx}
                    className="bg-red-900/30 border border-red-700 text-red-300 px-3 py-1 rounded-full text-sm"
                  >
                    {reason}
                  </span>
                ))}
              </div>
            </div>
          )}

          {!result.reasons || result.reasons.length === 0 && (
            <p className="text-slate-400 text-sm">No suspicious keywords detected.</p>
          )}
        </div>
      )}
    </div>
  )
}
