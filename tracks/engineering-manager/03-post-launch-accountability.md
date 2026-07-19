# Post-Launch Accountability

> Shipping is the beginning, not the end. The engineering manager who closes the loop — who knows what their team's features did, why, and what to do next — is operating in a fundamentally different mode than the one who treats launch as done. One is accountable for delivery. The other is accountable for outcomes.

Post-launch accountability is the discipline of following a feature to its conclusion: checking whether it worked, understanding why or why not, and making the next decision based on actual evidence. It's the behavior that closes the gap between delivery leadership and product engineering leadership.

For EMs, this is often the last habit to develop — and the most transformative when it does. Because once you're accountable for whether features worked, everything earlier in the process changes: how you specify, how you prioritize, how you talk to your PM. The post-launch habit is the anchor.

---

## The Accountability Gap

Most engineering work is evaluated at the point of delivery. Sprint closed. Release shipped. Incidents resolved. These are the natural endpoints of engineering accountability — and they're the wrong endpoints for product engineering accountability.

The product question isn't "did we ship it?" It's "did it work?"

These are genuinely different questions. A feature can ship on time, to spec, with no bugs — and fail completely to move the metric it was supposed to move. By delivery measures, the sprint succeeded. By product measures, the bet was wrong.

EMs who don't track post-launch outcomes don't know which situation they're in. They have shipping data but not product data. They can tell you how fast their team executes; they can't tell you whether the execution is producing value.

---

## Why EMs Are Positioned to Own This

Post-launch accountability sits naturally with EMs for reasons that have nothing to do with role definitions:

**You own the instrumentation.** Whether a feature has the telemetry to answer "did it work?" is an engineering decision. EMs who make instrumentation a definition of done — before launch, not after — create the conditions for post-launch accountability. EMs who don't make it part of the definition of done end up with features that are impossible to evaluate.

**You own the retrospective process.** Sprint retrospectives are an existing ceremony in your control. Adding one product question to the retrospective — "did the features we shipped this sprint produce the outcome we predicted?" — costs five minutes and changes the nature of the conversation.

**You're accountable for the team's output.** If the features your team builds don't work, that's ultimately an EM problem. Not because engineers executed badly, but because the decisions about what to build and how to evaluate it belong to the product engineering system — and you're part of that system.

**You outlast individual sprints.** PMs sometimes change teams, shift focus, or move on. The EM is the institutional memory for what the team shipped and what happened. That continuity is valuable — but only if you're tracking outcomes across sprints, not just delivery within them.

---

## Instrumentation as Definition of Done

The most structural change available to an EM: make instrumentation part of the definition of done.

Before it's done: "Does this feature have the telemetry to answer whether it worked? Can we measure adoption? Can we see whether users who used this feature had better retention? If not, it's not done."

This is a conversation that most EMs haven't had with their teams — because it's a product conversation, not a delivery conversation. But it's entirely within the EM's authority to have it, and it changes the default behavior in the sprint permanently.

**The practical test:** for any significant feature, ask before launch:
- Can I query how many users have used this feature?
- Can I measure whether users who used it did differently on the metric we're trying to move?
- Can I see where users drop off if there's a flow?

If the answers are no, the feature isn't instrumented well enough to evaluate. That's a scope item for the sprint, not an afterthought.

---

## The Post-Launch Review

The post-launch review is the most direct form of outcome accountability. Not a retrospective on how the sprint went — a review of what the feature actually did.

**When:** 30 days after launch for significant features. 90 days for features with slower adoption curves.

**Who:** the EM, the PM, and the engineer(s) who built it. Not a big meeting — a focused conversation about the data.

**The structure:**

```
## Post-Launch Review: [Feature Name]

**What we predicted:**
[The hypothesis: metric, threshold, timeframe]

**What happened:**
[The actual data: metric, movement or lack of movement, adoption]

**Why (hypothesis):**
[The most likely explanation for the outcome]

**What we learned:**
[About the user problem, the solution, the launch, or the metric]

**Decision:**
[Iterate / fix / conclude / move on — and specific next action]
```

The review doesn't need to be long. It needs to be honest and conclusive. A ten-minute conversation that produces a clear decision is more valuable than a long retrospective that ends ambiguously.

---

## When Features Don't Work

The post-launch review's most important moment: when the metric didn't move.

The natural instinct is to rationalize: the feature was too new to evaluate, the launch wasn't broad enough, the metric is the wrong one. Sometimes these explanations are true. Often they're not. The discipline is to investigate rather than explain away.

**The four questions:**

**Was the problem real enough?** Users had the feature available and didn't use it. Maybe the problem wasn't significant enough to drive behavior change. What did the adoption data show? Did users encounter it and skip it, or never encounter it at all?

