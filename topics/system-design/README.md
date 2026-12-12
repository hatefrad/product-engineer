# System Design

> The best technical decisions aren't the most elegant ones — they're the ones that serve the product strategy today while keeping the right doors open for tomorrow.

This topic isn't system design interview prep. It's the question that sits underneath every architectural decision: what are the product consequences of this choice, and how does it age with the company?

Product engineers think about system design differently from pure engineers. The question isn't just "does it scale?" — it's "does this architecture let us build what the strategy requires, and what does it prevent us from building later?" Technical decisions are product decisions made in code.

## Modules

| # | Module | Time |
|---|--------|------|
| 01 | [Architecture as Product Capability](01-architecture-as-capability.md) | 25 min |
| 02 | [Technical Debt as Product Debt](02-technical-debt.md) | 25 min |
| 03 | [Build vs. Buy vs. Integrate](03-build-vs-buy.md) | 25 min |

## In the Tracks

Connecting technical decisions to product outcomes is the defining capability of senior IC engineering — but it matters in every track: each architectural shortcut is a bet on the future, and technical debt is a team health and velocity issue as much as a product one.

| Track | Where it fits |
|-------|--------------|
| [Staff Engineer](../../tracks/staff-engineer/) | Phases 2–3 — the primary audience; framing technical bets as product bets |
| [Founding Engineer](../../tracks/founding-engineer/) | Phase 1 — early architectural decisions are high-stakes product bets made with limited information |
| [Technical PM](../../tracks/technical-pm/) | Phases 2–3 — technical fluency that earns peer status in architecture conversations |
| [Designer](../../tracks/designer/) | Phase 2 — enough technical fluency to read the build and earn engineering peer status |
| [Engineering Manager](../../tracks/engineering-manager/) | Phases 3–4 — making the case for technical investment in product terms |

## In Foundations

No [Product Engineer Foundations](../../foundations/) unit reads from this topic. If you haven't yet taken one product problem from a vague complaint to a post-launch decision, start there and come back.

## Related Topics

- [Product Strategy](../product-strategy/) — architecture should serve the strategy; these topics are deeply connected
- [Execution](../execution/) — technical debt and build vs. buy decisions shape execution capacity
- [Metrics](../metrics/) — system performance (latency, reliability, availability) is a product quality metric
- [Ending Things](../ending-things/) — a feature nobody needs is debt you can remove outright
