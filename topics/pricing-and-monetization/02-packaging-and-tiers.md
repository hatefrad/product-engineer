# Packaging and Tiers

> Packaging is how one product serves customers with wildly different willingness to pay without becoming several products. Done well, it's invisible. Done badly, it's a maze of feature flags nobody can reason about.

A single price serves a single customer. But your customers aren't single — a solo developer and a 5,000-person enterprise want overlapping things and will pay amounts that differ by three orders of magnitude. Packaging is how you serve both from one product: bundle features into tiers, pick a value metric that scales, and let each customer self-select into the version that matches what they'll pay.

This is where pricing stops being a number and becomes a system. Every packaging decision — which features go in which tier, whether you charge by seat or by usage, what happens when someone hits a limit — becomes entitlement logic that engineers design, build, and maintain. Get the packaging model right and the system stays legible. Get it wrong and you inherit a combinatorial explosion of flags that no one can safely change.

---

## Why This Matters

Packaging is the pricing decision with the largest engineering surface area. A price is a number in a database. Packaging is a set of rules about who can do what, enforced everywhere in the product, that has to stay correct through every plan change, upgrade, downgrade, and grandfather clause.

The reason this matters to you specifically: packaging decisions made casually in a pricing meeting become permanent complexity in your entitlement system. "Let's just gate that feature to Pro" sounds free. It isn't. It's a new axis of behavior that every relevant code path now has to check, a new state your tests have to cover, and a new way for the product to be subtly broken for some customers and not others. Multiply that by every feature someone decided to gate, and you have a system where nobody can confidently answer "what can this customer actually do?"

The engineers who do well here are the ones who understand packaging as a modeling problem, not a flag-adding problem. They push for packaging that maps to a clean entitlement model, they flag when a proposed gate will cost more than it's worth, and they build the enforcement layer as a real system rather than a scatter of conditionals. That's the difference between packaging that scales and packaging that becomes the thing everyone's afraid to touch.

---

## Core Concepts

### 1. Tiers: The Good-Better-Best Structure

The most common packaging structure is a small number of named tiers — Free, Pro, Enterprise, or some variation. Each tier bundles a set of features and limits at a price point, and customers self-select into the one that fits.

The reason tiers work is price discrimination in the neutral, economic sense: they let you capture more of the willingness-to-pay curve. The enterprise buyer pays enterprise money for enterprise features; the individual pays individual money for a subset. One product, multiple prices, each matched to a segment.

Good tiering has a few properties:

- **Few tiers.** Three is typical; more than four usually means you're confusing customers to avoid making a decision. Every tier is a choice the customer has to reason about.
- **A clear reason to climb.** Each tier up should solve a problem the customer feels at the tier below. The upgrade trigger is a felt constraint, not a marketing table.
- **The right feature at the boundary.** The feature that separates two tiers should be the one the higher-paying segment values and the lower segment doesn't need. That boundary feature is doing the price discrimination; choosing it is the core packaging decision.

### 2. Feature Gating

Feature gating is the mechanism that makes tiers real: some capabilities are available on some plans and not others. It sounds simple and becomes the entitlement system covered in depth in module 03. What matters at the packaging stage is *what you choose to gate*, because that choice determines how much complexity you're signing up for.

There's a spectrum of gating, roughly in order of engineering cost:

- **On/off feature access** — the feature exists or it doesn't for this plan. Cheapest to model: a boolean entitlement.
- **Quantitative limits** — the feature exists but is capped (3 projects on Free, unlimited on Pro). Requires counting and enforcing at the limit, plus deciding what happens when you hit it.
- **Behavioral or quality gating** — the feature works differently by tier (faster support, higher rate limits, more history retained). The most expensive, because the difference is woven into how the feature runs, not just whether it's on.

A crucial engineering contribution at packaging time: pushing gates toward the cheap end of that spectrum when the product goal allows it. "We could gate this as a hard on/off instead of a quality difference and get 90% of the business value for a fraction of the complexity" is exactly the kind of trade-off you should be raising.

### 3. Seat-Based vs. Usage-Based (and the Hybrid)

