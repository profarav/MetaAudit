import { useState } from 'react'
import { ChevronRight, ChevronLeft, Plus, Trash2 } from 'lucide-react'

// ── Shared primitives ────────────────────────────────────────────────────────

const inputCls =
  'w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/20 text-sm transition'

function Field({ label, hint, required, children }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-200 mb-1">
        {label}
        {required && <span className="text-orange-500 text-xs">*</span>}
      </label>
      {hint && <p className="text-xs text-slate-600 mb-2 leading-relaxed">{hint}</p>}
      {children}
    </div>
  )
}

function Toggle({ label, hint, checked, onChange }) {
  return (
    <div
      className="flex items-center justify-between py-4 border-b border-white/5 cursor-pointer"
      onClick={() => onChange(!checked)}
    >
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        {hint && <p className="text-xs text-slate-600 mt-0.5">{hint}</p>}
      </div>
      <div className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ml-4 ${checked ? 'bg-orange-500' : 'bg-slate-700'}`}>
        <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </div>
    </div>
  )
}

// ── Step components ──────────────────────────────────────────────────────────

function Step1({ form, set }) {
  return (
    <div className="space-y-5">
      <Field label="Client name" required hint="The business you're auditing.">
        <input className={inputCls} placeholder="e.g. Sunshine Fitness" value={form.clientName} onChange={e => set('clientName', e.target.value)} />
      </Field>
      <Field label="Your agency name" required>
        <input className={inputCls} value={form.agency} onChange={e => set('agency', e.target.value)} />
      </Field>
      <Field label="Audit period" hint="Describe the date range you're covering.">
        <input className={inputCls} placeholder="e.g. Jan–May 2026, or Last 90 days" value={form.auditPeriod} onChange={e => set('auditPeriod', e.target.value)} />
      </Field>
      <Field label="What is their offer?" hint="What does someone get when they click the ad? Be specific.">
        <input className={inputCls} placeholder='e.g. "Free 7-Day Trial" or "$0 Join Fee"' value={form.offer} onChange={e => set('offer', e.target.value)} />
      </Field>
    </div>
  )
}

function Step2({ form, set }) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Total ad spend ($)" required hint="Total $ spent in the period.">
          <input className={inputCls} type="number" placeholder="12450" value={form.spend} onChange={e => set('spend', e.target.value)} />
        </Field>
        <Field label="Total leads" required hint="Total form submits reported by Meta.">
          <input className={inputCls} type="number" placeholder="1273" value={form.leads} onChange={e => set('leads', e.target.value)} />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Current CPL ($)" required hint="Cost per lead right now.">
          <input className={inputCls} type="number" step="0.01" placeholder="9.78" value={form.currentCpl} onChange={e => set('currentCpl', e.target.value)} />
        </Field>
        <Field label="Frequency on top ad" required hint="Find this in the Ads Manager columns. Usually 3–6.">
          <input className={inputCls} type="number" step="0.1" placeholder="4.2" value={form.frequency} onChange={e => set('frequency', e.target.value)} />
        </Field>
      </div>
      <Field label="How many months has this campaign been running?" required>
        <input className={inputCls} type="number" placeholder="14" value={form.campaignAgeMonths} onChange={e => set('campaignAgeMonths', e.target.value)} />
      </Field>
      <Field label="Name of the top / hero ad creative" hint="The ad spending the most. Find it in the Ads tab in Ads Manager.">
        <input className={inputCls} placeholder='e.g. "Studio Tour – Free Trial"' value={form.topCreativeName} onChange={e => set('topCreativeName', e.target.value)} />
      </Field>
      <Field label="Age range targeted" hint="Check the Ad Set → Audience section in Ads Manager.">
        <input className={inputCls} placeholder="e.g. 18–65+" value={form.ageRange} onChange={e => set('ageRange', e.target.value)} />
      </Field>
    </div>
  )
}

function Step3({ form, setTrend, addTrendRow, removeTrendRow }) {
  return (
    <div className="space-y-4">
      <p className="text-slate-400 text-sm leading-relaxed">
        Enter CPL by month, <strong className="text-white">oldest first</strong>. At minimum, add when the campaign started and the current month. This builds the trend chart.
      </p>
      <p className="text-xs text-slate-600">
        Find monthly CPL in Ads Manager: Campaigns tab → set date range to each month → check Cost per Result column.
      </p>

      <div className="space-y-2">
        {form.cplTrend.map((row, i) => (
          <div key={i} className="flex gap-3 items-center">
            <input
              className={`${inputCls} flex-1`}
              placeholder={i === 0 ? 'e.g. Mar 2025' : i === form.cplTrend.length - 1 ? 'e.g. May 2026' : `Month ${i + 1}`}
              value={row.month}
              onChange={e => setTrend(i, 'month', e.target.value)}
            />
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
              <input
                className={`${inputCls} pl-7 w-28`}
                type="number"
                step="0.01"
                placeholder="9.78"
                value={row.cpl}
                onChange={e => setTrend(i, 'cpl', e.target.value)}
              />
            </div>
            {form.cplTrend.length > 2 && (
              <button onClick={() => removeTrendRow(i)} className="text-slate-600 hover:text-red-400 transition-colors shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      {form.cplTrend.length < 13 && (
        <button
          onClick={addTrendRow}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-orange-400 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add another month
        </button>
      )}
    </div>
  )
}

function Step4({ form, set }) {
  return (
    <div className="space-y-5">
      <Field
        label="% of Facebook leads that became paying customers"
        required
        hint="e.g. if you got 100 leads and 3 signed up, enter 3. Find this in your CRM or front desk records."
      >
        <div className="relative">
          <input className={`${inputCls} pr-8`} type="number" step="0.1" placeholder="3" value={form.fbConvRate} onChange={e => set('fbConvRate', e.target.value)} />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">%</span>
        </div>
      </Field>

      <Field
        label="% of organic website leads that became paying customers"
        hint="If you don't know exactly, a rough estimate is fine. Leave blank to use the industry benchmark of 14%."
      >
        <div className="relative">
          <input className={`${inputCls} pr-8`} type="number" step="0.1" placeholder="14.2" value={form.organicConvRate} onChange={e => set('organicConvRate', e.target.value)} />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">%</span>
        </div>
      </Field>

      <Field
        label="Average customer annual value ($)"
        hint="Monthly membership price × average how many months they stay. Used to calculate the revenue impact of fixing conversion. Leave blank if unknown."
      >
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">$</span>
          <input className={`${inputCls} pl-7`} type="number" placeholder="1200" value={form.avgCustomerValue} onChange={e => set('avgCustomerValue', e.target.value)} />
        </div>
      </Field>
    </div>
  )
}

function Step5({ form, set }) {
  return (
    <div>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        Check each of these in Meta Events Manager (business.facebook.com → Events Manager → your Pixel).
      </p>
      <div>
        <Toggle
          label="Meta Pixel installed"
          hint="Go to Events Manager. Does your pixel show activity?"
          checked={form.pixelInstalled}
          onChange={v => set('pixelInstalled', v)}
        />
        <Toggle
          label="Lead event firing"
          hint='In Events Manager, do you see a "Lead" event with recent activity?'
          checked={form.leadEvent}
          onChange={v => set('leadEvent', v)}
        />
        <Toggle
          label="Conversions API (CAPI) active"
          hint='In Events Manager → Settings, is "Conversions API" enabled?'
          checked={form.capi}
          onChange={v => set('capi', v)}
        />
        <Toggle
          label="Advanced Matching turned on"
          hint='In Events Manager → Settings → Advanced Matching — is it on?'
          checked={form.advancedMatching}
          onChange={v => set('advancedMatching', v)}
        />
      </div>
    </div>
  )
}

// ── Main form component ──────────────────────────────────────────────────────

const STEPS = [
  { num: 1, label: 'The Client'   },
  { num: 2, label: 'Ads Manager' },
  { num: 3, label: 'CPL Trend'   },
  { num: 4, label: 'Conversion'  },
  { num: 5, label: 'Tracking'    },
]

const defaultForm = {
  clientName: '',
  agency: 'Klimt & Design',
  auditPeriod: '',
  offer: '',
  spend: '',
  leads: '',
  currentCpl: '',
  frequency: '',
  campaignAgeMonths: '',
  topCreativeName: '',
  ageRange: '18–65+',
  cplTrend: [
    { month: '', cpl: '' },
    { month: '', cpl: '' },
  ],
  fbConvRate: '',
  organicConvRate: '',
  avgCustomerValue: '',
  pixelInstalled: true,
  leadEvent: false,
  capi: false,
  advancedMatching: false,
}

export default function AuditForm({ onGenerate }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(defaultForm)

  const set = (key, value) => setForm(f => ({ ...f, [key]: value }))

  const addTrendRow    = ()       => setForm(f => ({ ...f, cplTrend: [...f.cplTrend, { month: '', cpl: '' }] }))
  const removeTrendRow = (i)      => setForm(f => ({ ...f, cplTrend: f.cplTrend.filter((_, idx) => idx !== i) }))
  const setTrend       = (i, k, v) => setForm(f => ({ ...f, cplTrend: f.cplTrend.map((r, idx) => idx === i ? { ...r, [k]: v } : r) }))

  const canProceed = () => {
    if (step === 1) return form.clientName.trim() && form.agency.trim()
    if (step === 2) return form.spend && form.leads && form.currentCpl && form.frequency && form.campaignAgeMonths
    if (step === 3) return form.cplTrend.filter(r => r.month && r.cpl).length >= 2
    if (step === 4) return form.fbConvRate
    return true
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">

        {/* Header */}
        <div className="mb-10">
          <p className="text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-3">
            {form.agency || 'Your Agency'} · Audit Builder
          </p>
          <h1 className="text-3xl font-extrabold text-white mb-2">Build a client audit</h1>
          <p className="text-slate-500 text-sm">Fill in what you know. We'll generate the full report.</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-1.5 mb-10">
          {STEPS.map((s) => (
            <div key={s.num} className="flex items-center gap-1.5">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === s.num  ? 'bg-orange-500 text-white scale-110' :
                step > s.num   ? 'bg-orange-500/20 text-orange-500' :
                                  'bg-slate-800 text-slate-600'
              }`}>
                {s.num}
              </div>
              {s.num < STEPS.length && (
                <div className={`h-px w-6 sm:w-10 transition-colors ${step > s.num ? 'bg-orange-500/40' : 'bg-slate-800'}`} />
              )}
            </div>
          ))}
          <span className="ml-2 text-slate-500 text-sm font-medium">{STEPS[step - 1].label}</span>
        </div>

        {/* Step content */}
        <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 sm:p-8 mb-6">
          {step === 1 && <Step1 form={form} set={set} />}
          {step === 2 && <Step2 form={form} set={set} />}
          {step === 3 && <Step3 form={form} setTrend={setTrend} addTrendRow={addTrendRow} removeTrendRow={removeTrendRow} />}
          {step === 4 && <Step4 form={form} set={set} />}
          {step === 5 && <Step5 form={form} set={set} />}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          {step > 1 ? (
            <button
              onClick={() => setStep(s => s - 1)}
              className="flex items-center gap-2 text-slate-500 hover:text-white text-sm font-medium transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}

          {step < 5 ? (
            <button
              onClick={() => canProceed() && setStep(s => s + 1)}
              className={`flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-lg transition-all ${
                canProceed()
                  ? 'bg-orange-500 hover:bg-orange-600 text-white'
                  : 'bg-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onGenerate(form)}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-8 py-3 rounded-lg transition-colors"
            >
              Generate Audit <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  )
}
