import { useParams, useNavigate } from 'react-router-dom'
import { dummyTopics } from '../../data/dummyUser'

function SubjectPage() {
  const { subjectName } = useParams()
  const navigate = useNavigate()
  const topics = dummyTopics[subjectName] || []

  return (
    <div className="max-w-2xl mx-auto px-4 pt-10 pb-16">
      <button
        onClick={() => navigate('/dashboard')}
        className="text-sm text-blue-600 mb-4 hover:underline"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">{subjectName}</h1>

      <h2 className="text-lg font-semibold text-gray-700 mb-3">Topics</h2>
      <div className="grid gap-3">
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => navigate(`/concept/${topic}`)}
            className="w-full text-left bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-blue-200 transition"
          >
            <span className="font-medium text-gray-800">{topic}</span>
          </button>
        ))}
        {topics.length === 0 && (
          <p className="text-gray-400 text-sm">No topics added yet for this subject.</p>
        )}
      </div>
    </div>
  )
}

export default SubjectPage