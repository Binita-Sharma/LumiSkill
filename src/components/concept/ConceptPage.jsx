import { useParams, useNavigate } from 'react-router-dom'
import { dummyConcepts } from '../../data/dummyConcepts'
import ConceptDiagram from './ConceptDiagram'

function ConceptPage() {
  const { topicName } = useParams()
  const navigate = useNavigate()
  const concept = dummyConcepts[topicName]

  if (!concept) {
    return (
      <div className="max-w-xl mx-auto px-4 pt-10 text-center">
        <button onClick={() => navigate(-1)} className="text-sm text-blue-600 mb-4 hover:underline">
          ← Back
        </button>
        <h2 className="text-xl font-bold text-gray-800 mb-2">{topicName}</h2>
        <p className="text-gray-400">We haven't added a simplified explanation for this topic yet. Coming soon!</p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-4 pt-10 pb-16">
      <button onClick={() => navigate(-1)} className="text-sm text-blue-600 mb-4 hover:underline">
        ← Back
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">{topicName}</h1>

      {/* Story Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-4">
        <p className="text-xs font-semibold text-blue-600 uppercase mb-2">In simple words</p>
        <p className="text-gray-700 leading-relaxed">{concept.story}</p>
      </div>

      {/* Diagram Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-4">
        <p className="text-xs font-semibold text-blue-600 uppercase mb-3">Visual</p>
        <ConceptDiagram topic={topicName} />
      </div>

      {/* Textbook Definition Section */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Textbook definition</p>
        <p className="text-gray-600 text-sm leading-relaxed">{concept.definition}</p>
      </div>
    </div>
  )
}

export default ConceptPage