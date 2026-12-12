# Judgment Still Required

> AI made output cheap. It did not make judgment cheap. The bottleneck moved upstream; it did not disappear.

There's a comforting story in which cheaper building solves the hard part of product work. It doesn't. What got cheaper is production — turning a decision into a working artifact. What didn't get cheaper is deciding what's worth building, recognizing whether the result is any good, and having the taste to tell a strong solution from a merely plausible one. Those were always the scarce inputs, and they're exactly the ones the tooling leaves untouched. When production stops being the constraint, judgment becomes it.

---

## Why This Matters

For most of a product engineer's career, being able to build was the differentiator. If you could turn an idea into working software, you had a scarce and valuable skill, and a lot of your value came from the building itself. That's the part that just got commoditized.

What's left when building is cheap is the part that was always harder to see and harder to teach: knowing which problem is worth solving, being able to look at an output and judge whether it's good, and having the taste to push past the first plausible answer to a better one. These don't get easier when production speeds up — they get *more* decisive, because they're now the only thing separating people who ship a lot of output from people who ship the right output. This is the entire thesis of product engineering restated under new conditions: you're accountable for outcomes, not outputs, and cheap outputs make that distinction sharper, not softer.

---

## Core Concepts

### 1. Acceleration is of output, not of decisions

It's worth being precise about what actually sped up. The generation of a working artifact from a specification of intent — that's what got fast. Everything on either side of that step is unchanged.

Upstream: deciding what to build, which problem to solve, what "done" should mean. Downstream: judging whether the output is correct, whether it's good, whether it solves the real problem. The tool does the middle. It does not do the ends, and the ends are where the product judgment lives. A team that speeds up the middle while neglecting the ends just arrives at the wrong destination faster.

### 2. The evaluation bottleneck

When generation is free, the binding constraint becomes your ability to evaluate what was generated. Output you can't judge is not an asset — it's a liability, because you can't tell whether you're shipping something good or something confidently wrong.

This inverts a familiar intuition. We used to worry about our ability to produce; now the scarce skill is discernment. An engineer who can generate ten solutions but can't tell which one is correct is worse off than one who can generate one solution and knows exactly why it's right. Evaluation — the ability to look at an output and reliably judge its quality, correctness, and fit — is the skill that now gates everything downstream of generation. It's also the skill that doesn't come from the tool, because the tool has no stake in whether its output is actually good.

### 3. Taste is the differentiator

Beyond correctness sits something harder to name: the ability to tell a good solution from a plausible one. Two designs can both work; one is clean and one is a mess. Two flows can both function; one feels right and one grinds. The capacity to feel that difference and act on it is taste, and as raw production commoditizes, taste is increasingly what separates work that's merely functional from work that's genuinely good.

Taste is not innate and it's not mystical. It's built — from exposure to a lot of good and bad work, from having your own work critiqued, from shipping things and watching how they land. It accumulates slowly and it can't be generated on demand, which is exactly why it's becoming the durable advantage. The tools raise the floor of what anyone can produce; taste is what raises the ceiling, and the ceiling is where the value is.

### 4. Knowing what to build is still the hard problem

The hardest question in product work was never "how do we build this?" It was "what should we build, and how do we know it's the right thing?" Cheaper building does nothing to answer that — and it can quietly make it worse.

When building was expensive, its cost imposed a discipline: you thought hard before committing, because commitment was costly. Remove the cost and you remove the forcing function. It becomes easy to build the wrong thing faster, to generate ten prototypes in the time you used to spend deciding whether any of them should exist, to substitute activity for the harder work of choosing. The discipline of problem selection — is this worth solving, for whom, and how will we know — has to be supplied deliberately now, because cheap production no longer supplies it for free. This is precisely the muscle the [Product Sense](../product-sense/) framework is built to train, and it's the one that appreciates fastest as everything around it gets cheaper.

### 5. The skill that appreciates

Put these together and a clear investment thesis emerges. As production commoditizes, the skills that appreciate are the ones the tools don't touch: defining the problem, evaluating the output, and the taste to know good from plausible. These are the same skills that define product engineering — owning the outcome rather than the output, shaping what gets built rather than only how.

The engineer who responds to cheap production by producing more is running to stand still. The one who responds by reinvesting the saved time into sharper judgment — better problem selection, stronger evaluation, more developed taste — is compounding the exact advantage that's becoming scarce. The tool is a lever. A lever multiplies whatever force you apply, including the force of building the wrong thing well. Judgment is what decides which way the lever points.

---

## In Practice

### Reinvest the saved time in judgment, not volume

The dividend from cheaper building is time. The instinct is to spend it producing more; the higher-return move is to spend it deciding better and evaluating harder. Before starting the next build, ask whether the time freed by faster production went into more output or into more thinking about whether the output is right. If it's always the former, the lever is pointed the wrong way.

