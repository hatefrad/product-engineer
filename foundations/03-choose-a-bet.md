# Unit 3: Choose a Bet

> **The decision:** Which intervention deserves a first test, given the evidence and constraints?

**Time:** about 90 minutes · **Evidence:** your Unit 1 brief and Unit 2 metric, and section 3 of [Stage 2](case/stage-2-design-and-delivery.md) (constraints and estimates) · **Output:** a one-page decision memo

You have one engineer for two weeks and at least two plausible problems. Choosing well doesn't mean finding the right answer. It means comparing real options on reach, confidence, and cost, being honest about the assumption each one rests on, and taking seriously the option of doing neither yet.

---

## Core reading

**[Thinking in Bets](../topics/product-strategy/03-thinking-in-bets.md)**, *Core Concept* 1 and the *Writing a Bet Brief* template (about 10 minutes).

**Read it with this question:** *For each option, what's the single assumption that, if wrong, makes it a waste of the cycle?*

**How it helps:** thesis, confidence, and stakes give you three comparable lines per option. The bet brief's "key assumption" and "how you'd test it cheaply" fields are the heart of the memo.

*Optional:* *Step 6: Prioritize* in the [Product Sense framework](../topics/product-sense/) if you want a scoring scheme (RICE) to structure the comparison, and *Core Concept* 1 of [How to Make Decisions Under Pressure](../topics/execution/03-decisions-under-pressure.md) for judging how reversible each option is.

---

## Assignment

1. **Pick two plausible options** that address the problem from your Unit 1 brief. Each should be something that could ship in the appetite. Use the Stage 2 estimates, or propose and estimate your own.
2. **Define the defer option concretely.** Deferring isn't "do nothing." It's a specific alternative use of the cycle, such as fixing instrumentation first or running more research, with its own cost and what it would teach you.
3. **Compare all three** on:
   - reach (how many *unique recipients* it could plausibly affect, using Stage 1)
   - the key assumption
   - confidence
   - cost in days
   - reversibility
   - what you'd learn
4. **Recommend one** and say why it beats the other two. Name the strongest argument against your choice.
5. **Write what would change your mind:** the evidence that would make you switch to another option.

The reach figures are rough. A sentence like "at most the 1,060 who saw the expired page, and realistically fewer, because some would never have joined" is what's wanted.

---

## Output: decision memo (one page)

```
## Decision Memo: [title]

**TL;DR:** [Recommendation and the ask, in two sentences.]

**Problem:** [One or two sentences. Link your Unit 1 brief.]

**Options**
| | Option A: [name] | Option B: [name] | Defer: [name] |
|---|---|---|---|
| What it is | | | |
| Reach (unique recipients) | | | |
| Key assumption | | | |
| Confidence | | | |
| Cost (days) | | | |
| Reversible? | | | |
| What we'd learn | | | |

**Recommendation:** [Which, and why it beats the other two.]

**Strongest argument against:** [Stated fairly.]

**What would change my mind:** [Specific evidence.]

**The ask:** [What you need, and from whom, by when.]
```

This adapts the [One-Pager](../templates/one-pager.md) with the bet brief's thesis and key-assumption fields.

---

## Check your work

Check against the **Tradeoff reasoning** row of the [rubric](rubric.md):

- Do the reach figures use recipients and the Stage 1 counts, with honest discounts?
- Does every option fit inside the appetite and the Stage 2 constraints (email review time, the expiry rule, security sign-off)?
- Would a reader who disagrees with your recommendation say you described their preferred option fairly?
- Is the defer option an option you'd actually consider, not a straw man?

There's more than one defensible recommendation here. The rubric rewards the reasoning, not a particular choice.

---

## Applying this at work

Use your real constraints: your actual appetite, the teams you depend on, and the approvals you'd need. The defer option is often the most valuable one at work, because the honest answer is sometimes "we can't measure this yet."

**Previous:** [Unit 2](02-define-success.md) · **Next:** [Unit 4: Design and scope the change](04-design-and-scope.md)
