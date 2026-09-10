import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import SubjectCard from './SubjectCard'

function Dashboard() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true)
      setError(null)

      const { data: authData, error: authError } = await supabase.auth.getUser()

      if (authError || !authData?.user) {
        setError('Please log in again.')
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`http://localhost:5000/api/profile/${authData.user.id}`)
        if (!response.ok) throw new Error('Failed to fetch profile')
        const data = await response.json()
        setProfile(data)
      } catch {
        setError('Could not load your dashboard. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 pt-20 text-center text-gray-400">
        Loading your dashboard... 📚
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="max-w-2xl mx-auto px-4 pt-20 text-center text-red-500">
        {error || 'Something went wrong.'}
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-10 pb-16">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Hey {profile.name} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Class {profile.student_class} · {profile.board}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-400 hover:text-red-500 transition"
        >
          Logout
        </button>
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
        {profile.subjects.map((subject) => (
          <SubjectCard
            key={subject}
            subject={subject}
            progress={0}
            onClick={() => navigate(`/subject/${encodeURIComponent(subject)}`)}
          />
        ))}
        {profile.subjects.length === 0 && (
          <p className="text-gray-400 text-sm">No subjects selected yet.</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard