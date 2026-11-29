# Product Engineer Foundations

**Who it's for:** software engineers who can already ship features and want to own whether those features work. Your title doesn't matter: junior, senior, or full-stack on a product team all fit. If your work already spans several teams, the [Staff Engineer track](../tracks/staff-engineer/) may fit you better.

**What you'll be able to do:** take one product problem from a vague complaint to a defended decision. You'll find who is struggling and where, define a metric that can actually measure progress, choose what to try first under real constraints, design the change including its failure states, release it so you'll learn something, and make the post-launch call honestly.

**What you'll produce:** six short artifacts for one feature: a problem brief, a metric definition, a decision memo, an annotated flow with scope cuts, a rollout plan with a stop condition, and a post-launch decision note. Each one is small enough to finish in a sitting and concrete enough for someone else to check.

**Where to start:** read the [case overview](case/), then begin [Unit 1: Find the problem](01-find-the-problem.md). Plan on about 10 hours over two or three weeks.

**Start the exercises locally:** run `npx prodengineer` in the directory where you want your workbook. Open the first Markdown file in `product-engineering-workbook/` to begin.

---

## Two ways to do it

**On your own, with the supplied case.** The [Teamloft invitation case](case/) gives you everything a real project would: interview and support excerpts, a baseline funnel, event definitions, delivery constraints, a flow with its failure states, and, at the end, rollout results. All of it is simulated and labeled. You need no workplace data and no study partner. A [worked submission](worked-submission.md) and an [assessment rubric](rubric.md) let you check your own work.

**At work, on a real feature.** Each unit ends with *Applying this at work*, which says what to substitute for the case evidence. Pick a flow you own where users drop off and nobody has said why. You'll get the most from it if you can reach support tickets, a few users, and the raw events. If you can't get one of those, the unit tells you what to write instead.

Doing the case first and then repeating the units at work is the strongest route. The second pass goes much faster.

---

## Syllabus

| Unit | Decision you make | Core reading | Output |
|------|-------------------|--------------|--------|
| [1. Find the problem](01-find-the-problem.md) | Which user is struggling, at which step, and what evidence supports that interpretation? | [Synthesizing Research](../topics/user-research/02-synthesizing-research.md) | A problem brief that separates observations from assumptions |
| [2. Define success](02-define-success.md) | What outcome would represent progress, and can the available events measure it? | [Defining Success](../topics/metrics/01-defining-success.md) | A metric definition with a denominator, time window, guardrail, and event definitions |
| [3. Choose a bet](03-choose-a-bet.md) | Which intervention deserves a first test, given the evidence and constraints? | [Thinking in Bets](../topics/product-strategy/03-thinking-in-bets.md) | A short decision memo comparing two plausible options and the option to defer |
| [4. Design and scope the change](04-design-and-scope.md) | What is the smallest usable improvement, including failure and recovery states? | [Evaluating a Flow Before Release](../topics/execution/04-evaluating-a-flow-before-release.md) | An annotated flow and explicit scope cuts |
| [5. Ship and observe](05-ship-and-observe.md) | How should this change reach users, and what would justify pausing it? | [Designing Valid Tests](../topics/experimentation/02-designing-valid-tests.md) | A rollout and instrumentation plan with a stop condition |
| [6. Make the post-launch call](06-make-the-post-launch-call.md) | Should the team keep, revise, roll back, or investigate the change? | [Shipping Without Significance](../topics/experimentation/03-shipping-without-significance.md) | A decision note explaining the result, remaining uncertainty, and next action |

Each unit names the sections of its core reading to read, the question to read them with, and how they help with the assignment. The readings are lessons already in this repo, so nothing requires payment or an account. Optional readings are marked as optional.

---

## How the case evidence is staged

You get evidence in the order you would at work:

1. **[Discovery](case/stage-1-discovery.md)** for Unit 1: product facts, sender and recipient excerpts, support tickets, the baseline funnel.
2. **[Design and delivery](case/stage-2-design-and-delivery.md)** for Units 2–5: event definitions, the current dashboard, constraints and estimates, the current flow with its failure states, and release tooling.
3. **Rollout results** for Unit 6. This page is linked only from Unit 6, after the step where you write down your prediction. Don't look for it early. The prediction is part of what you're practicing.

---

## Checking your work

Each unit ends with a *Check your work* list tied to one row of the [rubric](rubric.md). The rubric scores five things across the six outputs:

- use of evidence
- metric correctness
- tradeoff reasoning
- usability
- interpretation of results

It credits defensible alternative decisions explicitly, so you're not marked down for disagreeing with the [worked submission](worked-submission.md). Read the worked submission only after you've finished Unit 6.

---

## After Foundations

You'll have done the core loop of product engineering once, end to end. Where you go next depends on your role. See [Not Sure Which Path?](../#not-sure-which-path) on the home page, or go straight to a track:

- Your work spans multiple teams → [Staff Engineer](../tracks/staff-engineer/)
- You're at an early-stage startup without a dedicated PM → [Founding Engineer](../tracks/founding-engineer/)
- You manage the team → [Engineering Manager](../tracks/engineering-manager/)

To go deeper on one skill, each unit's core reading belongs to a [topic](../#topics) with two or three related lessons. For wider reading, see the annotated [books](../resources/books.md), [talks](../resources/talks.md), and [papers](../resources/papers.md).
