function ProgressBar({ currentStep, totalSteps }) {
  const percentage = (currentStep / totalSteps) * 100

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>Step {currentStep} of {totalSteps}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar