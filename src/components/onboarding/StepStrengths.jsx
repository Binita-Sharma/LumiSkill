function StepStrengths({ data, updateData, onNext, onBack }) {
  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        What's something you're really good at? ✨
      </h2>
      <p className="text-gray-400 text-sm italic mb-6">
        Don't know? No worries, I'll help you out.
      </p>

      <textarea
        value={data.strengths}
        onChange={(e) => updateData({ strengths: e.target.value })}
        placeholder="Open your heart and write"
        rows={4}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      />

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
          Save
        </button>
      </div>
    </div>
  )
}

export default StepStrengths