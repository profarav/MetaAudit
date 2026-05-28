export default function KPICards({ data }) {
  const { kpis } = data
  return (
    <section className="px-4 sm:px-6 max-w-5xl mx-auto pb-24">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-slate-800/60 border border-white/5 rounded-xl p-6">
            <p className="text-orange-500 text-xs font-bold tracking-[0.15em] uppercase mb-3">
              {kpi.label}
            </p>
            <p className="text-4xl font-extrabold text-white mb-3">{kpi.value}</p>
            <p className="text-slate-400 text-sm leading-relaxed">{kpi.context}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
