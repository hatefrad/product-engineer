# Product Sense

> Product sense is the ability to deeply understand users, identify the right problems to solve, and make prioritization decisions that create real value. It's not a PM skill — it's a product engineering skill.

Every role in product engineering needs product sense, but the lens differs. A staff engineer uses it to evaluate whether a technical investment is worth making. A founding engineer uses it to decide what to build first. A technical PM uses it to bridge user needs and engineering constraints. An EM uses it to protect their team from building the wrong things.

Unlike the other topics, this one isn't organized as numbered modules. It's a single framework plus a [blank template](template.md) and [worked examples](examples.md) — because product sense is built by applying one structure repeatedly, not by reading in sequence.

---

## The 7-Step Framework

Use this framework when evaluating a product decision, a feature proposal, or a technical investment. To see it applied to real, public product decisions, read the [Case Studies](../../case-studies/).

### Step 1: Clarify

Before anything else, get crisp on what you're evaluating.

- What exactly is the question? ("Should we build X" vs. "how should we build X" vs. "what should we build to solve Y")
- What are the constraints? (time, team size, stage, existing architecture)
- What does a good answer look like? (a decision, a design, a recommendation)

*Don't skip this.* Many product sense failures start with answering the wrong question well.

### Step 2: Segment

Who are the users? There's almost never just one.

- List the user types (end users, internal teams, developers, admins, etc.)
- Identify their different needs and contexts
- Choose one primary segment to focus on — the one whose problem matters most right now

*The instinct is to try to serve all users.* Resist it. Pick one and be clear about why.

### Step 3: Empathize

For your primary segment, map their experience in detail.

- What are they trying to accomplish? (the job-to-be-done, not the feature they asked for)
- Walk through their current journey step by step
- Where is the friction? What's painful, slow, confusing, or broken?
- What do they do today as a workaround?

*The workaround is often the most useful signal.* If people are using spreadsheets or copy-pasting, there's a real problem.

### Step 4: Define the Problem

Name the core unmet need — not the solution.

- "Users need a way to export data" is a solution. "Users can't act on their data outside our system" is the problem.
- The best problem statements are specific (a named user segment), real (evidence of friction), and unsolved (not adequately addressed today)

*This step is where most product thinking breaks down.* Jump to solutions before you've named the problem clearly, and you'll optimize the wrong thing.

### Step 5: Brainstorm

Generate a wide range of solutions before narrowing.

- Aim for 5–8 options, including obvious ones, non-obvious ones, and "out of scope" ones
- Don't evaluate yet — just generate
- Include non-product solutions: better documentation, workflow changes, partnerships

*The non-obvious options matter.* The best solution often isn't the first one that comes to mind.

### Step 6: Prioritize

Choose and defend a direction using an explicit framework.

**RICE** (for comparing multiple options):
- Reach: how many users affected, per time period
- Impact: how much it moves the needle per user (1–3 scale)
- Confidence: how sure are you (percentage)
- Effort: person-weeks of work
- Score: (Reach × Impact × Confidence) ÷ Effort

**Kano model** (for understanding user expectations):
- Basic needs: must-haves that cause dissatisfaction if absent
- Performance needs: more = better (users notice and value improvements)
- Delighters: unexpected features that create disproportionate satisfaction

**Simple tiebreaker:** Among options that score similarly, prefer the one that teaches you the most.

### Step 7: Define Success

Before you ship, define what "working" looks like.

- What is the north star metric? (the single number that best measures user value)
- What are the input metrics? (leading indicators you can move before the north star moves)
- What does a failed outcome look like? (the signal that tells you to change course)
- What are the tradeoffs? (what might get worse as a result of this change)

*A metric you don't define before shipping is a metric you'll rationalize after shipping.*

---

## Key Frameworks

### Jobs-to-be-Done (JTBD)

People don't buy products — they hire them to do a job. The "job" is the progress the user is trying to make in a specific context.

Format: "When [situation], I want to [motivation], so I can [outcome]."

Example: "When I'm preparing for a performance review, I want to quickly recall my past impact, so I can make a compelling case for promotion."

Use JTBD to find the real problem behind the stated request.

### North Star Metric

One metric that best captures the core value your product delivers to users. Everything else is an input metric that you can move to influence the north star.

Good north stars are: user-centered (measures value delivered to users, not to the company), sensitive (it actually moves when you do the right things), and lagging (it reflects real outcomes, not activity).

### Product Critique Structure

A lightweight framework for evaluating any product — yours or a competitor's:

1. What is this product for? (who and what job)
2. What does it do well?
3. What's broken or missing?
4. What would you change, and why?
5. What would you measure to know if it's working?

---

## Per-Track Lenses

Each track applies product sense with a different emphasis:

| Track | Primary question |
|-------|-----------------|
| [Founding Engineer](../../tracks/founding-engineer/product-sense.md) | What's the fastest path to learning if this is real? |
| [Staff Engineer](../../tracks/staff-engineer/product-sense.md) | Does this technical investment have a user or business payoff? |
| [Technical PM](../../tracks/technical-pm/product-sense.md) | What do users need, and what can the system actually do? |
| [Designer](../../tracks/designer/product-sense.md) | Does this experience solve the problem, and can I build it and measure it myself? |
| [Engineering Manager](../../tracks/engineering-manager/product-sense.md) | Is my team protected from building the wrong things? |

---

## Template and Worked Examples

- [Blank template](template.md) — the full 7-step framework as a fill-in document for working through any product decision
- [Worked examples](examples.md) — the framework applied end-to-end to realistic scenarios, one through each track's lens

---

## Practice

1. Apply the full 7-step framework to a product problem your team is currently debating. Write up each step — even briefly. Notice where you get stuck: that's the step where your current thinking is weakest.

2. Reverse-engineer a feature you've already shipped. Reconstruct what a thorough product sense exercise would have looked like before building it. What would the problem statement have been? What options would you have generated? Would the same feature have won?

3. Pick a product you use every day. Without looking at what it actually does, run steps 1–4 (clarify, segment, empathize, define the problem) for one of its core workflows. Compare your output to what the product built. Where did your analysis diverge from reality — and why?

---

## Resources

- [Inspired](https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/) — Marty Cagan. The canonical PM product sense book, essential for every product engineer.
- [The Jobs-to-be-Done Handbook](https://foundry.virginia.edu/books/the-jobs-to-be-done-handbook) — Chris Spiek and Bob Moesta. The definitive guide to JTBD.
- [Lenny's product sense guide](https://www.lennysnewsletter.com/p/the-definitive-guide-to-mastering) — Practical framework for product sense interviews and day-to-day decisions.

---

## In Foundations

[Product Engineer Foundations](../../foundations/) puts this topic to work on a supplied case:

- [Unit 3: Choose a bet](../../foundations/03-choose-a-bet.md) — Step 6: Prioritize is optional reading
- [Unit 7: Decide whether a model belongs](../../foundations/07-decide-whether-a-model-belongs.md) — [Example 6](examples.md) is optional reading

## Related Topics

- [Interview Prep](../interview-prep/) — module 01 runs this 7-step framework the way a product sense interview would

---

## What's Next

Product sense helps you decide what should happen. The next step is defining how you'll know whether it worked. That's covered in [Metrics](../metrics/) — defining success, instrumenting the product, and acting on the data after launch.
