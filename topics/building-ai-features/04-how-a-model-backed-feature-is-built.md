# How a Model-Backed Feature Is Built

> The model call is one step. The feature is everything around it: what you send in, what you ask for, what you check on the way out, and what you do when the check fails.

The first three modules covered decisions: whether a model belongs, how good the output must be, and what the user sees when it's wrong. This one covers the build. It is written for an engineer who can ship software and has not yet shipped a model-backed feature, and it stays at the level of the workflow. Model names, libraries, and vendors change every few months. The parts of the build described here have stayed the same through all of those changes.

You don't need a machine-learning background for any of it. You need the habits you already have: clear interfaces, validation at the boundary, tests that run on every change, and logs you can read afterward.

---

## Why This Matters

Most disappointing model-backed features were built as a prompt with a text box in front of it. The prompt was tuned on a few examples until the output looked good, and the feature shipped. Then real inputs arrived, and there was nothing between the model's output and the user.

The features that hold up are built as small systems. Code decides what the model sees. Code checks what comes back. A set of real cases runs on every change. When the output is wrong, the system has somewhere to go other than the user's screen.

Building it this way is also what makes the product decisions possible. You can't promise "never shows content the reader isn't allowed to see" if the only thing enforcing it is a sentence in a prompt. You can't narrow a launch to the inputs where quality holds if you have no way of telling those inputs apart. The engineering choices in this module are the ones that turn the [quality bar](02-evaluating-quality.md) and the [wrong-answer plan](03-designing-for-wrong-answers.md) from intentions into behavior.

---

## Core Concepts

### 1. The Feature Is a Pipeline

Draw the feature as a sequence of steps before writing any of it:

1. **Take the input.** What the user typed, selected, or opened.
2. **Gather the context.** The records, documents, or history the task depends on.
3. **Build the request.** Instructions, context, and the input, assembled by code.
4. **Call the model.**
5. **Check the output.** In code, against rules you wrote down.
6. **Present it, or fall back.** Show the result with what the user needs to check it, or take the path you designed for failure.
7. **Record what happened.** Input, output, versions, cost, time, and what the user did next.

In the simplest version, only step 4 calls a model. Larger versions may also use one to select context or to check the output. Either way, the other steps are ordinary software, and most of the quality comes from them. When a feature misbehaves, the first question is which step failed. A summary that missed the point may have had the right instructions and the wrong context. The fix for that is in step 2, and no amount of prompt editing will find it.

### 2. Context Is the Main Lever

A model draws on what it learned in training and on what you send it in the request. Don't count on it to know your customer, your product's current state, or what happened in this account yesterday. Whatever the task depends on has to be in the request.

So the most important design decision in the build is what goes in.

- **Send what the task needs.** If the answer depends on the customer's plan, send the plan. If it depends on the last three messages, send those. Missing context is a common cause of confident wrong output.
- **Leave out what it doesn't.** Irrelevant material costs money, adds latency, and gives the model more to be distracted by. More context is not better context.
- **Apply permissions before the call.** If the reader isn't allowed to see something, it must not be in the request made on their behalf. An instruction to "ignore the private messages" is not access control. Filter in code, with the same permission checks the rest of the product uses.
- **Mind freshness.** Decide whether the context is read at request time or from a copy, and how stale the copy can be.
- **Label the parts.** Mark clearly which text is your instructions, which is reference material, and which is the user's input. Content the model reads can contain instructions of its own, which is why [guardrails](03-designing-for-wrong-answers.md) treat it as untrusted.

A useful test: hand the same request to a capable new colleague with no access to anything else. Could they do the task from what's on the page? If they would need to ask three questions first, the model needed those answers too.

### 3. Instructions and the Shape of the Output

Instructions work best when they read like a brief to that same colleague: what the job is, who the result is for, what a good result contains, and what to do when the material doesn't support an answer. That last part matters most. A model with no instruction for the uncertain case tends to produce something plausible. Tell it what to return instead, such as "no decision found," and make that a state your interface handles.

Then decide the shape of what comes back. Free text is hard for code to check. Structured output is not: fields with fixed names, a list of items, an identifier for the source of each claim. Ask for the shape your checks and your interface need.

*Illustrative:* a feature that summarizes a discussion could ask for a paragraph. Or it could ask for three lists (decided, still open, waiting on the reader) in which every line carries the ID of the message it came from. With the second version, code can check the shape and confirm that every message ID is real, the interface can link each line to its source, and a grader can judge it line by line.

Two habits keep this manageable. Put a few real examples of good output in the request when the format or tone is hard to describe. Take them from real material, not from imagination, and never from the cases you hold back for evaluation: a feature that has seen the answers scores better than it deserves. And keep prompts in version control with the rest of the code. A prompt change is a behavior change, and it should be reviewed, tested, and traceable like one.

### 4. Retrieval: Finding What to Send

