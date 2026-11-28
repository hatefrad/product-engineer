# Unit 5: Ship and Observe

> **The decision:** How should this change reach users, and what would justify pausing it?

**Time:** about 90 minutes · **Evidence:** section 5 of [Stage 2](case/stage-2-design-and-delivery.md) (release tooling and traffic), your Unit 2 metric, and your Unit 4 scope · **Output:** a rollout and instrumentation plan with a stop condition and a written prediction

The build ends on Friday 1 May 2026. This unit decides what happens next: who sees the change, in what order, what you'll watch, and what would make you pull it back. You'll also record your prediction now. Unit 6 compares it with the results.

---

## Core reading

**[How to Design a Valid Experiment](../topics/experimentation/02-designing-valid-tests.md)**, *Core Concepts* 2–4 and the *Experiment Design Doc* (about 20 minutes).

**Read it with this question:** *With about 2,600 newly invited recipients a week, can a rollout detect the smallest effect I said was worth acting on in Unit 2? If so, how long would it take?*

**How it helps:** concept 3 separates the smallest effect worth acting on from the effect a test can actually detect. That's the calculation at the center of this plan. Concept 4 separates safety monitoring, which you check often, from the primary decision, which you make once. Your stop condition has to respect that line.

*Optional:* the *Feature Flags* concept in [How to Ship Iteratively](../topics/execution/02-iterative-shipping.md) for the mechanics of gradual rollout, and *The Middle Ground* in [When to Experiment](../topics/experimentation/01-when-to-experiment.md) if you decide a randomized comparison isn't worth it.

---

## Assignment

1. **Choose the release shape.** Decide between a safety ramp, a randomized split, a staged rollout to 100%, or a different shape, and justify it. Decide the assignment unit (workspace or recipient) and explain why.
2. **Compute what the rollout can detect.** Use the formula and the design effect in Stage 2, section 5, with your Unit 2 baseline. How many weeks of enrollment does it take to detect your smallest worthwhile effect? If that's longer than you're willing to wait, decide what you'll do about it and write that down. Don't quietly change the threshold.
3. **Set the dates.** Include the safety ramp, the enrollment period, and the observation window. Remember that a recipient enrolled on the last day still needs their full window. A guardrail measured after joining needs its own window on top of that. Set the single date you'll analyze the primary metric and the guardrail.
4. **Write the stop condition.** Make it specific and measurable: which metric, over what time window, what threshold, what minimum count, who decides, and how quickly the flag gets turned off. Check that the window is large enough to contain the minimum count at the traffic in Stage 2.
5. **List the instrumentation checks** to run before the ramp: which events and properties must be firing correctly, and how you'll verify them.
6. **Write your prediction.** Estimate the primary metric's change (a point estimate and a range) and the guardrail's change, then say what you'd decide if the result came in above, inside, or below your range. Date it. Don't edit it after Unit 6.

---

## Output: rollout and instrumentation plan

```
## Rollout Plan: [name]

**Release shape:** [stages, %s, and why]
**Assignment unit:** [workspace / recipient, and why]
**Analysis population:** [who's in, who's excluded, and why]

**Primary metric:** [from Unit 2: numerator / denominator / window]
**Smallest effect worth acting on:** [from Unit 2]
**Detectable effect at planned sample:** [value, with the arithmetic shown]
**If those don't match:** [what you'll do instead]

**Dates:**
- Safety ramp: [dates, %]
- Enrollment: [dates]
- Observation ends: [date]
- Primary analyzed once on: [date]

**Guardrails and stop condition:**
- [Metric, threshold, minimum count, checked how often, who decides, how fast]

**Pre-launch instrumentation checks:**
- [Event / property: how verified]

**Prediction (dated [YYYY-MM-DD]):**
- Primary: [point estimate, range]
- Guardrail: [expected direction and size]
- If above range → [decision]. If inside → [decision]. If below → [decision].
```

This is the [Experiment Design Doc](../topics/experimentation/02-designing-valid-tests.md) with release stages and a prediction added.

---

## Check your work

Check against the **Metric correctness** and **Tradeoff reasoning** rows of the [rubric](rubric.md):

- Is the detectable-effect calculation shown, and does it use recipients per arm, not emails?
- Does the plan say what happens if the detectable effect is larger than the worthwhile one?
- Does the stop condition watch for harm without letting you stop early because the primary *looks* good?
- Do the dates fit the case calendar (the build ends Friday 1 May) and leave a full observation window?
- Is your prediction specific enough to be wrong?

---

## Applying this at work

Find out which release tooling your team actually has (flags, percentage rollouts, a holdout) and what your weekly volume really is through the flow. If the arithmetic says a randomized test would take months, the honest plan is often a monitored staged rollout plus qualitative checks. Write down that you've accepted a weaker causal claim.

**Previous:** [Unit 4](04-design-and-scope.md) · **Next:** [Unit 6: Make the post-launch call](06-make-the-post-launch-call.md)
