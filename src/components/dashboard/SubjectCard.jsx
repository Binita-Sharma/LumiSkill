function SubjectCard({ subject, progress, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-blue-200 transition"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-800">{subject}</h3>
        <span className="text-xs text-gray-400">{progress}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className="bg-blue-500 h-2 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </button>
  )
}

export default SubjectCard