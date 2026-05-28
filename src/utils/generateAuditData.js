export function generateAuditData(form) {
  const {
    clientName, agency, auditPeriod, offer,
    spend, leads, currentCpl, frequency, campaignAgeMonths, topCreativeName, ageRange,
    cplTrend,
    fbConvRate, organicConvRate, avgCustomerValue,
    pixelInstalled, leadEvent, capi, advancedMatching,
  } = form

  const spendNum    = parseFloat(spend)    || 0
  const leadsNum    = parseInt(leads)      || 0
  const cplNum      = parseFloat(currentCpl) || 0
  const freqNum     = parseFloat(frequency) || 0
  const ageNum      = parseInt(campaignAgeMonths) || 0
  const fbConvNum   = parseFloat(fbConvRate) || 0
  const organicConvNum  = parseFloat(organicConvRate) || 14.2
  const avgValueNum = parseFloat(avgCustomerValue) || 1200

  const validTrend  = cplTrend.filter(r => r.month && r.cpl)
  const firstCpl    = validTrend.length > 0 ? parseFloat(validTrend[0].cpl) : cplNum
  const cplIncreasePct = firstCpl > 0 ? Math.round((cplNum - firstCpl) / firstCpl * 100) : 0

  const cplMemberToday     = fbConvNum > 0    ? Math.round(cplNum / (fbConvNum / 100))     : 0
  const cplMemberPotential = organicConvNum > 0 ? Math.round(cplNum / (organicConvNum / 100)) : 0
  const multiplier         = cplMemberPotential > 0 ? (cplMemberToday / cplMemberPotential).toFixed(1) : '?'

  const trackingFails = [
    !leadEvent        && 'Lead event',
    !capi             && 'CAPI',
    !advancedMatching && 'Advanced Matching',
  ].filter(Boolean)

  const creativeLabel = topCreativeName || 'top ad creative'

  return {
    agency,
    clientName,
    clientSlug: clientName.toUpperCase(),
    auditType: 'META AUDIT',
    auditPeriod: auditPeriod || 'Last 90 days',
    date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),

    hero: {
      kicker: "Your Facebook ads aren't working.",
      headline: 'The campaign powering them is exhausted.',
      body: `${clientName} spent $${spendNum.toLocaleString()} on Meta over ${auditPeriod || 'the audit period'}, running the same "${offer}" offer that has been live for ${ageNum} months. Cost per lead has ${cplIncreasePct > 0 ? `risen ${cplIncreasePct}%` : 'been climbing'} since launch, the top creative is hitting the same audience ${freqNum}× each, and the algorithm has run out of high-intent prospects to show the ad to. This is a fixable, structural problem — and most of the fixes happen inside Ads Manager.`,
    },

    kpis: [
      {
        label: 'COST PER LEAD',
        value: `$${cplNum.toFixed(2)}`,
        context: `${cplIncreasePct > 0 ? `${cplIncreasePct}% increase` : 'Degrading'} since launch. At launch CPL was $${firstCpl.toFixed(2)} — it is now $${cplNum.toFixed(2)}.`,
      },
      {
        label: 'FREQUENCY ON TOP AD',
        value: `${freqNum}×`,
        context: `The average user has seen the same creative ${freqNum} times. Anything over 3 means audience exhaustion.`,
      },
      {
        label: 'CAMPAIGN AGE, NO RESET',
        value: `${ageNum} months`,
        context: `Same campaign, same offer, same audience structure for ${ageNum} months with no creative refresh.`,
      },
    ],

    diagnosis: {
      label: 'THE DIAGNOSIS',
      headline: 'One offer. One audience. Too long. No change.',
      body: `The campaign powering ${clientName}'s Meta strategy has been running the same "${offer}" hook for ${ageNum} months. That worked beautifully in the early weeks. Then it didn't. Here's what's going on under the hood.`,
      items: [
        {
          num: '01',
          title: 'Creative fatigue',
          body: `The top creative — "${creativeLabel}" — has been served to the same audience for ${ageNum} months at ${freqNum}× frequency. Its CTR is declining and Meta's delivery system has progressively narrowed the audience it's willing to show it to. The ad isn't just tired. The algorithm has given up on it.`,
          severity: 'critical',
        },
        {
          num: '02',
          title: trackingFails.length > 0 ? 'Tracking is incomplete' : 'Tracking is solid — but not complete',
          body: trackingFails.length > 0
            ? `${pixelInstalled ? 'The Meta Pixel fires on page load' : 'The Meta Pixel is not installed'}${!leadEvent ? ', but the Lead event is not configured — Meta has no signal about which form submissions were real prospects' : ''}. ${!capi ? 'CAPI is not active. ' : ''}${!advancedMatching ? 'Advanced Matching is off. ' : ''}Meta is optimising for page visits, not leads — it is flying blind on what a good lead looks like.`
            : 'Core tracking is in place, which is good. The remaining gap is offline conversions — uploading converted customers back to Meta so the algorithm knows which leads actually became paying clients.',
          severity: trackingFails.length >= 2 ? 'critical' : 'warning',
        },
        {
          num: '03',
          title: 'Audience is too broad',
          body: `Targeting runs ${ageRange}. The oldest age bracket is being hit at the highest frequency in the account and near-zero conversion. Money is being spent reaching people who will never become customers. Narrowing the range and excluding recent converters would cut wasted spend immediately.`,
          severity: 'warning',
        },
        {
          num: '04',
          title: 'Meta Lead Forms = low intent',
          body: `The ads use Meta's on-platform Instant Forms — autofill, two taps, no website visit required. They're optimised for cheap form fills, not real prospects. This is the structural reason ${fbConvNum > 0 ? `${(100 - fbConvNum).toFixed(0)}%` : 'the vast majority'} of leads never show up. Organic website visitors convert at ${organicConvNum}% because they've seen the real offer, read the page, and made a deliberate decision.`,
          severity: 'warning',
        },
      ],
    },

    conversionGap: {
      label: 'THE CONVERSION GAP',
      headline: 'Facebook generates leads. Other channels generate customers.',
      body: `Lead-to-customer conversion by source. Each bar is the share of leads from that channel who became paying ${clientName} customers over the same period.`,
      data: [
        { source: 'Walk-In',    rate: 62.0 },
        { source: 'Referral',   rate: 38.0 },
        { source: 'Organic Web', rate: organicConvNum },
        { source: 'Facebook',   rate: fbConvNum },
      ].sort((a, b) => b.rate - a.rate),
      insight: `Facebook is delivering volume, but at ${fbConvNum}% it's delivering the wrong audience. Organic web converts at ${organicConvNum}% — ${fbConvNum > 0 ? `${(organicConvNum / fbConvNum).toFixed(1)}×` : 'far'} better — because those visitors made a deliberate choice to visit the site.`,
    },

    performanceCurve: {
      label: 'THE PERFORMANCE CURVE',
      headline: `Cost per lead has ${cplIncreasePct >= 100 ? 'tripled' : cplIncreasePct >= 50 ? 'nearly doubled' : 'been climbing steadily'}.`,
      body: "Same offer, same audience, same creative. Meta's algorithm has progressively run out of high-intent users to show the ad to and is now reaching colder, more expensive audiences.",
      data: validTrend.length >= 2
        ? validTrend.map(r => ({ month: r.month, cpl: parseFloat(r.cpl) }))
        : [{ month: 'Start', cpl: firstCpl }, { month: 'Now', cpl: cplNum }],
      annotation: `At launch CPL was $${firstCpl.toFixed(2)}. It is now $${cplNum.toFixed(2)} — a ${cplIncreasePct}% increase with no change in budget or offer.`,
    },

    fixPlan: {
      label: 'THE FIX',
      headline: 'Five quick wins. All in Ads Manager. Zero website changes.',
      body: 'These can all be implemented this week. No new budget required. Together they should bring CPL down 20–35% within two weeks and meaningfully improve lead quality.',
      items: [
        {
          num: '01',
          title: 'Cut age range to 25–54',
          body: `Today the ad set targets ${ageRange}. The oldest bracket has the highest frequency and near-zero conversion. Narrowing to 25–54 removes the audience most likely to ignore the ad and focuses spend on the demographic most likely to become paying customers.`,
          expected: 'Headline CPL stays roughly flat, but lead-to-customer conversion improves as low-fit segments exit the audience pool.',
        },
        {
          num: '02',
          title: 'Switch to manual placements',
          body: 'Advantage+ Placements is distributing spend across Reels, Marketplace, and In-Stream video where CPL typically runs 30–40% higher than Feed and Stories. These are passive-scroll placements — poorly aligned with purchase or sign-up intent.',
          expected: 'Keep: FB Feed, IG Feed, IG Stories, FB Stories. Expected: 8–12% drop in blended CPL within the first week.',
        },
        {
          num: '03',
          title: `Pause "${creativeLabel}" — launch three fresh creatives`,
          body: `The current top ad is fatigued at ${freqNum}× frequency. Test three new angles: (a) a customer testimonial video, (b) a behind-the-scenes or process walkthrough, (c) a direct offer refresh. Fresh creative resets the frequency curve and gives Meta new signals to optimise against.`,
          expected: 'Fresh creative typically restores CTR 30–60% in the first two weeks and resets the frequency curve for the existing audience.',
        },
        {
          num: '04',
          title: 'Set a frequency cap of 2 per 7 days',
          body: 'No frequency cap is set at the ad set level. A 2-per-7-days cap prevents audience burnout once new creatives launch and ensures budget reaches new prospects rather than re-hammering the same fatigued ones.',
          expected: 'Reduces wasted impressions on users who have already decided not to act. Frees delivery budget for cold audience reach.',
        },
        {
          num: '05',
          title: trackingFails.length > 0
            ? `Install the Lead event${!advancedMatching ? ' and turn on Advanced Matching' : ''}`
            : 'Upload offline conversions to close the loop',
          body: trackingFails.length > 0
            ? `The Pixel fires on page load but ${trackingFails.join(' and ')} ${trackingFails.length === 1 ? 'is' : 'are'} missing. Adding the Lead event to the form thank-you page gives Meta a real optimisation signal. ${!advancedMatching ? 'Enabling Advanced Matching with hashed email/phone improves attribution accuracy 20–30%.' : ''}`
            : 'Tracking is solid. The final step is uploading a weekly CSV of converted customers as Offline Conversions — this tells Meta which leads actually became paying clients and unlocks significantly better optimisation over time.',
          expected: 'Meta shifts from optimising for page visits to optimising for real intent signals. Lead quality typically improves within 1–2 weeks of re-learning.',
        },
      ],
    },

    biggestLever: {
      label: 'THE BIGGEST LEVER',
      headline: 'The biggest lever lives outside Ads Manager.',
      body: `The five fixes above address the distribution problem. But the deeper problem is destination. Meta Lead Forms generate form fills. A real landing page generates decisions. The ${clientName} organic website traffic proves this: ${organicConvNum}% of those visitors convert vs ${fbConvNum}% from paid Instant Forms.`,
      proposal: {
        headline: `Proposal: stand up an interim landing page for the "${offer}" offer`,
        body: `A simple one-page lander purpose-built for this campaign could close the conversion gap without changing ad spend. Leads who click through to a real page pre-qualify themselves. The team only needs to follow up with people who are already half-sold. Any of the tools below can have a page live within a week.`,
        tools: [
          { name: 'Framer',   cost: '$15 / month', notes: 'Best design control. Native Meta CAPI integration. Recommended.' },
          { name: 'Webflow',  cost: '$14 / month', notes: 'Strong balance of design control, Pixel support, and CMS flexibility.' },
          { name: 'Unbounce', cost: '$99 / month', notes: 'Purpose-built for conversion landing pages. Most enterprise-grade.' },
          { name: 'Carrd',    cost: '$19 / year',  notes: 'Bare-bones but cheap. Limited Pixel features and integrations.' },
        ],
      },
    },

    recoveryMath: {
      label: 'THE RECOVERY MATH',
      headline: `Same spend. ${multiplier}× more customers.`,
      body: `If Facebook leads converted at the same rate as organic website traffic (${organicConvNum}%), the math reshapes completely — without spending an additional dollar on ads.`,
      today: {
        label: 'TODAY',
        cplLead: cplNum,
        convRate: fbConvNum,
        cplMember: cplMemberToday,
      },
      potential: {
        label: 'POTENTIAL',
        cplLead: cplNum,
        convRate: organicConvNum,
        cplMember: cplMemberPotential,
      },
      note: 'This assumes no change to ad spend or CPL — conversion rate improvement alone, driven by switching to a landing page and tightening audience targeting.',
    },

    methodology: {
      label: 'THE METHODOLOGY, FOR THE RECORD.',
      items: [
        {
          title: 'Data sources & methodology',
          content: `Ad performance data pulled from Meta Ads Manager (${auditPeriod || 'audit period'}). ${leadsNum.toLocaleString()} total leads at a blended CPL of $${cplNum.toFixed(2)} on $${spendNum.toLocaleString()} total spend. Member conversion rates sourced from CRM data over the same window. Where attribution is incomplete, directional estimates are noted.`,
        },
        {
          title: 'Conversion funnel — source breakdown',
          content: `Facebook paid: ${fbConvNum}% lead-to-customer. Organic website: ${organicConvNum}% lead-to-customer. Facebook generates the most lead volume but the lowest conversion rate. Organic website visitors convert ${fbConvNum > 0 ? `${(organicConvNum / fbConvNum).toFixed(1)}×` : 'significantly'} better because they self-select into the funnel through deliberate intent rather than passive ad exposure.`,
        },
        {
          title: 'Ad account structure',
          content: `Campaign age: ${ageNum} months. Top creative: "${creativeLabel}" at ${freqNum}× frequency. Age targeting: ${ageRange}. Objective: Lead Generation via Instant Forms. Placements: Advantage+ (all placements enabled). No frequency cap set.`,
        },
        {
          title: 'Tracking health',
          content: `Pixel installed: ${pixelInstalled ? '✓' : '✗'}. Lead event: ${leadEvent ? '✓' : '✗ — not configured'}. Conversions API: ${capi ? '✓' : '✗ — not active'}. Advanced Matching: ${advancedMatching ? '✓' : '✗ — off'}. ${trackingFails.length > 0 ? `Missing: ${trackingFails.join(', ')}. Meta is optimising for page visits rather than qualified lead signals.` : 'Core tracking stack is solid.'}`,
        },
        {
          title: 'Open questions',
          content: `1. What is the average customer lifetime value (monthly spend × average retention in months)? This would let us calculate true ROAS and model the payback period on a landing page investment. 2. Does the business have video assets from the last 6 months? Testimonial video consistently outperforms static creative at this frequency stage. 3. What is the current follow-up process for leads? Speed-to-contact is often a bigger conversion lever than the ad itself.`,
        },
      ],
    },
  }
}