**Was the solution right?** Users tried the feature but it didn't solve the problem as designed. Where did they drop off? What's the most common failure mode?

**Was the launch right?** Users didn't know the feature existed. What was the discoverability? What did we tell users? Where in the product did we surface it?

**Was the metric right?** The feature worked, but we measured the wrong thing. Is there any signal — support volume, qualitative feedback, secondary metrics — that suggests the feature is being used in ways the primary metric doesn't capture?

Each answer suggests a different next step. Together, they produce a genuine conclusion rather than a comfortable ambiguity.

---

## Making the Conclusion Visible

Post-launch accountability only closes the loop if the conclusion is actually recorded and acted on.

**The three outcomes:**

**Iterate.** The feature is in the right direction but not far enough. There's a specific change — to the design, the copy, the discoverability, the flow — that's likely to move the metric. Commit to a specific iteration with a specific timeline.

**Fix and observe.** The problem is identified — the launch was wrong, the metric was wrong — and the fix is low-cost. Make the fix and check the metric again in 30 days.

**Move on.** The bet was wrong. The problem wasn't real enough, or the solution was wrong in a way that would require rebuilding. Document the conclusion explicitly — "we built this, it didn't work, here's what we learned" — and move resources to the next bet.

"Move on" is the hardest conclusion to reach, and the most important to be willing to draw. Features that failed but are never officially concluded live in the product as maintenance burden, as user confusion, and as evidence that the team can't make product bets honestly. The ability to conclude "this didn't work" is part of what makes the next bet more credible.

---

## The EM's Accountability Statement

Once you've established post-launch accountability as a habit, you can make it explicit with your PM and stakeholders. Not as a declaration — as a norm you're establishing:

"I'd like to make sure we're tracking outcomes for the features we ship, not just delivery. Can we add a 30-day review to each significant feature launch as part of our process? I'll own pulling the data; you'll own the product interpretation."

This conversation formalizes what should already be happening. It makes the shared accountability visible. And it changes the nature of your PM relationship — from "EM executes, PM evaluates" to "both of us are responsible for whether this worked."

---

## In Practice

### The Instrumentation Checklist

Before any feature is called done:

```
☐ Can we measure how many users have used this feature?
☐ Can we segment by user type / cohort / plan?
☐ Can we see the step-through rate if there's a flow?
☐ Can we tie usage to the metric we're trying to move?
☐ Is there a dashboard or query that will surface this data without a new analytics request?
```

If any answer is no, add the instrumentation before launch.

### The Feature Accountability Ledger

A running shared doc for your team that tracks significant features:

```
| Feature | Launch Date | Success Metric | Predicted | Actual | Conclusion | Date |
|---------|-------------|----------------|-----------|--------|------------|------|
```

One row per feature. Updated at the 30-day mark. Visible to the whole team. The ledger is the artifact that makes outcome accountability a team habit rather than an individual practice.

---

## Common Mistakes

**Scheduling the review but not preparing the data.** The post-launch review is only useful if someone has pulled the actual numbers before the conversation. Assign that clearly — otherwise the meeting happens without the data and nothing is concluded.

**Making the review about blame.** Post-launch accountability is a learning system, not an evaluation system. The question is "what did we learn?" not "who got it wrong?" If engineers experience the review as judgment, they'll stop engaging honestly.

**Only doing reviews for features that succeeded.** The features that didn't work are where the learning lives. If post-launch reviews only happen when the metric moved, you're celebrating rather than evaluating.

**Not acting on the conclusion.** A review that ends with "the metric didn't move but we're moving on to the next thing" without a documented decision is a performance of accountability, not the practice of it. Every review needs a conclusion and a next step.

---

## Practice

1. Pick one feature your team shipped in the last 60 days. Pull the data. Can you answer whether the metric moved? If not, what would you need to instrument to answer the question for the next feature?

2. Run your first post-launch review with your PM. Use the structure from this module. What conclusion do you reach? What does the decision tell you about how you'll spec the next feature in this area?

3. Add one post-launch question to your next sprint retrospective: "Did the features we shipped this sprint solve the problems we set out to solve? What's one thing we'd do differently in hindsight?" Note what surfaces.

---

## What's Next

You've now completed the Engineering Manager track: building the PM-EM product partnership, creating a product-thinking culture across your team, and closing the loop with post-launch accountability. The shared topics are where the frameworks behind these behaviors live — start with [Metrics](../../topics/metrics/README.md) for the quantitative side, and [Leadership](../../topics/leadership/README.md) for the influence and culture skills. If you haven't worked through [Product Sense](../../topics/product-sense/README.md) yet, that's the foundation for the product orientation this track assumes.
