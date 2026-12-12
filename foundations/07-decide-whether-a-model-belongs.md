# Unit 7: Decide Whether a Model Belongs

> **The decision:** Does this request call for a model at all, and if so, for which task and with how much freedom?

**Time:** about 75 minutes · **Evidence:** sections 1–7 of [Stage 4: The summary request](case/stage-4-the-summary-request.md) · **Output:** a model-fit brief

*The AI module (optional). Units 7–9 repeat the Foundations loop for a feature built on a model. You can do them without your Unit 1–6 outputs.*

The request arrives as a capability: "add AI summaries." A demo worked on three threads its author chose. Your job in this unit is to find the task underneath the request, measure how it's done today, and decide what the smallest thing is that would help. A model may be part of the answer. It shouldn't be the starting point.

---

## Core reading

**[When a Feature Should Use a Model](../topics/building-ai-features/01-when-a-feature-should-use-a-model.md)**, *Core Concepts* 2–5 and the *Model-Fit Brief* (about 20 minutes).

**Read it with this question:** *If a summary is wrong, who finds out, when, and how would the reader have checked it?*

**How it helps:** concept 2 gives you the two tests for a wrong answer (how costly, how easy to catch). Concept 3 lists the simpler tools to rule out first. Concept 4's job sentence is the first line of your brief, and concept 5 asks what happens when the model isn't available.

*Optional:* [Example 6](../topics/product-sense/examples.md) in the product sense worked examples, which runs the same decision on a different request.

---

## Assignment

1. **State the task without mentioning a model.** Who is trying to do what, how often, and what do they need at the end? Use the interviews in section 4. Note where interviewees want different things.
2. **Size who has the task.** Use section 3, and keep the units straight: members, first views, and threads are different counts. Which group is larger, the one the request names or another one? What does the evidence say about each?
3. **Describe how it's done today, with numbers.** Use section 6. This is the baseline any feature has to beat.
4. **Sort the inputs.** Use the 150-thread sample in section 5. For what share of long threads would a newcomer's need be met by something that already exists or by a simple change? For what share is there nothing to summarize?
5. **Compare the options.** Take at least three from section 7, including the cheapest one that would help and one that uses a model. For each: what share of the need it covers, what it costs, what could go wrong, and how a reader would notice.
6. **Write the job sentence and the wrong-answer line** for the model option you'd consider: given what, produce what, so the reader can do what, and they check it how. Then name the worst kind of wrong answer and what it would cost.
7. **Recommend.** Say what to build this cycle, what to leave out, and what evidence would change your mind. Fit it in 15 working days.

---

## Output: model-fit brief

```
## Model-Fit Brief: [name]

**The request as it arrived:**
**The task, without the model:** [who, what, how often, what they need at the end]

**Who has this task:**
- [Group, count, unit, source]
- [Group, count, unit, source]

**How it's done today (baseline):**
- [Measure, value, unit, source]

**What the inputs look like:** [shares from the sample, and what each kind needs]

**Options compared:**
| Option | Share of the need it covers | Cost (days) | What can go wrong | How the reader would notice |
|--------|-----------------------------|------------:|-------------------|-----------------------------|
|        |                             |             |                   |                             |

**If a model is used:**
- Job: Given [input], produce [output], so the reader can [next action]. They check it by [how].
- Worst wrong answer, and what it costs:
- What the reader gets when no summary is available:

**Recommendation:** [what to build this cycle, in what order]
**Left out, and why:**
**What we don't know:**
**What would change this recommendation:**
```

---

## Check your work

Check against the **Model fit** row of the [rubric](rubric.md):

- Does the brief describe the task in the newcomer's words (decisions, and what's waiting on them), not as "a summary"?
- Does it notice that most long-thread first views come from members who joined earlier, and say what that does and doesn't change?
- Is there a baseline with a unit: the share who reach the newest message, the time spent, the share of replies that re-raise something settled?
- Is at least one option with no model compared fairly, including what it would need from thread authors to work?
- Does the model option say how a reader checks a line, and what the worst error costs?
- Could someone disagree with the recommendation using the brief's own numbers?

---

## Applying this at work

Take the next "add AI" request on your team. Before discussing models, find fifty real examples of the input and read them, and find out how the task is done today and how long it takes. If nobody can give you either, that's the first finding to report.

**Previous:** [Unit 6](06-make-the-post-launch-call.md) · **Next:** [Unit 8: Build it and set the bar](08-build-it-and-set-the-bar.md)
