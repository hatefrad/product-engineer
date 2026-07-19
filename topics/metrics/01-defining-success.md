# How to Define Success Before You Build

> A metric you define after shipping is a metric chosen to match what already happened. A metric defined before shipping is a genuine hypothesis about value.

Most teams define success retrospectively. A feature ships, someone pulls the data, and numbers that look good get highlighted in the next all-hands. Numbers that look bad get quietly ignored or explained away. This isn't measurement — it's storytelling with spreadsheets.

Defining success before you build changes the nature of the work. It forces the team to be explicit about what they believe, makes the feature's outcome falsifiable, and creates the conditions for genuine learning — including the learning that you were wrong.

---

## Why This Matters

There are two ways to know whether you built the right thing. The first is to define what "right" looks like before you start, then check. The second is to ship something, look at whatever data is available, and construct a story about whether it worked.

The first method produces learning. The second produces confidence.

For product engineers, this distinction matters in two directions. Forward: if you define success before building, every sprint has a clear definition of done that goes beyond "the feature shipped." Backward: if you can point to a metric you predicted would move and show that it did, you have evidence of product engineering judgment — not just execution. That evidence is what gets you into earlier product conversations, what makes your pushback credible, and what builds the track record that earns ownership.

The discipline of pre-defining success is also one of the clearest behavioral signals of the product engineering transition. Engineers who measure success by "did it ship?" are in execution mode. Engineers who measure success by "did the metric move?" are in outcome mode.

---

## Core Concepts

### 1. Output Metrics vs. Outcome Metrics

The most important distinction in product metrics.

**Output metrics** measure what your team produced: features shipped, bugs fixed, lines of code, story points completed, deployment frequency. These are useful for operational health but tell you nothing about value.

**Outcome metrics** measure what changed for users or the business as a result of what you produced: activation rate, retention, task completion, revenue, support ticket volume.

The failure mode: teams optimize for output metrics because they're easier to control and faster to move. Shipping three features is easier than proving that users' lives got better.

Product engineers measure themselves by outcomes. This doesn't mean ignoring output — shipping is necessary. It means not stopping there.

| Output metric | Outcome metric |
|--------------|----------------|
| Feature shipped on schedule | Task completion rate improved 18% |
| 12 bugs fixed | Support tickets in this area down 40% |
| Onboarding redesigned | Activation rate (users completing core workflow in week one) up from 31% to 54% |
| API response time reduced | Checkout abandonment dropped 12% |

The outcome metric is almost always harder to define and slower to move. That difficulty is the point — it forces honesty about what the feature was actually for.

### 2. The North Star Metric

A north star metric is the single number that best captures the core value your product delivers to users. It's the metric that, if it's moving in the right direction, tells you the product is working.

**What makes a good north star:**
- **User-centered** — it measures value delivered to users, not to the company (revenue is a consequence of user value, not a measure of it)
- **Sensitive** — it actually moves when you do the right things
- **Lagging indicator** — it reflects real outcomes, not activity

**Commonly cited examples:**
- Spotify: time spent listening
- Airbnb: nights booked
- Slack: messages sent per active user
- GitHub: pull requests merged
- A B2B analytics tool: reports shared externally per account

The north star metric for a product is usually obvious once you ask the right question: "what does a user doing well with our product actually look like?" Whatever that behavior is — that's your north star.

**What a north star is not:** revenue, DAU, or MAU. These are business metrics, not user value metrics. They can move for reasons that have nothing to do with whether users are getting value (a marketing campaign, a price change, a competitor going down). The north star should move specifically because users are experiencing the core value of the product.

### 3. Input Metrics (Leading Indicators)

The north star is a lagging indicator — it reflects outcomes that have already happened, often with a delay. By the time you see the north star move, the decisions that caused it happened weeks or months ago.

Input metrics are the leading indicators that predict north star movement. They're earlier in the causal chain — behaviors that, when they happen, tend to cause the north star to improve.

**The causal chain:**
User behavior X → Input metric A moves → North star metric moves → Business outcome

**Example:**
- North star: 30-day retention
- Input metrics: completes onboarding flow, connects first integration within 7 days, invites a teammate
- Finding: users who connect an integration in week one retain at 2.4x the rate of users who don't

Input metrics give you something you can act on in the near term. If retention is your north star and it's declining, "improve retention" is too vague to design against. "Increase the percentage of users who connect an integration in week one" is something you can build toward.

**How to find your input metrics:**
- Analyze the behavior of retained vs. churned users: what do retained users do differently in their first week?
- Look for the "aha moment" — the first time a user experiences the core value of the product
- Work backward from the north star: what has to be true for the north star to move?

### 4. Guardrail Metrics

Every metric you try to improve has something it could damage. Guardrail metrics are the things you're committed to not breaking while chasing the primary metric.

Examples:
- Trying to increase feature adoption → guardrail: don't increase support ticket volume
- Trying to increase notifications sent → guardrail: don't increase notification unsubscribes
- Trying to reduce time-to-first-value → guardrail: don't reduce data accuracy

Defining guardrail metrics before you build is a forcing function for thinking through second-order effects. A change that improves your primary metric while breaking a guardrail is not a success — it's a trade you made without realizing it.

### 5. The Counter-Metric

Related to guardrails: a counter-metric is a metric that would move in the wrong direction if your primary metric is being gamed rather than genuinely improved.

Example: if you're measuring task completion rate and you simplify the task to the point of uselessness, completion rate goes up while user value goes down. A counter-metric might be "tasks that result in the user taking a meaningful downstream action" — something that doesn't improve when you trivialize the task.

