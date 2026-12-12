# Evaluating Quality

> "It looks good" is a demo. A quality bar is a set of real cases, a way to grade them, and a number you agreed on before you saw the results.

A deterministic feature has tests that pass or fail. A model-backed feature has outputs that are better or worse, on inputs you didn't anticipate, graded by criteria the team may never have written down. Without a deliberate way to evaluate it, the team falls back on trying a few examples and deciding it seems fine.

This module covers how to replace that with something you can ship on: a small evaluation set built from real cases, a grading method people can agree on, a bar set before the build, a regression check for every change, and the signals that tell you how the feature is doing once real users have it.

---

## Why This Matters

Owning an outcome starts with saying what success looks like before you build, which is the discipline in [How to Define Success Before You Build](../metrics/01-defining-success.md). For a model feature, that discipline has an extra layer. Before you can ask whether the feature moved a metric, you have to know whether its output is any good, and "good" isn't defined until someone defines it.

Teams that skip this step run into the same three problems. Quality arguments are settled by anecdote, where whoever saw the worst output last wins the meeting. Every prompt change is a gamble, because a fix for one case can break three others and nobody would know. And launch day becomes the first real test, with customers doing the grading.

An evaluation set solves all three, and it doesn't have to be large or sophisticated. A few dozen real cases and a clear pass/fail rubric will tell you more than any amount of trying it yourself. The work is mostly reading outputs carefully, which is unglamorous and is the fastest way to learn what the feature actually does.

---

## Core Concepts

### 1. An Evaluation Set Built from Real Cases

An evaluation set is a list of inputs the feature will face, each with a note on what a good output must do. It plays the role a test suite plays for ordinary code.

**Where the cases come from.** Use real inputs: past tickets, past documents, logged queries, transcripts from prototype sessions. Remove identifying details before they go into a file the team shares. Invented inputs are tidier than real ones, and tidy inputs hide the failures you most need to find. Add invented cases only to cover situations the real data doesn't contain yet.

**What to include.** Three kinds of case:

- **Common cases.** The inputs that make up most real usage. If the feature fails here, nothing else matters.
- **Hard cases.** Long inputs, ambiguous requests, mixed languages, missing information, inputs where the right output is "I can't tell from this."
- **Must-not-fail cases.** Inputs where a wrong output does real damage: a refund amount, a legal term, a customer who is already angry. These get their own bar.

**What to write for each case.** Don't write the one correct output. For most model features there isn't one. Write what a good output must contain and must not contain: "names the customer's actual request; mentions that a refund was already issued; does not promise a delivery date."

**How big.** Start with a few dozen cases. That's enough to see the main failure patterns, and small enough that a person can read every output. Grow the set every time a failure shows up in production. A set that never changes is measuring last quarter's product.

Split the set in two. The working set is what you run and read while tuning the prompt. The holdout is a smaller group of cases you set aside and don't look at while tuning. If every case has been tuned against, the set tells you how well you fit the set. It no longer tells you how the feature does on new inputs.

### 2. Read the Outputs Before You Automate Anything

The first evaluation is done by a person with a spreadsheet. Run the feature on the set, read every output, and write a short note beside each one that falls short: "left out the order number," "invented a policy," "correct but three paragraphs too long."

Then group the notes. The groups are your failure categories, and their counts tell you where the quality problem is. This usually reorders the team's priorities. The failure everyone worried about turns out to be rare, and a dull one, such as ignoring the most recent message in a thread, turns out to be a third of all failures.

Do this before building any automated grader. You can't write a check for a failure you haven't seen, and the criteria that matter come from the reading. Expect them to shift as you go. Researchers who studied how people grade model outputs describe this as criteria drift: people need criteria to grade outputs, and grading outputs is how they discover their criteria (see Resources). Plan for two or three rounds before the rubric settles.

### 3. Grading: Checks, Rubrics, Pairs, and People

Once you know the failure categories, pick a grading method for each. Use the cheapest method that's reliable for that criterion.

**Code checks.** Anything that can be asserted should be: the output is valid JSON, it's under the length limit, it contains the required field, every link it cites exists, it doesn't include a forbidden phrase. These run in seconds on every change.

**Rubric grading.** For criteria that need judgment, write each one as a yes/no question: "Does the summary state what the customer is asking for?" Pass/fail per criterion is easier for two people to agree on than a one-to-five score, and it produces a number that means something. A score of 3.7 doesn't tell you what to fix. "Fails on 8 of 40 cases because it omits prior troubleshooting" does.