The value metric from module 01 shows up here as a packaging decision with two dominant patterns.

**Seat-based (per-user) pricing** charges by the number of people who can access the product. Its virtues are real: the bill is predictable, the customer can forecast it, and the enforcement is relatively simple — count seats, gate at the limit. Its weakness is that seats often don't track value. A customer can get enormous value from a tool that three people use heavily, and little value from one that fifty people use once a month. Seat pricing also creates a perverse incentive: customers ration access to save money, which limits adoption inside the account — the opposite of what you want.

**Usage-based pricing** charges by consumption — API calls, compute, messages, gigabytes. Its virtue is that it tracks value closely: customers who use more, pay more, and there's no barrier to letting more people in. This is why it's dominant in infrastructure and increasingly common in AI products, where cost and value both scale with usage. Its weaknesses are the mirror image of seat-based: bills are unpredictable (customers fear the runaway invoice), and the engineering bar is much higher, because you now need billing-grade metering — accurate, auditable, real-time enough to enforce limits and show customers where they stand.

**Hybrid models** combine them: a platform fee per seat plus usage on top, or a base tier with included usage and overage charges beyond it. Most mature products land here, because it balances predictability (the customer knows the floor) with value-tracking (the bill grows with success). Hybrids are also the most complex to build — you're running both enforcement models at once.

The trade-off table, from an engineering lens:

| | Seat-based | Usage-based |
|---|---|---|
| Bill predictability (customer) | High | Low — needs spend controls |
| Tracks value | Often poorly | Closely |
| Metering accuracy required | Low (count seats) | High (billing-grade) |
| Enforcement complexity | Low | High — real-time metering + limits |
| Adoption incentive | Rations access | Encourages access |

None of these is "correct." The right choice depends on whether value in your product scales with people or with consumption — and that's a product question you should have a view on.

### 4. The Boundary Cases Are the Real Design

Packaging looks simple in the happy-path table on the marketing page. The engineering reality lives entirely in the transitions and edges:

- What happens when a customer **downgrades** and now has more projects than the lower tier allows? Do you lock the extras, delete them, or grandfather them?
- What happens at a **usage limit** mid-cycle — hard stop, soft overage, or upsell prompt?
- How do **grandfathered** customers on an old plan coexist with the new packaging? (Almost always the messiest part of any repackaging.)
- What does a **trial** entitle someone to, and what happens the instant it ends?

These aren't corner cases you handle later. They *are* the packaging design, and they're where most of the bugs and most of the customer anger live. The value metric and the tier table are the easy 20%. The state transitions are the 80% that determines whether the system is sound.

---

## In Practice

**Model entitlements as data, not code.** The single most important packaging-engineering decision: represent what a plan grants as configuration — a set of entitlements attached to a plan — rather than as `if plan == "pro"` scattered through the codebase. When packaging is data, changing it is a data change. When it's code, every repackaging is an engineering project. This is the foundation module 03 builds on, and the decision is made at packaging time.

**Insist on the downgrade and limit behavior up front.** When a new tier or gate is proposed, the question that saves you is "what happens at the boundary?" What happens when they cross the limit, when they downgrade, when the trial ends. If the answer is "we'll figure it out later," you've just agreed to figure it out in a production incident. Get it decided while it's cheap.

**Price the complexity of each gate.** Not every feature that *could* be gated *should* be. Each gate is permanent complexity. When product wants to gate something, a fair contribution is the rough cost: "on/off is a day; the quality-difference version is two weeks and a new metering path — is the extra revenue worth the difference?" Make the trade-off visible.

**Choose the value metric with billing in mind.** Usage-based sounds great in a pricing meeting and requires billing-grade metering to deliver. If you don't have that infrastructure, either build it deliberately (module 03) or choose a metric you can actually count accurately today. Announcing usage pricing you can't meter cleanly is how you end up issuing refunds and losing trust.

### The Gate Proposal

Fill this in when someone proposes gating a feature or adding a limit. The boundary table is the part that gets skipped.