Sometimes the context can't be chosen in advance: the answer is somewhere in ten thousand help articles, or in a year of tickets. Then the pipeline needs a step that finds the relevant pieces and sends only those. This is usually called retrieval.

Retrieval is a search problem, and it helps to treat it as one.

- **The ceiling is set here.** If the right passage isn't retrieved, the model can't use it, and it may answer anyway from general knowledge. Many "the model made something up" failures are retrieval failures.
- **Evaluate it separately.** For a set of real questions, record which passages should come back. Then measure how often they do, before judging the final answer. It's a cheaper test to run and it tells you where to work.
- **Start with the search you have.** Keyword search, search by meaning (embeddings), or both combined each have cases they're good at. Exact names and codes favor keywords. Paraphrased questions favor meaning. Try the simple option on your real questions before adding machinery.
- **Split documents where the meaning splits.** A passage cut mid-procedure retrieves badly and misleads when it does come back.
- **The index has permissions and a date too.** What's searchable must respect what the user may see, and stale entries produce stale answers.
- **Return the sources to the user.** If the answer was built from three articles, show them. It's what makes the answer checkable.

### 5. Tools and Agents: Letting the Model Act

A model can do more than return text. You can describe functions it's allowed to request, such as "look up this order" or "search the calendar," and your code runs them and returns the result. These are usually called tools. A system in which the model decides which tools to use, in what order, over several steps, is usually called an agent.

This is powerful, and each step you add multiplies what can go wrong. A useful order to try things in:

1. **A single call** with the right context. Many features need nothing more.
2. **A fixed sequence** of calls your code controls: classify, then retrieve, then draft, then check. You decide the steps, and each can be tested alone.
3. **A model that chooses its steps**, when the task varies too much to script.

Move down the list only when the evaluation set shows the simpler version can't meet the bar. Extra calls usually add waiting and cost, and a sequence that varies from run to run makes failures harder to reproduce. Measure all three on real tasks.

When the model can trigger actions, the rules from [Designing for Wrong Answers](03-designing-for-wrong-answers.md) apply with more force. The tools run with the current user's permissions and no more. Anything that sends, deletes, pays, or changes access needs a person's confirmation first. Offer undo where the action can be undone. Where it can't, show what will happen before the person confirms. And the loop needs limits on steps, time, and spend, because a model that is stuck will keep trying.

### 6. Checks Around the Model

Treat the model's output as input from an untrusted source, and validate it at the boundary the way you would a form submission or a third-party API response.

