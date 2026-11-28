# When to Experiment — and When Not To

> The default advice is "when in doubt, A/B test it." For most engineers at most companies, that advice is wrong more often than it's right — not because experiments are bad, but because a valid experiment has a cost that most products can't pay.

An experiment is a tool with a price. Running one means building a variant, splitting your users, holding back the change from half of them, waiting for the result, and interpreting it honestly at the end. When you have the traffic and the stakes to justify all of that, an experiment is the most reliable way to know whether a change actually worked. When you don't, running one anyway produces a number that looks like evidence and isn't — which is worse than having no number at all.

This module is about the question that comes before "how do I design the test?" It's the prior question: is an experiment the right tool here at all? Getting this decision right is what separates engineers who use experimentation as a discipline from engineers who use it as a ritual.

---

## Why This Matters

Product engineering is about owning outcomes, and the cleanest proof that you own an outcome is showing that your change caused it. Experiments are how that proof gets made. So there's a strong pull, once you internalize outcome ownership, to want to test everything.

That pull is a trap for anyone working on a product without enormous traffic — which is almost everyone. A test that can't reach statistical power in a reasonable timeframe doesn't give you weak evidence; it gives you misleading evidence, because underpowered tests that happen to cross the significance line overstate the effect, and the temptation to peek early makes it worse (module 02 covers why). The engineer who runs a three-week test on 400 users and ships the "winner" has not been more rigorous than the engineer who used judgment. They've been less rigorous while looking more rigorous, which is the most expensive kind of mistake.

The skill this module builds is knowing which situation you're in. On a high-traffic surface with an isolated change and a real decision riding on it, experiment. On a low-traffic product, an early-stage bet, or a change where the result wouldn't alter what you do, reach for something else. Making that call well is itself a mark of product judgment.

---

## Core Concepts

### 1. The Real Cost of an Experiment

An experiment is never free. Before you run one, account for four distinct costs:

- **Build cost.** You have to implement the variant, wire up randomized assignment that's stable per user, and instrument the metric well enough to trust it. That's real engineering, often more than the feature itself for a small change.
- **Holdback cost.** For the length of the test, half your users don't get the thing you believe is better. If you're right, that's foregone value; if the change is a fix for something painful, the holdback has a human cost.
- **Time-to-learning cost.** You can't act on the decision until the test concludes. A test that runs six weeks is a six-week delay on every downstream decision that depends on the answer.
- **Decision cost.** Someone has to interpret the result honestly, including the discipline not to torture the data until it confesses. That discipline is scarce and easy to skip under deadline pressure.

None of these costs is a reason not to experiment. They're the price you weigh against the value of the evidence. The mistake is treating experiments as costless and running them by reflex.

### 2. Sample-Size Realities for Small Products

The arithmetic of statistical power is unsentimental, and it's where most "let's A/B test it" plans quietly die.

The sample size a test needs is driven by two things: your baseline rate and the size of the effect you want to detect. The smaller the effect, the more users you need — and the relationship is punishing. Required sample size scales with roughly the **inverse square** of the effect: to reliably detect an effect half as large, you need about **four times** the users.

A concrete anchor. Suppose your baseline conversion is 5% and you want to detect a one-percentage-point improvement (5% → 6%) at 95% confidence and 80% power. Plugging that into a standard sample-size calculation gives roughly **8,000 users per variant** — about 16,000 total. If you instead want to detect a half-point lift (5% → 5.5%), you need roughly four times that: on the order of 32,000 per variant.

Now put that against real traffic. A product with 500 conversions a week would need over seven months to accumulate 16,000 conversions across both arms — and that's for a fairly generous one-point effect. Most real feature effects are smaller. For a large swath of products, the honest conclusion is that a properly powered A/B test on the metric you care about would take longer than the decision is worth.

Before committing to a test, put your actual numbers into a sample-size calculator (see Resources). If the answer is "this runs for eight months," the experiment isn't rigor — it's a way to avoid deciding.

### 3. When Qualitative Beats Quantitative

When you don't have the traffic for a powered test, the alternative isn't guessing — it's a different kind of evidence. Qualitative research is not a consolation prize for products too small to experiment; for several kinds of question it's simply the better tool.

Reach for qualitative methods — user interviews, moderated usability sessions, session recordings — when:

- **Your sample is too small for a powered test.** Five moderated sessions will teach you more about why a new flow confuses people than an underpowered experiment ever could, and they take days, not months.
- **The question is "why," not "how much."** Experiments tell you whether a metric moved. They almost never tell you why. When you don't yet understand the mechanism, measuring it precisely is premature.
- **You're pre-product-market-fit or directionally lost.** Early on, you're not optimizing a known funnel — you're searching for one. Optimization tools applied to a product that hasn't found its shape produce precise answers to the wrong questions.
- **The change is a whole new experience, not an isolated tweak.** A/B tests are strongest on self-contained changes. A fundamentally new workflow is better learned by watching a handful of people use it than by splitting traffic across two experiences that differ in a hundred ways at once.

The [User Research](../user-research/) topic covers how to run these sessions and turn them into product decisions. The key mindset shift: qualitative and quantitative evidence answer different questions, and on a small product the qualitative question is usually the one you actually need answered.

### 4. The Middle Ground Between "A/B Test" and "Just Ship It"

The choice isn't binary. Between a fully powered controlled experiment and shipping on pure judgment sits a range of options that trade rigor for speed and cost:

