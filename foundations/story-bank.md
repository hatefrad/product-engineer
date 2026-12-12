# Story Bank Template — Software Engineer → Product Engineering

A story bank is how you show that the shift has happened. Anyone can say they care about users. Stories are the evidence: a specific feature, a decision you made about it, and what happened as a result.

For a software engineer, the stories that matter are the ones where you did more than build what was asked. You found the real problem, defined what success meant, cut something, planned how to learn from the release, or went back afterward and made a call.

These stories serve three purposes:
1. **Promotion cases** — evidence that your impact is measured in outcomes, not tickets closed
2. **Interviews** — for product engineering roles, where "tell me about a feature you shipped" is really a question about judgment
3. **Trust on your own team** — the track record that gets you into the conversation before the spec is written

Preparing for interviews? See [Interview Prep](../topics/interview-prep/).

---

## The STAR-L Format

**S — Situation (15%)**
What was the product context? Who was the user, and what were they struggling with? What had the team been asked to build?

**T — Task (10%)**
What were *you* responsible for? Be precise about what you owned beyond the implementation.

**A — Action (60%)**
What did *you* do? Spend most of this on the decisions, not the code. What evidence did you look at? What did you propose, cut, or change? How did you decide how to release it and what to watch?

**R — Result (15%)**
What happened for users and the business? Give a number with its baseline where you can. If the result was a miss, say what you concluded and what the team did next.

**L — Learning**
What did this teach you about building products? What do you do differently now?

---

## Competency Grid

| Competency | Story title | Notes |
|-----------|-------------|-------|
| Found the real problem — reframed a request using evidence | | |
| Brought user evidence into an engineering decision | | |
| Defined success before building | | |
| Chose between options and stated the trade-off, or recommended not building | | |
| Cut scope with a reason | | |
| Designed for the failure states, not only the normal path | | |
| Shipped to learn — a rollout with a stop condition | | |
| Made the post-launch call, including when the result was a miss | | |

---

## From Foundations Outputs to Stories

Each Foundations unit produces an artifact. Done on real work, each artifact is the Action of a story.

| Foundations output | Competency it supports |
|--------------------|------------------------|
| [Problem brief](01-find-the-problem.md) | Found the real problem; Brought user evidence into an engineering decision |
| [Metric definition](02-define-success.md) | Defined success before building |
| [Decision memo](03-choose-a-bet.md) | Chose between options and stated the trade-off |
| [Annotated flow and scope cuts](04-design-and-scope.md) | Cut scope with a reason; Designed for the failure states |
| [Rollout plan](05-ship-and-observe.md) | Shipped to learn |
| [Decision note](06-make-the-post-launch-call.md) | Made the post-launch call |

The simulated Teamloft case is practice, not a story. Use the artifacts you produce on real features.

---

## Tips for Software Engineer Stories

**Start with the user, not the stack.** If the first minute is architecture, the listener has filed it as a technical story before you reach the decision.

**Say what you decided.** "We built X" hides your part. "The spec asked for X; I read the tickets, found the problem was Y, and proposed Z" shows it.

**Give the number and its baseline.** An illustrative example: "Checkout completion went from 62% to 68% of people who started it" is a result. "It improved engagement" is not.

**Tell at least one story where you built less.** A feature you cut, deferred, or argued against is rarer than a shipping story and says more about judgment.

**Include a miss.** A story where the metric didn't move, and you said so and changed course, shows more ownership than a string of wins.

**Keep "we" and "I" straight.** Credit the team for the build and be exact about which decisions were yours.

---

## Story Template (blank)

```
## Story: [Title]

**Competencies:** [list from grid above]
**Context:** [company, team, the feature, timeframe]

### Situation
[Who was the user and what were they struggling with?
What had the team been asked to build?]

### Task
[What were you specifically responsible for, beyond the implementation?]

### Action
[What did you do? Focus on the decisions.
What evidence did you look at? What did you propose, cut, or change?
How did you release it, and what did you watch?]

### Result
[What changed for users and the business, with a number and its baseline.
If it was a miss, what you concluded and what happened next.]

### Learning
[What does this teach you about building products?
What do you do differently now?]
```
