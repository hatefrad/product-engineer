# How to Design a Valid Experiment

> A badly designed experiment is worse than no experiment, because it hands you a number that looks like evidence and isn't. The number gives you confidence; the design took the truth away.

You've decided a test is worth its cost. Now the risk changes shape. It's no longer "am I using the wrong tool?" — it's "am I using the right tool in a way that quietly lies to me?" Experiments have a small number of well-understood failure modes, each with a name, and each capable of turning a rigorous-looking result into fiction.

This module walks through the design choices that make a result trustworthy: a falsifiable hypothesis, one primary metric with guardrails, the statistics you set before you start, and the validity traps — peeking and HARKing chief among them — that invalidate a test from the inside. Every probability statement here is stated the way a statistics textbook would state it, because the entire value of an experiment rests on getting these definitions right.

---

## Why This Matters

The reason to run an experiment is to replace opinion with evidence. That only works if the evidence is sound. A test with a broken design doesn't reduce your uncertainty — it launders your bias into a number, which is more dangerous than the bias alone because now it has a p-value attached.

The failure modes are specific and learnable. You don't need to be a statistician to run a valid experiment, but you do need to respect a handful of rules that are counterintuitive enough that smart teams break them constantly: commit to your metric and sample size before you look, don't stop the moment the result looks good, and don't invent the hypothesis after seeing which numbers moved. Each of these rules exists because violating it inflates your false-positive rate — your chance of shipping a change that does nothing while believing you proved it does something.

For a product engineer, this is where credibility is won or lost. Anyone can produce a chart with a green number. Being the person whose experiments hold up under scrutiny — whose "significant" results replicate and whose "we don't know" is honest — is what makes your evidence worth acting on.

---

## Core Concepts

### 1. Start With a Falsifiable Hypothesis

An experiment tests a hypothesis, so the hypothesis has to be stated precisely enough to be wrong. The structure:

> **If** we [specific change], **then** [primary metric] will [increase/decrease] by **at least** [the smallest effect worth acting on], **because** [mechanism].

The "because" matters as much as the number — a mechanism is what makes the result interpretable and what you learn from whether or not it holds.

Underneath this sits the formal machinery. The **null hypothesis** is the statement that the change does nothing — that the two variants have identical underlying performance. The **alternative hypothesis** is that there's a real difference. The test never proves the alternative; it only measures how incompatible your data is with the null. That's a subtle but load-bearing distinction that recurs throughout this module.

Write the hypothesis down before you start, along with the metric, the effect size, the sample size, and the stop date. This is pre-registration, and it's the single most effective defense against the traps below. A hypothesis you can revise after seeing the data isn't a hypothesis — it's a description.

### 2. One Primary Metric, Plus Guardrails

Commit to exactly **one primary metric** before the test starts — the number the decision hangs on. This is the metric from your success brief ([Metrics, module 01](../metrics/01-defining-success.md)). One metric, chosen in advance, is what keeps the test honest.

Around it, define **guardrail metrics**: the things you refuse to break while chasing the primary. Latency, error rate, unsubscribe rate, refund rate, support ticket volume. A variant that lifts conversion 3% while doubling page-load time isn't a winner — it's a trade you'd want to make on purpose, not by accident. Guardrails are monitored throughout, but the decision still hangs on the pre-committed primary.

Why not just watch twenty metrics and act on whichever moves? Because of the mathematics of multiple comparisons. If you test one metric at the 5% significance level and the change truly does nothing, you have a 5% chance of a false positive. But if you test **twenty independent metrics** each at the 5% level, and the change truly does nothing, the probability that **at least one** crosses the significance line is:

$$1 - (0.95)^{20} \approx 0.64$$

That's roughly a **64% chance** of at least one false positive when there's no real effect at all. This is why "we looked at everything and this one was significant" is not evidence — with twenty metrics and no real effect, you're more likely than not to find a "winner" anyway, and the odds only climb as you add metrics. Guardrails and secondary metrics generate hypotheses and catch damage; only the pre-committed primary generates a conclusion.

