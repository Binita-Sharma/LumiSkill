import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabaseClient'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async () => {
    setError('')
    setLoading(true)

    const { data, error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    // Check if this user already has a saved profile
    try {
      const userId = data.user.id
      const response = await fetch(`http://localhost:5000/api/profile/${userId}`)

      if (response.ok) {
        // Profile exists - returning user
        navigate('/dashboard')
      } else {
        // No profile yet - new user
        navigate('/welcome')
      }
    } catch {
      // If the check itself fails for some reason, safely default to welcome
      navigate('/welcome')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Hi kiddo!</h2>
      <p className="text-gray-500 mb-6">
        Ready to explore beautiful ideas and cozy lessons today?
      </p>

      <label className="block text-sm font-medium text-gray-700 mb-1">Email ID</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@school.com"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••••"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={!email || !password || loading}
        className="w-full bg-green-800 text-white font-semibold py-3 rounded-lg disabled:bg-gray-300 hover:bg-green-900 transition"
      >
        {loading ? 'Please wait...' : isSignUp ? 'Sign Up' : 'Log In'}
      </button>

      <p className="text-center text-sm text-gray-500 mt-4">
        {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-green-800 font-semibold"
        >
          {isSignUp ? 'Log In' : 'Sign Up'}
        </button>
      </p>
    </div>
  )
}

export default LoginPage