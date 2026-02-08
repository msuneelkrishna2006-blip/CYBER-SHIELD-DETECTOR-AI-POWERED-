import { useState, useEffect } from 'react'

export default function TaskManager({ userEmail }) {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [error, setError] = useState('')

  const storageKey = `cybershield_tasks_${userEmail}`

  // Load tasks on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem(storageKey)
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (err) {
        console.error('Error loading tasks:', err)
      }
    }
  }, [storageKey])

  // Save tasks to localStorage
  const saveTasks = (updatedTasks) => {
    localStorage.setItem(storageKey, JSON.stringify(updatedTasks))
    setTasks(updatedTasks)
  }

  const addTask = (e) => {
    e.preventDefault()
    setError('')

    if (!newTask.trim()) {
      setError('Please enter a task description')
      return
    }

    if (newTask.length > 200) {
      setError('Task must be less than 200 characters')
      return
    }

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    }

    const updatedTasks = [...tasks, task]
    saveTasks(updatedTasks)
    setNewTask('')
  }

  const toggleTask = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
    saveTasks(updatedTasks)
  }

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id)
    saveTasks(updatedTasks)
  }

  const completedCount = tasks.filter(t => t.completed).length
  const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  return (
    <div className="max-w-2xl">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card text-center">
          <p className="text-slate-400 text-sm">Total Tasks</p>
          <p className="text-3xl font-bold text-cyberblue">{tasks.length}</p>
        </div>
        <div className="card text-center">
          <p className="text-slate-400 text-sm">Completed</p>
          <p className="text-3xl font-bold text-cybersafe">{completedCount}</p>
        </div>
        <div className="card text-center">
          <p className="text-slate-400 text-sm">Completion</p>
          <p className="text-3xl font-bold text-cyberpurple">{completionRate}%</p>
        </div>
      </div>

      {/* Add Task Form */}
      <div className="card mb-6">
        <h2 className="text-2xl font-bold mb-4">Add New Task</h2>
        
        <form onSubmit={addTask} className="flex gap-2 flex-col sm:flex-row">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="input-field flex-1"
            placeholder="Enter a new task..."
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            + Add Task
          </button>
        </form>

        {error && (
          <div className="mt-2 bg-red-900/30 border border-red-700 text-red-400 p-2 rounded text-sm">
            {error}
          </div>
        )}
      </div>

      {/* Task List */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Your Tasks</h2>

        {tasks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-400">No tasks yet. Create one to get started!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {tasks.map(task => (
              <div
                key={task.id}
                className="flex items-center gap-4 p-3 bg-slate-700/30 rounded-lg border border-slate-700 hover:bg-slate-700/50 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 cursor-pointer accent-cyberblue"
                />
                <div className="flex-1 min-w-0">
                  <p className={task.completed ? 'line-through text-slate-500' : 'text-slate-200'}>
                    {task.text}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{task.createdAt}</p>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
