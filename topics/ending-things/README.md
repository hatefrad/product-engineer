# Ending Things

> Every feature left in the product is a decision the team keeps making, usually without noticing. Ending one well is product work: making the call, telling the people who rely on it, and finishing the removal.

Most product engineering material is about adding. Products also accumulate: a report three accounts use, an integration nobody owns, a setting kept for one customer who left. Each one costs something every week it stays, in maintenance, in complexity, and in the attention of every user who has to look past it. Teams have a process for shipping a feature and almost never have one for taking it away, so features stay by default.

This topic covers the three parts of taking something away on purpose. First the decision: what keeping the feature costs, what its usage really says, and what the options are short of removal. Then the deprecation: giving the people who depend on it enough notice and a real path off it. Then the removal itself, which is where the benefit is collected and where most teams stop early.

## Modules

| # | Module | Time |
|---|--------|------|
| 01 | [Deciding to Kill a Feature](01-deciding-to-kill-a-feature.md) | 25 min |
| 02 | [Deprecating Without Breaking Trust](02-deprecating-without-breaking-trust.md) | 30 min |
| 03 | [Removing It for Real](03-removing-it-for-real.md) | 25 min |

## In the Tracks

Owning an outcome includes owning what no longer earns its place. Every track reaches this once it has a surface or a domain to own: the cost of keeping a feature shows up in the code first, the decision to end it is a product decision, and the person who can state both is the one who gets it made.

| Track | Where it fits |
|-------|--------------|
| [Staff Engineer](../../tracks/staff-engineer/) | Phases 2–3 — killing a feature in your own domain comes first; retiring a capability other teams build on is a cross-team product decision, and usually yours to drive |
| [Founding Engineer](../../tracks/founding-engineer/) | Phases 2–3 — co-owning a surface includes deciding what leaves it, especially after a pivot strands features from the old direction |
| [Technical PM](../../tracks/technical-pm/) | Phase 3 — full outcome ownership covers removals, and you can price the keep cost and the migration yourself |
| [Designer](../../tracks/designer/) | Phase 3 — a surface you own gets simpler only when something is taken out of it |
| [Engineering Manager](../../tracks/engineering-manager/) | Phase 3 — the cost of keeping a feature is a product argument your team can make with its own numbers |

## In Foundations

No [Product Engineer Foundations](../../foundations/) unit reads from this topic. If you haven't yet taken one product problem from a vague complaint to a post-launch decision, start there and come back.

## Related Topics

- [System Design](../system-design/) — technical debt is the code-level version of the keep cost; module 02 there covers how to state it in product terms
- [Metrics](../metrics/) — a feature shipped with a success metric and a review date is the easiest kind to end, because the evidence is already being collected
- [Launch & Go-to-Market](../launch-and-go-to-market/) — a deprecation is a launch in reverse, with the same audience, message, and migration work
- [Working with Sales, Support & Success](../working-with-customer-teams/) — the teams who know which accounts depend on a feature, and who carry the conversation when it goes away
