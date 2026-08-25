function StepBasicInfo({ data, updateData, onNext }) {
  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Hey there! 👋
      </h2>
      <p className="text-gray-500 mb-6">Let's get to know you first.</p>

      <label className="block text-sm font-medium text-gray-700 mb-1">
        What's your name?
      </label>
      <input
        type="text"
        value={data.name}
        onChange={(e) => updateData({ name: e.target.value })}
        placeholder="Enter your name"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block text-sm font-medium text-gray-700 mb-1">
        Which class are you in?
      </label>
      <select
        value={data.studentClass}
        onChange={(e) => updateData({ studentClass: e.target.value })}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
      >
        <option value="">Select your class</option>
        {[6, 7, 8, 9, 10, 11, 12].map((c) => (
          <option key={c} value={c}>Class {c}</option>
        ))}
      </select>

      <label className="block text-sm font-medium text-gray-700 mb-1">
        Which board do you study under?
      </label>
      <select
        value={data.board}
        onChange={(e) => updateData({ board: e.target.value })}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-6"
      >
        <option value="">Select your board</option>
        <option value="CBSE">CBSE</option>
        <option value="ICSE">ICSE</option>
        <option value="State Board">State Board</option>
      </select>

      <button
        onClick={onNext}
        disabled={!data.name || !data.studentClass || !data.board}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg disabled:bg-gray-300 hover:bg-blue-700 transition"
      >
        Continue
      </button>
    </div>
  )
}

export default StepBasicInfo