### 3. Significance, Power, and the Two Kinds of Error

Four quantities determine the shape of your test, and you settle all of them **before** you start: your error tolerances, the smallest effect worth acting on, and the effect your sample can actually detect. Together they tell you how much data you need — and whether you can get it.

**Significance level (α).** Conventionally 0.05. This is your tolerance for a **Type I error** — a false positive, declaring a winner when the variants are truly identical. Setting α = 0.05 means that on a test where the null is true, you accept a 5% chance of wrongly rejecting it.

**Power (1 − β).** Conventionally 0.80. This is the probability the test **detects a real effect** of the size you care about, when such an effect genuinely exists. A **Type II error** (rate β) is a false negative — missing a real effect. Power of 80% means that even a correctly run test of a genuinely better variant will fail to reach significance 20% of the time. That number surprises people, and it's why a single non-significant result is weak evidence of no effect (module 03 lives here).

**The smallest effect worth acting on.** A product decision, not a statistical one: the smallest true improvement that would justify shipping, given what the change costs to build, maintain, and explain. You set it from the economics of the decision — before you know anything about your traffic.

**Minimum detectable effect (MDE).** A property of the test design: the smallest true effect the test will detect with the power you chose, given the baseline rate, α, and the sample you can collect. It isn't something you pick — it falls out of the sample size. Smaller MDE means a larger sample; recall from module 01 that sample size scales with roughly the inverse square of the effect.

The two are easy to blur because sample-size calculators ask for a "minimum detectable effect" as an input. What you type there should be the smallest effect worth acting on; the calculator then tells you the sample needed to make the test's MDE that small. **The test is only fit for the decision if its MDE is at or below the smallest effect worth acting on.** If it's above, a real, worthwhile improvement can easily come back "not significant."

A short example. A sign-up step converts at 30%. The team decides a lift of 2 percentage points (to 32%) would be worth shipping. Over a two-week test they can get about 2,600 users per arm. At α = 0.05 and 80% power, that sample has an MDE of about 3.6 points — so a genuine 2-point improvement would reach significance only about 35% of the time. Detecting 2 points with 80% power needs roughly 8,200 users per arm, or a bit over six weeks at that traffic. The honest options are to run longer, find a more sensitive metric closer to the change, or accept that this test can't settle the question and decide on other evidence (module 01 and module 03). What isn't honest is quietly raising the "worthwhile" bar to 3.6 points so the test looks adequately powered.

The **p-value** is the statistic that ties α to your data. The repo's canonical, plain-language definition — and the crucial point that it is *not* "the probability the result happened by chance" in the loose sense people usually mean — lives in [Metrics, module 03](../metrics/03-acting-on-data.md#understanding-statistical-significance). Read it there; this module builds on it rather than restating it.

One more definition worth stating correctly, because it's misread constantly: a **95% confidence interval** does *not* mean there's a 95% probability the true effect lies inside it. The true effect is a fixed number, not a random one — it's either in the interval or it isn't. The correct reading is procedural: if you repeated the whole experiment many times, about 95% of the intervals you'd construct would contain the true value. The interval measures the precision of your estimate, and module 03 leans on it heavily.

### 4. Validity Trap: Peeking

Peeking — also called optional stopping — is checking the results repeatedly as data accumulates and stopping the moment you see p < 0.05. It feels responsible. It quietly destroys the test.

Here's why. The 5% false-positive rate assumes you look **once**, at the pre-planned sample size. Every additional look is another chance for random noise to wander across the significance line. The p-value fluctuates as data comes in; under the null, it will dip below 0.05 sometimes purely by chance and then climb back. If your rule is "stop the first time I see significance," you're selecting exactly those random dips. With enough peeks, you're essentially **guaranteed** to cross the p < 0.05 line eventually even when there is no effect whatsoever — so a test run this way can have a true false-positive rate far above the 5% you think you're running at.

