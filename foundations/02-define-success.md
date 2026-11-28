# Unit 2: Define Success

> **The decision:** What outcome would represent progress, and can the available events measure it?

**Time:** about 90 minutes · **Evidence:** your Unit 1 brief, the baseline funnel in [Stage 1](case/stage-1-discovery.md), and sections 1–2 of [Stage 2: Design and delivery](case/stage-2-design-and-delivery.md) · **Output:** a metric definition

A metric is a claim about what "better" means, written precisely enough that two people would compute the same number. Most metric arguments are really arguments about the denominator, the time window, or which events count. This unit makes you settle those before anything is built.

---

## Core reading

**[How to Define Success Before You Build](../topics/metrics/01-defining-success.md)**, *Core Concepts* 1, 4, and 5, plus *Choosing the Right Metric for a Feature* (about 15 minutes).

**Read it with this question:** *Could this number go up while invited teammates are no better off?*

**How it helps:** the output/outcome distinction tells you which number to pick. Guardrails and counter-metrics tell you what to protect. Steps 3–4 of *Choosing the Right Metric* (set the baseline, set a threshold) are the last two fields of your definition.

*Optional:* *Core Concept* 4 (funnel instrumentation) of [How to Instrument Your Product](../topics/metrics/02-instrumentation.md) explains why a shared identifier across steps matters. It's directly relevant to the deduplication problem in this case.

---

## Assignment

1. **Diagnose the dashboard.** The current tile shows 26.5%. The Stage 1 funnel shows 32.0% joining within 14 days. Write two or three sentences explaining every reason the two numbers differ. Use the events and the worked example in Stage 2.
2. **Define the primary metric.** State the unit of analysis, the numerator, the denominator, the time window and what it's anchored to, and anything excluded. Compute its baseline from the Stage 1 funnel.
3. **Set the smallest effect worth acting on.** How much would the metric need to improve to justify the cycle? Write the reasoning, not just the number. You'll compare it with what a rollout can detect in Unit 5.
4. **Pick one guardrail** that would catch the most likely way a fix makes things worse for someone else (owners, security, support). Define it as precisely as the primary.
5. **Map each metric to events.** For each one, list the events and properties that compute it and how you'd deduplicate. Then list what's missing: any property or event you'd need to add, and why.

---

## Output: metric definition

```
## Metric Definition: [name]

**Primary metric:**
- Unit of analysis: [what one row is]
- Numerator: [who counts as a success]
- Denominator: [who is eligible]
- Time window: [how long, measured from what]
- Exclusions: [and why]
- Baseline: [value, with the counts it comes from]
- Smallest effect worth acting on: [value + one or two sentences of reasoning]

**Guardrail:**
- Definition: [numerator / denominator / window]
- Baseline: [value, or "not yet measurable" + how we'll get it]
- Threshold that would concern us: [value]

**Events used:**
| Metric part | Event(s) | Properties / filters | Deduplicate on |
|-------------|----------|----------------------|----------------|
| | | | |

**Instrumentation gaps:** [what's missing and what you'll add]

**Why not the current dashboard tile:** [two or three sentences]
```

This is the [Success Brief](../templates/success-brief.md) narrowed to the parts this unit decides, with the event mapping from the [tracking spec](../topics/metrics/02-instrumentation.md) added.

---

## Check your work

Check against the **Metric correctness** row of the [rubric](rubric.md):

- Could you hand this definition to someone else and get the same baseline you did?
- Is the denominator *people invited*, not emails sent and not invitation records?
- Is the window anchored to something every recipient has, such as their first invitation, rather than a calendar month?
- Does the numerator include only joins that came through an email invitation?
- Can every part be computed from the events in Stage 2, or have you listed exactly what to add?

---

## Applying this at work

Pull the event definitions for your flow from your analytics tool or tracking plan, then compute your metric's baseline yourself from raw events. Don't use an existing dashboard. If your number and the dashboard's disagree, the explanation is usually a denominator, a window, or a duplicate event, and it's worth writing down.

**Previous:** [Unit 1](01-find-the-problem.md) · **Next:** [Unit 3: Choose a bet](03-choose-a-bet.md)