**Pairwise comparison.** When you're comparing two versions, show a grader both outputs for the same input without saying which is which, and ask which is better. Most people find it easier to choose between two outputs than to score one in isolation. This works well for deciding whether a prompt change is an improvement.

**A second model as grader.** A model can apply a rubric at volume, which makes it attractive for regression runs. Treat it as an instrument that needs calibrating. Have a person grade a sample, compare the model's grades to theirs, and use the model grader only on criteria where the two agree. Re-check the agreement when you change the grader. If the model grader compares pairs, randomize which output it sees first, because graders can favor a position.

**Who decides what "good" means.** Name one person with knowledge of the domain. For a support reply, that's a support lead, and it shouldn't default to the engineer who wrote the prompt. When two graders disagree on a case, the disagreement almost always exposes a vague criterion. The named person settles it and the rubric gets rewritten.

### 4. "Good Enough to Ship," Decided Before You Build

The quality bar is the result on the evaluation set that the feature must reach before launch. Set it before you start building, for the same reason you set a success metric before the build: afterwards, whatever the feature achieved will look like enough.

A usable bar has four parts:

- **A threshold per criterion.** Different criteria deserve different bars. "States the customer's request" might need to pass on nine cases in ten. "Invents no facts" needs to pass on every case.
- **A separate rule for must-not-fail cases.** One failure there blocks the launch, whatever the overall pass rate.
- **A baseline.** How does the simple alternative from [module 01](01-when-a-feature-should-use-a-model.md) score on the same set? How does a person? A draft that passes 85% of the time means one thing if the agents' own first drafts pass 95% and another if they pass 70%.
- **Agreement.** The named owner of "good" and whoever owns the launch decision both sign the bar. A bar only one of them accepted will be renegotiated in the last week.

Put the bar in the feature's success brief next to the outcome metric. They answer different questions. The bar says the output is good. The outcome metric says good output changed something for users.

### 5. Regression Checks When Anything Changes

Three kinds of change can alter the feature's behavior: a change to the prompt, a change to the model, and a change to the content the model reads. Any of them can fix the case you were looking at and break ones you weren't.

Run the working set on every such change, and compare case by case. An aggregate that stays at 88% can hide four cases that got fixed and four that broke, and the four that broke may be the ones users hit most. Run the holdout only when you are deciding whether to release, and read its totals. Once you start fixing individual holdout cases they are part of the working set, so move them there and set new cases aside.

Two habits make this manageable. Pin the model version you call, so that upgrades happen when you choose and not when the provider changes a default. And when a provider announces that a version will be retired, schedule the migration as real work with an evaluation run in it. Treat it as a dependency upgrade that can change user-visible behavior.

### 6. Online Signals After Launch

The evaluation set covers the cases you thought of. Real usage contains the ones you didn't. After launch, watch what users do with the output.

- **Used as is.** The output was accepted, sent, or saved without changes. A strong positive signal, provided users are reading the output. [Designing for Wrong Answers](03-designing-for-wrong-answers.md) covers approval that has become a reflex, so check this one against what happens downstream.
- **Edited before use.** How much did the user change? Light edits suggest a useful draft. Heavy rewrites suggest the draft was a starting point at best.
- **Regenerated or retried.** The user asked again. The first output wasn't good enough.
- **Abandoned.** The user saw the output and left the flow, or dismissed it and did the task by hand.
- **Downstream outcome.** What happened next: the ticket was reopened, the document was returned for corrections, the customer replied "that didn't answer my question."
- **Explicit ratings.** Thumbs up and down are worth collecting and weak on their own. Few users click them, and the ones who do aren't typical.

Behavior is more reliable than ratings because every user produces it. Log the input, the output, the versions involved, and what the user did next, with the privacy handling your product requires.

Then close the loop. Each week, someone reads a sample of real outputs, including a share of the ones that were retried or abandoned. Failures that reveal a new pattern go into the evaluation set. When you want to know whether a better-scoring version actually improves the outcome, that's a question for an [experiment](../experimentation/), and the usual rules about traffic and validity apply.

---

## In Practice

### The Quality Bar

Write this before the build and keep it with the success brief. Copy-ready success brief: [templates/success-brief.md](../../templates/success-brief.md).

