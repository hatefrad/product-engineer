# How to Act on Data

> Data tells you what happened. It rarely tells you why — and it never tells you what to do. That's your job.

You've defined the right metrics and instrumented your product to capture them. Now the data is flowing. The question is: what do you do with it?

Most teams get this step wrong in one of two ways. Either they ignore the data — metrics are defined, tracking is in place, but nobody looks and nothing changes. Or they over-trust it — a metric moves and the team acts as if the cause is obvious, when it almost never is.

Acting on data well means reading it honestly, investigating before concluding, running experiments when the cause is uncertain, and making explicit decisions that the data informed — rather than letting metrics sit in a dashboard nobody checks.

---

## Why This Matters

Data you don't act on is just logging. The entire point of defining metrics and building instrumentation is to change how you make product decisions — to replace "I think users want this" with "here's what users did, here's what I think it means, and here's what I'm going to do about it."

For product engineers, closing this loop is what separates outcome ownership from delivery accountability. The engineer who can say "I shipped this feature, the metric moved by X, here's what I learned, and here's what I'm doing next" is practicing product engineering. The engineer who ships the feature and moves to the next sprint is practicing execution.

There's also a compounding effect. Every time you close the loop — define metric, build feature, check metric, conclude, act — you calibrate your product intuition. You learn which hypotheses tend to be right, which ones tend to be wrong, and where your blind spots are. That calibration is the core of product judgment, and it only happens if you consistently close the loop.

---

## Core Concepts

### 1. Correlation Is Not Causation — and You Already Knew That

The correlation/causation distinction is the most cited principle in data analysis and the most frequently ignored in product meetings.

When a metric moves, the instinct is to find the thing that changed and declare it the cause. The feature shipped last week, retention improved this week — the feature worked. But retention might have improved because of a seasonal pattern, a competitor going down, a change in the marketing channel mix, or a dozen other factors that have nothing to do with what you shipped.

**The questions to ask before declaring causation:**

- **What else changed at the same time?** Any other feature releases, marketing campaigns, pricing changes, external events?
- **Is this a seasonal or cyclical pattern?** Does this metric typically move at this time of year or this point in the week?
- **How large is the sample?** A 30% improvement in an activation metric that processed 50 users is noise. The same improvement across 5,000 users is signal.
- **Is the change sustained or a spike?** A one-day spike often has a different cause than a sustained shift.

None of this means you can't act without certainty. You often can't get certainty in product work. But naming what you don't know — "we believe the feature caused this but can't rule out the marketing campaign" — is more honest and more useful than false confidence.

### 2. The Three Questions

When a metric moves — in either direction — work through these three questions before drawing conclusions or taking action:

**What changed?**
Describe the movement precisely. Not "retention improved" — "30-day retention for users who signed up in the last two weeks improved from 41% to 54%, while retention for users from prior cohorts held flat."

Precision matters because it often points to the cause. If the improvement is only in recent signups, it's probably related to something that changed in the onboarding experience. If it's across all cohorts, it might be a product-wide change — or an external factor.

**Why did it change?**
This is the investigation step. Before concluding, gather evidence. Pull the data by segment (user type, plan, cohort, acquisition channel). Check what else changed. Look at correlated metrics — if retention improved, did activation also improve? If so, the cause is probably earlier in the funnel.

Be explicit about your confidence. "We believe X caused this because Y evidence, but we can't rule out Z" is a valid and useful conclusion. "The feature worked" without supporting reasoning is not.

**What should we do?**
Based on what you know and what you believe, what's the next action?

- If the metric improved as hypothesized: consider scaling the approach, documenting the learning, and applying the pattern elsewhere
- If the metric didn't move: investigate why (feature not found? not working as intended? wrong hypothesis about the problem?)
- If the metric moved unexpectedly: understand why before acting — unexpected positive results are often fragile or mis-attributed

### 3. A/B Testing Basics

An A/B test (also called a randomized controlled experiment) is the most reliable way to establish causation rather than correlation. You split your users into two groups — one sees the change, one doesn't — and compare their outcomes.

**When A/B testing is worth it:**
- You have enough traffic that both groups will accumulate meaningful sample sizes in a reasonable timeframe (usually a few weeks)
- The decision you're making is important enough to wait for experimental evidence
- You have a clear primary metric to measure
- The change you're testing is self-contained (it doesn't affect users who aren't in the experiment)

**When A/B testing isn't worth it:**
- Low traffic products where it would take months to reach significance
- Changes that affect the entire product experience in ways you can't isolate
- Low-stakes decisions where being wrong is cheap and reversible
- When you need to move faster than an experiment allows

**The basics of running an experiment:**

1. **Define the hypothesis.** "If we show the export button more prominently, more users will export their data." Be specific about the change and the expected outcome.

