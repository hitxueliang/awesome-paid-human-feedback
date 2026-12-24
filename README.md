# Awesome Paid Human Feedback (Non-Coders & Real-World Practitioners)

> **AI trained on 15 years of everyday people's work for `$0.00`. Yet right now, thousands of vertical AI & software companies spend `$68–$136` per user on Big Tech ads just to find ONE real nurse, teacher, accountant, designer, office manager, or household to test whether their product survives real life.**

A **curated, MIT-licensed, `$0`-fee directory** of legitimate B2B user-research, UX usability, and domain-expert AI feedback programs for **ordinary non-technical professionals** — with honest waitlist lengths, screener friction warnings, scam red flags, open `JSON`/`CSV` datasets, and a zero-dependency CLI.

- **Interactive 30-Second Calculator**: [**The AI Payback Calculator (`earnbutler.com/ai-payback`)**](https://earnbutler.com/ai-payback?utm_source=github&utm_medium=awesome_paid_human_feedback) — Compare what AI took (`$0`) vs. what B2B AI startups pay for your real-world field judgment, and export a shareable PNG balance sheet.
- **Machine-Readable Open Data**: [`data/platforms.json`](./data/platforms.json) · [`data/platforms.csv`](./data/platforms.csv) · [`data/occupation_moats.json`](./data/occupation_moats.json)

---

## Quick Start (Zero-Dependency CLI)

Filter verified `$0`-fee platforms by your profession and country right from your terminal:

```bash
# Find US healthcare-friendly programs
node cli.mjs --role healthcare --country US

# Find low-waitlist European programs
node cli.mjs --country EU --waitlist low

# Output JSON for your own scripts
node cli.mjs --role educator --json
```

Supported `--role` values: `office`, `educator`, `healthcare`, `finance`, `creator`, `household`.

---

## Verified `$0`-Fee Platforms Directory (20 Curated Programs)

Every platform below charges **`$0` to join**. We explicitly note **waitlist delays** and **screener friction** so you know what to expect before signing up.

| Platform | Category | Typical Pay | Regions | Waitlist | Payout | Honest Reality Check |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [**Respondent.io**](https://www.respondent.io) | B2B & Domain Research | `$40–$200` / 30–60 min | US, UK, CA, EU, AU, Global | Low | PayPal | Highest B2B payouts; 3-screener/day limit & 5% payout fee. |
| [**User Interviews**](https://www.userinterviews.com) | B2B & Consumer Research | `$40–$150` / 30–60 min | US, UK, CA, AU, EU | Low | Gift Cards / Tremendous | High volume across workplace software & everyday topics. |
| [**Wynter**](https://wynter.com) | B2B SaaS Messaging | `$15–$50` / 10–15 min | US, UK, CA, EU, AU | Medium | Tremendous / PayPal | Async written feedback; requires verified LinkedIn role. |
| [**Dscout**](https://dscout.com) | Mobile Diary Studies | `$25–$150` / mission | US, UK, CA, AU | Low | PayPal | Multi-day mobile missions; requires short selfie applications. |
| [**UserTesting**](https://www.usertesting.com) | Think-Aloud UX Testing | `$10` / 15–20 min (`$30–$60` live) | US, UK, CA, EU, AU, Global | Low | PayPal (14d) | High screener rejection rate; requires keeping tab open. |
| [**Prolific**](https://www.prolific.com) | Academic & AI Evals | `$8–$18`/hr (£6/hr floor) | US, UK, CA, EU, AU, OECD | **High (3–9+ mo)** | PayPal | Gold-standard ethical pay floor, but long signup waitlist. |
| [**CloudResearch Connect**](https://www.cloudresearch.com/products/connect-for-participants/) | Academic Research | `$7.50–$15`/hr | US, UK, CA, AU | Medium | PayPal / Bank / Amazon | Strong US alternative to Prolific with transparent ratings. |
| [**TestingTime**](https://www.testingtime.com) | Live UX Interviews | `€25–€60` / 30–60 min | EU, UK, CH, DE, FR | Low | PayPal / SEPA | Best study density for Germany, Switzerland, UK & EU. |
| [**Great Question**](https://greatquestion.co) | SaaS UX Panels | `$25–$100` / session | US, UK, CA, EU, AU | Low | Tremendous / Visa | Direct 1-on-1 prototype interviews with product teams. |
| [**PingPong**](https://hellopingpong.com) | Remote UX Interviews | `€15–€30+` / 30–60 min | US, UK, EU, CA, Global | Low | PayPal / Wise | Clean European UX platform with Wise international payouts. |
| [**Userlytics**](https://www.userlytics.com) | Unmoderated & Live UX | `$5–$20` (`$30–$90` live) | US, UK, CA, EU, Global | Low | PayPal | Desktop & mobile app usability sessions worldwide. |
| [**Trymata**](https://www.trymata.com) | Think-Aloud UX Testing | `$5–$10` / 15–20 min | US, UK, CA, EU, Global | Low | PayPal | Strict audio/video grading; follow prompts closely. |
| [**PlaybookUX**](https://www.playbookux.com) | UX Research | `$10` unmod · `$30–$60` live | US, UK, CA, AU, EU | Low | PayPal / Gift Cards | Short unpaid mic-check sample required first. |
| [**Askable**](https://www.askable.com) | AU / UK / US Research | `$20–$100` AUD/USD | AU, NZ, UK, US | Low | Bank / PayPal | Top volume for Australia, New Zealand & UK participants. |
| [**Lyssna**](https://www.lyssna.com) | 2–5 Min Design Tests | `$1–$5` / short test | US, UK, CA, EU, AU, Global | Low | PayPal (`$10` min) | Ultra-short first-click preference tests; minimal friction. |
| [**GLG**](https://glginsights.com) | Senior Expert Network | `$100–$400`/hr | Global | Medium | Wire / Direct Deposit | Strictly for senior specialists; never share confidential employer info. |
| [**AlphaSights**](https://www.alphasights.com) | Senior Expert Network | `$100–$350`/hr | Global | Medium | Wire / Direct Deposit | High hourly rates for verified domain leaders & operators. |
| [**Guidepoint**](https://www.guidepoint.com) | Healthcare & Industry | `$100–$300`/hr | US, UK, CA, EU, AU | Medium | Direct Deposit / PayPal | Strong demand for nurses, pharmacists & clinical staff. |
| [**Rally UXR**](https://www.rallyuxr.com) | Product Team Panels | `$25–$100` / session | US, UK, CA, EU, AU | Low | Tremendous | Used by SaaS teams to pay their own users for feedback. |
| [**EarnButler**](https://earnbutler.com/?utm_source=github&utm_medium=awesome_paid_human_feedback) | Field-Matched AI Trials | `$10–$75` / 15-min trial + Pro perks | US, UK, CA, EU, AU, Global | Low (Batch 2) | B2B-funded rewards | *Maintainer's project*: free Personal AI Agent matching your real job via email (`$0` fees forever). |

---

## Why Vertical AI Startups Pay Real Non-Coders (12 Real-World AI Failure Modes)

Generic LLMs were trained on scraped internet text, not real Tuesday-morning workflows. See [`data/occupation_moats.json`](./data/occupation_moats.json) for all 12 professions, or test yours interactively at [**earnbutler.com/ai-payback**](https://earnbutler.com/ai-payback?utm_source=github&utm_medium=awesome_paid_human_feedback):

- **Healthcare (`Registered Nurses`, `Pharmacists`)**: EHR shift-handoff exceptions, insurance prior-auth denial wording, and clinical alert fatigue.
- **Education (`K-12 Teachers`, `Professors`)**: IEP/504 accommodations, district grading rubrics, and plagiarism false positives.
- **Finance & Legal (`Accountants`, `Paralegals`)**: Multi-state sales-tax nexus, messy QuickBooks reconciliations, and zero-tolerance citation verification.
- **Office, Ops & SMB (`Ops Managers`, `Support Leads`, `Logistics`, `SMB Owners`)**: Cross-tool approval chains, customs delay rerouting, and high-emotion customer de-escalation.
- **Everyday Households**: Real grocery/utility budget tradeoffs, consumer app dark patterns, and home-device usability.

---

## Scam Red Flags Checklist (Protect Yourself)

The AI boom has triggered a wave of fake "AI training" and "app optimization" job scams. **Walk away immediately if you see any of these:**

1. **WhatsApp / Telegram cold texts** offering `$200–$500/day` for "liking apps" or "optimizing AI tasks" (classic task-scam fraud).
2. **Any upfront fee, crypto deposit, or "account unlock" payment** — legitimate B2B research platforms **NEVER** charge participants (`$0` forever).
3. **Requests for bank logins, SSN/national ID over chat, or installing unsigned `.exe`/`.dmg` binaries** outside official app stores.
4. **"Guaranteed daily income" promises** — legitimate research and usability trials are project-based and depend on real B2B study availability.

---

## Contributing & License

Found a verified `$0`-fee platform we missed, or want to report a paywall/scam change? See [`CONTRIBUTING.md`](./CONTRIBUTING.md) and open a PR!

Released under the [MIT License](./LICENSE).
