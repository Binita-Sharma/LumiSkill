import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'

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

      const { data: authData, error: authError } = await supabase.auth.getUser()

      if (authError || !authData?.user) {
        setError('Please log in again.')
        setLoading(false)
        return
      }

      try {
        // First get the user's profile to know their real class + board
        const profileResponse = await fetch(`http://localhost:5000/api/profile/${authData.user.id}`)
        if (!profileResponse.ok) throw new Error('Failed to fetch profile')
        const profile = await profileResponse.json()

        // Then fetch topics using their real class + board
        const topicsResponse = await fetch(
          `http://localhost:5000/api/topics?subject=${encodeURIComponent(subjectName)}&studentClass=${profile.student_class}&board=${profile.board}`
        )
        if (!topicsResponse.ok) throw new Error('Failed to fetch topics')
        const data = await topicsResponse.json()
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

      {loading && <p className="text-gray-400 text-sm">Loading topics... 📚</p>}
      {error && <p className="text-red-500 text-sm">{error}</p>}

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