The fixes:

- **Decide the sample size and stop date in advance, and look once, at the end.** This is the simplest correct approach and the default you should reach for.
- **If you genuinely need to monitor continuously,** use a method built for it — sequential testing or always-valid p-values / confidence sequences, which adjust the threshold to account for repeated looks. But you cannot bolt continuous monitoring onto a fixed-horizon test; the method has to be chosen up front.

Watching guardrails for catastrophic damage is fine — that's a safety check, not a stopping rule for the primary. The discipline is: monitor for disasters, but decide the primary metric once, at the planned end.

### 5. Validity Trap: HARKing

HARKing — **H**ypothesizing **A**fter the **R**esults are **K**nown — is running the test, seeing which segment or metric happened to move, and then writing that up as if it had been the hypothesis all along. "We found that enterprise users on mobile converted 12% better" — when "enterprise users on mobile" was one of forty slices you checked after the fact.

The reason this is fatal: the p-value is only meaningful for a hypothesis chosen **independently of the data**. When you pick the hypothesis by scanning the results for whatever looks significant, you've run the multiple-comparisons machine from concept 2 without accounting for it — you looked at forty slices and reported the one that lit up. That result carries essentially no evidential weight, no matter how small its p-value looks in isolation.

The distinction that keeps you honest is **confirmatory versus exploratory**:

- **Confirmatory analysis** tests the hypothesis you pre-registered. Its p-value means what it says.
- **Exploratory analysis** roams the data looking for patterns. This is legitimate and valuable — it's how you generate your *next* hypothesis. What makes it legitimate is labeling it as exploratory and treating its findings as leads to be confirmed in a fresh test, never as conclusions.

HARKing is what happens when exploratory findings are dressed up as confirmatory ones. The fix isn't to stop exploring — it's to be scrupulous about which hat you're wearing, and to confirm exploratory leads in a new experiment before you believe them.

### 6. Other Threats Worth a Glance

A few more failure modes to recognize, even if this module doesn't dwell on them:

- **Sample ratio mismatch (SRM).** You split traffic 50/50 but the data arrives 52/48. That imbalance means something in the assignment or logging is broken, and it silently biases the result. A quick chi-square check on the split is a standard sanity test — a failed SRM check invalidates the experiment until you find the cause.
- **Novelty and primacy effects.** A new UI can spike (novelty) or dip (primacy, from disrupted habits) in the first days, then settle. Short tests can measure the transient instead of the steady state.
- **Interference between arms.** If users in the two groups affect each other — social features, shared marketplaces, shared resources — the arms aren't independent and the standard analysis overstates certainty.

You don't need to master all of these to run a valid test. You need to know they exist so a strange result prompts "is my experiment broken?" before "what a fascinating finding."

---

## In Practice

### The Experiment Design Doc

Fill this out **before** you write any experiment code. Writing it is what forces the pre-commitment that defeats peeking and HARKing.

```
## Experiment: [Name]

**Hypothesis:**
If we [change], then [primary metric] will [direction] by at least
[smallest effect worth acting on], because [mechanism].

**Primary metric:** [The one number the decision hangs on. Baseline value?]

**Guardrail metrics:** [What we refuse to break: latency, errors,
unsubscribes, refunds, ...]

**Statistics (set now, not later):**
- Significance level (α): [usually 0.05]
- Power: [usually 0.80]
- Smallest effect worth acting on: [the lift that would justify
  shipping — a product judgment, set before looking at traffic]
- Required sample size per arm: [from a calculator, entering the
  smallest effect worth acting on]
- Available sample per arm by the stop date: [from real traffic]
- MDE at the available sample: [if larger than the smallest effect
  worth acting on, this test can't settle the decision — run longer,
  change the metric, or decide on other evidence]
- Planned stop date / sample: [the point we analyze — and we look ONCE]

**Assignment:** [How users are randomized; stable per user? SRM check planned?]

**Analysis plan:**
- Confirmatory: [the pre-registered primary-metric test]
- Exploratory: [segments/secondaries we'll look at — labeled as
  hypothesis-generating, to be confirmed in a fresh test, never
  reported as conclusions]
```