- **Staged rollout with monitoring.** Ship to 5%, then 25%, then 100%, watching your guardrail metrics at each step. You don't get a clean causal estimate, but you catch disasters cheaply and you ship faster.
- **Cohort comparison.** Apply the change to everyone from a date forward and compare later cohorts to earlier ones. Weaker than randomization (cohorts differ for other reasons) but often the only feasible option on low traffic, and honest about its limits.
- **Fake-door / painted-door test.** Before building anything, put the entry point in front of users and measure whether they try to walk through it. Cheap signal on demand, no full implementation required.
- **Ship reversibly and watch.** For a cheap, reversible change, shipping to everyone and monitoring is often the right call — the cost of being wrong is a revert, which is smaller than the cost of a two-month test.

Match the tool to the stakes and the reversibility, not to how sophisticated it makes you look.

### 5. The Test That Wouldn't Change Your Decision

The single best filter: **an experiment is only worth running if the result could change what you do.** This is the value-of-information question. If you'll ship the change regardless of the outcome — because it's a fix you're committed to, or a strategic bet that doesn't hinge on a conversion delta — then the experiment buys you nothing but delay and a number to point at.

Before running any test, answer in writing: "What would I do if it wins? What would I do if it loses? What would I do if it's inconclusive?" If those answers are the same, or if the "loses" answer is "ship it anyway," you already have your decision. Spend the experiment's cost somewhere it can actually move you.

---

## In Practice

### The "Should We Experiment?" Checklist

Before committing to an A/B test, walk this checklist. A "no" on any of the first three is a strong signal to reach for an alternative.

```
## Should we run an experiment?

1. Traffic: Can we reach the required sample size in <4 weeks?
   (Put the baseline and the smallest effect worth acting on into a
   sample-size calculator — calculators call this input the minimum
   detectable effect.)
   → No: use qualitative research or a cohort comparison instead.

2. Isolation: Is the change self-contained — no spillover to users
   outside the experiment?
   → No: an A/B test won't cleanly isolate the effect. Consider staged rollout.

3. Decision leverage: Would a different result lead to a different action?
   → No: you've already decided. Ship (reversibly) and skip the test.

4. Stakes: Is the decision important enough to justify the build,
   holdback, and delay?
   → No: use judgment and monitor. Save experiments for consequential calls.

5. Metric: Do we have one clear, well-instrumented primary metric?
   → No: fix the instrumentation first (see Metrics). A test on a
     metric you don't trust is theater.
```

If you clear all five, you have a candidate for a real experiment — proceed to module 02 to design it well. If you don't, you've saved yourself a costly test that would have produced a misleading number.

---

## Common Mistakes

**Experimenting by reflex.** Treating "A/B test it" as the automatically rigorous answer, without checking whether the traffic exists to make the test meaningful. On most products, most of the time, it doesn't.

**Ignoring the holdback cost.** Forgetting that while the test runs, half your users are deprived of a change you believe helps them. For a painful bug fix or an obvious improvement, the "rigorous" test can be the unethical choice.

**Running underpowered tests and trusting the winner.** A test that can't reach power will still, sometimes, cross the significance line — and when it does, it overstates the effect. A precise-looking number from an underpowered test is more dangerous than an honest "we don't know."

**Using experiments to avoid deciding.** "Let's test it" can be a way to defer a hard call indefinitely. If you'd ship the change regardless of the result, the test is procrastination wearing the costume of rigor.

**Dismissing qualitative evidence as unrigorous.** Five user interviews are not "just anecdotes." For understanding why something happens — and on a product too small to test — they are frequently the most reliable evidence available.

---

## Practice

1. Take a change your team is currently planning to A/B test. Put the real baseline and the smallest effect worth acting on into a sample-size calculator. How long would the test actually need to run at your current traffic? If the answer is more than four weeks, what would you do instead?

2. For a recent decision your team made "because the data said so," ask: would a different result have led to a different action? If not, the experiment was decoration. Identify one upcoming decision where the answer is genuinely yes — that's where your experimentation budget belongs.

3. Pick a question your team currently frames as quantitative ("does the new onboarding convert better?"). Reframe it as a qualitative one ("where and why do people get stuck in the new onboarding?"). Which version, answered well, would actually change what you build next?

---

## Resources

- [Evan Miller's Sample Size Calculator](https://www.evanmiller.org/ab-testing/sample-size.html) — Free. Put your baseline and minimum detectable effect in and see how many users a powered test actually needs. The fastest way to find out whether an experiment is feasible on your traffic.
- [The Surprising Power of Online Experiments](https://hbr.org/2017/09/the-surprising-power-of-online-experiments) — Ron Kohavi & Stefan Thomke, HBR. Makes the case for experimentation at scale while being honest about the infrastructure and traffic it takes — useful for calibrating when you have the conditions and when you don't.
- [Which UX Research Methods?](https://www.nngroup.com/articles/which-ux-research-methods/) — Nielsen Norman Group. A map of qualitative and quantitative methods across the product lifecycle. The clearest guide to picking the right kind of evidence for the question you're actually asking.

---

## What's Next

If you've decided a test is worth its cost, the danger shifts from "should I?" to "am I doing it right?" A badly designed experiment produces a confident number built on a broken foundation. The next module covers the design choices that make a result trustworthy — and the specific, named ways experiments lie to you: [How to Design a Valid Experiment](02-designing-valid-tests.md).
