# Assessment Rubric

Use this rubric to assess your six Foundations outputs, on your own or with a reviewer. It scores reasoning, not agreement with the [worked submission](worked-submission.md). A different decision earns full credit when it accounts for the same evidence.

## How to score

Score each criterion **0**, **1**, or **2**, using the units listed for it. Ten points are possible.

- **8–10, with no 0:** you've demonstrated the workflow. Move on to a [track](../#choose-your-path), or run Foundations again on a real feature at work.
- **5–7, or any 0:** redo the units behind your lowest criterion before moving on. It's usually one habit, and fixing it once fixes it everywhere.
- **Below 5:** go back to the core readings for the units where you scored 0, then redo those units.

## The criteria

| Criterion | Units | 0: Not yet | 1: Developing | 2: Full credit |
|-----------|-------|------------|---------------|----------------|
| **Use of evidence** | 1, 3 | Conclusions are stated without sources, or observations and interpretations are mixed together. | Observations are sourced, but at least one explanation has no evidence against it, or numbers lack units. | Observations are sourced and unit-labeled. Each explanation is tested against evidence for and against it. Gaps are named as gaps. Reach estimates in Unit 3 are discounted honestly. |
| **Metric correctness** | 2, 5 | The metric counts emails or invitation records, or its window or denominator can't be computed. | The denominator is people, but the window, the join method, or the deduplication is missing, or the baseline doesn't match the counts. | The metric deduplicates to unique recipients, anchors the window to each recipient's first invitation, counts only email-invitation joins, and reproduces the baseline. The dashboard gap is explained. Unit 5 computes the detectable effect from recipients per arm. |
| **Tradeoff reasoning** | 3, 5, 6 | One option is presented, or the alternatives are straw men. | Options are compared, but costs, constraints, or reversibility are missing, or the gap between the detectable and worthwhile effects is ignored. | Two real options and a concrete defer option are compared on reach, the key assumption, cost, and reversibility. The strongest counter-argument is stated fairly. Unit 5 confronts the detectable vs worthwhile gap without moving the threshold. Unit 6 puts gain and risk in the same units. |
| **Usability** | 4 | Only the normal path is considered, or proposed states still leave the user with no way forward. | The standard paths are walked, but at least one severity is read off the screen without tracing the state, or the keyboard or focus behavior is unspecified. | Every listed path answers the three questions. At least one failure is traced through the server. Every proposed path has a way forward. The scope fits the appetite with buffer, and every cut has a reason. |
| **Interpretation of results** | 6 | The result is read as a verdict ("it worked"), with no interval or limits. | The intervals are reported, but causal and descriptive claims are mixed, or the guardrail breakdown is ignored, or no prediction was compared. | The prediction is compared honestly. Each interval is labeled for what it is (per-recipient, approximate, or not computed), small counts are read descriptively, and stop conditions are checked against the data available, with any missing data named. The note separates what randomization supports from what the breakdowns only suggest. It names a rejected alternative, the remaining uncertainty, what would change the call, and a dated next action. |

## Quick checks per unit

Use these for a fast pass before you score.

- **Unit 1:** Could someone else find every observation in Stage 1? Does every explanation have something against it?
- **Unit 2:** Does your baseline come out at 29.0% (7-day) or 32.0% (14-day) from 10,400 recipients? If it doesn't, check your denominator.
- **Unit 3:** Is the defer option something you'd actually choose under some evidence? Do you say what that evidence is?
- **Unit 4:** Does any path still end with "contact the inviter" or "contact support"? If so, is that a stated decision?
- **Unit 5:** Can your stop condition be triggered by harm without letting you stop early because the primary *looks* good?
- **Unit 6:** Did you compute the rates from the counts yourself? Do you say which claim randomization supports?

## Credit for alternative decisions

Several conclusions in this case are defensible. Each of the following earns full credit **if** the reasoning includes the points listed with it. This section doesn't reveal any rollout results.

**Unit 1: framing the reach problem first.** Full credit if the brief admits that non-openers mix delivery, attention, and intent (S5), that inbox placement can't be observed, and that the first step is therefore research or measurement, not a template change.

**Unit 3: recommending the email change (H) first, or doing it alongside A.** Full credit if the memo notes that H's main assumption rests on thin evidence (mainly R3), that a template change may only get a before/after read unless templates can vary by workspace, and that the 5-day review fits the calendar.

**Unit 3: recommending defer.** Full credit if the defer option is specific (which measurements, which outreach), costed, and tied to a decision it would change. "We need more data" isn't enough on its own.

