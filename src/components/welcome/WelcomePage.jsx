import { useNavigate } from 'react-router-dom'

function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-white rounded-2xl shadow-md">
      <div className="flex justify-center mb-6">
        <div className="w-28 h-28 rounded-full bg-orange-50 flex items-center justify-center text-5xl">
          🧑‍🎓
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-5 text-gray-700 text-sm leading-relaxed space-y-3">
        <p>Hey! I'm Lumi, your personal tutor. 📖</p>
        <p>
          And don't worry... I'm not here to complain to your mom, and definitely not here
          to beat you around with a 30 cm scale. I'm here helping you when you're stuck,
          especially when the thought of watching a 2-hour YouTube lecture makes you go,
          "Yeah... I'll study tomorrow."
        </p>
        <p>But first... I need to know YOU. 👀</p>
        <p>I'll ask you a few questions. Don't worry, there are no right or wrong answers, this isn't an exam.</p>
        <p>And one more thing...</p>
        <p>
          P.S. We might just have to prove that one teacher who said, "You won't achieve
          anything in life."
        </p>
        <p>So... ready?</p>
      </div>

      <button
        onClick={() => navigate('/onboarding')}
        className="w-full mt-6 bg-green-800 text-white font-semibold py-3 rounded-lg hover:bg-green-900 transition"
      >
        Yes, I'm ready!
      </button>
    </div>
  )
}

export default WelcomePage