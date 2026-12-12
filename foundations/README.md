# Product Engineer Foundations

**Who it's for:** software engineers who can already ship features and want to own whether those features work. Your title doesn't matter: junior, senior, or full-stack on a product team all fit. If your work already spans several teams, the [Staff Engineer track](../tracks/staff-engineer/) may fit you better.

**What you'll be able to do:** take one product problem from a vague complaint to a defended decision. You'll find who is struggling and where, define a metric that can actually measure progress, choose what to try first under real constraints, design the change including its failure states, release it so you'll learn something, and make the post-launch call honestly.

**What you'll produce:** six short artifacts for one feature: a problem brief, a metric definition, a decision memo, an annotated flow with scope cuts, a rollout plan with a stop condition, and a post-launch decision note. Each one is small enough to finish in a sitting and concrete enough for someone else to check.

**Where to start:** read the [case overview](case/), then begin [Unit 1: Find the problem](01-find-the-problem.md). Plan on about 10 hours over two or three weeks.

**Optional workbook:** to do the exercises in local files instead of your own notes, run `npx prodengineer` in the directory where you want them, then open the first Markdown file in `product-engineering-workbook/`.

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

### The AI module (optional): Units 7–9

Three more units repeat the loop for a feature built on a model, on a new request at Teamloft: add AI summaries to long discussion threads. Plan on about 5 more hours. They teach AI engineering as part of product engineering: deciding whether a model belongs, building the feature so its rules are enforced in code, setting a quality bar, and owning it after launch. You don't need your Unit 1–6 outputs to do them. The workbook from `npx prodengineer` includes a worksheet for each.

| Unit | Decision you make | Core reading | Output |
|------|-------------------|--------------|--------|
| [7. Decide whether a model belongs](07-decide-whether-a-model-belongs.md) | Does this request call for a model at all, and if so, for which task and with how much freedom? | [When a Feature Should Use a Model](../topics/building-ai-features/01-when-a-feature-should-use-a-model.md) | A model-fit brief that compares the model with simpler options |
| [8. Build it and set the bar](08-build-it-and-set-the-bar.md) | How should it be built, how good does it have to be, and what does the reader see when it isn't? | [How a Model-Backed Feature Is Built](../topics/building-ai-features/04-how-a-model-backed-feature-is-built.md) and [Evaluating Quality](../topics/building-ai-features/02-evaluating-quality.md) | A build and quality plan with a limit for each kind of error |
| [9. Run it and make the call](09-run-it-and-make-the-call.md) | Four weeks in, should the feature be kept, changed, replaced with something simpler, or removed? | [After Launch: Adoption, Trust, and Cost](../topics/building-ai-features/05-after-launch.md) | A decision note covering adoption, reported problems, cost, and the outcome against control |

Each unit names the sections of its core reading to read, the question to read them with, and how they help with the assignment. The readings are lessons already in this repo, so nothing requires payment or an account. Optional readings are marked as optional.

---

## How the case evidence is staged

You get evidence in the order you would at work:

1. **[Discovery](case/stage-1-discovery.md)** for Unit 1: product facts, sender and recipient excerpts, support tickets, the baseline funnel.
2. **[Design and delivery](case/stage-2-design-and-delivery.md)** for Units 2–5: event definitions, the current dashboard, constraints and estimates, the current flow with its failure states, and release tooling.
3. **Rollout results** for Unit 6. This page is linked only from Unit 6, after the step where you write down your prediction. Don't look for it early. The prediction is part of what you're practicing.

The AI module works the same way: **[The summary request](case/stage-4-the-summary-request.md)** for Units 7 and 8, then **summary results** for Unit 9, linked only from Unit 9 after your prediction.

---

## Checking your work

Each unit has a *Check your work* list tied to the [rubric](rubric.md). The rubric scores five things across the six outputs (the AI module has three criteria of its own):

- use of evidence
- metric correctness
- tradeoff reasoning
- usability
- interpretation of results

It credits defensible alternative decisions explicitly, so you're not marked down for disagreeing with the [worked submission](worked-submission.md). Read the worked submission only after you've finished Unit 6, and save its AI module section until you've finished Unit 9.

---

## After Foundations

You'll have done the core loop of product engineering once, end to end. Where you go next depends on your role:

- You're staying in your seat as an engineer on a product team → follow the [transition timeline](transition-timeline.md), which turns the loop into how you work over the next several months, and start a [story bank](story-bank.md) for promotion cases and interviews
- Your work spans multiple teams → [Staff Engineer](../tracks/staff-engineer/)
- You're at an early-stage startup without a dedicated PM → [Founding Engineer](../tracks/founding-engineer/)
- You manage the team → [Engineering Manager](../tracks/engineering-manager/)

If none of these fits, see [Choose Your Path](../#choose-your-path) on the home page.

To go deeper on one skill, follow each unit's core reading back to its [topic](../topics/), which has related lessons. For wider reading, see the annotated [books](../resources/books.md), [talks](../resources/talks.md), and [papers](../resources/papers.md).