### Define "good" before you generate

Evaluation is only reliable against a standard set in advance. Before generating a solution, write down what a good one would look like — the properties it must have, the failure modes that would disqualify it, the bar for "done." Then judge the output against that written standard rather than against the low bar of "it runs." Defining good beforehand is what keeps generation-speed from stampeding past the evaluation step.

### Build taste on purpose

Taste compounds, but only if you feed it. Study work you admire and articulate *why* it's good — vague admiration doesn't transfer, specific analysis does. Seek critique of your own work from people whose judgment you trust, and sit with the discomfort of it. Ship, then watch closely how it lands, and update. None of this is automatable, which is exactly why it's worth the deliberate investment: it's building the one asset the tools can't hand you.

### Keep the "should we build this?" gate

Cheap production tempts teams to skip straight to building. Hold a gate before the build: is this the right problem, for the right users, and how will we know if we're wrong? The gate costs little and prevents the most expensive mistake available — building the wrong thing efficiently. The faster building gets, the more this gate is worth, because it's the only thing left imposing the discipline that build cost used to impose for free.

### The Build Gate

Write the first two parts before you generate anything, and the third after. If the first part is hard to fill in, that is the finding.

```
## Build Gate: [idea] — [date]

**Should we build this?**
- The problem, and who has it:
- How we know it's real: [evidence]
- How we'll know if we're wrong:
- Decision: [go / not yet / no]

**What good looks like** (written before generating)
- It must:
- It's disqualified if:
- Done means:

**Judging the output against that list**
| Property | Met? | How I checked |
|----------|------|---------------|
|          |      |               |

- Can I explain every part of it? [yes / which parts not]
- Next to a plausible alternative, why is this one better?

**Where the saved time went:** [more output / deciding and evaluating]
```


---

## Common Mistakes

**Mistaking output for progress.** A pile of generated artifacts feels like momentum. It isn't, unless it's the right output, evaluated and correct. Volume is the easiest thing to produce and the least correlated with outcomes.

**Skipping evaluation because generation was fast.** Speed on the generation step tempts teams to skimp on the judgment step, which is exactly backwards — the cheaper generation gets, the more the evaluation is where the value concentrates.

**Outsourcing the decision to the tool.** The tool generates; it does not decide what's worth building or whether the result is good. Treating its confident output as a decision is abdicating the judgment that is precisely your job.

**Letting cheap building erode the discipline of deciding.** When commitment was costly, its cost made you think first. Remove the cost and you have to supply the discipline deliberately, or you'll build the wrong things faster than ever.

**Using acceleration to avoid the hard thinking.** Generating another prototype is easier than deciding whether any prototype should exist. Reaching for the tool can become a way to feel productive while dodging the harder, more valuable work of choosing well.

---

## Practice

1. For your next build, write down what "good" means before you generate anything — the properties it must have and the failure modes that would disqualify it. After generating, score the output against that written standard. How often did fast, plausible output fall short of the bar you set in advance?

2. Take a piece of work you admire in your domain and write one paragraph on *why* it's good — specifically, not vaguely. Then do the same for something that's merely functional. The gap between the two paragraphs is the beginning of articulated taste; keep a running file of these.

3. Look at the last month of your team's work. Estimate how much time cheaper production actually saved, and where that time went — into more output, or into sharper decisions about what to build and whether it was any good. If it all went to volume, pick one upcoming decision and deliberately spend part of the dividend on judgment instead.

---

## Resources

- [Taste for Makers](https://paulgraham.com/taste.html) — Paul Graham. The case that good design is a real, learnable thing with identifiable properties — not a matter of opinion. The clearest argument for why taste is a skill worth deliberately building, now more than ever.
- [Centaurs and Cyborgs on the Jagged Frontier](https://www.oneusefulthing.org/p/centaurs-and-cyborgs-on-the-jagged) — Ethan Mollick. On where AI genuinely helps and where it quietly misleads — the "jagged frontier" — and why human judgment about when to trust the output is the skill that decides whether the tool helps or hurts.
- [How to Get Startup Ideas](https://paulgraham.com/startupideas.html) — Paul Graham. Ostensibly about startups, actually about the hardest and least-automatable problem in all of product work: figuring out what's genuinely worth building. Cheaper production makes this the bottleneck, not this essay less relevant.

---

## What's Next

This is the last module in the topic — and it points back to where product engineering starts. Cheaper building makes judgment the bottleneck, and the discipline for training that judgment has its own home: [Product Sense](../product-sense/), the framework for deciding what's worth building and how you'll know you were right. If you came here from a track, the [Related Topics](README.md#related-topics) in this topic's overview — product sense, user research, and writing for product — are where the judgment that outlasts any tool gets built.
