const questions = [
  {
    id: 'q1',
    text: 'When learning something new, you prefer:',
    options: [
      { label: 'Watching a diagram or picture', style: 'visual' },
      { label: 'Reading a clear explanation', style: 'reading' },
      { label: 'Trying it out yourself', style: 'interactive' },
      { label: 'Listening to someone explain it', style: 'auditory' },
    ],
  },
  {
    id: 'q2',
    text: 'You remember things best when:',
    options: [
      { label: 'You saw a chart or image of it', style: 'visual' },
      { label: 'You wrote it down', style: 'reading' },
      { label: 'You practiced/did it yourself', style: 'interactive' },
      { label: 'You heard it explained aloud', style: 'auditory' },
    ],
  },
  {
    id: 'q3',
    text: 'In class, you focus best when the teacher:',
    options: [
      { label: 'Draws on the board', style: 'visual' },
      { label: 'Gives notes to read', style: 'reading' },
      { label: 'Gives an activity or example', style: 'interactive' },
      { label: 'Explains verbally in detail', style: 'auditory' },
    ],
  },
  {
    id: 'q4',
    text: 'When stuck on a problem, you like to:',
    options: [
      { label: 'See a visual example', style: 'visual' },
      { label: 'Read the textbook again', style: 'reading' },
      { label: 'Try different approaches yourself', style: 'interactive' },
      { label: 'Ask someone to explain it', style: 'auditory' },
    ],
  },
]

function StepLearningStyle({ data, updateData, onNext, onBack }) {
  const answers = data.learningQuizAnswers || {}

  const selectAnswer = (questionId, style) => {
    updateData({
      learningQuizAnswers: { ...answers, [questionId]: style },
    })
  }

  const allAnswered = questions.every((q) => answers[q.id])

  const handleContinue = () => {
    // Tally which style was picked most
    const counts = {}
    Object.values(answers).forEach((style) => {
      counts[style] = (counts[style] || 0) + 1
    })
    const topStyle = Object.keys(counts).reduce((a, b) =>
      counts[a] >= counts[b] ? a : b
    )
    updateData({ learningStyle: topStyle })
    onNext()
  }

  return (
    <div className="max-w-lg mx-auto mt-16 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Quick learning style quiz 🧠
      </h2>
      <p className="text-gray-500 mb-6">This helps us explain things your way.</p>

      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.id}>
            <p className="font-medium text-gray-700 mb-2">{q.text}</p>
            <div className="space-y-2">
              {q.options.map((opt) => (
                <button
                  key={opt.style}
                  onClick={() => selectAnswer(q.id, opt.style)}
                  className={`w-full text-left px-4 py-2 rounded-lg border text-sm transition ${
                    answers[q.id] === opt.style
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mt-8">
        <button
          onClick={onBack}
          className="w-1/3 border border-gray-300 text-gray-600 font-semibold py-3 rounded-lg hover:bg-gray-50 transition"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={!allAnswered}
          className="w-2/3 bg-blue-600 text-white font-semibold py-3 rounded-lg disabled:bg-gray-300 hover:bg-blue-700 transition"
        >
          Continue
        </button>
      </div>
    </div>
  )
}

export default StepLearningStyle