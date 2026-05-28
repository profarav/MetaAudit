export default function Navbar({ data }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <span className="font-bold text-white text-base tracking-tight">{data.agency}</span>
        <span className="text-slate-500 text-xs sm:text-sm">
          {data.auditType}
          <span className="text-orange-500 font-bold mx-1.5">·</span>
          <span className="text-slate-300 font-semibold">{data.clientSlug}</span>
          <span className="text-slate-600 mx-1.5">·</span>
          {data.date}
        </span>
      </div>
    </nav>
  )
}
