import { useState } from 'react'
import StepBasicInfo from './StepBasicInfo'
import StepSubjects from './StepSubjects'
import StepFavouriteSubjects from './StepFavouriteSubjects'
import StepLearningStyle from './StepLearningStyle'
import StepInterests from './StepInterests'
import StepStrengths from './StepStrengths'
import StepGoals from './StepGoals'
import StepDone from './StepDone'
import ProgressBar from './ProgressBar'

function OnboardingFlow() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({
    name: '',
    studentClass: '',
    board: '',
    subjects: [],
    favouriteSubjects: [],
    learningQuizAnswers: {},
    learningStyle: '',
    interests: [],
    strengths: '',
    examDate: '',
    hoursPerDay: '',
  })

  const updateData = (newData) => {
    setData((prev) => ({ ...prev, ...newData }))
  }

  const handleNext = () => setStep((prev) => prev + 1)
  const handleBack = () => setStep((prev) => prev - 1)

  const totalSteps = 7

  return (
    <div className="pb-10">
      {step <= totalSteps && (
        <ProgressBar currentStep={step} totalSteps={totalSteps} />
      )}

      {step === 1 && <StepBasicInfo data={data} updateData={updateData} onNext={handleNext} />}
      {step === 2 && <StepSubjects data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />}
      {step === 3 && <StepFavouriteSubjects data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />}
      {step === 4 && <StepLearningStyle data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />}
      {step === 5 && <StepInterests data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />}
      {step === 6 && <StepStrengths data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />}
      {step === 7 && <StepGoals data={data} updateData={updateData} onNext={handleNext} onBack={handleBack} />}
      {step === 8 && <StepDone data={data} />}
    </div>
  )
}

export default OnboardingFlow