const interestOptions = [
  'Cricket / Sports', 'Cooking / Food', 'Drawing / Art', 'Music',
  'Video Games', 'Technology / Gadgets', 'Reading Stories', 'Movies / TV Shows',
  'Building Things (DIY)', 'Nature / Animals', 'Dancing', 'Fashion',
  'Business / Money', 'Helping Others', 'Debating / Public Speaking', 'Science Experiments',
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
        What do you enjoy? 🎯
      </h2>
      <p className="text-gray-500 mb-6">
        Pick a few things you like — we'll use these to explain concepts in ways that make sense to you, and suggest careers you might enjoy.
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {interestOptions.map((interest) => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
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
          disabled={selected.length === 0}
          className="w-2/3 bg-blue-600 text-white font-semibold py-3 rounded-lg disabled:bg-gray-300 hover:bg-blue-700 transition"
        >
          Continue
        </button>
      </div>
    </div>
  )
}

export default StepInterests