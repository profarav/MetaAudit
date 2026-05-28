import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function Methodology({ data }) {
  const { methodology } = data
  const [open, setOpen] = useState(null)

  return (
    <section className="border-t border-white/5 py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-14">
        {methodology.label}
      </p>

      <div className="space-y-2">
        {methodology.items.map((item, i) => (
          <div key={i} className="bg-slate-800/60 border border-white/5 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-5 text-left group"
            >
              <span className="text-white font-medium group-hover:text-orange-400 transition-colors">
                {item.title}
              </span>
              <Plus
                className={`w-5 h-5 text-slate-500 group-hover:text-orange-500 transition-all shrink-0 ml-4 ${open === i ? 'rotate-45 text-orange-500' : ''}`}
              />
            </button>
            {open === i && (
              <div className="px-6 pb-6 border-t border-white/5 pt-4">
                <p className="text-slate-400 text-sm leading-relaxed">{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
