# Building AI Features

> A model in the product is a component that is sometimes wrong. The product work is deciding where that's acceptable, how you'll know how often it happens, and what the user can do when it does.

Most of what an engineer ships is deterministic: the same input gives the same output, and a wrong result is a defect you can find and fix. A feature built on a model behaves differently. It can give different outputs for the same input, it is wrong some share of the time, and its behavior can change when the model or the prompt changes. That turns three things into product decisions: whether a model belongs in the feature at all, how good is good enough, and what the experience is when the output is wrong.

This topic covers those three decisions in order, then how the feature is built and what owning it looks like after launch. It is about putting a model *into* the product. Using AI tools to build faster is a different subject, covered in [Prototyping with AI](../prototyping-with-ai/). Tools and vendors are named only as passing examples, because the workflow is the part that outlasts them.

## Modules

| # | Module | Time |
|---|--------|------|
| 01 | [When a Feature Should Use a Model](01-when-a-feature-should-use-a-model.md) | 25 min |
| 02 | [Evaluating Quality](02-evaluating-quality.md) | 30 min |
| 03 | [Designing for Wrong Answers](03-designing-for-wrong-answers.md) | 30 min |
| 04 | [How a Model-Backed Feature Is Built](04-how-a-model-backed-feature-is-built.md) | 30 min |
| 05 | [After Launch: Adoption, Trust, and Cost](05-after-launch.md) | 25 min |

The first three are the decisions. The fourth is for engineers who haven't yet shipped a model-backed feature. The fifth is for whoever owns one after it ships.

## In the Tracks

A model-backed feature tests outcome ownership harder than most work, because "it shipped" says very little about whether it's good. Each track meets it at the point where someone has to own the quality bar instead of the demo.

| Track | Where it fits |
|-------|--------------|
| [Staff Engineer](../../tracks/staff-engineer/) | Phase 2 — a model-backed feature is a technical bet with an uncertain payoff; the quality bar and the fallback are what make it a product bet you can defend |
| [Founding Engineer](../../tracks/founding-engineer/) | Phase 2 — "add AI" is the request you'll most often need to challenge with evidence about the user problem and the simpler alternative |
| [Technical PM](../../tracks/technical-pm/) | Phase 3 — defining "good enough" means reading real outputs and owning the evaluation set yourself, not handing the quality bar to engineering |
| [Designer](../../tracks/designer/) | Phase 3 — the wrong-answer states are most of the design; owning the surface means owning what the user sees when the output is off |
| [Engineering Manager](../../tracks/engineering-manager/) | Phase 3 — set the quality bar before launch, and own the post-launch review of a feature whose behavior can change without a deploy |

## In Foundations

The six core units of [Product Engineer Foundations](../../foundations/) don't read from this topic. Its optional AI module (Units 7–9) assigns sections of four modules and suggests a fifth:

- [Unit 7: Decide whether a model belongs](../../foundations/07-decide-whether-a-model-belongs.md) reads module 01
- [Unit 8: Build it and set the bar](../../foundations/08-build-it-and-set-the-bar.md) reads modules 04 and 02, with 03 as optional reading for the wrong-answer states
- [Unit 9: Run it and make the call](../../foundations/09-run-it-and-make-the-call.md) reads module 05

## Related Topics

- [Prototyping with AI](../prototyping-with-ai/) — building *with* AI tools; this topic is about shipping a model inside the product, where the prototype's best case is not the quality users get
- [Metrics](../metrics/) — the quality bar in module 02 is a success metric, and it belongs in the success brief before anything is built
- [Experimentation](../experimentation/) — an offline evaluation tells you the output is good; an experiment tells you whether good output moved the outcome
- [Design Craft for Engineers](../design-craft/) — designing every state of a flow; a model adds wrong, slow, and refused to the list
