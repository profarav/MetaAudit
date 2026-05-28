export default function BiggestLever({ data }) {
  const { biggestLever } = data
  const { proposal } = biggestLever
  return (
    <section className="border-t border-white/5 py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">
        {biggestLever.label}
      </p>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 max-w-2xl">
        {biggestLever.headline}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-14">
        {biggestLever.body}
      </p>

      <div className="bg-slate-800/60 border border-white/5 rounded-xl overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-white/5">
          <h3 className="text-xl font-bold text-white mb-3">{proposal.headline}</h3>
          <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">{proposal.body}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-6 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">Tool</th>
                <th className="text-left px-4 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">Cost</th>
                <th className="text-left px-4 py-3 text-slate-500 font-medium text-xs uppercase tracking-wide">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {proposal.tools.map((tool, i) => (
                <tr key={tool.name} className={i === 0 ? 'bg-orange-500/5' : ''}>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-white">{tool.name}</span>
                    {i === 0 && (
                      <span className="ml-2 text-xs bg-orange-500/20 text-orange-400 font-semibold px-2 py-0.5 rounded-full">
                        Recommended
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-slate-300 whitespace-nowrap">{tool.cost}</td>
                  <td className="px-4 py-4 text-slate-400">{tool.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
