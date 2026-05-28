export default function Hero({ data }) {
  const { hero, auditPeriod } = data
  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-slate-500 text-sm tracking-widest uppercase mb-10">
        90-Day Audit &nbsp;·&nbsp; {auditPeriod}
      </p>

      <h1 className="text-5xl sm:text-7xl font-extrabold leading-[1.05] tracking-tight mb-4">
        <span className="text-white">{hero.kicker.split("aren't")[0]}</span>
        <span className="text-slate-600">aren't</span>
        <br />
        <span className="text-slate-600">working.</span>
      </h1>

      <h2 className="text-4xl sm:text-6xl font-extrabold text-orange-500 leading-tight tracking-tight mb-10">
        {hero.headline}
      </h2>

      <p className="text-slate-400 text-lg sm:text-xl leading-relaxed max-w-2xl">
        {hero.body}
      </p>
    </section>
  )
}
