# When a Feature Should Use a Model

> A model is the right tool when the input is open-ended and a wrong answer is cheap to catch. Most "add AI" requests fail one of those two tests, and finding that out before you build is the work.

The request usually arrives as a solution: "can we add AI to this?" Sometimes it comes from a customer, sometimes from a founder who saw a competitor's launch, sometimes from your own team after a demo that went well. What it rarely arrives with is a user problem, a reason a model is the best way to solve it, or a view on what happens when the output is wrong.

This module is about the decision that comes before any prompt is written: does a model belong in this feature at all? Answering it means looking at three things most requests skip. What does it cost when the output is wrong, would something simpler do the job, and what does the user fall back on when the model fails.

---

## Why This Matters

Getting a model to produce something impressive now takes an afternoon. That's the same shift described in [Prototyping with AI](../prototyping-with-ai/), and it has the same consequence: when building the demo is cheap, the demo stops being evidence. A demo shows the best output on an input someone chose. A product ships the whole range of outputs on inputs nobody chose.

The gap between those two is where model-backed features go wrong. The team sees a good summary, commits a quarter, and discovers in production that one summary in ten leaves out the part the user needed. By then the feature is announced, and "use a model" was never examined as a decision. It was assumed.

The engineer on a product team is the person best placed to examine it, because the alternatives are engineering alternatives. Only someone who can price a rules table, a search index, and a model call against each other can say which one fits the problem. That comparison is product work, and it's the part of this decision nobody else in the room can do.

---

## Core Concepts

### 1. Non-Determinism Is a Product Property

Ordinary code gives the same output for the same input. A model may not, and that isn't a bug you can close. It changes several things the rest of the product takes for granted:

- **You can't list the outputs.** You can test a sample of them. You can't enumerate them, so you can't promise what the feature will say.
- **"Fixed" means "less often."** A change to the prompt makes a failure rarer. It seldom makes it impossible, and it can make a different failure more common.
- **Users see the variance.** Two teammates ask the same question and get different answers. One of them clicks regenerate and gets a third. Each of those is a moment where the user decides how much to trust the feature.
- **Support can't reproduce it.** A ticket that says "it gave me a wrong answer" can't be replayed unless you logged the input, the output, and the version of everything that produced it.
- **Behavior moves without a deploy.** When the provider updates the model, or the content it reads changes, the feature behaves differently and your code didn't change.

None of this rules a model out. It means the feature has to be designed, tested, and described as something that is usually right. If the product needs "always right," a model on its own can't deliver that.

### 2. The Cost of a Wrong Answer

The most useful question to ask about any proposed model feature is: what happens when the output is wrong? Two things determine the answer. How much damage a wrong output does, and how easily the user notices before the damage happens.

| | **The user notices easily** | **The user can't easily tell** |
|---|---|---|
| **A wrong answer is cheap** | A good fit. Autocomplete, suggested tags, a first draft the user was going to rewrite anyway. A bad suggestion costs a glance. | A workable fit, with monitoring. Search ranking, recommendations. Nobody sees one bad result as an error, so you have to measure quality in aggregate. |
| **A wrong answer is costly** | A fit only with a review step. A drafted customer email, a generated migration script. The user must read it before it takes effect, and the design has to make reading it realistic. | A poor fit. A total on an invoice, an access decision, a figure in a report someone will act on. The error does damage before anyone sees it. |

Also ask who pays. If the user who asked gets a bad draft, they lose a minute. If the feature sends a wrong message to their customer, a third party pays, and the user finds out later. Costs that land on someone outside the screen deserve a stricter bar.

A feature can move between cells by design. A drafted reply that sends automatically sits in the bottom-right cell. The same draft placed in the composer for the user to edit sits in the bottom-left. [Designing for Wrong Answers](03-designing-for-wrong-answers.md) covers those design moves. At this stage, the point is to know which cell the proposal starts in.

### 3. When Rules, Search, or a Form Is the Better Tool

A model is one of several ways to turn input into output, and it's the most expensive one to run and the hardest to verify. Before choosing it, check whether a simpler tool covers the problem.

