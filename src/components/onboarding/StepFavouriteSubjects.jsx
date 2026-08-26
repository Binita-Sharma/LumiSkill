import { getSubjectsFor } from '../../data/subjectsData'

function StepFavouriteSubjects({ data, updateData, onNext, onBack }) {
  const allSubjects = getSubjectsFor(data.board, data.studentClass)
  const favourites = data.favouriteSubjects || []
  const maxFavourites = 3

  const toggleFavourite = (subject) => {
    if (favourites.includes(subject)) {
      updateData({ favouriteSubjects: favourites.filter((s) => s !== subject) })
    } else {
      if (favourites.length >= maxFavourites) return
      updateData({ favouriteSubjects: [...favourites, subject] })
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Which subjects do you actually enjoy? 💛
      </h2>
      <p className="text-gray-500 mb-6 text-sm italic">
        No need to choose the ones your parents like. Choose YOUR favourites (pick up to 3).
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {allSubjects.map((subject) => {
          const isSelected = favourites.includes(subject)
          const isDisabled = !isSelected && favourites.length >= maxFavourites
          return (
            <button
              key={subject}
              onClick={() => toggleFavourite(subject)}
              disabled={isDisabled}
              className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                isSelected
                  ? 'bg-orange-500 text-white border-orange-500'
                  : isDisabled
                  ? 'bg-gray-50 text-gray-300 border-gray-200 cursor-not-allowed'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-orange-400'
              }`}
            >
              {subject}
            </button>
          )
        })}
      </div>

      <p className="text-xs text-gray-400 mb-4">{favourites.length}/{maxFavourites} selected</p>

      <div className="flex gap-3">
        <button onClick={onBack} className="w-1/3 border border-gray-300 text-gray-600 font-semibold py-3 rounded-lg hover:bg-gray-50 transition">
          Back
        </button>
        <button
          onClick={onNext}
          disabled={favourites.length === 0}
          className="w-2/3 bg-blue-600 text-white font-semibold py-3 rounded-lg disabled:bg-gray-300 hover:bg-blue-700 transition"
        >
          Continue
        </button>
      </div>
    </div>
  )
}

export default StepFavouriteSubjects