import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

export default function TrackingAudit({ data }) {
  const { tracking } = data
  const items = Object.values(tracking)
  const passing = items.filter((i) => i.pass).length
  const total = items.length
  const pct = Math.round((passing / total) * 100)

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Tracking Audit</h2>
        <div className="w-10 h-0.5 bg-orange-500 rounded-full" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Summary header */}
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-slate-900">
              {passing} of {total} checks passing
            </p>
            <p className="text-sm text-slate-500 mt-0.5">
              Significant gaps are limiting Meta's ability to optimize toward real customers.
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className={`text-3xl font-bold ${pct < 50 ? 'text-red-500' : 'text-amber-500'}`}>
              {pct}%
            </span>
            <p className="text-xs text-slate-500">Health score</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-red-100">
          <div
            className="h-2 bg-green-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Items */}
        <div className="divide-y divide-slate-100">
          {items.map((item) => (
            <div key={item.label}>
              <div className="flex items-center gap-4 px-6 py-4">
                {item.pass
                  ? <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                  : <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                }
                <span className={`font-medium flex-1 ${item.pass ? 'text-slate-600' : 'text-slate-900'}`}>
                  {item.label}
                </span>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${
                  item.pass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {item.pass ? 'Pass' : 'Fail'}
                </span>
              </div>
              {!item.pass && item.fix && (
                <div className="mx-6 mb-4 flex gap-2.5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800 leading-relaxed">{item.fix}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
