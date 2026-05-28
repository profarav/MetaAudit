import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell,
} from 'recharts'

const tooltipStyle = {
  borderRadius: '8px',
  border: '1px solid #e2e8f0',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.08)',
  fontSize: '13px',
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
      <h3 className="font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 mb-6">{subtitle}</p>
      {children}
    </div>
  )
}

export default function Charts({ data }) {
  const { cplTrend, sourceConversion, leadsBySource } = data

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Performance Charts</h2>
        <div className="w-10 h-0.5 bg-orange-500 rounded-full" />
      </div>

      <div className="space-y-6">
        {/* Chart 1 — CPL Trend */}
        <ChartCard
          title="Cost Per Lead — 5-Month Trend"
          subtitle="CPL has climbed 67% since January despite flat spend — a clear audience and creative fatigue signal."
        >
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cplTrend} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `$${v}`}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={42}
                />
                <Tooltip
                  formatter={(v) => [`$${v.toFixed(2)}`, 'Cost Per Lead']}
                  contentStyle={tooltipStyle}
                />
                <Line
                  type="monotone"
                  dataKey="cpl"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  dot={{ fill: '#f97316', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: '#f97316' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Chart 2 — Conversion by Source */}
        <ChartCard
          title="Lead Conversion Rate by Source"
          subtitle="Meta paid leads convert at the lowest rate of any channel — strong evidence of low-intent form fills."
        >
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceConversion} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="source"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={42}
                />
                <Tooltip
                  formatter={(v) => [`${v}%`, 'Conversion Rate']}
                  contentStyle={tooltipStyle}
                />
                <Bar dataKey="conversion" radius={[4, 4, 0, 0]}>
                  {sourceConversion.map((entry) => (
                    <Cell
                      key={entry.source}
                      fill={
                        entry.source === 'Meta Ads' ? '#ef4444' :
                        entry.source === 'Organic'  ? '#22c55e' : '#94a3b8'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" /> Meta Ads (problem)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" /> Organic (benchmark)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" /> Other channels</span>
          </div>
        </ChartCard>

        {/* Chart 3 — Lead Volume by Source */}
        <ChartCard
          title="Lead Volume by Source"
          subtitle="Meta generates the most leads by volume, but at the worst conversion rate — quantity is masking quality problems."
        >
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={leadsBySource}
                layout="vertical"
                margin={{ top: 5, right: 30, bottom: 5, left: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="source"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={85}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="leads" radius={[0, 4, 4, 0]}>
                  {leadsBySource.map((entry) => (
                    <Cell
                      key={entry.source}
                      fill={entry.source === 'Meta Ads' ? '#f97316' : '#cbd5e1'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </section>
  )
}
