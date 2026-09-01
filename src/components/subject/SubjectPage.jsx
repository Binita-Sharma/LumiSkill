import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

function SubjectPage() {
  const { subjectName } = useParams()
  const navigate = useNavigate()
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchTopics() {
      setLoading(true)
      setError(null)
      try {
        // Temporary hardcoded class/board - we'll fix this once we connect real user data
        const studentClass = '8'
        const board = 'CBSE'

        const response = await fetch(
          `http://localhost:5000/api/topics?subject=${encodeURIComponent(subjectName)}&studentClass=${studentClass}&board=${board}`
        )
        if (!response.ok) throw new Error('Failed to fetch topics')
        const data = await response.json()
        setTopics(data.topics)
      } catch {
        setError('Could not load topics. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchTopics()
  }, [subjectName])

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

      {loading && (
        <p className="text-gray-400 text-sm">Loading topics... 📚</p>
      )}

      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}

      {!loading && !error && (
        <div className="grid gap-3">
          {topics.map((topic) => (
            <button
              key={topic}
              onClick={() => navigate(`/concept/${encodeURIComponent(topic)}`)}
              className="w-full text-left bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-blue-200 transition"
            >
              <span className="font-medium text-gray-800">{topic}</span>
            </button>
          ))}
          {topics.length === 0 && (
            <p className="text-gray-400 text-sm">No topics found for this subject.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default SubjectPage