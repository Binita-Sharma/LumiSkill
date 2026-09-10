import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import ConceptDiagram from './ConceptDiagram'

function ConceptPage() {
  const { topicName } = useParams()
  const navigate = useNavigate()
  const [concept, setConcept] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchConcept() {
      setLoading(true)
      setError(null)

      const { data: authData, error: authError } = await supabase.auth.getUser()

      if (authError || !authData?.user) {
        setError('Please log in again.')
        setLoading(false)
        return
      }

      try {
        // First get the real student profile
        const profileResponse = await fetch(`http://localhost:5000/api/profile/${authData.user.id}`)
        if (!profileResponse.ok) throw new Error('Failed to fetch profile')
        const profile = await profileResponse.json()

        // Then generate the concept using their real profile
        const response = await fetch('http://localhost:5000/api/concept', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: topicName,
            studentProfile: {
              name: profile.name,
              interests: profile.interests,
              favouriteSubjects: profile.favourite_subjects,
              learningStyle: profile.learning_style,
            },
          }),
        })
        if (!response.ok) throw new Error('Failed to fetch concept')
        const data = await response.json()
        setConcept(data)
      } catch {
        setError('Could not load this concept. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchConcept()
  }, [topicName])

  return (
    <div className="max-w-xl mx-auto px-4 pt-10 pb-16">
      <button onClick={() => navigate(-1)} className="text-sm text-blue-600 mb-4 hover:underline">
        ← Back
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">{topicName}</h1>

      {loading && (
        <p className="text-gray-400 text-center py-8">Lumi is thinking of the best way to explain this... 🧠</p>
      )}

      {error && <p className="text-red-500 text-center py-8">{error}</p>}

      {concept && (
        <>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-4">
            <p className="text-xs font-semibold text-blue-600 uppercase mb-2">In simple words</p>
            <p className="text-gray-700 leading-relaxed">{concept.story}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-4">
            <p className="text-xs font-semibold text-blue-600 uppercase mb-3">Visual</p>
            <ConceptDiagram topic={topicName} />
            <p className="text-xs text-gray-400 mt-3 italic">{concept.diagramDescription}</p>
          </div>

          <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Textbook definition</p>
            <p className="text-gray-600 text-sm leading-relaxed">{concept.definition}</p>
          </div>
        </>
      )}
    </div>
  )
}

export default ConceptPage