**Unit 4: leaving F (joining under a different address) out of scope.** Full credit. It's the riskiest change, it needs sign-off, and R7 is one interview. The team shipped F anyway, so in Unit 6 you still review the release that actually went out, F breakdown included. Note where the shipped scope differs from yours, then assess the actual rollout on its evidence.

**Unit 5: enrolling for 4 weeks, or 2.** Four weeks gets full credit if it weighs the cost of holding the fixes back longer. Two weeks gets full credit if it states plainly that the test can't distinguish +3 from roughly +4, and why that's acceptable for the decision.

**Unit 6: other decisions.** Keep, investigate, and roll back can all earn credit, depending on how they handle the results. Those criteria quote the results, so they're at the end of the [worked submission](worked-submission.md#alternative-unit-6-decisions-that-earn-full-credit). Read them only after you've written your Unit 6 note.

## Assessing your own work without a partner

1. **Wait a day** after finishing Unit 6. Scoring your own work right away mostly checks your memory of it.
2. **Score yourself first**, using the table above, before you open the worked submission.
3. **Read the worked submission** and its reasoning notes.
4. **For each difference, decide what kind it is.** Ask: *can I point to the specific evidence the worked submission weighed differently, and say why my weighting is reasonable?*
   - If yes, it's a judgment difference. Keep your score.
   - If you hadn't noticed that evidence, it's a reasoning gap. Lower your score for that criterion and note the habit to fix.
5. **Check the arithmetic independently.** Recompute the Unit 2 baseline and the Unit 6 rates from the counts. A correct conclusion built on a wrong denominator still scores 1 on metric correctness.

---

## The AI module (Units 7–9)

Units 7–9 are optional and scored separately, so the ten points above still describe the core path. Score each criterion **0**, **1**, or **2**. Six points are possible. **5–6 with no 0** means you've demonstrated the workflow for a model-backed feature.

| Criterion | Units | 0: Not yet | 1: Developing | 2: Full credit |
|-----------|-------|------------|---------------|----------------|
| **Model fit** | 7 | The brief starts from the model, or compares no option without one. | The task and a baseline are stated, but the groups who have the task are mixed up (members, first views, threads), or the simpler option is a straw man. | The task is stated without the model. The brief sizes both groups in the right units, gives a baseline, sorts the inputs, compares a real no-model option, says how a reader checks a line and what the worst error costs, and names what would change the recommendation. |
| **Quality bar** | 8 | One overall accuracy figure, or rules that exist only in the instructions. | Errors are sorted by kind, but all share one limit, or the scope isn't justified with counts, or the hidden-message rule is left to the model. | Each kind of error has a cost and its own limit. Rules are enforced in code where they can be. The scope is narrowed with arithmetic from the breakdowns before any limit is relaxed. The weakest point is named and has a signal. Every state has a way forward. The model version is pinned. A dated prediction is recorded. |
| **Operating judgment** | 9 | Requests are reported as success, or an outcome is claimed that the evidence doesn't support. | Adoption and cost are computed, but a change in reported problems is left unexplained, or causal and descriptive evidence are mixed. | Outcomes are counted over summaries seen. Repeat use is read as a curve. Any change in reported problems is investigated with the evidence available, and the note states what each comparison can and can't show. Monitoring and release controls are assessed. The outcome interval is read correctly, for the change it measures. The decision is specific and dated, with a rejected alternative and what would reverse it. |

**Quick checks**

- **Unit 7:** Does the brief say which group makes 92% of long-thread first views? Is there an option with no model in the comparison?
- **Unit 8:** Where is "never show a hidden message" enforced? What's the error rate on English threads alone (20 of 132)?
- **Unit 9:** Did you compute reports per 100 summaries seen for each half of the period yourself? Does the note say which claim the randomized comparison supports?

**Credit for alternative decisions**

**Unit 7: recommending no model this cycle** (for example P and Q). Full credit if the brief says what Q needs from thread authors, uses the pin rate (14 of 150) as a rough guide to how often they'd do it, with its limits, and states what result would bring the model option back.

**Unit 8: choosing Small.** Full credit if the plan faces its 27 missed and 16 stale decisions out of 150, says why the faster response is worth them for this task, and names the breakdowns by thread kind and language, which Stage 4 gives only for version 2, as something to run before launch.

**Unit 8: including threads that aren't in English.** Full credit if the plan shows the error rate on those threads (9 of 18), accepts it with a stated reason, and gives those readers a stronger way to check.

**Unit 9: other decisions.** Those criteria quote the results, so they're at the end of the [worked submission](worked-submission.md#alternative-unit-9-decisions-that-earn-full-credit). Read them only after you've written your Unit 9 note.
