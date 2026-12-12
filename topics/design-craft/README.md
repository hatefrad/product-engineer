# Design Craft for Engineers

> Every surface you ship has a design. Either someone chose it, or the framework's defaults and the first thing that compiled did.

Engineers make design decisions every day, mostly without calling them that. What the page shows before the data arrives. Which button is the obvious one. Whether deleting asks first or can be undone. What the error says. Whether the control works from a keyboard, and whether the layout survives German. On a team with a designer, many of these never reach the mockup. On a team without one, all of them are yours.

This topic covers the part of design craft that an engineer can learn quickly and apply on every change: designing all the states of a surface instead of one screen, a short set of interaction principles that carry most of the weight, and accessibility and internationalization treated as product quality instead of late polish. It won't make you a designer. It will stop your defaults from making the decisions for you.

## Modules

| # | Module | Time |
|---|--------|------|
| 01 | [States Before Screens](01-states-before-screens.md) | 25 min |
| 02 | [Interaction Basics](02-interaction-basics.md) | 25 min |
| 03 | [Accessibility and Internationalization as Product Quality](03-accessibility-and-internationalization.md) | 30 min |

## In the Tracks

Owning an outcome includes owning what the user actually sees and touches, so each track meets this topic at the point where the design decisions stop being someone else's.

| Track | Where it fits |
|-------|--------------|
| [Staff Engineer](../../tracks/staff-engineer/) | Phase 2 — owning outcomes in your domain includes the states, defaults, and copy that never made it into a spec |
| [Founding Engineer](../../tracks/founding-engineer/) | Phase 1 — with no designer on the team, the design calls on everything you ship are yours from the first feature |
| [Technical PM](../../tracks/technical-pm/) | Phases 2–3 — shipping unassisted means making the interaction decisions a designer would otherwise catch |
| [Designer](../../tracks/designer/) | Phases 2–3 — you know the craft; read this for where states and accessibility get decided in code once you're the one building |
| [Engineering Manager](../../tracks/engineering-manager/) | Phase 3 — gives you the vocabulary to hold a quality bar for states, copy, and accessibility when you push back in reviews |

## In Foundations

No [Product Engineer Foundations](../../foundations/) unit reads from this topic. If you haven't yet taken one product problem from a vague complaint to a post-launch decision, start there and come back.

## Related Topics

- [Execution](../execution/) — module 04 walks a finished flow before release; this topic is how to design the flow so that walk finds less
- [User Research](../user-research/) — a usability session with real users is the test of every design call you make here
- [Prototyping with AI](../prototyping-with-ai/) — generated interfaces arrive with the happy screen only; the states, the copy, and the accessibility are the judgment you add
- [Building AI Features](../building-ai-features/) — model output adds states of its own: slow, uncertain, and wrong
