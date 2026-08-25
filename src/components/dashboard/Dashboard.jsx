import { useNavigate } from 'react-router-dom'
import { dummyUser, dummyProgress } from '../../data/dummyUser'
import SubjectCard from './SubjectCard'

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="max-w-2xl mx-auto px-4 pt-10 pb-16">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Hey {dummyUser.name} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Class {dummyUser.studentClass} · {dummyUser.board}
        </p>
      </div>

      {/* Career Nudge */}
      <button
        onClick={() => navigate('/career')}
        className="w-full text-left bg-blue-600 text-white rounded-xl p-5 mb-8 hover:bg-blue-700 transition"
      >
        <p className="font-semibold">Curious about your future? 🚀</p>
        <p className="text-sm text-blue-100 mt-1">
          Discover careers that match your interests
        </p>
      </button>

      {/* Subjects */}
      <h2 className="text-lg font-semibold text-gray-700 mb-3">Your Subjects</h2>
      <div className="grid gap-3">
        {dummyUser.subjects.map((subject) => (
          <SubjectCard
            key={subject}
            subject={subject}
            progress={dummyProgress[subject] || 0}
            onClick={() => navigate(`/subject/${subject}`)}
          />
        ))}
      </div>
    </div>
  )
}

export default Dashboard