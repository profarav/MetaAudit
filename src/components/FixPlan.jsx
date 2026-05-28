export default function FixPlan({ data }) {
  const { fixPlan } = data
  return (
    <section id="fix-plan" className="border-t border-white/5 py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">
        {fixPlan.label}
      </p>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 max-w-2xl">
        {fixPlan.headline}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-14">
        {fixPlan.body}
      </p>

      <div className="space-y-4">
        {fixPlan.items.map((item) => (
          <div key={item.num} className="bg-slate-800/60 border border-white/5 rounded-xl p-6 sm:p-8">
            <div className="flex gap-6 items-start">
              <span className="text-5xl sm:text-6xl font-black text-orange-500 leading-none shrink-0 tabular-nums">
                {item.num}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.body}</p>
                <div className="flex gap-2 items-start">
                  <span className="text-orange-500 text-xs font-bold tracking-wide uppercase shrink-0 mt-0.5">Expected:</span>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.expected}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