```
## Gate Proposal: [feature or limit] — [date]

**What is gated, and on which plans:**
**Kind of gate:** [on/off / quantitative limit / behavior or quality difference]
**Why this is the boundary:** [which segment values it, and which doesn't need it]
**Upgrade trigger:** [the constraint a customer feels on the lower plan]

**At the boundary:**
| Situation | What the customer sees | What happens to their data |
|-----------|------------------------|----------------------------|
| Reaches the limit mid-cycle | | |
| Downgrades with more than the lower plan allows | | |
| Trial ends | | |
| Is on an old plan | | |

**Cost of the gate:** [build estimate, new code paths, what has to be counted]
**If it depends on usage:** [can we meter it to billing-grade accuracy today? If not, what we'd build, or which metric we'd use instead]
**A cheaper gate that gets most of the value:** [ ]
**Modeled as data:** [the entitlement's name, and where it is configured]

**Decision:** [gate as proposed / gate the cheaper way / don't gate], because [ ]
```


---

## Common Mistakes

**Too many tiers.** Five or six plans with overlapping features signal indecision. They confuse customers and multiply the entitlement matrix engineering has to maintain. Fewer, clearer tiers almost always beat more.

**Gating features nobody asked to be gated by.** Putting a random feature behind Pro because you needed *something* to differentiate the tiers, rather than because that feature actually separates the segments. The boundary feature should be chosen for what it does to willingness to pay, not to pad a comparison table.

**Ignoring the downgrade path.** Building upgrades lovingly and treating downgrades as an afterthought. Customers downgrade, and when they do, the system has to do something coherent with the state they're now over the limit on. Undefined downgrade behavior is a reliable source of data loss and support tickets.

**Choosing usage-based pricing without the metering to support it.** The pricing model implies an infrastructure commitment. Committing to the pricing before the infrastructure means either a scramble to build it or a stream of billing errors.

**Scattering plan checks through the code.** `if plan == "enterprise"` in forty files is the packaging model leaking everywhere. When the plans change — and they will — you're hunting conditionals across the codebase and missing some. Centralize entitlement decisions from the start.

**Repackaging without a grandfathering plan.** Changing the packaging while existing customers are mid-contract, without deciding what happens to them, breaks trust and breaks systems. The migration of existing customers is part of the repackaging, not a follow-up.

---

## Practice

1. Write down your product's current tiers and, for each boundary between two tiers, name the single feature or limit that separates them. For each, ask: is this the feature the higher segment actually values, or is it just there to fill the comparison table? Flag any boundary that's doing no real work.

2. Pick one gated feature and trace its enforcement through the codebase. How many places check the plan or entitlement? Is it modeled as data or as scattered conditionals? Estimate what it would take to move that feature to a different tier — that estimate is a measure of how healthy your entitlement model is.

3. For your current pricing, write the exact behavior for three boundary cases: a customer downgrades below their current usage, a customer hits a usage limit mid-cycle, and a trial ends. If any of the three is currently undefined or "handled" by an accident of the code, that's the next thing worth designing on purpose.

---

## Resources

- [Pricing Models](https://docs.stripe.com/products-prices/pricing-models) — Stripe. A concrete, engineer-facing walkthrough of flat-rate, per-seat, tiered, and usage-based models and how each is represented in a billing system. Grounds the abstract trade-offs in real mechanics.
- [Growth Unhinged](https://www.growthunhinged.com/) — Kyle Poyar. Ongoing, data-rich writing on usage-based pricing, packaging, and how modern SaaS and AI companies structure their plans. The best current source on where packaging is heading.
- [The Good-Better-Best Approach to Pricing](https://hbr.org/2018/09/the-good-better-best-approach-to-pricing) — Rafi Mohammed, Harvard Business Review. How to design a three-tier lineup: what belongs in each tier, and how to keep the cheapest one from pulling customers down.

---

## What's Next

You've decided how the product is packaged — the tiers, the gates, the value metric, and the boundary behavior that turns all of it into a real system. Now that system has to be built: an entitlement layer that enforces the packaging, a billing integration that costs less than you'd fear if you design it well, and a way to change prices without breaking the business. That's the final module: [Engineering the Monetization Layer](03-engineering-the-monetization-layer.md).
