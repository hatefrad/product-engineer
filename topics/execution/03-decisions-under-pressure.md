# How to Make Decisions Under Pressure

> You will never have all the information you want. The skill is making good decisions with the information you have — and knowing the difference between "I need more information" and "I'm avoiding a decision."

Product engineering is a continuous stream of decisions made under uncertainty. Which approach to take. Whether to cut or extend. When to ship something imperfect. Whether the ambiguous requirement means A or B. How to respond when a stakeholder changes their mind on Friday afternoon.

Most of these decisions have to be made fast, with incomplete information, by people who have other things to do. The quality of a team's execution is largely determined by how well they make these calls — not the big, scheduled decisions, but the dozens of small ones that happen every week.

---

## Why This Matters

Decision-making under pressure is a separating skill. The difference between a product engineer and a pure executor isn't just what they know — it's how they handle the moments when the path forward isn't clear.

Executors escalate. They wait for clarity before moving. When a decision is ambiguous, they ask the PM or the EM and wait for an answer. This is safe but slow, and it trains the team to be dependent on a single point of resolution.

Product engineers decide. Not recklessly — deliberately. They assess what they know, identify what they don't, make the best call available, communicate what they decided and why, and stay open to updating when new information arrives. This is faster, it builds trust, and it develops judgment in a way that waiting for answers never does.

The skill isn't being right every time. It's making decisions that are defensible given the information available, learning from the outcomes, and getting better over time.

---

## Core Concepts

### 1. Reversible vs. Irreversible Decisions

The most useful framework for calibrating how much time to spend on a decision: Jeff Bezos's two-door model.

**One-way doors** are irreversible or very expensive to undo. Architectural choices that would require a rewrite. Public API contracts. Deleting production data. Decisions that affect customers in ways you can't take back. These deserve more time, more deliberation, and broader input.

**Two-way doors** are reversible. You can walk through, look around, and come back if it's wrong. Most day-to-day product and technical decisions are two-way doors: which feature to build next, what the UI should look like, how to scope this sprint, which approach to try first. These should be decided quickly — spending two weeks deliberating a two-way door decision is waste.

**The discipline:** categorize before deliberating. "Is this a one-way door or a two-way door?" If two-way, decide fast and move. If one-way, slow down and get more input.

Most decisions that feel irreversible aren't. The cost of reversal is usually higher than the cost of the original decision, but rarely prohibitive. Teams that treat most decisions as one-way doors move slowly and build a culture of avoidance. Teams that treat most decisions as two-way doors move fast and build a culture of experimentation.

### 2. The Information Threshold

There's a threshold of information below which a decision is irresponsible and above which gathering more is just delay. Finding that threshold — and stopping information-gathering there — is the skill.

The threshold question: "Would more information meaningfully change my decision?"

If yes, gather it. If no, decide.

Most decisions have diminishing returns on information. The first 20% of the information tells you 80% of what you need to know. The remaining 80% of the information shifts the probability slightly but rarely changes the direction of the right call.

**The practical test:**

Before gathering more information, ask: "What information would I need to change my current best answer?" If you can't name it specifically, you're probably in delay mode. If you can name it and it's accessible, go get it. If you can name it and it's not accessible (it would take a week to find out), that's the condition under which you decide without it.

### 3. "Good Enough" vs. "Optimal"

Under pressure, the pursuit of the optimal decision is the enemy of a good decision made in time.

Good enough is not a failure mode — it's an explicit choice to accept a decision that's sufficiently likely to be right, given the constraints, rather than holding out for certainty that may never come.

