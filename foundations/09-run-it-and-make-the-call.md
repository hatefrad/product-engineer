# Unit 9: Run It and Make the Call

> **The decision:** Four weeks in, should the feature be kept, changed, replaced with something simpler, or removed?

**Time:** about 90 minutes · **Evidence:** Stage 5: Summary results, linked **after step 1** below · **Output:** a decision note

Results for a model-backed feature rarely arrive as a clean verdict, and the feature itself can change after launch without anyone on the team deploying anything. Four weeks after release, your job is to judge adoption, quality, cost, and the outcome the feature was meant to improve, then decide what to do and say what you'd put in place.

---

## Step 1: Record your prediction first

If you wrote a prediction in Unit 8, find it and don't change it. If you didn't, write one now, before opening the results:

- the share of eligible members who will try *Catch me up* (eligible: opened, for the first time, a thread the feature covers during the four-week rollout; tried: pressed the button at least once)
- the share of first-week users still using it in week 4
- reports per 100 summaries seen
- the change in new members posting within 7 days
- what you'd decide if each came in above or below your range

Date it and save it somewhere you can't quietly edit.

**When your prediction is written down:** open [Stage 5: Summary results](case/stage-5-summary-results.md).

---

## Core reading

**[After Launch: Adoption, Trust, and Cost](../topics/building-ai-features/05-after-launch.md)**, *Core Concepts* 1–5 (about 20 minutes).

**Read it with this question:** *Which of these numbers describe the feature, and which describe what members did because of it?*

**How it helps:** concept 1 separates trying from coming back, and requests from summaries seen. Concept 2 gives the signs of trusting too much and too little, both of which appear in the results. Concept 3 is the cost calculation in step 2. Concept 4 is the frame for what happened on 17 August, and concept 5 lists the four decisions open to you.

*Optional:* *Core Concepts* 2–4 of [How to Ship Without Statistical Significance](../topics/experimentation/03-shipping-without-significance.md), for reading the outcome in section 7.

---

## Assignment

1. **Compare the results with your prediction.** Where were you right and wrong, and what does that tell you about your Unit 7 and Unit 8 reasoning? If the shipped feature differs from your plan, note how, then review what actually shipped.
2. **Recompute the headline numbers** from the counts: the share who tried it, the share of requests that were seen, the reports per 100 summaries seen in each half of the period, the total cost, and the cost per summary seen and per summary that was used (a cited message opened, or a reply within 24 hours).
3. **Judge adoption.** Is this a novelty curve or steady use? Who is using it, compared with who the request was for?
4. **Read the trust signals.** How did source-opening change as members saw more summaries? What did members do after reporting a problem? For each, say what it could mean, what else could explain it, and what it means for the design.
5. **Work out what happened on 17 August.** Use the timeline, the reports by period, and the re-run of the evaluation set. What changed, what should have caught it and when, and what would you put in place?
6. **Read the outcome.** What does the randomized comparison support, and for which change? What do the reply review and the breakdown inside the treatment arm suggest, and why are they weaker?
7. **Decide:** keep and invest, change, replace with something simpler, or remove. Put the gain and the harm side by side. State what you're doing this week, what you're doing next cycle, a rejected alternative, and what would change the call.

---

## Output: decision note

```
## Decision Note: [name], [date]

**Prediction vs result:** [each predicted value, the result, and what the gap tells you]

**Adoption:**
- Tried: [count / eligible, %]
- Still using in week 4: [count / first-week users, %]
- Who uses it: [new members vs members who joined earlier]

**Requests:** [seen / failed / finished after leaving, with %]
**Cost:** total [ ], per summary seen [ ], per summary used [ ]

**Problems reported:** [per 100 summaries seen, each period, by kind]
**What changed on 17 August, and how we know:**
**What should have caught it:**

**Trust:**
- Checking sources: [evidence, and its limits]
- After a bad result: [evidence, and its limits]

**Outcome against control:**
- [Metric: control, treatment, difference, interval, what it supports]
- [Reply review: counts, and how far to trust it]

**Decision:** [Keep and invest / Change / Replace with something simpler / Remove]
**This week:**
**Next cycle:**
**Rejected alternative, and why:**
**Remaining uncertainty:**
**What would change this decision:**
**What we learned:**
```

---

## Check your work

1. Check your note against the **Operating judgment** row of the [rubric](rubric.md).
2. Then read the AI module section of the [worked submission](worked-submission.md#the-ai-module). It shows one defensible path, not the answer key.

Quick checks:

- Did you count outcomes over summaries seen, not over requests?
- Does the note say the posting-rate interval includes zero, and avoid claiming the feature raised activation?
- Does it use the evaluation re-run, and not only the before-and-after counts, to work out what changed in the middle of the period, and say what the re-run can't show?
- Does it name the control that was missing, and how many days the change went unnoticed?
- Does it treat cost as a number that was checked, whatever it concluded about it?
- Is the decision specific, dated, and reversible by evidence you name?

---

## Applying this at work

Find out whether the model-backed features your team runs call a pinned version or an alias, and when the evaluation set was last run. Put a review date in the calendar for the most recent launch, and bring the cost of a successful use to it.

**Previous:** [Unit 8](08-build-it-and-set-the-bar.md) · **Back to:** [Foundations syllabus](./)