- **The inputs are finite and known.** A lookup table or a set of rules is exact, free to run, and testable. Routing a ticket that contains "refund" to billing doesn't need a model.
- **The user knows what they want and can pick it.** A filter, a dropdown, or a form gets a structured answer with no interpretation step. A text box that guesses at a choice the user could have clicked is slower and less reliable than the click.
- **The answer already exists in a document.** Search that shows the source lets the user read the real thing. A generated answer adds a step where the content can be changed on the way.
- **The answer is a calculation.** Code computes it exactly. Never ask a model for arithmetic the product could do itself.

A model earns its place when the input is open-ended language or images, when many different outputs would be acceptable, and when producing a first version is the laborious part of the user's task. Summarizing a long thread, drafting a reply, extracting fields from a messy document, and classifying free text that doesn't fit a keyword list all match that description.

Many good features are mixed. Rules handle the common cases exactly, and the model handles what's left. Build the simple version first even if you expect to need the model. It gives you a baseline to beat, and it often covers more of the cases than anyone predicted. Google's long-standing guidance for machine learning teams makes the same point as its first rule: don't be afraid to launch a product without machine learning (see Resources).

### 4. Define the Job the Model Does

"An assistant for the dashboard" is not a job. Nobody can say whether an assistant is good, because nobody has said what it's for. A model feature becomes buildable when its job is narrow enough to check.

Write the job as one sentence:

> Given **[input]**, produce **[output]**, so the user can **[next action]**. The user checks it by **[how]**.

"Given a support thread, produce a three-sentence summary of the customer's request and what has been tried, so the next agent can reply without rereading the thread. The agent checks it by opening the thread, which is linked beside the summary."

Each part of the sentence does something. The input tells you what the model is allowed to read. The output tells you what to grade. The next action tells you what "good" means, because a summary is good if the agent can act on it. The check tells you whether a wrong output will be caught.

If you can't fill in the last part, you have a costly-and-invisible feature from the grid above. If you can't fill in the first three, the job is too wide. Narrow it until a stranger could read the sentence and judge an output against it.

### 5. The Fallback

A model call can fail in more ways than an ordinary request. The provider is down or rate-limiting. The response takes twenty seconds. The model declines to answer. The output comes back malformed, empty, or plainly wrong. Each of those is a state the user will reach, and the feature needs an answer for it.

The fallback is whatever lets the user finish the task without the model. For a drafted reply, it's the empty composer they had before. For extracted fields, it's the form with the fields blank. For a summary, it's the thread itself. A good fallback has two properties: the user reaches it without extra steps, and it's the same path that existed before the feature.

This is also a test of the decision. If the task can't be completed at all without the model, then the model's failure rate is the task's failure rate, and you should go back to the grid and ask whether that's acceptable.

### 6. What It Costs to Keep

A model feature has running costs that deterministic features don't, and they belong in the decision.

- **Cost per use.** Every call costs money, and the bill grows with usage. A popular feature costs more to run, unlike most software, where one more use costs close to nothing.
- **Latency.** A model call is slow next to a database query. Whether users will wait depends on where the feature sits in their flow.
- **Evaluation upkeep.** Someone has to maintain the test cases and review real outputs for as long as the feature exists. [Evaluating Quality](02-evaluating-quality.md) covers what that involves.
- **Forced changes.** Providers retire model versions. At some point you'll have to move to a new one and re-check that the feature still works.

Put rough numbers on the first two before you decide. A simpler tool that covers most of the cases at no running cost often wins on these lines alone.

---

## In Practice

### The Model-Fit Brief

Before any prompt work starts, write one page. It takes under an hour, and it turns "add AI" into a decision someone can disagree with.

```
## Model-Fit Brief: [Feature name]

**The user problem:**
[One or two sentences. The problem, not the technology.]

**The job the model does:**
Given [input], produce [output], so the user can [next action].

**How the user checks the output:**
[What they see that lets them tell a good output from a bad one.
If nothing, and a wrong answer is cheap: how you will measure quality
in aggregate instead. If nothing, and a wrong answer is costly: stop here.]

**Cost of a wrong answer:**
- Who pays: [the user / a third party / the company]
- How bad: [a glance / lost time / lost money / harm]
- How visible: [obvious / needs checking / invisible until later]

**Simpler alternatives considered:**
- Rules or lookup: [share of real cases it would cover; why that isn't enough]
- Search, filter, or form: [same]
- Do nothing: [what users do today]

**Baseline to beat:**
[The simplest alternative, and how it performs on real cases.]

**Fallback when the model fails or is slow:**
[What the user sees, and how they finish the task without it.]

**Running cost and latency:**
[Rough cost per use and expected wait. Who has agreed these are acceptable?]

**Decision:** [Use a model / use the alternative / not now]
because [one sentence].
```

