function StepGoals({ data, updateData, onNext, onBack }) {
  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Almost done! 🎯
      </h2>
      <p className="text-gray-500 mb-6">A couple of quick goals to wrap up.</p>

      <label className="block text-sm font-medium text-gray-700 mb-1">
        Do you have an upcoming exam date?
      </label>
      <input
        type="date"
        value={data.examDate}
        onChange={(e) => updateData({ examDate: e.target.value })}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block text-sm font-medium text-gray-700 mb-1">
        How many hours can you study per day?
      </label>
      <select
        value={data.hoursPerDay}
        onChange={(e) => updateData({ hoursPerDay: e.target.value })}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-6"
      >
        <option value="">Select hours</option>
        <option value="1">Less than 1 hour</option>
        <option value="2">1-2 hours</option>
        <option value="3">2-3 hours</option>
        <option value="4">3+ hours</option>
      </select>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="w-1/3 border border-gray-300 text-gray-600 font-semibold py-3 rounded-lg hover:bg-gray-50 transition"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!data.hoursPerDay}
          className="w-2/3 bg-blue-600 text-white font-semibold py-3 rounded-lg disabled:bg-gray-300 hover:bg-blue-700 transition"
        >
          Finish
        </button>
      </div>
    </div>
  )
}

export default StepGoals