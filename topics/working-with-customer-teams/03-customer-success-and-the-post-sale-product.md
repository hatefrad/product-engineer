# Customer Success and the Post-Sale Product

> A signed contract means the customer expects value. Whether they get it is decided afterward, during implementation, daily use, and renewal, and most of that is product.

Engineering attention tends to follow the launch: build the feature, ship it, watch the first weeks of data. For a customer on an annual contract, the feature is one moment in a much longer sequence. They have to get set up, bring their team in, keep using the product through reorganizations and staff changes, and then decide whether to pay again.

Customer success is the team that manages that sequence. This module covers the parts of it where engineers have something specific to contribute: implementation, account health signals, renewals and expansion, and escalations. It ends with how to set up a regular exchange so that what the customer-facing teams know reaches the product team on a schedule.

---

## Why This Matters

In a subscription business, the sale doesn't pay for itself. David Skok's SaaS metrics guide lays out the arithmetic: the cost of acquiring a customer is recovered over months of subscription revenue, so an account that churns early can be a net loss, and revenue that expands within existing accounts is what lets growth compound (see Resources). What happens after the sale decides whether the sale was worth making.

Customer success teams work on this with the tools they have: calls, check-ins, spreadsheets of account status, and a lot of manual effort to cover for what the product doesn't do. A success manager who spends a week importing a customer's data by hand is covering a product gap. One who discovers at the renewal call that half the seats were never activated is missing a signal the product could have supplied months earlier.

Engineers can change both. You can see how accounts actually behave, and you can remove the manual steps. Doing that requires knowing what the success team does all day, which most engineers have never been shown.

---

## Core Concepts

### 1. Implementation Is Product Surface

Between the signature and the first real use of the product sits a set of steps: importing data, connecting single sign-on, provisioning users, configuring integrations, setting permissions, training the team. In many companies a success or implementation team does much of this by hand, working from a checklist and a folder of internal scripts.

Treat that checklist as a specification. Every step a person at your company performs for the customer is a step the product doesn't yet let customers do themselves, and it has three costs: the labor, the delay before the customer gets value, and the errors that manual work introduces.

Two things make this concrete:

- **Measure time to first value per account.** Pick the event that means the customer is really using the product (the first report shared, the first invoice sent) and measure the days from contract to that event. [How to Define Success Before You Build](../metrics/01-defining-success.md) covers choosing the event; [Growth & Lifecycle](../growth-and-lifecycle/) covers activation more broadly.
- **Sit in on a kickoff call and read the implementation checklist.** Mark every step done by your company's staff. Ask the implementation lead which steps take longest and which fail most often.

The steps that are slow, frequent, and error-prone are product work with a measurable return: fewer hours per account and fewer days to first value.

### 2. Health Signals Engineers Can Supply

Lincoln Murphy defines customer success as the customer achieving their desired outcome through their relationship with you (see Resources). A health score is a success team's attempt to tell, before the renewal, whether that is happening. Skok describes the same idea as a customer engagement score: assign points to the product behaviors that indicate value and use the total to predict churn (see Resources).

Scores built only from what a success manager can observe tend to rest on weak inputs: how the last call felt, how many tickets were filed, whether anyone logged in. The product can supply better ones:

- **Breadth.** The share of purchased seats that were active in the last 30 days.
- **Depth.** How often the account performs the action the product exists for, not how often people log in.
- **Adoption of the features that hold accounts.** Integrations connected, automation configured, data imported. These are the things a customer would have to rebuild elsewhere.
- **Trend against the account's own baseline.** A 40% drop in weekly activity matters more than a low absolute level (*illustrative*).
- **Admin activity.** Users being removed, exports of everything, API keys revoked.
- **Reliability as the account experienced it.** Error rates and slow requests per account, since averages across all customers hide the one account having a bad month.

Three rules keep signals useful. Check them against the past: look at accounts that churned and see whether the signal would have warned you. Deliver them where the success team already works, as a field on the account record or a weekly digest, because a dashboard they have to remember to open won't get opened. And agree what action each signal triggers. A score that changes and prompts nothing is decoration.

[How to Instrument Your Product](../metrics/02-instrumentation.md) covers the event design this depends on, including the shared identifiers that make per-account views possible.

### 3. Renewals and Expansion

