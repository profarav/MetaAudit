import { TrendingDown, RefreshCw, AlertTriangle, Shield } from 'lucide-react'

const ICON_MAP = { TrendingDown, RefreshCw, AlertTriangle, Shield }

const SEVERITY = {
  critical: {
    card:    'bg-red-50 border border-red-200',
    badge:   'bg-red-100 text-red-700',
    icon:    'text-red-500',
    iconBg:  'bg-white',
    metric:  'bg-red-100 text-red-800',
  },
  warning: {
    card:    'bg-amber-50 border border-amber-200',
    badge:   'bg-amber-100 text-amber-700',
    icon:    'text-amber-500',
    iconBg:  'bg-white',
    metric:  'bg-amber-100 text-amber-800',
  },
}

export default function MainDiagnosis({ data }) {
  const { diagnosisSections } = data
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Core Diagnosis</h2>
        <div className="w-10 h-0.5 bg-orange-500 rounded-full" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {diagnosisSections.map((sec) => {
          const Icon = ICON_MAP[sec.icon]
          const s = SEVERITY[sec.severity]
          return (
            <div key={sec.id} className={`rounded-xl p-6 ${s.card}`}>
              <div className="flex items-start gap-3 mb-4">
                <div className={`p-2 rounded-lg shadow-sm ${s.iconBg} shrink-0`}>
                  <Icon className={`w-5 h-5 ${s.icon}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <h3 className="font-bold text-slate-900">{sec.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${s.badge}`}>
                      {sec.severity === 'critical' ? 'Critical' : 'Warning'}
                    </span>
                  </div>
                  <span className={`inline-block text-xs font-mono font-semibold px-2 py-0.5 rounded ${s.metric}`}>
                    {sec.metric}
                  </span>
                </div>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">{sec.body}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
