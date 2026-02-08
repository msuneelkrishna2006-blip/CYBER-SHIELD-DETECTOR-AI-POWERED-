import { useState } from 'react'
import TaskManager from './TaskManager'
import PhishingDetector from './PhishingDetector'

export default function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('detector')

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyberblue to-cyberpurple">
            🛡️ CyberShield Dashboard
          </h1>
          <p className="text-slate-400 mt-2">Welcome, <span className="text-cyberblue font-semibold">{user.email}</span></p>
        </div>
        <button
          onClick={onLogout}
          className="btn-danger"
        >
          Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-slate-700">
        <button
          onClick={() => setActiveTab('detector')}
          className={`py-3 px-6 font-semibold transition-all ${
            activeTab === 'detector'
              ? 'border-b-2 border-cyberblue text-cyberblue'
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          🤖 Phishing Detector
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`py-3 px-6 font-semibold transition-all ${
            activeTab === 'tasks'
              ? 'border-b-2 border-cyberblue text-cyberblue'
              : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          📝 Task Manager
        </button>
      </div>

      {/* Content */}
      <div className="fade-in">
        {activeTab === 'detector' && <PhishingDetector userEmail={user.email} />}
        {activeTab === 'tasks' && <TaskManager userEmail={user.email} />}
      </div>
    </div>
  )
}