2. **Choose one primary metric.** The metric you pre-committed to in the success brief. Don't add metrics after the experiment starts.

3. **Set the sample size before starting.** Use a sample size calculator (Evan Miller's is free and excellent) to determine how many users you need in each group to detect a meaningful difference. Starting an experiment without this leads to peeking at results too early and false conclusions.

4. **Randomize assignment.** Users should be assigned to groups randomly and consistently — the same user should always see the same variant. Assignment based on user ID modulo is the simplest reliable method.

5. **Run until you reach the target sample size.** Don't stop early because the result looks good. Statistical significance at small sample sizes is often noise. Don't stop late and add unnecessary delay. Set the end date before you start.

6. **Analyze one metric.** Looking at twenty metrics and reporting the one that moved is p-hacking. You pre-committed to one metric. Report that one, then look at secondary metrics for context.

<a id="understanding-statistical-significance" name="understanding-statistical-significance"></a>

### 4. Statistical Significance — Without the Jargon

Statistical significance answers one question: "if there were actually no difference between the two groups, how likely is it that we'd see a difference this large by chance?"

A p-value of 0.05 means the answer to that question is 5% — if there were no real effect, you'd see a difference this large only 5% of the time. By convention, this is considered "significant." It does not mean the result is correct, important, or reliable — just that it's unlikely to be pure noise.

**What to remember:**
- Statistical significance tells you whether the result is probably real. It doesn't tell you whether it matters.
- A result can be statistically significant and practically meaningless (a 0.1% improvement in activation is real but may not be worth acting on).
- A result can be practically important but statistically uncertain (a 15% improvement in a small cohort might be real but you can't be sure yet).
- The smallest improvement worth acting on should be set before the experiment, not after — and the test needs enough traffic to detect an effect that small. That detectable size, the minimum detectable effect, is a property of the test, not a goal; [Experimentation, module 02](../experimentation/02-designing-valid-tests.md) covers the difference.

**A practical rule:** if you don't have the traffic to reach significance on a meaningful effect size within 4 weeks, A/B testing probably isn't the right tool. Use qualitative methods — user interviews, session recordings — to understand the direction, then make a decision.

### 5. Goodhart's Law

"When a measure becomes a target, it ceases to be a good measure."

Goodhart's Law is the most important principle for anyone who uses metrics to make decisions. When a team is measured by a metric, they optimize for the metric — which is often not the same as optimizing for what the metric was supposed to represent.

**Examples in product engineering:**

- **North star metric: daily active users.** Team starts sending more push notifications to inflate opens. DAU goes up. Product value goes down.
- **Input metric: onboarding completion rate.** Team simplifies onboarding to the point where users skip the steps that actually generate value. Completion rate goes up. Activation goes down.
- **Quality metric: bug count.** Team stops filing bugs for low-severity issues. Bug count goes down. Product quality doesn't.

The defense against Goodhart's Law: counter-metrics (covered in Module 01), paired metrics that move together if the primary metric is being improved genuinely, and qualitative checks alongside quantitative ones.

The deeper principle: metrics measure proxies for value, not value itself. The moment you forget this, you start optimizing the proxy at the expense of the underlying thing.

### 6. When to Trust Data vs. When to Trust Judgment

Data and judgment are complements, not substitutes. Neither is sufficient alone.

**Trust data more than judgment when:**
- The data is clean, well-instrumented, and the sample is large
- You have strong reason to believe your intuition is biased (you built the feature, you have emotional investment in its success)
- The decision is reversible and you can iterate based on what you learn

**Trust judgment more than data when:**
- The sample is too small for reliable conclusions
- The data can't capture what matters (how does your NPS score reflect a user's sense of delight?)
- You're making a long-term bet where data from the present may not predict the future
- The metric is moving but something feels wrong — that feeling is worth investigating

The product engineer's most important skill here is knowing which situation you're in. False certainty from data is as dangerous as false certainty from intuition. Both look like confidence. Only one is earned.

---

## In Practice

### The Post-Launch Review

Six weeks after every significant feature ships, run a post-launch review. This is the ritual that closes the loop.

**Format (30 minutes):**

1. **What did we ship?** (2 min) Brief reminder of the feature and the hypothesis.

2. **What did we predict?** (2 min) The primary metric, the baseline, and the minimum success threshold from the success brief.

3. **What happened?** (10 min) Present the data: primary metric, input metrics, guardrail metrics. Segment where useful (did it work for enterprise but not SMB? for new users but not existing?).

4. **What do we believe caused it?** (8 min) The three-question framework: what changed, why, what's the confidence level.

5. **What are we doing next?** (8 min) One clear decision: scale, iterate, investigate, or reconsider. No decision is also a decision — but name it explicitly.

**Who should be in the room:** the engineer who built it, the PM, and (for EMs) the relevant team members. The goal is shared understanding, not a presentation.

---

### The Decision Log

Every data-driven decision should be written down. Not in a formal report — in a lightweight decision log that accumulates over time.

The decision log is one of the most valuable artifacts in a product engineering practice. It's how you know whether your hypotheses tend to be right. It's the evidence you reference in promotion packets and interviews. It's how new team members understand the product's history of bets.

**Entry format:**

```
## [Feature / Decision Name] — [Date]

**Hypothesis:** [What we believed would happen]
**Metric:** [What we measured]
**Baseline:** [Where it started]
**Result:** [Where it ended up, over what timeframe]
**Confidence in causation:** High / Medium / Low
**Why we believe this:** [Evidence for the causal claim]
**What we decided:** [Scale / iterate / investigate / reconsider]
**What we learned:** [One or two sentences — what do we now believe that we didn't before?]
```

This takes 10 minutes to write after a post-launch review. Over a year, it becomes a compendium of your product judgment in practice. Copy-ready version: [templates/decision-log.md](../../templates/decision-log.md).

---

### Reading a Dashboard Without Getting Fooled

When you open a metrics dashboard, a few habits that prevent the most common mistakes:

**Look at trends, not snapshots.** A metric at a single point in time tells you almost nothing. A metric over 12 weeks tells you a pattern.

**Segment before concluding.** A flat aggregate can hide opposite trends in different user segments. "Retention is flat" might mean "retention for enterprise accounts improved 10% while SMB retention declined 8%." Always segment.

**Compare to the counterfactual.** What would you expect this metric to look like if nothing had changed? Seasonality, cohort effects, and growth can all make metrics move in ways that have nothing to do with your product decisions.

**Look at correlated metrics.** If activation improved, did retention also improve? If they move together, that's more reliable signal than activation moving alone.

**Be suspicious of suspiciously good results.** Large, fast improvements are often mis-attributed or the result of instrumentation changes, not product changes. Verify the tracking before celebrating.

---

## Common Mistakes

**Acting on the first explanation that comes to mind.** The first story that fits the data is usually the most available one, not the most accurate one. Slow down. Ask "what else could explain this?"

**Peeking at experiment results before the sample size is reached.** The result will look significant before it actually is, then regress. Set the end date before you start. Check once.

**Reporting the metric that moved, not the metric you pre-committed to.** This is how teams build false confidence. The metric you defined in the success brief is the one you report — win or lose.

**Ignoring qualitative data when quantitative data is available.** Metrics tell you what happened. They almost never tell you why. When you need to understand why, talk to users — don't just slice the data more finely.

**Letting the post-launch review become optional.** It's the first thing to get cancelled when things get busy. Make it non-negotiable. The features you don't review are the ones you never learn from.

**Treating a flat metric as confirmation that nothing worked.** A flat metric is information. The question "why didn't this move?" is just as valuable as "why did this move?" The teams that ask it are the ones that improve.

---

## Practice

1. Open your team's metrics dashboard and apply the three-question framework to one metric that moved in the past month: describe the change precisely, write your best hypothesis for why it moved (with confidence level), and state what you'd do next. Include at least one alternative explanation you can't rule out.

2. Run a post-launch review for a feature you shipped in the past 6 weeks. Follow the format in this module: what did you predict, what happened, what do you believe caused it, what are you doing next? What do you now believe that you didn't before building it?

3. Write a decision log entry for a significant product decision from the past quarter. Did the outcome match the hypothesis? More importantly: was the decision process sound, regardless of the outcome? What would you do differently in the process?

---

## Resources

- [Lean Analytics](https://leananalyticsbook.com/) — Alistair Croll & Benjamin Yoskovitz. The best practical guide to using metrics in product decisions across every stage of growth.
- [Trustworthy Online Controlled Experiments](https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59) — Ron Kohavi, Diane Tang, Ya Xu. The definitive reference on A/B testing in product settings. More depth than most teams need, but Chapters 1–5 are essential for anyone running experiments seriously.
- [Evan Miller's Sample Size Calculator](https://www.evanmiller.org/ab-testing/sample-size.html) — Free. The simplest tool for calculating how many users you need before starting an experiment.
- [How Not to Run an A/B Test](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) — Evan Miller. Short essay on peeking at results early and why it produces false positives. Required reading before running your first experiment.

---

## What's Next

You now have the complete metrics loop: **define** what success looks like → **instrument** your product to capture it → **act** on what you find. Acting on data well often means running a deliberate test rather than reading a dashboard — which is its own discipline. The next topic to explore is [Experimentation](../experimentation/): when a controlled test is worth its cost, how to design one that won't fool you, and how to decide when the result is inconclusive.
