const interestOptions = [
  'Drawing/designing',
  'Gaming',
  'Coding/technology',
  'Reading',
  'Sports',
  'Experiments',
  'Music',
  'Building/fixing things',
]

function StepInterests({ data, updateData, onNext, onBack }) {
  const selected = data.interests || []

  const toggleInterest = (interest) => {
    if (selected.includes(interest)) {
      updateData({ interests: selected.filter((i) => i !== interest) })
    } else {
      updateData({ interests: [...selected, interest] })
    }
  }

  return (
    <div className="max-w-lg mx-auto mt-16 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        What do you enjoy doing when nobody is forcing you to study? 🎯
      </h2>
      <p className="text-gray-500 mb-6 text-sm">
        Pick as many as you like — this helps us explain things in ways that make sense to you.
      </p>

      <div className="space-y-2 mb-6">
        {interestOptions.map((interest) => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`w-full text-left px-4 py-2 rounded-lg border text-sm font-medium transition ${
              selected.includes(interest)
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
            }`}
          >
            {interest}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="w-1/3 border border-gray-300 text-gray-600 font-semibold py-3 rounded-lg hover:bg-gray-50 transition"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="w-2/3 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {selected.length === 0 ? 'Nothing, Next' : 'Continue'}
        </button>
      </div>
    </div>
  )
}

export default StepInterests