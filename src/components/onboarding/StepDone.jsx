import { useNavigate } from 'react-router-dom'

function StepDone({ data }) {
  const navigate = useNavigate()

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-md text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        You're all set, {data.name}! 🎉
      </h2>
      <p className="text-gray-500 mb-6">Let's head to your personalized dashboard.</p>
      <button
        onClick={() => navigate('/dashboard')}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Go to Dashboard
      </button>
    </div>
  )
}

export default StepDone