# After Launch: Adoption, Trust, and Cost

> A model-backed feature isn't finished when it ships. Its inputs drift, its model changes, its users learn to trust it too much or not at all, and every use has a cost. Someone has to own all of that.

With this kind of work there is always a next thing to build, and the pull toward it is strong. The feature you shipped last quarter is quietly doing what it does, and unless it breaks loudly, nobody looks. Going back to look is the part of the job that separates owning a model-backed feature from having built one.

This module covers what going back means: reading adoption honestly, watching how much users rely on the output, knowing what a successful use costs, handling change you didn't cause, and deciding whether the feature should stay as it is.

---

## Why This Matters

The earlier modules gave you a feature that met its bar on the day it launched. That was a prediction about real use, made from a sample. After launch you find out whether it was right, and three things are different from a deterministic feature.

The bill grows with use. A feature that costs nothing to serve can sit unused for a year without harm. A model-backed feature on usage-based pricing is paid for on every request, including the ones nobody benefits from.

The behavior moves without a deploy. The provider updates the model, the documents it reads are edited, users bring inputs you didn't sample. [Module 03](03-designing-for-wrong-answers.md) lists the signals to watch. This module is about who acts on them.

And users change. They start by checking the output and many of them stop. Or they meet one bad answer and never come back. Neither shows up in an evaluation run.

Somebody has to bring these together into a decision about the feature. The person who built it is the one with the access and the knowledge to do it.

---

## Core Concepts

### 1. Usage Is Not Adoption

The number reported after a launch is usually how many times the feature was invoked. It says little. A prominent new button gets clicked, especially in the first week.

Ask four questions instead.

**Did they come back?** Take the users who tried the feature in its first week and count how many used it again in the second, third, and fourth. Use a longer interval if the task comes up less often than weekly. A feature tried by many and repeated by few has a novelty curve. A repeat rate that levels off suggests steady use by about that share, though the people behind it can change from week to week.

**What did they do with the output?** Used as is, edited, retried, abandoned: the [online signals](02-evaluating-quality.md) you instrumented before launch. Count them over outputs the user actually saw, not over requests. A slow response that finished after the user left was never read.

**Did the task get better?** Compare people who have the feature with people who don't, on the task itself: faster, done more often, done with fewer mistakes. This is the question the business cares about, and it needs a fair comparison. [Experimentation](../experimentation/) covers how to make one.

**Who stopped, and why?** Talk to a few people who tried it once. Their reason is usually specific: one wrong answer, a long wait, output in a form they couldn't use.

### 2. Trust, Too Much and Too Little

Each time, the user decides how much to rely on the output. They get it wrong in two directions, and both are product problems.

**Too much.** The user accepts without reading. Acceptance looks excellent while errors pass through to customers or records. Signs: acceptance that is near-total and nearly instant, a falling rate of users opening the source, and mistakes found downstream instead of at the point of use.

**Too little.** The user met one bad result and now ignores the feature, or redoes its work by hand to be safe. Signs: a sharp drop after first use, low repeat use among people who reported a problem, and users who invoke the feature and still take as long as before.

A better model alone fixes neither. The fixes are in the product: show where each claim came from, so checking is quick; mark what the user should look at; make correction and undo easy; say plainly what the feature is not good at; and after a visible mistake, make it easy to report and show that the report went somewhere. The People + AI Guidebook's chapters on [mental models](https://pair.withgoogle.com/chapter/mental-models/) and [explainability and trust](https://pair.withgoogle.com/chapter/explainability-trust/) describe these patterns.

The aim is for users to rely on the feature about as much as it deserves.

### 3. The Cost of a Successful Task

[Module 03](03-designing-for-wrong-answers.md) covers estimating cost per use before launch. After launch you can measure the number that matters more: the cost of a **successful task**, meaning one use where the user got what they needed.