```
## Quality Bar: [Feature name]

**The job being graded:**
Given [input], produce [output], so the user can [next action].

**Evaluation set:**
- Source: [e.g., tickets from last quarter, identifying details removed]
- Common cases: [n]   Hard cases: [n]   Must-not-fail cases: [n]
- Held back from tuning: [n]
- Owner: [who adds cases, and when]

**Criteria (each graded pass/fail):**
| Criterion | Graded by | Bar to ship |
|-----------|-----------|-------------|
| [e.g., States the customer's actual request] | [Person / code check / model grader] | [e.g., 9 in 10] |
| [e.g., Invents no facts absent from the input] | [...] | [every case] |
| [e.g., Under 120 words] | [Code check] | [every case] |

**Must-not-fail rule:** [One failure on these cases blocks the launch.]

**Baseline:** [How the simple alternative, or a person, scores on the same set.]

**Who decides what "good" means:** [One named person with domain knowledge.]

**Regression rule:** [Which changes trigger a full run; what result blocks a release.]

**Online signals after launch:**
- Primary: [e.g., share of outputs used without edits]
- Warning: [e.g., regenerate rate; abandonment after output]
- Review: [who reads a sample of real outputs, how many, how often]
```

### Run the First Error Analysis in an Afternoon

1. Collect 30 real inputs. Remove identifying details.
2. For each, write one or two lines on what a good output must contain and must not contain.
3. Run the feature, or the prototype, on all 30. Put inputs and outputs side by side in a spreadsheet.
4. Read every output. Mark pass or fail, and write a note on each fail.
5. Group the notes into categories and count them.
6. Take the top two categories to the team. Those are the next two things to fix, and the first two rows of your rubric.

Nothing in that list needs tooling. Teams that start with an evaluation framework and no afternoon of reading tend to end up with a dashboard of scores that don't correspond to anything a user would notice.

---

## Common Mistakes

**Grading by a handful of favorite examples.** Trying the same five prompts after every change tells you about five prompts. The cases should come from real usage and include the ones that make the feature look bad.

**Building graders before reading outputs.** Generic scores such as "helpfulness" or "quality from one to five" get built first because they need no domain knowledge. They also don't tell you what's wrong. Read first, name the failures, then automate checks for those failures.

**Letting one average hide the failure that matters.** A 92% pass rate is a fine headline and a poor decision rule if the other 8% includes a wrong refund amount. Report must-not-fail cases separately and block on them.

**Trusting a model grader nobody checked.** A second model will produce confident grades whether or not they match human judgment. Until you've compared its grades to a person's on a sample, its numbers are unverified.

**Stopping at launch.** The evaluation set describes the inputs you imagined. If nobody reads real outputs afterward, the set drifts away from real usage and the bar you're meeting stops meaning anything.

---

## Practice

1. Run the afternoon error analysis on a model feature you own or are planning, with 30 real inputs. What is the most common failure category? Was it one the team had been discussing?

2. Ask two people to grade the same 20 outputs pass/fail on your criteria, independently. Where they disagree, which criterion was unclear? Rewrite it so both would have given the same grade.

3. Write the quality bar for a model feature that hasn't been built yet, and get the person who owns "good" to agree to it. Which threshold took the longest to settle, and why?

---

## Resources

- [Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) — Hamel Husain. A practitioner's walk through building evaluation for a real product in stages, from simple assertions to human review to online testing. The best single starting point.
- [Task-Specific LLM Evals that Do & Don't Work](https://eugeneyan.com/writing/evals/) — Eugene Yan. Goes task by task through which evaluation methods hold up in practice and which commonly used ones don't.
- [Who Validates the Validators?](https://arxiv.org/abs/2404.12272) — Shreya Shankar, J.D. Zamfirescu-Pereira, Björn Hartmann, Aditya Parameswaran, and Ian Arawjo. The research behind criteria drift, and a clear account of why automated graders need checking against human judgment.
- [Using LLM-as-a-Judge For Evaluation](https://hamel.dev/blog/posts/llm-judge/) — Hamel Husain. A step-by-step method for building a model grader around one domain expert's pass/fail judgments. Read it before you automate rubric grading.

---

## What's Next

A quality bar tells you how often the output is good. It also tells you, by subtraction, how often it isn't, and that share reaches real users on real tasks. The next module is about designing the feature so that a wrong answer is something the user can see, check, and recover from: [Designing for Wrong Answers](03-designing-for-wrong-answers.md).
