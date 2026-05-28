const SEVERITY = {
  critical: { num: 'text-red-500',   card: 'bg-slate-800/60 border-red-900/40'   },
  warning:  { num: 'text-amber-400', card: 'bg-slate-800/60 border-amber-900/40' },
}

export default function Diagnosis({ data }) {
  const { diagnosis } = data
  return (
    <section className="border-t border-white/5 py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">
        {diagnosis.label}
      </p>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 max-w-2xl">
        {diagnosis.headline}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-14">
        {diagnosis.body}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {diagnosis.items.map((item) => {
          const s = SEVERITY[item.severity]
          return (
            <div key={item.num} className={`border rounded-xl p-6 ${s.card}`}>
              <span className={`text-4xl font-black ${s.num} block mb-4`}>{item.num}</span>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
