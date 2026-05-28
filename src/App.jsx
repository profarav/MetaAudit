import { useState } from 'react'
import { generateAuditData } from './utils/generateAuditData.js'
import AuditForm from './components/AuditForm.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import KPICards from './components/KPICards.jsx'
import Diagnosis from './components/Diagnosis.jsx'
import ConversionGap from './components/ConversionGap.jsx'
import PerformanceCurve from './components/PerformanceCurve.jsx'
import FixPlan from './components/FixPlan.jsx'
import BiggestLever from './components/BiggestLever.jsx'
import RecoveryMath from './components/RecoveryMath.jsx'
import Methodology from './components/Methodology.jsx'

export default function App() {
  const [auditData, setAuditData] = useState(null)

  if (!auditData) {
    return <AuditForm onGenerate={(form) => setAuditData(generateAuditData(form))} />
  }

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white">
      <Navbar data={auditData} />

      {/* Edit inputs button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setAuditData(null)}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg transition-all"
        >
          ← Edit inputs
        </button>
      </div>

      <Hero data={auditData} />
      <KPICards data={auditData} />
      <Diagnosis data={auditData} />
      <ConversionGap data={auditData} />
      <PerformanceCurve data={auditData} />
      <FixPlan data={auditData} />
      <BiggestLever data={auditData} />
      <RecoveryMath data={auditData} />
      <Methodology data={auditData} />

      <footer className="border-t border-white/5 py-12 px-4 text-center">
        <p className="text-slate-600 text-sm font-semibold tracking-widest uppercase">
          {auditData.agency} &times; {auditData.clientName}
        </p>
      </footer>
    </div>
  )
}