- **Shape.** Does it parse? Are the required fields present?
- **Grounding.** Does each cited source exist, and was it in the request? If the output quotes a source, is the quote really there? Code can check all of that, and a line that fails can be dropped before the user sees it. Whether a source supports a paraphrased claim is a judgment. It takes a person, or a second model whose verdicts you've compared with a person's.
- **Rules.** Whatever the feature must never do (state a price, include another customer's data, exceed a length) is checked in code wherever code can check it. A rule that exists only in the prompt is a request.
- **Consistency with the data.** If the output repeats a figure from the record, compare the two.

Decide what happens when a check fails: drop the part that failed, retry once, or take the fallback path. Count each of these in your logs. A rising rate of dropped lines is an early sign that something upstream changed.

Some checks are easier to express as a second model call that grades the first. That can work, and the grader is itself a model-backed component: it needs its own examples and its own measurement before you rely on it.

### 7. The Build Loop

The evaluation set from [module 02](02-evaluating-quality.md) is your test suite. The working loop looks like ordinary test-driven development with one difference: you read the outputs as well as the totals.

1. Change one thing: the context, the instructions, a check, the model.
2. Run the working set.
3. Read the cases that changed, in both directions.
4. Keep the change if the cases that matter improved and nothing important broke.

Changing one thing at a time is slower per step and much faster overall, because you learn what each change did. Keep a short log of what you tried and what happened. It saves you from retrying dead ends and it's the record people will ask for when quality is questioned later.

In production, log enough to reconstruct any request: the input, the context that was sent, the prompt version, the model version, the output, which checks fired, the time taken, and the cost. Apply the privacy handling your product requires. Without this, a user's report of a bad answer can't be investigated.

### 8. Choosing and Pinning a Model

Start with the most capable model available to you. The first question is whether the task can be done to the bar at all, and a weaker model muddies the answer. Once the feature meets the bar, run the same evaluation set against smaller, faster, cheaper models. Easy cases often do fine on them, and some pipelines send easy inputs down the cheap path and hard ones down the expensive one.

Whatever you choose, call a specific version where the provider offers one, not an alias that means "latest." Then the model changes when you decide it does, after an evaluation run, and not on the day the provider updates a default. Pinning fixes the model, not the feature: outputs still vary from run to run, and the context you send keeps changing. Versions are retired on the provider's schedule, so keep the list of what you call and when each one ends.

---

## In Practice

### The Build Sheet

Start this before you write the feature, with estimates for cost and waiting and the evaluation result marked as pending. Replace them with measurements as you build, and keep it current. It's the document a colleague would need to take the feature over, and it's what you check a proposed change against.

```
## Build Sheet: [Feature name]

**Job:** Given [input], produce [output], so the user can [next action].

**Pipeline:**
1. Input: [what, from where]
2. Context: [each source, how it's selected]
3. Request: [prompt file and version]
4. Model: [name and pinned version]
5. Checks: [listed below]
6. Present / fall back: [what the user sees in each case]
7. Log: [what's recorded, where, retention]

**Context sources:**
| Source | Why the task needs it | Permission check | How fresh |
|--------|-----------------------|------------------|-----------|
|        |                       |                  |           |

**Left out on purpose:** [and why]

**Output shape:** [fields, and which carry a source reference]
**When the material doesn't support an answer, the model returns:** [ ]

**Checks in code:**
| Check | What happens when it fails |
|-------|----------------------------|
|       |                            |

**Rules enforced outside the model:** [never / always, and where each is enforced]

**Retrieval (if used):** [what's indexed, how it's searched, how it's evaluated]
**Tools (if used):** [each tool, whose permissions it runs with, which need confirmation]
**Limits:** [steps, time, spend per request and per account]

**Evaluation set:** [location, number of cases, last run, result against the bar]
**Per request:** cost [ ], median time [ ], slowest 5% [ ]
**Model version retires on:** [date, if known]
```

### Find the Failing Step

When an output is wrong, work through the pipeline in order before touching the prompt.

1. **Was the needed information in the request?** Open the logged request and look. If not, the problem is context or retrieval.
2. **Was something in the request that shouldn't have been?** Stale records, another thread, text that reads like an instruction.
3. **Did the instructions cover this case?** In particular, did they say what to do when the material was ambiguous or missing?
4. **Did a check exist that should have caught it?** If the rule matters, add the check.
5. **Only then:** is this the model's limit on this kind of input? If so, the options are a different model, a narrower scope, or the fallback.

Add the case to the evaluation set whichever step it was.

---

## Common Mistakes

**Treating the prompt as the product.** Weeks go into wording while the context is incomplete and nothing checks the output. The larger gains are usually in steps 2 and 5.

**Enforcing rules with instructions.** "Do not reveal private data" in a prompt is a hope. Permissions and hard limits belong in code, before and after the call.

**Sending everything.** A request stuffed with every available record is slower, dearer, and often worse than one with the three things the task needed.

**Blaming the model for a retrieval miss.** If the right passage never reached the model, a better model won't help. Measure retrieval on its own.

**Reaching for an agent first.** A system that plans its own steps has more paths to test and is harder to reproduce when it fails. Try a single call or a fixed sequence first, and move to an agent only when the evaluation set shows the flexibility is worth it.

**Changing three things between evaluation runs.** The score moved and nobody knows why.

**Calling "latest."** The feature's behavior now changes on someone else's release schedule.

**Not logging the request.** When a customer reports a bad answer, nobody can see what the model was given.

---

## Practice

1. Take a model-backed feature whose code and requests you can inspect, or build a small prototype for these exercises. Draw its pipeline as the seven steps. For each step, write what it does today. Which steps are missing or done by the prompt alone?

2. For one real request, write out exactly what was sent to the model. Apply the new-colleague test: could a capable person do the task from that page? List what they'd have to ask for.

3. Pick one rule the feature must never break. Find where it is enforced. If the answer is "in the prompt," write the check that would enforce it in code and decide what happens when the check fails.

---

## Resources

- [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) — Erik Schluntz and Barry Zhang, Anthropic. Separates fixed workflows from agents and argues for the simplest design that works, with the common patterns for each.
- [What We Learned from a Year of Building with LLMs](https://applied-llms.org/) — Eugene Yan, Bryan Bischof, Charles Frye, Hamel Husain, Jason Liu and Shreya Shankar. The fullest practitioner account of the build: prompting, retrieval, evaluation, and running these systems in production.
- [Patterns for Building LLM-based Systems & Products](https://eugeneyan.com/writing/llm-patterns/) — Eugene Yan. Seven recurring patterns, including retrieval, guardrails, caching, and collecting user feedback, with what each is for.
- [Emerging Patterns in Building GenAI Products](https://martinfowler.com/articles/gen-ai-patterns/) — Bharani Subramaniam and Martin Fowler. Retrieval and its refinements described as engineering patterns, with the problem each one solves.

---

## What's Next

The feature is built, it meets its bar, and it handles its own failures. What you don't know yet is whether people will use it twice, how much they'll trust it, and what each successful use costs. The next module is about owning those questions after the launch: [After Launch: Adoption, Trust, and Cost](05-after-launch.md).