A renewal is a decision made on a known date by a person who is often not a daily user. They will ask their team whether the product is worth it and look at whatever evidence is easy to find.

Engineers affect that decision in three ways:

- **Evidence of value.** A usage summary in the customer's terms (invoices sent, hours saved against their old process, reports viewed by executives) gives the success manager something to put in front of the buyer. Most products make this hard to produce. Making it easy is product work.
- **Open issues.** An account that has reported the same problem three times will raise it at renewal. Ask the success team which renewals in the next 90 days are at risk for product reasons, and check those against your backlog.
- **Honest statements about what's coming.** A success manager who promises a feature to save a renewal is making a commitment on your behalf. Give them accurate language for what is planned, what isn't, and what is undecided.

Expansion (more seats, more usage, a higher tier) tends to happen where growing use meets a product limit. Skok describes this as the route to negative churn: when revenue added within existing accounts exceeds revenue lost to cancellations and downgrades (see Resources). How limits and tiers are designed is covered in [Pricing & Monetization](../pricing-and-monetization/). What engineers can add is the signal. An account approaching a limit is one the success team should be talking to before it hits the wall.

### 4. Running an Escalation

An escalation is a customer problem that the normal support path can't resolve and that puts the account at risk. It usually arrives with urgency, several people copied, and a history you weren't part of.

Run it the way you would run an incident. Google's SRE book describes the essentials: clear roles, one person in command, and a live document that records the current state (see Resources). Adapted to a customer escalation:

- **One engineering owner.** One named person is responsible for the technical work and for knowing its status.
- **One voice to the customer.** Usually the success manager. Engineers can join calls, and often should, but updates and commitments go through one person.
- **A shared written record.** What the customer reported, what's been established, what's been tried, and what happens next, in one document both teams can edit.
- **A stated time for the next update.** Give one even when there's no news. Atlassian's incident communication guide makes the same point for outages: telling people when they'll hear from you next matters as much as the content (see Resources).
- **Mitigation before root cause.** Get the customer working, then find out why it broke.

Before any call with the customer, agree with the success manager what you can commit to. An engineer who says "we'll have that fixed by Thursday" on a call has created a promise that the success manager must now keep or retract.

The escalation closes when the customer confirms the problem is gone, not when the fix deploys. Afterward, write up what happened in two versions: one for the customer, and a blameless internal one that asks what in the product or the process let the problem reach an escalation.

### 5. A Regular Exchange

Each practice in this topic works better on a schedule than as a favor. A standing meeting between the product team and the customer-facing teams turns scattered escalations and side messages into a routine.

A workable form is 45 minutes once a month with the support lead, a sales lead or sales engineer, the success lead, and the engineers and PM for the product area. It needs three rules:

- **Counts, not anecdotes.** Each team brings numbers: top ticket causes by contact rate, requests by number of deals, at-risk accounts by reason.
- **Every item gets an answer.** Yes, no, or the date by which you'll know. Items don't roll over without one.
- **Decisions are written down** where all four teams can see them, so a rep and a success manager give the customer the same answer.

Between meetings, two lighter habits keep the exchange alive. A shared channel where customer-facing teams can post what they're hearing gives engineers a running view; Sachin Rekhi calls this a feedback river (see the Resources in [module 01](01-support-as-a-product-signal.md)). And engineers joining one customer call a month keeps the information firsthand, which [Continuous Discovery](../user-research/03-continuous-discovery.md) covers as a habit of its own.

The same meeting is where upcoming releases get previewed, so that support and sales hear about a change before customers do. [Launch & Go-to-Market](../launch-and-go-to-market/) covers that preparation in full.

---

## In Practice

### The Escalation Brief

Start this document the moment an escalation is declared and keep it current until it closes. It replaces the email thread as the source of truth.

```
## Escalation: [Account] — [One-line problem]

**Opened:** [date]            **Status:** [investigating / mitigated / resolved / closed]
**Engineering owner:** [name]
**Customer contact (single voice):** [success manager]
**Account context:** [plan, renewal date, what they use the product for]

**What the customer reported:** [in their words]
**What we've established:** [facts only, with how we know each]
**Impact on the customer:** [what they can't do; since when; any workaround]

**Timeline:**
- [date/time] — [what happened or what was tried]

**Current plan:**
- Mitigation: [what gets them working, and when]
- Root cause: [what we're investigating]

**Commitments made to the customer:** [what, by whom, by when]
**Next update due:** [date/time, even if there is no news]

**Closed when:** [the customer confirms what, specifically]

**After closing:**
- Customer write-up sent: [date]
- Internal review: [what in the product or process let this reach
  an escalation, and what changes]
```

