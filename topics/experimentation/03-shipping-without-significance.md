# How to Ship Without Statistical Significance

> Most real experiments don't end with a clean p < 0.05 win. They end flat, mixed, or underpowered — and the ship-or-kill decision is still yours to make. The statistics won't make it for you; they'll only tell you how much you're allowed to lean on them.

The textbook version of experimentation ends at "significant or not significant." The real version rarely cooperates. The primary metric moves in the right direction but the interval spans zero. The point estimate is great but the sample was too small to be sure. The primary is flat but a guardrail broke. The result is significant but the effect is too small to matter. In every one of these cases the experiment has done its job — it's told you what it can — and you still have to decide.

This module is about deciding well when the result is inconclusive. It's the counterpart to module 02: that module was about not fooling yourself into false confidence; this one is about not paralyzing yourself in the far more common situation where certainty simply isn't available.

---

## Why This Matters

The failure mode this module prevents is subtle and expensive: treating "not statistically significant" as if it meant "proven to do nothing." Teams kill good changes on that misreading constantly. A non-significant result from an underpowered test is not evidence of no effect — it's the absence of evidence, which is a different thing, and confusing the two throws away real improvements because the test wasn't big enough to see them.

The opposite failure is just as real: shipping every non-significant positive because "the arrow pointed the right way," ignoring that the interval also comfortably contained "this makes things worse." Neither reflex is judgment. Judgment is reading what the experiment actually established — usually a range, not a verdict — and combining it with the cost of being wrong, the reversibility of the change, and everything you know outside the experiment.

For a product engineer, this is where the discipline pays off as decisions rather than dashboards. The person who can say "the test was inconclusive, here's the plausible range, here's why I'm shipping anyway, and here's what would change my mind" is doing the actual job. The person who waits for a clean significant result before every decision will wait forever, because on most products it rarely comes.

---

## Core Concepts

### 1. Absence of Evidence Is Not Evidence of Absence

This is the most misread output in all of product experimentation. A non-significant result does **not** mean "there is no effect." It means "this test could not distinguish the effect from zero at the sample size it had."

Those are profoundly different claims. Recall from module 02 that a test run at 80% power misses a real effect 20% of the time even when the effect is genuinely there — and most real tests run below their intended power. So a flat result is often just a test that wasn't big enough to see what was there.

The tell is the confidence interval. Imagine the estimated lift is +3% with a 95% interval of −2% to +8%. Reported as "not significant" (because the interval includes zero), that sounds like "no effect." But the interval says the true effect is plausibly anywhere from slightly negative to strongly positive — you've learned almost nothing, certainly not that the effect is zero. Contrast that with an estimate of +0.2% with an interval of −0.5% to +0.9%: also "not significant," but here you've genuinely learned the effect is small. Same verdict, opposite information. The word "insignificant" hides the difference; the interval reveals it.

### 2. Read the Interval, Not Just the Verdict

The significant/not-significant binary throws away most of what an experiment tells you. The **point estimate plus its confidence interval** is the real output, and you should make decisions from it directly.

Line the interval up against two reference points:

- **The smallest effect worth acting on — the threshold you set before the test.** Does the plausible range include effects big enough to matter, or is the whole interval below the level you'd care about?
- **Zero, and the cost of being below it.** How much of the interval sits in "this makes things worse" territory, and how bad would that be?

A change whose entire interval sits above your action threshold is a ship even if you want more precision. A change whose interval is mostly positive but dips slightly negative is a judgment call that depends on reversibility and cost. A change whose interval is a wide shrug around zero means the test was uninformative and the decision has to come from elsewhere. The verdict word ("significant") collapses all three into two buckets; the interval keeps them distinct.

### 3. Deciding Under Ambiguity: The Four Inputs

When the statistics don't decide, combine four things into the call:

1. **The estimate and its interval** — what the experiment actually established, read as a range.
2. **Your prior** — how plausible the mechanism is, and what qualitative evidence and past results suggest. A positive-but-noisy result on a change with a strong mechanism and supporting user interviews is more believable than the same result on a change you didn't expect to work.
3. **The cost of being wrong in each direction, and reversibility** — the asymmetry that usually decides it. Shipping a change that turns out neutral costs little if it's cheap and reversible. Shipping one that turns out harmful on an irreversible surface costs a lot.
4. **The opportunity cost of waiting** — what you give up by keeping the test running or by not deciding.

The load-bearing idea is **asymmetry**. If a change is cheap, reversible, and its interval is mostly positive with no guardrail damage, ship it without significance — the downside is a revert. If a change is risky and hard to undo, a non-significant positive is not enough, and you should either wait for more data, redesign for a bigger effect, or decline. The same statistical result justifies opposite decisions depending on what's at stake.

### 4. What to Do With Each Kind of Result

A rough map from outcome to action:

| Result | Read | Typical action |
|--------|------|----------------|
| Significant win, effect above threshold | Real and worth it | Ship; document the learning |
| Significant, but effect below threshold | Real but trivial | Usually don't ship; the complexity isn't worth it |
| Flat, **tight** interval around zero | Genuine null — real information | Stop; don't ship; you learned the change doesn't do much |
| Flat, **wide** interval | Underpowered — you learned little | Extend if reachable, redesign, or decide on priors and reversibility |
| Primary flat, guardrail broke | The trade is bad | Don't ship; the change costs more than it gives |
| Mixed across segments | Possibly real heterogeneity — or noise | Treat as an exploratory lead (module 02); confirm in a fresh test before believing it |

Note the two "flat" rows. The single most valuable habit in this table is separating them — a tight null is a finding you should act on; a wide null is a question you haven't answered yet. They look identical if you only read the verdict.

### 5. When to Extend, When to Stop, When to Call It

The instinct on a wide, inconclusive result is to keep the test running. Sometimes that's right — but only if you can realistically reach adequate power in a timeframe worth waiting for. If your traffic means "enough data" is four more months away, extending isn't rigor; it's the peeking problem from module 02 wearing a longer horizon, and you'll be tempted to stop the moment it crosses the line.

The discipline: decide the extension rule the same way you decided the original stop — in advance, by sample size, not by watching the p-value. And accept that **"inconclusive" is a legitimate outcome**, not a failure of the experiment. A test that honestly reports "we couldn't tell" has given you real information: that this effect, if it exists, is small enough to be hard to detect at your scale — which is itself worth knowing.

### 6. Break Ties With Qualitative Evidence

When the number can't decide, the interview and the session recording often can. This is triangulation: an inconclusive quantitative result plus consistent qualitative signal is a far stronger basis for a decision than either alone. If the test is flat but five users independently describe the new flow as obviously better and you can see them moving through it faster, that convergence is decision-grade evidence even without a significant p-value.

This is the same move as module 01 — when quantitative rigor isn't available, qualitative evidence isn't a downgrade, it's the right tool. The [User Research](../user-research/) topic covers how to gather it well. The mistake is treating the flat experiment as the end of the inquiry rather than a prompt to go find out why.

### 7. Record the Decision and the Uncertainty

Every decision made under ambiguity should be written down — not just what you decided, but how confident you were and what would change your mind. Use the decision log from [Metrics, module 03](../metrics/03-acting-on-data.md). The entry that matters here captures the honesty of the call: "shipped despite an inconclusive test because the change is reversible and the point estimate was +4%; would revisit if 30-day retention drops."

This does two things. It makes the decision auditable — future-you can see whether the bet paid off. And it calibrates your judgment over time: by recording your confidence and checking it against what actually happened, you learn whether your reads of ambiguous results tend to be right, which is the core skill this whole topic is building toward.

---

## In Practice

### Reading an Inconclusive Result

A worked example of the reasoning. The experiment: a redesigned onboarding flow, primary metric week-one activation.

