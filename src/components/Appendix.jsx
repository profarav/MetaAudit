function StatusBadge({ status }) {
  const styles =
    status === 'Retire'  ? 'bg-red-100 text-red-700' :
    status === 'Refresh' ? 'bg-amber-100 text-amber-700' :
                           'bg-green-100 text-green-700'
  return (
    <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full ${styles}`}>
      {status}
    </span>
  )
}

function cplColor(cpl)       { return cpl > 10 ? 'text-red-500' : cpl > 7.5 ? 'text-amber-500' : 'text-green-600' }
function freqColor(freq)     { return freq > 5 ? 'text-red-500' : freq > 3.5 ? 'text-amber-500' : 'text-green-600' }

export default function Appendix({ data }) {
  const { appendix } = data
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Appendix — Raw Data</h2>
        <div className="w-10 h-0.5 bg-orange-500 rounded-full" />
      </div>

      <div className="space-y-6">
        {/* Campaign Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Campaign Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left px-6 py-3 text-slate-500 font-medium whitespace-nowrap">Campaign</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Spend</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Leads</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">CPL</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Frequency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appendix.campaigns.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3 text-slate-700">{row.name}</td>
                    <td className="px-4 py-3 text-right text-slate-600">${row.spend.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{row.leads}</td>
                    <td className={`px-4 py-3 text-right font-semibold ${cplColor(row.cpl)}`}>
                      ${row.cpl.toFixed(2)}
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold ${freqColor(row.frequency)}`}>
                      {row.frequency}×
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audience Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Audience Breakdown</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left px-6 py-3 text-slate-500 font-medium whitespace-nowrap">Audience Type</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Est. Size</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Frequency</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">CPL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appendix.audiences.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3 text-slate-700">{row.type}</td>
                    <td className="px-4 py-3 text-right text-slate-500">{row.size}</td>
                    <td className={`px-4 py-3 text-right font-semibold ${freqColor(row.frequency)}`}>
                      {row.frequency}×
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold ${cplColor(row.cpl)}`}>
                      ${row.cpl.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Creative Notes */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Creative Notes</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left px-6 py-3 text-slate-500 font-medium whitespace-nowrap">Creative</th>
                  <th className="text-left px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Format</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Age</th>
                  <th className="text-right px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Frequency</th>
                  <th className="text-center px-4 py-3 text-slate-500 font-medium whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appendix.creatives.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3 text-slate-700">{row.name}</td>
                    <td className="px-4 py-3 text-slate-500">{row.format}</td>
                    <td className={`px-4 py-3 text-right font-medium ${row.ageMonths >= 12 ? 'text-red-500' : row.ageMonths >= 6 ? 'text-amber-500' : 'text-slate-600'}`}>
                      {row.ageMonths} mo
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold ${freqColor(row.frequency)}`}>
                      {row.frequency}×
                    </td>
                    <td className="px-4 py-3 text-center">
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
