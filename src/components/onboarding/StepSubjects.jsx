const subjectsByClass = {
  lower: ['Math', 'Science', 'English', 'Social Studies', 'Hindi'],
  higher: ['Physics', 'Chemistry', 'Math', 'Biology', 'English', 'Computer Science', 'Economics', 'Business Studies', 'History', 'Political Science'],
}

function getSubjectOptions(studentClass) {
  const classNum = parseInt(studentClass)
  if (classNum >= 6 && classNum <= 8) return subjectsByClass.lower
  return subjectsByClass.higher
}

function StepSubjects({ data, updateData, onNext, onBack }) {
  const options = getSubjectOptions(data.studentClass)
  const selected = data.subjects || []

  const toggleSubject = (subject) => {
    if (selected.includes(subject)) {
      updateData({ subjects: selected.filter((s) => s !== subject) })
    } else {
      updateData({ subjects: [...selected, subject] })
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Pick your subjects 📚
      </h2>
      <p className="text-gray-500 mb-6">Select all that apply.</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {options.map((subject) => (
          <button
            key={subject}
            onClick={() => toggleSubject(subject)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
              selected.includes(subject)
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
            }`}
          >
            {subject}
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

export default StepSubjects