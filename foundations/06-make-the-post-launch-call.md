# Unit 6: Make the Post-Launch Call

> **The decision:** Should the team keep, revise, roll back, or investigate the change?

**Time:** about 90 minutes · **Evidence:** Stage 3: Rollout results, linked **after step 1** below · **Output:** a decision note

Results rarely arrive as a clean verdict. In this case the primary metric and the guardrail pull in different directions, the release bundled several changes, and some of the most relevant numbers are small. Your job is to make a call anyway and to be exact about how sure you are.

---

## Step 1: Record your prediction first

If you wrote a prediction in Unit 5, find it and don't change it. If you didn't, write one now, before opening the results:

- the change you expect in the primary metric (a point estimate and a range)
- the change you expect in the guardrail
- what you'd decide if the result came in above, inside, or below your range

Date it and save it somewhere you can't quietly edit, such as a commit, a message to yourself, or a note with a timestamp. Without a written prediction, you'll read the results as if you'd expected them all along.

**When your prediction is written down:** open [Stage 3: Rollout results](case/stage-3-rollout-results.md).

---

## Core reading

**[How to Ship Without Statistical Significance](../topics/experimentation/03-shipping-without-significance.md)**, *Core Concepts* 2–4 and 7 (about 15 minutes).

**Read it with this question:** *What range of true effects does each interval allow, and what does a wrong decision cost in each direction?*

**How it helps:** concept 2 shows you how to read the primary and guardrail as ranges rather than verdicts. Concept 3's four inputs are the structure of your reasoning. Concept 4's table maps result shapes to typical actions. Concept 7 is the reason the note records uncertainty, not just a decision.

*Optional:* *Core Concepts* 1–2 of [How to Act on Data](../topics/metrics/03-acting-on-data.md), on causation and the three questions, if you want a refresher before you interpret the breakdowns.

---

## Assignment

1. **Compare the results with your prediction and your plan.** Where were you right? Where were you wrong, and what does that tell you about your read of the evidence in Units 1–3? Check your Unit 5 stop conditions against the safety monitoring data: which ones can you evaluate, and what data would the rest have needed? If the shipped scope differs from your Unit 4 scope, note how, then review the release that actually shipped.
2. **Recompute the headline numbers** from the counts on the results page: the primary rate in each arm, the difference, and the guardrail rates. Confirm they match the page.
3. **State what the design can and can't establish.** Separate what the randomized comparison supports from what the breakdowns only suggest.
4. **Weigh the tradeoff.** Put the gain and the risk in the same units, for example per 1,000 invited recipients. Then say how much each side's uncertainty matters.
5. **Decide:** keep, revise, roll back, or investigate. A combination is fine if it's specific. Name one attractive alternative you rejected, and why.
6. **Write what would change the decision**, and the next action with an owner and a date.

---

## Output: decision note

```
## Decision Note: [name], [date]

**Prediction vs result:** [what you predicted, what happened, what you learned]

**Hypothesis:** [from Unit 5]
**Primary metric:** [definition], baseline [x], result [control vs treatment,
  difference, interval, which interval and why]
**Guardrail:** [definition], result [rates, interval, breakdown]
**Confidence in causation:** High / Medium / Low, and for which claim
**Why we believe this:** [what the design supports; what it doesn't]

**Decision:** [keep / revise / roll back / investigate, specifically]
**Rejected alternative:** [one attractive option and why not]
**Remaining uncertainty:** [what we still don't know and how much it matters]
**What would change this decision:** [specific evidence]
**Next action:** [what, who, by when]

**What we learned:** [one or two sentences]
```

This extends the [Decision Log](../templates/decision-log.md) with the prediction, the rejected alternative, and the conditions that would reverse the call.

---

## Check your work, then assess the whole project

1. Check your note against the **Interpretation of results** row of the [rubric](rubric.md).
2. Then read the [worked submission](worked-submission.md), which has all six outputs for this case and the reasoning behind them. It shows one defensible path, not the answer key. The rubric lists alternative decisions that earn full credit.
3. Score yourself on each of the five criteria in the [rubric](rubric.md), using your six outputs as the evidence. Where you score lower than the worked submission, decide whether that's a reasoning gap or a legitimate difference in judgment. The rubric explains how to tell.

---

## Applying this at work

Schedule the decision meeting before launch, bring the decision note as a draft with the numbers filled in, and add it to the team's decision log afterward. The prediction matters even more at work, where nobody else will notice if you quietly revise what you expected.

**Previous:** [Unit 5](05-ship-and-observe.md) · **Back to:** [Foundations syllabus](./) · **Optional next:** [Unit 7: Decide whether a model belongs](07-decide-whether-a-model-belongs.md), the start of the optional AI module
