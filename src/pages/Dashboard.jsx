import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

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

      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome, {user?.name}! 👋
        </h2>
        <p className="text-gray-500 text-lg mb-8">You are on Level {user?.level} — keep going!</p>

        <div className="bg-blue-600 text-white rounded-2xl p-8">
          <p className="text-5xl font-bold mb-2">{user?.level}</p>
          <p className="text-blue-200">Current Level</p>
        </div>
      </div>
    </div>
  )
}