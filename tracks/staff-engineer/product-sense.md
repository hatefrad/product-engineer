# Product Sense for Staff Engineers in Transition

> Product sense is the skill that makes the transition real. Anyone can claim to be product-minded. Product sense is what you demonstrate when you walk into a room with user evidence, a clear problem definition, and an opinion about what's worth building.

For a staff engineer making this transition, product sense isn't about learning PM frameworks — it's about applying your technical vantage point to product questions that PMs can't see as clearly as you can.

---

## What Product Sense Means From Your Position

You have access to things PMs don't:

- **System behavior data** — query logs, error rates, usage patterns at a level of detail no dashboard shows
- **Constraint knowledge** — you know which product ideas are 2 weeks of work and which are 6 months
- **Failure patterns** — you see where users hit the system's edges before anyone files a bug
- **Infrastructure opportunities** — you can spot when a technical investment unlocks a product capability nobody has imagined yet

Product sense for a staff engineer means using these advantages to generate product insights, not just technical ones.

---

## The Core Question

Before every significant technical decision, ask: **"Who benefits from this, and how will we know it worked?"**

If you can't answer both parts clearly, the investment isn't ready to build yet.

---

## The Staff Engineer's Product Sense in Practice

**Before a project starts:**
- What user problem does this solve? Is there evidence the problem is real?
- What metric changes if we succeed? What's the baseline today?
- What's the minimum version that tells us if we're right?

**During a design review:**
- Who is the user of this system? (End user, internal team, another engineer — be specific)
- What does their experience look like before and after this change?
- What are we explicitly not solving, and why?

**During prioritization:**
- What product capability does this technical investment unlock?
- What is the cost of not doing this — in user terms, not engineering terms?
- Which technical investments have the clearest product payoff? Which are purely speculative?

**After shipping:**
- Did the metric move? If not, do we understand why?
- What did users actually do with this, vs. what we predicted?
- What did we learn that changes our next decision?

---

## Developing Your Product Intuition

Product sense isn't innate — it's built through deliberate exposure. Beyond that exposure, two habits accelerate it:

1. **Make predictions and track them.** Before every feature ships, write down what you think will happen to the relevant metric. Check it 4 weeks later. The gap between prediction and reality is where product intuition grows. And remember that a metric you own is a metric you think about when you're making technical decisions — that's what makes owning one worth it.

2. **Question the roadmap with curiosity, not challenge.** For each roadmap item, ask: what evidence backs this? Discuss your questions with the PM — not as challenges, but as genuine curiosity. You'll learn how product decisions are made and start to develop a sense for which ones are well-grounded.

For the concrete exposure-building activities — getting close to users, owning a metric, mapping the roadmap to user problems — see [Phase 1 of the transition timeline](transition-timeline.md#phase-1).

---

## The Full Framework

The 7-step product sense framework — user segmentation, problem definition, prioritization, and success metrics — lives in [topics/product-sense](../../topics/product-sense/README.md).

Use the questions above to apply it through a staff engineer's lens: focused on the technical vantage point, the data you have access to, and the product opportunities hiding in your system's behavior.