The value isn't the document — it's that filling it in forces every decision that the validity traps exploit to be made before you can see the data. Once the results are in front of you, your judgment is compromised; the design doc is you protecting yourself from your future, motivated self.

---

## Common Mistakes

**Deciding the metric after seeing the results.** The purest form of HARKing. If the primary metric isn't written down before the test starts, the test can't be trusted — you'll unconsciously anchor on whatever moved.

**Stopping the test the moment it looks significant.** Peeking. The result that looks significant early will often regress; you're harvesting noise. Set the stop point in advance and honor it, or use a method designed for continuous looks.

**Reporting the one metric that moved out of twenty.** A ~64% chance of at least one false positive across twenty null metrics, presented as a discovery. Pre-commit to one primary; treat the rest as guardrails and exploratory leads.

**Treating the MDE as the effect you care about.** The smallest effect worth acting on comes from the decision; the MDE comes from your sample. Confusing them hides an underpowered test — "we powered it for our MDE" says nothing if the MDE is bigger than any improvement you could realistically hope for.

**Misreading the confidence interval.** Treating "95% CI" as "95% probability the truth is in here." It's a statement about the procedure across many repetitions, not about this one interval. The distinction matters when you interpret a wide interval in module 03.

**Skipping the sample-ratio sanity check.** A 50/50 split that arrives 55/45 is a red flag that assignment or logging is broken. Analyzing it anyway means trusting a biased result.

**Treating exploratory findings as conclusions.** Slicing the data forty ways and believing the slice that lit up. Exploration generates your next hypothesis; it doesn't confirm this one.

---

## Practice

1. Take an experiment your team is about to run (or recently ran) and fill in the design doc above from memory. Which fields can you answer, and which were never decided in advance? Every blank is a place a validity trap could have entered.

2. Find a "significant" result someone on your team has cited. Ask two questions: was the metric pre-committed, and was the test analyzed once at a planned stop, or watched until it looked good? If either answer is no, how much should you trust the result?

3. Compute the multiple-comparisons risk for your own dashboards. If a launch review looks at 10 metrics each at the 5% level, the chance of at least one false positive under no real effect is 1 − 0.95¹⁰ ≈ 0.40. Decide, in advance, which single metric would actually decide the call.

4. For a test you're planning, write down the smallest effect worth acting on *before* you look at traffic. Then compute the MDE your real traffic gives you by the planned stop date. If the MDE is larger, write down which honest option you'll take: run longer, change the metric, or decide on other evidence.

---

## Resources

- [How Not to Run an A/B Test](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) — Evan Miller. The clearest short explanation of why peeking at results inflates your false-positive rate, with the simulations to prove it. Required reading before you run a fixed-horizon test.
- [Trustworthy Online Controlled Experiments](https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59) — Ron Kohavi, Diane Tang, Ya Xu. The definitive reference on experiment design: guardrail metrics, sample ratio mismatch, novelty effects, and the trustworthiness checks that separate real results from artifacts. Chapters 1–5 cover everything in this module in depth.
- [HARKing](https://en.wikipedia.org/wiki/HARKing) — A concise reference on Hypothesizing After the Results are Known, including the original Kerr (1998) framing and why post-hoc hypotheses invalidate the statistics that appear to support them.

---

## What's Next

Even a perfectly designed experiment usually doesn't end with a clean, significant win. It ends underpowered, flat, mixed, or ambiguous — and you still have to make a call. The final module is about deciding well when the statistics won't decide for you: [How to Ship Without Statistical Significance](03-shipping-without-significance.md).