### The Monthly Customer Teams Review

A fixed agenda keeps the meeting from turning into whatever is loudest that week.

| Item | Brought by | Time |
|------|-----------|------|
| Top ticket causes by contact rate, and changes since last month | Support | 10 min |
| Deal requests received, and the decision on each | Sales and engineering | 10 min |
| Accounts at risk for product reasons, with renewal dates | Customer success | 10 min |
| What shipped, what was declined, and why | Engineering / PM | 5 min |
| What's shipping next and what the teams need to prepare | Engineering / PM | 10 min |

Send the notes the same day. For each item that was raised, the notes should say what was decided and who owns it.

### Auditing the Implementation Path

Ask the implementation or success lead for the checklist used on the last three new accounts and the dates each step was completed. For each step, record who did it (the customer or your staff), how long it took, and whether anything had to be redone. Sort by total staff hours. The top of that list is your backlog of implementation work, already ranked by cost.

---

## Common Mistakes

**Treating implementation as a services problem.** If setup takes three weeks of staff time per account, the instinct is to hire more implementation staff. Each manual step is a product gap, and closing it lowers cost on every future account.

**Building health scores from logins.** Logging in shows the account exists. It doesn't show the customer is getting what they bought. Score the actions that represent value, and check the score against accounts that already churned.

**Learning about the renewal the week it's due.** By then the buyer has decided. Ask for at-risk renewals 90 days out, while a fix can still ship and be noticed.

**Engineers making commitments on the call.** A date offered in the moment to reassure a customer becomes the success manager's problem. Agree what can be promised before the call, and let one person make the promise.

**Closing the escalation at deploy.** The fix shipping is your milestone. The customer's milestone is the problem being gone in their account. Confirm it with them before closing.

**Letting the exchange become a complaint session.** A meeting where customer-facing teams list frustrations and engineering explains constraints produces nothing. Require counts and an answer for every item, or cancel it.

---

## Practice

1. Get the implementation checklist for your product and the completion dates for the last three accounts. Which step consumed the most staff time? Write a one-paragraph proposal for removing or automating it, with the hours it would save per account.

2. Pick three accounts that churned in the last year. Using product data alone, look at their last 90 days. Which of the signals in Core Concept 2 would have warned you, and how early? Then check whether any current account shows the same pattern.

3. Find the most recent escalation in your area and reconstruct it using the escalation brief. Who was the engineering owner? Who spoke to the customer? What was committed, and was it kept? Write down the one change that would have kept it from becoming an escalation.

---

## Resources

- [Customer Success: Defined](https://sixteenventures.com/customer-success-definition) — Lincoln Murphy. A working definition built around the customer's desired outcome, with the supporting concepts (appropriate experience, progress milestones) spelled out. Useful for understanding how the success team thinks about its own job.
- [SaaS Metrics 2.0](https://www.forentrepreneurs.com/saas-metrics-2/) — David Skok. The standard reference for subscription economics: churn, expansion revenue, negative churn, and the customer engagement score as a churn predictor. Read the churn sections to see why post-sale work carries so much weight.
- [Managing Incidents](https://sre.google/sre-book/managing-incidents/) — Google SRE Book. Clear roles, a single incident commander, and a live incident document. Written for outages, and directly applicable to running a customer escalation.
- [Incident Communication Best Practices](https://www.atlassian.com/incident-management/incident-communication) — Atlassian. Practical guidance on who to tell, through which channel, and how often, including committing to the time of the next update.

---

## What's Next

You now have a working relationship with each of the three customer-facing teams: support as a source of evidence, sales as a source of requests to be assessed, and customer success as the owner of everything after the contract. The point where all three most need engineering is a release, when support has to answer questions about something new, sales has to explain it, and success has to move existing accounts onto it. That preparation is covered in [Launch & Go-to-Market](../launch-and-go-to-market/). These relationships also depend on moving people who don't report to you, which the [Leadership](../leadership/) topic takes up directly.
