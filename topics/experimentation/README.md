# Experimentation

> A feature that shipped is a fact. A feature that worked is a hypothesis you haven't tested yet — and the gap between the two is where product judgment lives.

Experimentation is the discipline of finding out whether a change actually caused the outcome you hoped for, rather than assuming it did because the number went up afterward. It's how outcome ownership gets proven instead of asserted: the move from "we shipped it" to "we tested it" is what turns an opinion into evidence.

This topic owns the design of tests and the rules for deciding on their results. It sits deliberately next to [Metrics](../metrics/), and the boundary is worth stating: metrics defines *what* to measure and instruments the product to capture it; experimentation designs the *test* that isolates cause from coincidence and governs *what you do* with an ambiguous result. The two are a pair — you can't experiment on a metric you haven't defined, and defining a metric you never test leaves you guessing.

The harder half of the discipline isn't the statistics. It's knowing when a rigorous test is worth its cost and when it isn't — because on most products, most of the time, it isn't.

## Modules

| # | Module | Time |
|---|--------|------|
| 01 | [When to Experiment — and When Not To](01-when-to-experiment.md) | 25 min |
| 02 | [How to Design a Valid Experiment](02-designing-valid-tests.md) | 30 min |
| 03 | [How to Ship Without Statistical Significance](03-shipping-without-significance.md) | 25 min |

## In the Tracks

Experimentation is how a product opinion earns the right to be called evidence — but the higher skill in every track is knowing when a powered test is worth its cost and when qualitative work or reversible shipping is the honest move. It shows up wherever the question shifts from "did we build it?" to "did it work, and how would we know?"

| Track | Where it fits |
|-------|--------------|
| [Staff Engineer](../../tracks/staff-engineer/) | Phase 2 — owning an outcome means proving your change caused it, not just that it shipped |
| [Founding Engineer](../../tracks/founding-engineer/) | Phase 3 — at low traffic, the real skill is knowing when a test is worth running at all |
| [Technical PM](../../tracks/technical-pm/) | Phase 3 — design tests that survive scrutiny and read ambiguous results honestly |
| [Designer](../../tracks/designer/) | Phase 3 — proving a design decision changed user behavior, not just that it shipped |
| [Engineering Manager](../../tracks/engineering-manager/) | Phase 3 — set the evidence bar for the team and resist being fooled by underpowered results |

## In Foundations

[Product Engineer Foundations](../../foundations/) puts this topic to work on a supplied case:

- [Unit 5: Ship and observe](../../foundations/05-ship-and-observe.md) — module 02 is the core reading; module 01 is optional
- [Unit 6: Make the post-launch call](../../foundations/06-make-the-post-launch-call.md) — module 03 is the core reading
- [Unit 9: Run it and make the call](../../foundations/09-run-it-and-make-the-call.md) — module 03 is optional reading

## Related Topics

- [Metrics](../metrics/) — experimentation tests whether a change moved the metric; metrics defines and instruments the metric in the first place
- [User Research](../user-research/) — when you can't run a valid quantitative test, qualitative research is how you learn the direction
- [Launch & Go-to-Market](../launch-and-go-to-market/) — a rollout plan tests the change; a launch makes sure people know about it and can adopt it
