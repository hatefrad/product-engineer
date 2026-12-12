# Pricing & Monetization

> Pricing is a product decision that happens to be expressed in currency — and every one of those decisions eventually lands in your codebase as an entitlement check, a metering pipeline, or a migration.

Pricing is where product value becomes revenue. It is also where product decisions get most directly encoded into the systems engineers own: what a customer is allowed to do, how usage gets counted, when access turns on and off, and what happens at the boundary between one plan and the next.

Most engineers treat pricing as someone else's spreadsheet — a set of numbers that arrives as requirements. But the pricing model determines the shape of your billing system, the complexity of your entitlement logic, and the migrations you will run for years. Engineers who understand how pricing works shape those decisions before they harden into code. Engineers who don't inherit whatever the spreadsheet implies and spend the next two years paying for choices they were never in the room for.

This topic covers how pricing is set (value metrics and willingness to pay), how products get packaged into tiers and plans, and how the monetization layer gets built and changed without breaking the business.

## Modules

| # | Module | Time |
|---|--------|------|
| 01 | [How Pricing Works](01-how-pricing-works.md) | 25 min |
| 02 | [Packaging and Tiers](02-packaging-and-tiers.md) | 30 min |
| 03 | [Engineering the Monetization Layer](03-engineering-the-monetization-layer.md) | 30 min |

## In the Tracks

Pricing decisions land on engineers in every track: the systems that enforce them — entitlements, metering, billing — are engineering systems, and the person who understands both the pricing model and the code is the one who keeps the two from drifting apart. The higher you go, the more pricing stops being a requirement handed to you and starts being a decision you help make.

| Track | Where it fits |
|-------|--------------|
| [Staff Engineer](../../tracks/staff-engineer/) | Phase 3 — packaging and billing architecture are product strategy expressed as systems |
| [Founding Engineer](../../tracks/founding-engineer/) | Phase 3 — you often build the first billing integration and shape the first price |
| [Technical PM](../../tracks/technical-pm/) | Phase 3 — pricing is native PM ground; the entitlement systems are where technical agency shows |
| [Designer](../../tracks/designer/) | Phase 3 — the upgrade and paywall surfaces you own are where pricing meets the experience |
| [Engineering Manager](../../tracks/engineering-manager/) | Phase 4 — monetization is a business-strategy conversation you are expected to hold your own in |

## In Foundations

No [Product Engineer Foundations](../../foundations/) unit reads from this topic. If you haven't yet taken one product problem from a vague complaint to a post-launch decision, start there and come back.

## Related Topics

- [Product Strategy](../product-strategy/) — pricing is one of the highest-leverage strategic choices a product makes; the strategy tells you who you're for and what you win on, and price has to match
- [Metrics](../metrics/) — how you tell whether a pricing change actually worked without fooling yourself
- [Launch & Go-to-Market](../launch-and-go-to-market/) — module 02 covers moving existing customers through a plan or price change
