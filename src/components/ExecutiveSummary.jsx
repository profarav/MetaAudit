import { AlertTriangle } from 'lucide-react'

export default function ExecutiveSummary({ data }) {
  const { diagnosis, findings } = data
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Executive Summary</h2>
        <div className="w-10 h-0.5 bg-orange-500 rounded-full" />
      </div>

      <div className="border-l-4 border-orange-500 bg-orange-50 rounded-r-lg px-5 py-4 mb-8">
        <p className="text-slate-800 leading-relaxed font-medium">{diagnosis}</p>
      </div>

      <div className="space-y-3">
        {findings.map((finding, i) => (
          <div
            key={i}
            className="flex gap-3 items-start bg-white rounded-lg p-4 shadow-sm border border-slate-100"
          >
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-slate-700 leading-relaxed">{finding}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
