import { Routes, Route } from 'react-router-dom'
import OnboardingFlow from './components/onboarding/OnboardingFlow'
import Dashboard from './components/dashboard/Dashboard'
import SubjectPage from './components/subject/SubjectPage'
import ConceptPage from './components/concept/ConceptPage'
import LoginPage from './components/auth/LoginPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<OnboardingFlow />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/subject/:subjectName" element={<SubjectPage />} />
      <Route path="/concept/:topicName" element={<ConceptPage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  )
}

export default App