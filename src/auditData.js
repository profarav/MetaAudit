export const auditData = {
  // ── Identity ──────────────────────────────────────────────────────────────
  agency: "Klimt & Design",
  clientName: "Example Fitness Studio",
  clientSlug: "EXAMPLE FITNESS",
  auditType: "META AUDIT",
  auditPeriod: "Jan 1 – May 27, 2026",
  date: "May 2026",

  // ── Hero ──────────────────────────────────────────────────────────────────
  hero: {
    kicker: "Your Facebook ads aren't working.",
    headline: "The campaign powering them is exhausted.",
    body: "Example Fitness spent $12,450 on Meta over the last five months, running the same offer that has been live since March 2025. Cost per lead has tripled, the workhorse creative has hit users an average of 4× each, and the algorithm has run out of high-intent prospects to show the ad to. This is a fixable, structural problem — and most of the fixes happen inside Ads Manager.",
  },

  // ── 3 KPI callouts ────────────────────────────────────────────────────────
  kpis: [
    {
      label: "COST PER LEAD",
      value: "$9.78",
      context: "3× the January 2025 performance of $3.20. Steady degradation across all of 2025.",
    },
    {
      label: "FREQUENCY ON TOP AD",
      value: "4.2×",
      context: "The average user has seen the same creative 4+ times. Anything over 3 means audience exhaustion.",
    },
    {
      label: "CAMPAIGN AGE, NO RESET",
      value: "14 months",
      context: "Same campaign, same offer, same audience structure since March 21, 2025.",
    },
  ],

  // ── Diagnosis ─────────────────────────────────────────────────────────────
  diagnosis: {
    label: "THE DIAGNOSIS",
    headline: "One offer. One audience. Fourteen months. No change.",
    body: "The campaign powering the studio's Meta strategy was created March 21, 2025. The same 'Free 7-Day Trial' offer has been running ever since — same hook, same form, same broad targeting. That worked beautifully for the first few months. Then it didn't. Here's what's going on under the hood.",
    items: [
      {
        num: "01",
        title: "Creative fatigue",
        body: "The top creative — 'Studio Tour – Free Trial' — has been served to the same audience for 14 months. Its frequency is now 4.2×, its CTR has dropped 61% since launch, and Meta's delivery system has progressively narrowed the audience it's willing to show it to. The ad isn't just tired. The algorithm has given up on it.",
        severity: "critical",
      },
      {
        num: "02",
        title: "Tracking is invisible",
        body: "The Meta Pixel fires on page load but the Lead event is not configured. Meta has no signal about which form submissions were real prospects — it's optimising for page visits, not leads. CAPI is not active, Advanced Matching is off, and no offline conversion data has ever been uploaded. Meta is flying blind on what a good lead looks like.",
        severity: "critical",
      },
      {
        num: "03",
        title: "Audience is too broad",
        body: "Targeting runs 18–65+. The 55–65+ segment is being hit at frequency 3.4–3.8 (the highest in the account) and almost none convert. Money is being spent reaching people who will never join. Narrowing to 25–54 and excluding recent converters would cut wasted spend immediately.",
        severity: "warning",
      },
      {
        num: "04",
        title: "Meta Lead Forms = low intent",
        body: "The ads use Meta's on-platform Instant Forms — autofill, two taps, no website visit required. They're optimised for cheap form fills, not real prospects. This is the structural reason 97% of leads never show up at the studio. Organic website visitors convert at 14.2% because they've seen the real offer, read the page, and made a decision.",
        severity: "warning",
      },
    ],
  },

  // ── Conversion Gap ────────────────────────────────────────────────────────
  conversionGap: {
    label: "THE CONVERSION GAP",
    headline: "Facebook generates leads. Other channels generate members.",
    body: "Directional view pulled from the studio's CRM for the same 5-month window. Each bar is the share of leads from that source who became paying members. The relative pattern is consistent month over month.",
    data: [
      { source: "Walk-In",     rate: 68.0 },
      { source: "Referral",    rate: 41.0 },
      { source: "Organic Web", rate: 14.2 },
      { source: "Google Ads",  rate: 8.1  },
      { source: "Facebook",    rate: 3.0  },
    ],
    insight: "Facebook is delivering volume, but it's delivering the wrong audience — the structural reason sits in how the campaign is configured today, which the plan below addresses directly.",
  },

  // ── Performance Curve ─────────────────────────────────────────────────────
  performanceCurve: {
    label: "THE PERFORMANCE CURVE",
    headline: "Cost per lead has tripled in the last year.",
    body: "Same offer, same audience, same creative concept. Meta's algorithm has progressively run out of high-intent users to show the ad to and is now reaching colder, more expensive audiences.",
    data: [
      { month: "Mar '25", cpl: 3.20 },
      { month: "Apr '25", cpl: 3.80 },
      { month: "May '25", cpl: 4.10 },
      { month: "Jun '25", cpl: 5.40 },
      { month: "Jul '25", cpl: 6.30 },
      { month: "Aug '25", cpl: 6.80 },
      { month: "Sep '25", cpl: 7.20 },
      { month: "Oct '25", cpl: 8.90 },
      { month: "Nov '25", cpl: 8.40 },
      { month: "Dec '25", cpl: 7.60 },
      { month: "Jan '26", cpl: 8.90 },
      { month: "Feb '26", cpl: 9.30 },
      { month: "Mar '26", cpl: 9.78 },
    ],
    annotation: "Peak performance in March 2025 was $3.20 per lead. It's now $9.78 — a 205% increase with no change in budget or offer.",
  },

  // ── Fix Plan ──────────────────────────────────────────────────────────────
  fixPlan: {
    label: "THE FIX",
    headline: "Five quick wins. All in Ads Manager. Zero website changes.",
    body: "These can all be implemented this week. No new budget required. Together they should bring CPL down 20–35% within two weeks and meaningfully improve lead quality.",
    items: [
      {
        num: "01",
        title: "Cut age range to 25–54",
        body: "Today the ad set targets 18–65+. The 55–65+ segment has the highest frequency in the account (3.4–3.8) and near-zero conversion to paid membership. The 18–24 segment generates cheap leads but very short-tenure members based on the studio's own retention data.",
        expected: "Headline CPL stays roughly flat, but lead-to-member conversion improves materially as low-fit segments are removed from the audience pool.",
      },
      {
        num: "02",
        title: "Switch to manual placements",
        body: "Advantage+ Placements is sending ~25% of spend to Facebook Reels, Marketplace, and In-Stream Reels where CPL runs $10–13 vs $7–8 on Feed and Stories. Reels is a passive-scroll placement — poorly aligned with gym-lead intent.",
        expected: "Keep: FB Feed, IG Feed, IG Stories, FB Stories, FB Notifications. Expected: 8–12% drop in blended CPL within the first week.",
      },
      {
        num: "03",
        title: 'Pause "Studio Tour – Free Trial" — launch three fresh creatives',
        body: "The current top ad is fatigued (freq 4.2). Test three new angles: (a) member testimonial with a 30-second transformation story, (b) behind-the-scenes class reel, (c) a direct offer refresh — the highest-performing creative concept of the last 90 days ran at $6.20 CPL when it was new.",
        expected: "Fresh creative typically restores CTR 30–60% in the first two weeks of launch and resets the frequency curve for the audience.",
      },
      {
        num: "04",
        title: "Set a frequency cap of 2 per 7 days",
        body: "No frequency cap is currently set at the ad set level. Adding a 2-per-7-days cap prevents audience burnout once new creatives launch and ensures budget is spent reaching new prospects rather than re-hammering the same fatigued ones.",
        expected: "Reduces wasted impressions on users who've already decided not to act. Frees delivery budget for cold audience reach.",
      },
      {
        num: "05",
        title: "Install the Lead event and turn on Advanced Matching",
        body: "The Pixel fires on page load but the Lead event is missing. Adding it to the form thank-you page gives Meta a real optimisation signal. Enabling Advanced Matching with hashed email/phone improves attribution accuracy by 20–30% and unlocks CAPI setup in the next phase.",
        expected: "Meta shifts optimisation from 'people who visit pages' to 'people who submit real intent signals.' Lead quality typically improves within 1–2 weeks as Meta re-learns.",
      },
    ],
  },

  // ── Biggest Lever ─────────────────────────────────────────────────────────
  biggestLever: {
    label: "THE BIGGEST LEVER",
    headline: "The biggest lever lives outside Ads Manager.",
    body: "The five fixes above address the distribution problem. But the deeper problem is destination. Meta Lead Forms generate form fills. A real landing page generates decisions. When someone reads the studio's full offer — sees the schedule, the coaches, the transformation stories, the price — and then submits their details, they show up. The studio's organic website traffic proves this: 14.2% of those leads convert to members.",
    proposal: {
      headline: "Proposal: stand up an interim landing page",
      body: "A simple one-page lander purpose-built for the Facebook campaign offer could close the conversion gap without changing ad spend. Leads who click through to a real page pre-qualify themselves. The studio only needs to call people who are already half-sold. Any of the tools below can have a page live within a week.",
      tools: [
        { name: "Framer",   cost: "$15 / month", notes: "Best design control. Native Meta CAPI integration. Recommended." },
        { name: "Webflow",  cost: "$14 / month", notes: "Strong balance of design control, Pixel support, and CMS flexibility." },
        { name: "Unbounce", cost: "$99 / month", notes: "Purpose-built for conversion landing pages. Most enterprise-grade option." },
        { name: "Carrd",    cost: "$19 / year",  notes: "Bare-bones but cheap. Limited Pixel features and integrations." },
      ],
    },
  },

  // ── Recovery Math ─────────────────────────────────────────────────────────
  recoveryMath: {
    label: "THE RECOVERY MATH",
    headline: "Same spend. 4.7× more members.",
    body: "If Facebook leads converted at the same rate as the studio's organic website traffic (14.2%), the math reshapes completely — without spending an additional dollar on ads.",
    today: {
      label: "TODAY",
      cplLead: 9.78,
      convRate: 3,
      // cplMember = $9.78 / 0.03 = $326
      cplMember: 326,
    },
    potential: {
      label: "POTENTIAL",
      cplLead: 9.78,
      convRate: 14.2,
      // cplMember = $9.78 / 0.142 = $68.87 ≈ $69
      cplMember: 69,
    },
    note: "This assumes no change to ad spend or CPL — conversion rate improvement alone, driven by switching to a landing page and tightening audience targeting.",
  },

  // ── Methodology ───────────────────────────────────────────────────────────
  methodology: {
    label: "THE METHODOLOGY, FOR THE RECORD.",
    items: [
      {
        title: "Data sources & methodology",
        content: "Ad performance data pulled directly from Meta Ads Manager (5-month window, Jan 1 – May 27, 2026). Conversion data pulled from the studio's CRM. All CPL figures are cost-per-lead-form-submit as reported by Meta. Member conversion rates are calculated from CRM source attribution over the same window. Where CRM attribution is incomplete, directional estimates are noted.",
      },
      {
        title: "Conversion funnel — full source breakdown",
        content: "Walk-in: 68% → member. Referral: 41% → member. Organic website: 14.2% → member. Google Ads: 8.1% → member. Facebook paid: 3.0% → member. Facebook volume accounts for 59% of total leads but only 18% of new members. Organic website accounts for 19% of leads and 37% of new members.",
      },
      {
        title: "Ad-level performance (90 days)",
        content: "Top ad: 'Studio Tour – Free Trial' — $6,240 spend, 638 leads, $9.78 CPL, 4.2× frequency, 0.89% CTR (down from 2.3% at launch). Second ad: 'Offer Static – Join Free' — $3,100 spend, 312 leads, $9.94 CPL, 3.8× frequency. Third ad: 'Testimonial – Sarah M.' — $1,820 spend, 294 leads, $6.19 CPL, 2.1× frequency (best performer in account).",
      },
      {
        title: "Tracking health — what's missing",
        content: "Pixel installed and firing on page load ✓. Lead event: not configured ✗. Conversions API: not active ✗. Advanced Matching: off ✗. Offline conversions: never uploaded ✗. CRM attribution: active via UTM parameters ✓. The absence of the Lead event means Meta has zero signal about form submission quality and is optimising purely for landing page traffic.",
      },
      {
        title: "Open questions for the studio",
        content: "1. What is the average membership value (monthly rate × average tenure in months)? This would let us calculate true ROAS and model payback period on the landing page investment. 2. Does the studio have video assets from the last 6 months? Testimonial video consistently outperforms static at this frequency stage. 3. Is CRM source attribution capturing consistently? Some months show gaps that may be undercounting Facebook's actual member contribution.",
      },
    ],
  },
}
