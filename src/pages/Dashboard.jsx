import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { pingStreak } from '../api/auth'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))
  const [streak, setStreak] = useState(0)
  const [longestStreak, setLongestStreak] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const updateStreak = async () => {
      try {
        const res = await pingStreak()
        setStreak(res.data.streak)
        setLongestStreak(res.data.longestStreak)
      } catch (err) {
        console.error('Streak error:', err)
      } finally {
        setLoading(false)
      }
    }
    updateStreak()
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">🚀 LevelUp</h1>
        <button onClick={logout} className="text-gray-500 hover:text-red-500 font-medium">Logout</button>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome, {user?.name}! 👋
        </h2>
        <p className="text-gray-500 text-lg mb-10">Keep your streak alive every day!</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">

          {/* Current Level */}
          <div className="bg-blue-600 text-white rounded-2xl p-6 text-center">
            <p className="text-5xl font-bold mb-1">{user?.level}</p>
            <p className="text-blue-200 text-sm">Current Level</p>
          </div>

          {/* Current Streak */}
          <div className="bg-orange-500 text-white rounded-2xl p-6 text-center">
            {loading ? (
              <p className="text-3xl font-bold mb-1">...</p>
            ) : (
              <p className="text-5xl font-bold mb-1">🔥 {streak}</p>
            )}
            <p className="text-orange-200 text-sm">Day Streak</p>
          </div>

          {/* Longest Streak */}
          <div className="bg-green-600 text-white rounded-2xl p-6 text-center">
            {loading ? (
              <p className="text-3xl font-bold mb-1">...</p>
            ) : (
              <p className="text-5xl font-bold mb-1">⭐ {longestStreak}</p>
            )}
            <p className="text-green-200 text-sm">Longest Streak</p>
          </div>

        </div>

        {/* Streak Message */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          {loading ? (
            <p className="text-gray-500">Checking your streak...</p>
          ) : streak === 1 ? (
            <p className="text-gray-700 text-lg">🎉 Great start! Come back tomorrow to build your streak!</p>
          ) : streak >= 7 ? (
            <p className="text-gray-700 text-lg">🔥 You're on fire! {streak} days in a row — incredible!</p>
          ) : (
            <p className="text-gray-700 text-lg">💪 {streak} days strong! Keep showing up every day!</p>
          )}
        </div>

      </div>
    </div>
  )
}