*An illustrative calculation:* a drafting feature costs 2 cents per generation. Across 300 tasks, users ask for 100 extra generations, so 400 generations cost $8. Of the 300 tasks, 180 end with an accepted draft: about 4.4 cents per accepted draft. If a review finds that 160 of those drafts actually resolved the customer's question, the cost per resolved task is 5 cents. If an accepted draft saves an agent three minutes, that's an easy case. If the same arithmetic produced 90 cents for a feature on a free plan, it wouldn't be.

Requests that failed, were retried, or finished after the user left all count in the numerator. Only the uses that helped count in the denominator. If acceptance is the best measure of "helped" you have, say that it's a stand-in.

The number feeds three conversations:

- **Scope.** A cheaper model for easy inputs, less context, or caching may cut cost with no visible change in quality. Confirm with the evaluation set, not by feel.
- **Limits and packaging.** Whether the feature is metered, capped, or reserved for a paid plan is a pricing decision that needs your number. [Pricing & Monetization](../pricing-and-monetization/) covers how those decisions get made.
- **Whether to keep it.** If a successful task costs more than it's worth to anyone, the feature is a candidate for removal however good the output.

Sometimes the number is small, and that's worth knowing too. It ends the argument about cost and moves attention to quality and trust, where the real problem usually is.

### 4. Treat a Model Change as a Release

Three kinds of change alter the feature's behavior: a new model version, an edit to the prompt or the checks, and a change in what the model reads. [Module 02](02-evaluating-quality.md) covers running the evaluation set on each. Owning the feature means adding the rest of what a release needs.

1. Run the regression set before the change reaches users, and read the cases that changed.
2. Roll out to a small share first when the change is large.
3. Tell support, and anyone else who explains the feature to customers, what will be different.
4. Watch the online signals for a week afterward.

The change you didn't choose is the dangerous one. If the feature calls a model alias that means "latest," the provider's update is a release you didn't test, on a date you didn't pick. Pin the version, and check weekly that the rate of reported problems hasn't moved.

Keep a dated log of every change. When someone asks why acceptance dropped in March, the answer should take a minute to find.

### 5. Keep, Change, Replace, or Remove

Every feature should face this question from time to time. Model-backed features face it sooner because they cost more to keep: spend, evaluation upkeep, migrations, and support load.

**Keep and invest** when repeat use is steady, the task measurably improved, and a successful task costs well under what it's worth.

**Change** when the task matters and the feature isn't serving it well. Common changes: narrow it to the inputs where quality holds, turn an automatic action into a suggestion, or fix the one kind of error behind most reports.

**Replace with something simpler** when usage has taught you the pattern. If most useful outputs take a handful of forms, templates or rules may now do the job at no cost per use and with no variance. That is a good outcome. The model did the discovery.

**Remove** when few people come back, the task didn't improve, and no change you can name would fix that. [Ending Things](../ending-things/) covers how to make that case and carry it out.

The hard part is proposing any of the last three for something you built. It's also the clearest evidence that you're judging the feature by what it does for users.

### 6. Use What You've Learned to Shape What's Next

Running a model-backed feature teaches you things nobody else on the team knows: which tasks users bring to it, where quality holds, what each use costs, and what users do when it's wrong. Bring two lists to planning.

- **Where a model would help.** Each item starts from a task you've observed, with its baseline and the way a user would check the output.
- **Where it wouldn't.** Tasks where errors are costly and hard to spot, where a rule would do, or where usage shows nobody wants help. A written "not here" list saves the team from reopening the same ideas each time a new model is released.

---

## In Practice

### The Six-Week Review

Run it about six weeks after launch, with the product manager, the designer, and someone from support. Thirty to forty-five minutes. It follows the post-launch review in [How to Act on Data](../metrics/03-acting-on-data.md), with the parts a model adds.