```
Result: activation +3.1%, 95% CI [−1.2%, +7.4%], not significant.
Guardrails: support tickets flat, time-to-first-action flat. Clean.
Traffic: reaching significance on a 3% effect would take ~5 more weeks.

Reasoning:
- The interval is mostly positive but includes zero → underpowered,
  not a proven null. Absence of evidence, not evidence of absence.
- Mechanism is plausible; three usability sessions showed users
  reaching the core action faster on the new flow.
- The change is fully reversible — it's a UI flow behind a flag.
- Cost of shipping a neutral change: low (a revert). Cost of waiting
  5 weeks: real (blocks two dependent projects).

Decision: SHIP to 100%, keep the flag, monitor activation for 4 weeks.
Confidence: medium. Would roll back if activation trends below baseline
or support tickets rise.
```

Notice what did the work: not the p-value, but the interval, the reversibility, the qualitative corroboration, and the asymmetric costs. That's the shape of a sound decision under ambiguity — and writing it down is what makes it a decision rather than a shrug.

---

## Common Mistakes

**Reading "not significant" as "no effect."** The most common and most costly error. It means the test couldn't tell, which — on an underpowered test — is usually not the same as the effect being zero. Read the interval before you conclude anything.

**Shipping every non-significant positive because the arrow pointed right.** The mirror-image error. If the interval comfortably includes "this makes things worse," an upward point estimate isn't licence to ship an irreversible change. Weigh the downside.

**Extending the test until it finally crosses the line.** Peeking with extra steps. If you extend, set the new stop by sample size in advance; don't run until you like the number.

**Calling a flat result a failure of the feature.** A flat result might mean the test was too small, the metric was wrong, or the effect is genuinely small. "The feature failed" is one hypothesis among several — investigate before concluding.

**Ignoring a broken guardrail because the primary was flat.** A flat primary and a broken guardrail is not "no change" — it's a change that cost you something for nothing. That's a clear don't-ship.

**Deciding under ambiguity and not writing down the uncertainty.** If you don't record how confident you were and what would change your mind, you can't calibrate later, and the decision looks more certain in hindsight than it was.

---

## Practice

1. Find a past experiment your team called "didn't work" or "no effect." Pull the confidence interval, not just the verdict. Was it a tight null (genuine information) or a wide one (underpowered)? Would reading the interval have changed the decision?

2. Take a current inconclusive result and run it through the four inputs: estimate and interval, prior, cost-of-being-wrong and reversibility, opportunity cost of waiting. Write the ship/wait/kill decision and the one thing that would change your mind.

3. Write a decision-log entry for a call you'd make under an ambiguous result, using the format in this module. State your confidence level explicitly. In three months, check it against what happened — that check is how your judgment calibrates.

---

## Resources

- [Trustworthy Online Controlled Experiments](https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59) — Ron Kohavi, Diane Tang, Ya Xu. The authoritative treatment of interpreting real experiment results, including low-power situations, confidence intervals, and the decisions that follow when a result isn't clean.
- [Statistical Power](https://en.wikipedia.org/wiki/Power_(statistics)) — A reference on what "underpowered" means and why a non-significant result from a low-power test is not evidence that the effect is zero. The concept underneath this entire module.
- [Misuse of p-values](https://en.wikipedia.org/wiki/Misuse_of_p-values) — A catalog of the specific misinterpretations that lead teams astray when reading non-significant results — most importantly, that failing to reject the null is not the same as proving it.

---

## What's Next

You now have the full arc: decide whether to experiment at all, design a test that won't lie to you, and make an honest call when the result is ambiguous. Experiments only matter, though, if the changes they evaluate actually ship — reliably, at the right scope, under real deadline pressure. The next topic is [Execution](../execution/): scoping, iterative shipping, and making good decisions when you can't test everything. Or return to the [reading sequence](../../README.md) to pick your next topic.
