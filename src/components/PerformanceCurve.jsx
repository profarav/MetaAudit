import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts'

export default function PerformanceCurve({ data }) {
  const { performanceCurve } = data
  return (
    <section className="border-t border-white/5 py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">
        {performanceCurve.label}
      </p>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 max-w-2xl">
        {performanceCurve.headline}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-10">
        {performanceCurve.body}
      </p>

      <div className="bg-slate-800/60 border border-white/5 rounded-xl p-6">
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={performanceCurve.data}
              margin={{ top: 10, right: 20, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id="cplGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f97316" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis
                dataKey="month"
                tick={{ fill: '#64748b', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                interval={1}
              />
              <YAxis
                tickFormatter={(v) => `$${v}`}
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <Tooltip
                formatter={(v) => [`$${v.toFixed(2)}`, 'Cost Per Lead']}
                contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', fontSize: '13px' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Area
                type="monotone"
                dataKey="cpl"
                stroke="#f97316"
                strokeWidth={2.5}
                fill="url(#cplGradient)"
                dot={{ fill: '#f97316', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, fill: '#f97316' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 bg-slate-800/60 border border-white/5 rounded-xl px-5 py-4">
        <p className="text-slate-400 text-sm leading-relaxed italic">
          {performanceCurve.annotation}
        </p>
      </div>
    </section>
  )
}