### Measure the Baseline on Real Cases

The "simpler alternatives" section is only honest if you tried them. Pull a sample of real inputs, such as past tickets, past documents, or past searches, and count how many the simple approach would have handled. An afternoon of counting regularly changes the decision, and when it doesn't, you have a number the model has to beat.

### A Brief, Filled In

Here is the brief's reasoning on an invented case. The company and the numbers are an *illustrative composite*, not a real product or team.

A helpdesk product gets a request for "AI-suggested replies." The team writes the job: given a ticket and the help-center articles, draft a reply the agent can edit and send. The agent checks the draft by reading it in the composer, with the source articles linked. A wrong reply that reaches a customer is costly, so sending stays a manual click.

Then they measure the alternative. The product already has saved replies. The team matches saved replies to 200 past tickets by keyword and finds that 90 of them, mostly password resets and billing-date questions, get the right saved reply with no model at all. Those replies are exact, instant, and free.

The decision: ship keyword-matched saved replies first. Use a model draft only for tickets no saved reply matches, and measure it against the agents' current time to first reply on those tickets. The fallback in both cases is the composer the agents already use. The model feature that ships is about half the size of the one that was requested, and it's pointed at the tickets where a draft saves real work.

---

## Common Mistakes

**Starting from the technology.** "Where can we use AI?" produces features looking for a problem. Start from a user problem that's already on the list, and let the model compete with the other ways of solving it.

**Judging by the demo.** The demo is the best output on a chosen input. Before deciding, look at twenty outputs on inputs you didn't choose. The decision should rest on the worst five.

**Skipping the baseline.** Without a simple alternative measured on real cases, nobody can say what the model adds. Teams that skip this step often ship a model that does slightly worse than a rules table would have.

**Giving the model a job too wide to check.** "Assistant," "copilot," and "smart" describe a hope. If you can't write the job sentence, you can't evaluate the output, and you'll find out what the feature does from your users.

**Treating the fallback as an edge case.** Slow, refused, and unavailable are ordinary states for a model call. If the fallback is added in the last week, it will be a spinner and an error message.

---

## Practice

1. Take an "add AI" request that's on your roadmap or was recently proposed. Write the model-fit brief for it. Which field was hardest to fill in, and what does that tell you about how well the request was understood?

2. Pick a model-backed feature in a product you use. Place it on the wrong-answer grid. How does the product let you check the output? Use it until you find one wrong answer, then note what you could do about it from inside the product.

3. For a model feature your team has shipped or is building, describe the simplest alternative that uses no model. Run it by hand against twenty real inputs. How many does it handle correctly, and does the answer change what the model should be used for?

---

## Resources

- [Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml) — Martin Zinkevich, Google. Written for classic machine learning, and the first rules transfer directly: launch without a model when a heuristic will do, and get the measurement in place first.
- [User Needs + Defining Success](https://pair.withgoogle.com/chapter/user-needs/) — Google's People + AI Guidebook. A practical chapter on deciding whether AI adds anything to a given user need, and whether to automate a task or assist the person doing it.
- [What We Learned from a Year of Building with LLMs (Part I)](https://www.oreilly.com/radar/what-we-learned-from-a-year-of-building-with-llms-part-i/) — Eugene Yan, Bryan Bischof, Charles Frye, Hamel Husain, Jason Liu, and Shreya Shankar. Field notes from practitioners on what works in production, useful for calibrating how much engineering sits between a working demo and a dependable feature.

---

## What's Next

Deciding a model belongs in the feature raises the next question at once: how will you know whether its output is good? "It looked right when I tried it" isn't an answer you can ship on. The next module covers how to build a quality bar from real cases and agree on it before anything is built: [Evaluating Quality](02-evaluating-quality.md).