Building in a counter-metric is a form of intellectual honesty. It says: "here's how we'd know if we were fooling ourselves."

---

## In Practice

### The Pre-Build Success Brief

Before any significant feature enters development, write a success brief. One page. It answers:

```
## Success Brief: [Feature Name]

**What we're building:**
One sentence. What the feature does, not why.

**What user problem it solves:**
The problem statement from research, or your best current hypothesis.

**Primary metric:**
The one number we expect to move. What's the baseline today?

**Input metrics (leading indicators):**
2–3 earlier signals we expect to see move first.

**Guardrail metrics:**
What we're committed to not breaking.

**Counter-metric:**
How we'd know if we were fooling ourselves.

**Minimum success threshold:**
What movement would we need to see to consider this a success?
What would we need to see to call it a failure?

**Timeline:**
When will we check? (Usually 4–6 weeks post-launch for most features.)

**What we'll do if the metric doesn't move:**
Three possible responses: (a) investigate why, (b) iterate, (c) reconsider the feature.
```

This takes 30–45 minutes to write and changes how the sprint is framed. The team is no longer just building a feature — they're running a test of a hypothesis. A copy-ready version of this template lives in [templates/success-brief.md](../../templates/success-brief.md).

### Choosing the Right Metric for a Feature

**Step 1: Name the user behavior you want to change.**
Not "improve engagement" — that's too vague. What specific thing do you want users to do more of, less of, or for the first time? "Users complete the expense report without needing to call support." "Users share a report with an external stakeholder." "Users configure two integrations in the first week."

**Step 2: Find a proxy that's measurable today.**
Often the ideal metric requires new instrumentation. While you build that, what's the closest measurable proxy you already have? Support tickets, session length, page views on a specific feature, API call volume. Imperfect metrics now beat perfect metrics later.

**Step 3: Set the baseline before you build.**
Whatever metric you choose, measure it before the feature ships. You can't know if a metric improved if you didn't know where it started. This sounds obvious; it's skipped constantly.

**Step 4: Set a minimum success threshold.**
"We expect this to improve" is not a hypothesis. "We expect 30-day retention to increase by at least 5 percentage points within 6 weeks" is a hypothesis. Setting the threshold in advance prevents you from adjusting the goalposts after the fact.

**Step 5: Schedule the check-in.**
Put it in the calendar before you ship. Six weeks post-launch: the team reviews the metric, compares it to the baseline, and makes a decision: success, iterate, or reconsider. If there's no scheduled check-in, it won't happen.

### When the Metric Doesn't Move

This happens more often than teams admit. The feature ships, the metric stays flat, and the team moves on without drawing the most important conclusion available to them: the hypothesis was wrong.

When a metric doesn't move, there are three possibilities:

**1. The feature didn't work.** Users aren't finding it, using it correctly, or getting value from it. The fix is investigation: session recordings, user interviews, funnel analysis. Where are users dropping off?

**2. The metric was wrong.** You measured the right feature but the wrong outcome. The feature is delivering value, but it's not visible in the metric you chose. The fix is reconsidering what to measure — and understanding why the first metric was a poor proxy.

**3. The hypothesis was wrong.** The problem you set out to solve wasn't actually the problem. Users aren't struggling with what you thought they were. The fix is going back to research.

All three of these are learning. The worst outcome isn't a feature that didn't move the metric — it's a feature that didn't move the metric and nobody asked why.

---

## Common Mistakes

The most common mistake in defining success is choosing a vanity metric — one that looks good but doesn't tell you whether users are getting value.

**Common vanity metrics and why they mislead:**

| Vanity metric | Why it misleads |
|--------------|-----------------|
| Total registered users | Includes inactive accounts; inflated by bots and abandoned signups |
| Page views | Measures that users landed on the page, not that they found value |
| Feature "usage" (any click) | A click is not value; users can click in confusion |
| App downloads | Downloads measure marketing, not product-market fit |
| NPS score in isolation | A high NPS from a small, self-selected user base tells you little |
| "Active users" without definition | "Active" can mean anything; one login in 30 days is active but not engaged |

The test: "Could this metric improve while users are getting less value?" If yes, it's a vanity metric.

---

## Practice

1. Write a success brief for the next feature your team is planning to build — before it enters development. Use the template in this module. If you can't fill in the primary metric and baseline, that's the gap to address before anyone writes a line of code.

2. Take a feature you shipped in the past 3 months without a pre-defined success metric. Define one now: what would you measure, what's the baseline, and what movement would constitute success? Would this retrospective definition change how you'd evaluate the feature?

3. Look at your team's current OKRs or metrics dashboard. Classify each metric: output metric or outcome metric? For every output metric, identify the outcome metric it's meant to proxy for — and check whether the proxy is actually reliable.

---

## Resources

- [Lean Analytics](https://leananalyticsbook.com/) — Alistair Croll & Benjamin Yoskovitz. The most practical book on picking and using the right metric for your stage. The OMTM (One Metric That Matters) framework is directly applicable.
- [Measure What Matters](https://www.whatmatters.com/the-book) — John Doerr. OKRs in practice; useful for connecting team-level metrics to company-level outcomes.
- [North Star Playbook](https://amplitude.com/north-star) — Amplitude. Free. A practical guide to finding and using a north star metric, with examples across product types.
- [Lenny's Newsletter on Metrics](https://www.lennysnewsletter.com/) — Search the archive for "metrics" — Lenny has published some of the most practical writing on product metrics available anywhere.

---

## What's Next

Defining the right metric is only half the work. The other half is making sure your product actually captures that metric reliably — which requires deliberate instrumentation. That's covered in the next module: [How to Instrument Your Product](02-instrumentation.md).
