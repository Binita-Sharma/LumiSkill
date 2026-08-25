function ConceptDiagram({ topic }) {
  if (topic === 'Trigonometry') {
    return (
      <svg viewBox="0 0 300 200" className="w-full max-w-xs mx-auto">
        <polygon points="30,170 270,170 270,30" fill="none" stroke="#2563eb" strokeWidth="3" />
        <text x="140" y="190" fontSize="14" fill="#374151">Distance (adjacent)</text>
        <text x="278" y="105" fontSize="14" fill="#374151" transform="rotate(90 278 105)">Height (opposite)</text>
        <text x="50" y="155" fontSize="14" fill="#2563eb" fontWeight="bold">angle</text>
      </svg>
    )
  }

  if (topic === 'Photosynthesis') {
    return (
      <svg viewBox="0 0 300 200" className="w-full max-w-xs mx-auto">
        <circle cx="150" cy="60" r="60" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
        <text x="150" y="65" fontSize="14" textAnchor="middle" fill="#166534">🌿 Leaf</text>
        <text x="150" y="20" fontSize="20" textAnchor="middle">☀️</text>
        <text x="70" y="150" fontSize="14" textAnchor="middle" fill="#374151">💧 Water ↑</text>
        <text x="230" y="150" fontSize="14" textAnchor="middle" fill="#374151">CO₂ →</text>
        <text x="150" y="180" fontSize="14" textAnchor="middle" fill="#166534">Glucose + O₂ ↓</text>
      </svg>
    )
  }

  return (
    <div className="text-center text-gray-400 text-sm py-8">
      Diagram coming soon for this topic.
    </div>
  )
}

export default ConceptDiagram