import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'

export default function ConversionGap({ data }) {
  const { conversionGap } = data
  return (
    <section className="border-t border-white/5 py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">
        {conversionGap.label}
      </p>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 max-w-2xl">
        {conversionGap.headline}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-10">
        {conversionGap.body}
      </p>

      <div className="bg-slate-800/60 border border-white/5 rounded-xl p-6">
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={conversionGap.data}
              layout="vertical"
              margin={{ top: 0, right: 40, bottom: 0, left: 10 }}
            >
              <XAxis
                type="number"
                tickFormatter={(v) => `${v}%`}
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="source"
                tick={{ fill: '#94a3b8', fontSize: 13 }}
                axisLine={false}
                tickLine={false}
                width={90}
              />
              <Tooltip
                formatter={(v) => [`${v}%`, 'Lead → Member']}
                contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', fontSize: '13px' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Bar dataKey="rate" radius={[0, 4, 4, 0]}>
                {conversionGap.data.map((entry) => (
                  <Cell
                    key={entry.source}
                    fill={entry.source === 'Facebook' ? '#f97316' : entry.source === 'Organic Web' ? '#22c55e' : '#334155'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 bg-orange-500/10 border border-orange-500/20 rounded-xl px-5 py-4">
        <p className="text-orange-300 text-sm leading-relaxed">
          <span className="font-semibold text-orange-400">Key insight: </span>
          {conversionGap.insight}
        </p>
      </div>
    </section>
  )
}
