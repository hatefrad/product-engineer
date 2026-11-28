# Unit 4: Design and Scope the Change

> **The decision:** What is the smallest usable improvement, including failure and recovery states?

**Time:** about 2 hours · **Evidence:** section 4 of [Stage 2](case/stage-2-design-and-delivery.md) (the current flow and its failure states), plus the estimates in section 3 · **Output:** an annotated flow and explicit scope cuts

> **Where the case goes from here.** After reading the memos, the team lead approved work on the **acceptance flow**: what happens after a recipient opens the invitation page. Changes to the email itself are queued behind the email platform's review. If your Unit 3 memo recommended something else, that's fine, because Unit 3 is assessed on its reasoning. Add one line to this unit's output saying what you'd want this release to show before you'd revisit your own recommendation.

---

## Core reading

**[How to Evaluate a Flow Before Release](../topics/execution/04-evaluating-a-flow-before-release.md)**, the whole module (about 25 minutes). It was written for this unit and uses this flow for its examples.

**Read it with this question:** *For each path, what does the user see, does their work survive, and how do they recover? And did I trace the answer through the server, or read it off the screen?*

**How it helps:** the flow walk table is your annotated flow. The severity scale decides what's in scope. The worked example shows one row changing the scope decision. Don't copy its answer. Check whether you agree with it.

*Optional:* the *"Not This" List* and *Minimum Valuable Slice* concepts in [How to Scope a Project](../topics/execution/01-scoping.md), for writing the cuts.

---

## Assignment

1. **Walk the current flow** using the six situations in Stage 2, section 4: the normal path, keyboard only, validation error, email already has an account, expired invitation, and connection failure. Add any path you think is missing. For each one, answer the three questions and assign a severity. Cite reach evidence from Stages 1–2.
2. **Design the proposed behavior** for each path you'll change: what the user will see, what survives, how they'll recover. Words and a state table are enough. You don't need mockups.
3. **Scope it.** Fit the work into 10 working days, using the Stage 2 estimates. Leave some buffer. Include any instrumentation your Unit 2 metric needs, because a change you can't measure can't be judged in Unit 6.
4. **Write the cuts.** Everything you're not doing goes on the *not this version* list, with one line of reasoning. If you leave out a Blocker, say why that's acceptable or what cheaper mitigation you're shipping instead.

---

## Output: annotated flow and scope

```
## Annotated Flow: Invitation Acceptance

| Path | Today: what the user sees / what survives / recovery | Severity | Reach (evidence) | Proposed behavior | In this version? |
|------|------------------------------------------------------|----------|------------------|-------------------|------------------|
| Normal path | | | | | |
| Keyboard only | | | | | |
| Validation error | | | | | |
| Email already has an account | | | | | |
| Expired invitation | | | | | |
| Connection failure on submit | | | | | |

## Scope: [name]

**Appetite:** 10 working days, one engineer.
**In this version:** [change, estimate] ... **Total:** [days], [buffer]
**Not this version:** [change: reason] ...
**Instrumentation included:** [what, and which metric it serves]
**If my Unit 3 recommendation differed:** [one line]
```

This combines the flow walk table from the core reading with the *In scope* and *Not this version* sections of the [scoping brief](../topics/execution/01-scoping.md).

---

## Check your work

Check against the **Usability** row of the [rubric](rubric.md):

- Did you trace at least one failure through the server rather than reading it off the screen?
- Does every path in the proposed design have a way forward that doesn't depend on someone outside the product?
- Is the keyboard path fully operable, and does focus land somewhere useful after an error?
- Does the scope fit the appetite with buffer, and does every cut have a reason?
- Can the release be measured with the metric you defined in Unit 2?

---

## Applying this at work

Walk the flow in staging with a keyboard and your browser's network throttling, and record what actually happens, not what the design file says. The most valuable thing you can bring to a scoping conversation is a failure state nobody else had traced.

**Previous:** [Unit 3](03-choose-a-bet.md) · **Next:** [Unit 5: Ship and observe](05-ship-and-observe.md)
