import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabaseClient'
import { useState } from 'react'

function StepDone({ data }) {
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleFinish = async () => {
    setSaving(true)
    setError('')

    const { data: authData, error: authError } = await supabase.auth.getUser()

    if (authError || !authData?.user) {
      setError('You need to be logged in. Please log in again.')
      setSaving(false)
      return
    }

    try {
      const response = await fetch('http://localhost:5000/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: authData.user.id,
          profileData: data,
        }),
      })

      if (!response.ok) throw new Error('Failed to save')

      navigate('/dashboard')
    } catch  {
      setError('Something went wrong saving your info. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-md text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        You're all set, {data.name}! 🎉
      </h2>
      <p className="text-gray-500 mb-6">Let's head to your personalized dashboard.</p>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <button
        onClick={handleFinish}
        disabled={saving}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-300"
      >
        {saving ? 'Saving...' : 'Go to Dashboard'}
      </button>
    </div>
  )
}

export default StepDone