The expected value of a decision made today is often higher than the expected value of the optimal decision made next week, because:
- The cost of delay is real (users aren't getting the feature, the team is blocked, the opportunity is passing)
- The "optimal" decision made with more information is rarely significantly better than the "good enough" decision made now
- The habit of waiting for optimal creates a team that doesn't decide

**When "good enough" is appropriate:**
- Two-way door decisions with similar option quality
- Decisions that can be updated based on early data
- Decisions where the cost of being wrong is low and the cost of delay is high

**When to hold out for better information:**
- One-way door decisions with significant consequences
- Decisions where the options have very different risk profiles
- When specific, accessible information would meaningfully change the call

### 4. Communicating Decisions and Uncertainty

Product engineers who make decisions under pressure also communicate those decisions clearly — including the uncertainty.

The failure mode: making a decision, acting on it, and surfacing it only when someone asks. This creates surprises for stakeholders and erodes trust.

**The format for communicating a decision under uncertainty:**

```
Decision: [What you decided]
Why: [The reasoning — what information you had, what you weighted]
Confidence: [High / Medium / Low]
What would change this: [The condition under which you'd revisit]
By when you'd know: [When you'll have feedback on whether it was right]
```

This takes two minutes to write. It does three things: it forces you to make your reasoning explicit (which improves the quality of the decision), it gives stakeholders visibility without requiring escalation, and it creates an accountability structure that drives post-decision learning.

**Example:**

> **Decision:** Scoping out the bulk import feature from the current sprint.
> **Why:** It would add 3 days and we have no user evidence that it's needed for the launch cohort. The core use case works without it.
> **Confidence:** Medium — we haven't explicitly validated this with users, but no support tickets have requested it either.
> **What would change this:** A customer commitment or user research showing bulk import is blocking adoption.
> **By when you'd know:** 2 weeks after launch — if we see significant manual uploads, we'll reprioritize.

### 5. Disagree and Commit

Sometimes you'll make a decision — or be on the receiving end of one — that you don't fully agree with. "Disagree and commit" is the principle of moving forward with full effort on a decision you disagreed with, having made your case clearly.

This isn't the same as capitulating. It requires:
1. Making your disagreement explicit and giving it a fair hearing
2. Understanding the reasoning behind the final decision
3. Committing fully to the chosen path once the decision is made

What it prevents: the corrosive middle ground of nominal agreement and passive resistance — where someone says "fine" but doesn't really try, or subtly undermines the decision by moving slowly, asking for repeated clarifications, or revisiting the debate after it's closed.

**The conditions for healthy disagree-and-commit:**
- The disagreement was surfaced and genuinely considered (not dismissed)
- The final decision was made by someone with legitimate authority and accountability for the outcome
- The implementation phase is treated as a genuine attempt to make the decision work, not a referendum on it

**The limit:** disagree and commit applies to judgment calls, not to ethical violations, safety issues, or things you have specific knowledge will cause significant harm. Those require escalation, not commitment.

### 6. Post-Decision Review

The quality of a decision and the quality of its outcome are not the same thing. A good decision can produce a bad outcome (bad luck). A bad decision can produce a good outcome (good luck). Conflating the two produces bad learners.

The post-decision review separates process from outcome. It asks:

- **Given what we knew at the time, was this a reasonable decision?** Not "did it work out" — "was the reasoning sound?"
- **What did we know that we didn't use?** Was there information available that we didn't weight correctly?
- **What did we not know that we should have found out?** Was there information we could have gathered but didn't?
- **What would we do differently in the process — not the outcome?** How would we approach the decision differently, regardless of what happened?

This is how judgment improves. Not from beating yourself up over bad outcomes, but from honest examination of whether the process was sound — and finding the specific points where it could be improved.

---

## In Practice

### The Decision Log (Revisited)

The decision log from [How to Act on Data](../metrics/03-acting-on-data.md) applies here too. Decisions made under pressure should be logged — not elaborately, but enough to enable post-decision review.

For execution decisions specifically, add one field:

```
## Decision: [Name]
Date: [When]
Decision: [What]
Reasoning: [Why — including what you didn't know]
Confidence: [High / Medium / Low]
Outcome: [What happened — fill in 4-6 weeks later]
Learning: [What this tells you about your decision-making process]
```

Over time, the decision log reveals your patterns: where you tend to under-gather information, where you tend to over-deliberate, which types of decisions you make well, and which you consistently get wrong in the same way.

### The Five-Minute Decision Framework

For small-to-medium decisions (two-way doors, moderate stakes) that need to be made quickly:

**1. Name the decision.** What exactly are you deciding? A precisely framed decision is often half-answered.

**2. List the options.** Usually two or three. If you have more than four options, you're probably not framing the decision clearly enough.

**3. Identify the most important unknown.** The single piece of information that would most change your answer. Is it accessible? If yes, get it — quickly. If no, proceed without it.

**4. Make the call.** Pick the option that has the best expected value given what you know. Don't optimize — satisfice.

**5. Write it down in one sentence.** "We're doing X because Y." If you can't write it in one sentence, you don't understand the decision clearly enough.

Total time: five minutes for most decisions. More for genuinely complex ones.

### Handling Stakeholder Pressure

Stakeholder pressure is its own kind of decision environment. A PM wants the feature by Friday. A founder is changing the requirements again. A customer escalation is pushing a new feature to the top of the stack.

**The principle:** pressure changes the deadline, not the quality of the decision.

In practice:
- Name what you can and can't deliver by the deadline. Not "we can't do this" — "here's what's achievable by Friday and here's what would need to move."
- Make the tradeoff explicit. "We can ship the core by Friday if we defer the edge case handling to next week. Is that acceptable?"
- Don't absorb unrealistic expectations silently. An engineer who says "fine" and then misses the deadline has made the situation worse. Better to name the tension early.
- When the pressure is coming from a genuine business need (customer commitment, competitive window), treat it as real scope information that should inform prioritization — not as noise to be resisted.

---

## Common Mistakes

**Treating all decisions as one-way doors.** This produces paralysis and over-deliberation. Most decisions are reversible. Decide and move.

**Deciding without communicating.** A decision made and acted on silently is a surprise waiting to happen. Communicate the decision and the reasoning, especially when you're uncertain.

**Revisiting closed decisions.** Once a decision is made and implemented, relitigating it wastes energy. If new information arrives that changes the calculus, that's a new decision — not a reversal of the old one.

**Confusing outcome with decision quality.** A bad outcome from a sound decision is bad luck. A good outcome from a bad process is good luck. Learn from the process, not just the outcome.

**Avoiding the decision by gathering more information.** Information gathering is sometimes procrastination. If the information you're gathering wouldn't materially change your answer, you're not gathering it for clarity — you're gathering it for cover.

---

## Practice

1. Apply the five-minute decision framework to a decision you're currently facing. Write it out: what exactly are you deciding, what are the 2–3 options, what's the most important unknown (and is it accessible?), and what's your call in one sentence? If you can't write the one-sentence call, the decision isn't framed clearly enough yet.

2. Write a decision communication using the format from this module (Decision, Why, Confidence, What would change this, By when you'd know) for a recent decision you made under uncertainty. Would you have communicated it differently with this structure? Would it have changed the outcome?

3. Run a post-decision review on a significant decision from the past quarter. Focus on process, not outcome: given what you knew at the time, was the reasoning sound? What information did you have that you didn't weight correctly? What would you do differently in the process — regardless of how it turned out?

---

## Resources

- [Thinking in Bets](https://www.amazon.com/Thinking-Bets-Making-Smarter-Decisions/dp/0735216371) — Annie Duke. The clearest framework for separating decision quality from outcome quality. Directly applicable to product engineering decisions.
- [Decisive](https://heathbrothers.com/books/decisive/) — Chip & Dan Heath. Four villains of decision-making and the WRAP process for overcoming them. Practical and evidence-based.
- [High Output Management](https://www.amazon.com/High-Output-Management-Andrew-Grove/dp/0679762884) — Andy Grove. The "decision matrix" chapters are the best writing on how to structure organizational decisions under uncertainty.
- [Jeff Bezos's 2015 Letter to Shareholders](https://www.sec.gov/Archives/edgar/data/1018724/000101872416000172/ex991.htm) — The one-way door / two-way door framework in its original form. Two pages. Worth reading directly.

---

## What's Next

**Scope** → **ship iteratively** → **decide under pressure**. One practical module remains: [How to Evaluate a Flow Before Release](04-evaluating-a-flow-before-release.md), on walking a flow's failure states and letting their severity shape what you ship. After that, the next topic to explore is [Product Strategy](../product-strategy/) — how to connect the execution work you're doing to the larger direction the product is heading, and how to develop opinions about that direction as a product engineer.
