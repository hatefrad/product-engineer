# Unit 8: Build It and Set the Bar

> **The decision:** How should the feature be built, how good does it have to be, and what does the reader see when it isn't?

**Time:** about 2 hours · **Evidence:** sections 8–9 of [Stage 4: The summary request](case/stage-4-the-summary-request.md), and your Unit 7 brief · **Output:** a build and quality plan, with a written prediction

The team decides to build *Catch me up* (option S in Stage 4). If your Unit 7 brief recommended something else, keep it, and do this unit for S anyway. Three prototype versions have been run on 150 sampled threads and graded. You now decide which one to build on, what the code around the model must enforce, what counts as good enough, and where the feature should and shouldn't be offered.

---

## Core reading

**[How a Model-Backed Feature Is Built](../topics/building-ai-features/04-how-a-model-backed-feature-is-built.md)**, *Core Concepts* 1–3, 6 and 8 (about 20 minutes), then **[Evaluating Quality](../topics/building-ai-features/02-evaluating-quality.md)**, *Core Concepts* 3–5 (about 15 minutes).

**Read them with this question:** *Which of this feature's rules can be enforced by code, and which am I only asking the model to follow?*

**How it helps:** the build lesson's concept 2 is the reason the hidden-message result in section 9 comes out the way it does. Concept 6 covers the source check that separates version 2 from version 1. Concept 8 covers the choice between Large and Small and between a pinned version and an alias. In the evaluation lesson, concept 4 gives the four parts of a usable bar.

*Optional:* *Core Concepts* 1–3 of [Designing for Wrong Answers](../topics/building-ai-features/03-designing-for-wrong-answers.md), for the states in step 5.

---

## Assignment

1. **Choose the version and the model.** Use the error table, the cost, and the wait in Stage 4. Say what you gave up by choosing it. Decide whether to call the model by pinned version or by alias, and why.
2. **Draw the pipeline.** List the steps from the button press to the summary on screen. For each rule the feature must keep, say where it's enforced: in the request, in a code check, or only in the instructions. Security's first condition is one of those rules.
3. **Fill in the error cost table.** For each kind of error in section 9: how often it occurs in your chosen version, who notices and when, what it costs, and whether it gets a rate or a rule. Use Mara's comments, and say where you'd want a second opinion.
4. **Set the bar and narrow the scope.** For each kind of error, set the limit for launch. Check your chosen version against it using the breakdowns by thread kind and by language. Stage 4 gives those breakdowns for version 2 only. If you chose another version, say which limits you can't check yet and what you'd run before launch. Where your version misses a limit, narrow the scope (which threads, which readers, which languages) before you lower the limit. Show the arithmetic for the scope you choose.
5. **Design the states.** Say what the reader sees when no decision was found, when the thread is out of scope, when the request is slow or fails, and when a line is wrong. Every state needs a way forward.
6. **Decide what to watch.** Name the signals in the product that will tell you quality is holding, the threshold on each that would make you act, and when the evaluation set gets re-run.
7. **Write your prediction.** Before you see any results: what share of eligible members will try it, what share of first-week users will use it again three weeks later, how many reports per 100 summaries seen, and whether new members will post more. Count as eligible every member who opens, for the first time, a thread your scope covers during a four-week rollout, and count pressing the button once as trying it. Say what you'd decide if each came in above or below your range. Date it. Don't edit it after Unit 9.

---

## Output: build and quality plan

```
## Build and Quality Plan: [name]

**Version and model:** [which, pinned or alias, and what was given up]

**Pipeline:**
1. [Step]
2.

**Rules, and where each is enforced:**
| Rule | Enforced in |
|------|-------------|
|      | [request / code check / instructions only] |

**Error cost table:**
| Kind of error | Rate in chosen version | Who notices, when | Cost | Rate or rule | Limit at launch |
|---------------|-----------------------:|-------------------|------|--------------|----------------:|
|               |                        |                   |      |              |                 |

**Scope at launch:** [threads, readers, languages; on request]
**Why this scope:** [the arithmetic that shows it meets the limits]
**Left out of scope, and what those readers get instead:**

**States:**
| Situation | What the reader sees | Way forward |
|-----------|----------------------|-------------|
|           |                      |             |

**Signals to watch:** [signal, threshold, who acts]
**Evaluation set re-run:** [when]

**Prediction (dated [YYYY-MM-DD]):**
- Members who try it: [share of eligible, range]
- First-week users still using it in week 4: [share, range]
- Reports per 100 summaries seen: [value, range]
- New members posting within 7 days: [expected change]
- If above → [decision]. If inside → [decision]. If below → [decision].
```

---

## Check your work

Check against the **Quality bar** row of the [rubric](rubric.md):

- Is the hidden-message rule enforced by removing messages before the request, not by an instruction?
- Does the plan notice that version 2 misses more decisions than version 1, give a likely reason and a way to check it, and accept or address the difference?
- Does each kind of error have its own limit, with the costly ones treated differently from "too long"?
- Is the scope justified with counts from the breakdowns, such as the error rate on English threads, with any missing breakdown named as something to run before launch?
- Is the stale-decision risk named as the weakest point, with a signal attached to it?
- Does every state leave the reader able to carry on?
- Is the model called by a pinned version, with a reason?
- Is the prediction specific enough to be wrong?

---

## Applying this at work

For a model-backed feature you're building, write down every rule it must keep and find where each is enforced. Then grade thirty real outputs with someone who knows the domain, and sort the errors into kinds before you report any number. If you can't get thirty real inputs, say so in the plan.

**Previous:** [Unit 7](07-decide-whether-a-model-belongs.md) · **Next:** [Unit 9: Run it and make the call](09-run-it-and-make-the-call.md)
