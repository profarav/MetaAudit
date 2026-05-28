export default function RecoveryMath({ data }) {
  const { recoveryMath } = data
  const { today, potential } = recoveryMath
  const multiplier = (today.cplMember / potential.cplMember).toFixed(1)

  return (
    <section className="border-t border-white/5 py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">
        {recoveryMath.label}
      </p>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 max-w-2xl">
        {recoveryMath.headline}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mb-14">
        {recoveryMath.body}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {/* TODAY */}
        <div className="bg-slate-800/60 border border-white/5 rounded-xl p-8 text-center">
          <p className="text-slate-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">{today.label}</p>
          <p className="text-7xl sm:text-8xl font-black text-red-400 mb-2 tabular-nums">
            ${today.cplMember}
          </p>
          <p className="text-slate-400 text-sm">per member acquired</p>
          <div className="mt-6 pt-6 border-t border-white/5 text-xs text-slate-600 space-y-1">
            <p>${today.cplLead} CPL &times; {today.convRate}% conversion</p>
          </div>
        </div>

        {/* POTENTIAL */}
        <div className="bg-orange-500/5 border border-orange-500/20 rounded-xl p-8 text-center">
          <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-6">{potential.label}</p>
          <p className="text-7xl sm:text-8xl font-black text-orange-400 mb-2 tabular-nums">
            ${potential.cplMember}
          </p>
          <p className="text-slate-400 text-sm">per member acquired</p>
          <div className="mt-6 pt-6 border-t border-orange-500/10 text-xs text-slate-600 space-y-1">
            <p>${potential.cplLead} CPL &times; {potential.convRate}% conversion</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/60 border border-white/5 rounded-xl px-6 py-4">
        <p className="text-slate-500 text-sm leading-relaxed italic">{recoveryMath.note}</p>
      </div>
    </section>
  )
}