```
## Six-Week Review: [Feature] — [Date]

**What we predicted:** [the success measure and threshold set before launch]

**Adoption**
- Tried it: [number, share of eligible users]
- Of first-week users, used again in week 2 / 3 / 4: [shares]
- Novelty curve or steady use? [ ]

**What users did with the output**
- Of outputs users saw, used as is / edited / retried / abandoned: [shares]
- Of all requests, failed or finished after the user left: [share]

**The task, against the baseline**
- [Outcome measure]: [without the feature → with it]
- How the comparison was made, and how far to trust it: [ ]

**Trust**
- Signs of accepting without checking: [ ]
- Signs of giving up after a bad result: [ ]

**Problems reported:** [rate, by kind, and whether the rate moved over time]

**Cost**
- Per request: [ ]   Per output seen: [ ]   Per successful task: [ ]
- Wait users experience: [median, slowest 5%]

**Changes since launch:** [model, prompt, content — dated]

**Decision:** [Keep and invest / Change / Replace with something simpler / Remove]
**Why, in two sentences:**
**What would change this decision:**
**Next check:** [date]
```

### The Model Change Note

Write one for every change to the model, the prompt, the checks, or the content source that reaches users.

```
## Model Change: [Feature] — [Date]

**What changed:** [model version / prompt / checks / content source]
**Why:** [provider retirement, quality fix, cost, speed]

**Regression run:** [cases run, result against the quality bar]
**Cases that changed, and how:** [better / worse / different, with examples]

**What users may notice:** [ ]
**Told:** [support, sales, docs — who and when]
**Rollout:** [all at once / staged, with shares and dates]

**Signals watched for a week:** [used as is, retries, reports, cost, wait]
**Result after a week:** [ ]
```

### The Failure Note for Support

One page for the people who talk to customers about the feature. Send it before launch and update it with every change note.

```
## What [Feature] gets wrong

**What it does:** [one sentence, no model vocabulary]
**What it's not meant for:** [inputs or requests it handles badly or declines]

**Mistakes you'll see, most common first:**
1. [Kind of error] — roughly [N in 100]. Looks like: [example]. What to do: [action].
2.

**Mistakes that should never happen, and what to do if one does:**
- [Error] → [who to tell, how fast]

**How a customer can correct or undo a result:**
**Who to ask:** [name, channel]   **Last updated:** [date, what changed]
```

---

## Common Mistakes

**Reporting invocations as success.** Clicks on a new button measure the button's placement.

**Moving on with nobody owning the last feature.** A model-backed feature left alone doesn't stay the same. It changes on someone else's schedule.

**Reading high acceptance as high quality.** Near-total, near-instant acceptance can mean users have stopped checking.

**Counting cost per request.** Retries, failures, and outputs nobody read are part of the price of each use that helped.

**Finding out about a model update from a customer.** If the feature calls "latest" and nobody is watching, expect this to happen.

**Shipping an upgrade as an invisible change.** If support hears about new behavior from a customer, the release was mishandled, even when the new model is better.

**Defending a feature because you built it.** The team learns to discount your judgment on everything else.

---

## Practice

1. For a model-backed feature that shipped more than a month ago, find what share of first-week users used it again in a later week. If you can't get that number, write down what you'd need to instrument.

2. Work out the cost of a successful task for one feature, counting retries, failures, and outputs nobody saw. Share the number with your product manager and ask what it changes.

3. Write a model change note, after the fact, for the most recent change to a prompt or model in production. Which fields couldn't you fill in?

---

## Resources

- [Mental Models](https://pair.withgoogle.com/chapter/mental-models/) and [Explainability + Trust](https://pair.withgoogle.com/chapter/explainability-trust/) — Google's People + AI Guidebook. How users form expectations of an AI feature, and how to help them rely on it the right amount.
- [Feedback + Control](https://pair.withgoogle.com/chapter/feedback-controls/) — Google's People + AI Guidebook. Designing the ways users report problems and correct results, and what to do with what they send.
- [A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/) — Hamel Husain. What teams that improve quickly do after launch, starting with looking at their own data.

---

## What's Next

This is the last module in the topic. You now have what a model-backed feature needs across its life: a brief that justifies the model, a quality bar agreed in advance, a plan for the outputs that miss it, a build that enforces both, and a review that decides what happens next. To practice all five on one case, do the optional AI module of [Product Engineer Foundations](../../foundations/), which starts at [Unit 7](../../foundations/07-decide-whether-a-model-belongs.md). When a review ends in "remove," go to [Ending Things](../ending-things/).
