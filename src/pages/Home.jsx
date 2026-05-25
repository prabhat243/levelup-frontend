import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  const levels = [
    { num: 1, title: "Basics", desc: "HTML, CSS, JS, Git & Linux", color: "bg-blue-100 border-blue-400" },
    { num: 2, title: "DSA Start", desc: "Arrays, Strings, LeetCode 50+", color: "bg-green-100 border-green-400" },
    { num: 3, title: "First Project", desc: "Full-stack app, deployed live", color: "bg-orange-100 border-orange-400" },
    { num: 4, title: "Resume Build", desc: "ATS resume, peer reviewed", color: "bg-purple-100 border-purple-400" },
    { num: 5, title: "Interview Prep", desc: "Mock rounds, system design", color: "bg-yellow-100 border-yellow-400" },
    { num: 6, title: "Job Apply", desc: "50+ applications, tracked", color: "bg-pink-100 border-pink-400" },
    { num: 7, title: "Placement Ready", desc: "Offer in hand, mentor others", color: "bg-teal-100 border-teal-400" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">🚀 LevelUp</h1>
        <div className="flex gap-4">
          <button onClick={() => navigate('/login')} className="text-gray-600 hover:text-blue-600 font-medium">Login</button>
          <button onClick={() => navigate('/signup')} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">Sign Up</button>
        </div>
      </nav>

      <div className="text-center py-20 px-4">
        <h2 className="text-5xl font-bold text-gray-800 mb-4">From Basics to <span className="text-blue-600">Placement</span></h2>
        <p className="text-xl text-gray-500 mb-8 max-w-xl mx-auto">A structured 7-level platform for CS students. Learn, build projects, crack interviews, and get placed.</p>
        <button onClick={() => navigate('/signup')} className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700">
          Start Your Journey →
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-20">
        <h3 className="text-2xl font-bold text-center text-gray-700 mb-10">Your 7-Level Roadmap</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {levels.map((level) => (
            <div key={level.num} className={`border-2 rounded-xl p-6 ${level.color} hover:scale-105 transition-transform cursor-pointer`}>
              <span className="text-sm font-bold text-gray-500">LEVEL {level.num}</span>
              <h4 className="text-xl font-bold text-gray-800 mt-1">{level.title}</h4>
              <p className="text-gray-600 mt-2 text-sm">{level.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}