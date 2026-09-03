import { Routes, Route } from 'react-router-dom'
import LoginPage from './components/auth/LoginPage'
import WelcomePage from './components/welcome/WelcomePage'
import OnboardingFlow from './components/onboarding/OnboardingFlow'
import Dashboard from './components/dashboard/Dashboard'
import SubjectPage from './components/subject/SubjectPage'
import ConceptPage from './components/concept/ConceptPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/welcome" element={<WelcomePage />} />
      <Route path="/onboarding" element={<OnboardingFlow />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/subject/:subjectName" element={<SubjectPage />} />
      <Route path="/concept/:topicName" element={<ConceptPage />} />
    </Routes>
  )
}

export default App