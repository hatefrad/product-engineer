# Build vs. Buy vs. Integrate

> The question isn't whether you *can* build something. You almost always can. The question is whether building it is the best use of the engineering time you have — and whether the control you gain is worth the ownership you take on.

Every product team faces a steady stream of build vs. buy decisions: authentication, payments, search, notifications, analytics, feature flags, billing, logging, observability, email delivery, customer support tooling. In each case, the choice isn't just technical — it's strategic. It determines where the team's time goes, what capabilities are differentiated, and which dependencies the product takes on.

Build vs. buy is one of the highest-leverage decisions in product engineering precisely because it's made repeatedly, at every stage, with significant long-term consequences.

---

## Why This Matters

The default in engineering culture is to build. Engineers are hired to build things; building is what they're good at; building feels like progress. The buy option can feel like giving up control, introducing risk, or admitting that you can't do it yourself.

This default is expensive. Every piece of infrastructure you build is a piece of infrastructure you own: you have to maintain it, debug it, scale it, secure it, and eventually migrate away from it. The ownership cost of a custom solution that didn't need to be custom is a persistent drag on the team's capacity to build the things that actually differentiate the product.

Product engineers make this decision better because they can evaluate it on both the technical dimension (can we build this well enough, and at what cost?) and the product dimension (is building this where our engineering time creates the most leverage?).

---

## Core Concepts

### 1. The Three Options Defined

**Build:** you design, implement, maintain, and evolve the capability yourself. You own it entirely — its quality, its limitations, its costs, and its roadmap.

**Buy:** you purchase a product that provides the capability, typically as a SaaS subscription. You configure it, integrate it, and use it — but you don't maintain the core capability. You take on a vendor dependency.

**Integrate:** you use an open-source library or framework that provides the capability. You own the deployment and maintenance, but you benefit from external development. A middle position between build and buy — more control than buy, less than build.

In practice, the choice is often between build and buy/integrate — and the key is understanding what you're really trading off in each direction.

### 2. The Differentiation Test

The single most important question in a build vs. buy decision: **is this capability a source of competitive differentiation for our product?**

If yes, build. You want the ability to customize, iterate, and develop a genuine capability advantage in this area. Handing it to a vendor constrains your ability to differentiate.

If no, buy or integrate. Building undifferentiated infrastructure is a poor use of the team's most scarce resource — attention.

**How to apply the test:**

- Does the user experience of this capability distinguish you from competitors? If so, it's probably differentiating.
- Does your strategy require a unique take on this capability? If so, it's probably differentiating.
- Is this capability available as a commodity from multiple vendors? If so, it's probably not differentiating.
- Would your users notice — or care — whether this is built in-house or powered by a third-party service? If not, it's probably not differentiating.

**Examples:**
- Stripe's payments API: differentiating (developer experience is part of the product)
- A SaaS company's internal email delivery: not differentiating (Amazon SES or SendGrid is fine)
- Airbnb's search and ranking: differentiating (the quality of matching is core to the product)
- Any B2B company's authentication: almost never differentiating (Auth0, Okta, Cognito are sufficient and far more secure than most home-built solutions)

### 3. The Total Cost of Ownership

Build decisions are usually evaluated on the upfront cost of building. Buy decisions are usually evaluated on the price of the subscription. Both are incomplete. The right comparison is total cost of ownership over a realistic time horizon.

**Build TCO includes:**
- Initial implementation cost (engineer-weeks)
- Ongoing maintenance (bug fixes, security patches, dependency updates)
- On-call and incident response for the capability
- Migration cost when requirements outgrow the current implementation
- Opportunity cost — what else the team would have built with the same time

**Buy TCO includes:**
- Subscription price (which scales with usage)
- Integration cost (building and maintaining the integration layer)
- Vendor risk (what happens if the vendor raises prices, changes features, or shuts down)
- Lock-in cost (switching costs if you ever need to move)
- Feature ceiling (the vendor's roadmap, not yours)

In most early-stage products, the buy TCO is lower than the build TCO for non-differentiating capabilities — even when the subscription price feels high. The build TCO is systematically underestimated because the ongoing ownership costs (maintenance, incidents, migrations) are less visible than the upfront engineering cost.

### 4. Vendor Risk and Lock-in

Buy decisions introduce dependencies. Managing those dependencies well is part of the product engineering skill set.

**The dimensions of vendor risk:**

**Reliability risk:** the vendor's uptime and reliability becomes part of your product's reliability. A vendor that goes down takes your feature down with it. Evaluate the vendor's SLA and incident history, not just their feature set.

**Pricing risk:** subscription pricing can change. A capability that's affordable at $500/month becomes a different decision at $5,000/month. Evaluate what the pricing looks like at 10× your current scale.

**Feature risk:** the vendor's roadmap may not align with yours. The feature you need in Q3 might not be on their roadmap. The customization you require might not be supported.

**Lock-in risk:** how hard is it to migrate away if you need to? Deeply integrated vendors with proprietary data formats or APIs are more expensive to leave than ones with standard formats and clean interfaces.

**Mitigation strategies:**

- **Abstraction layers:** wrap vendor integrations in internal abstractions that can be swapped without changing the core product code. This reduces switching costs significantly.
- **Data portability:** ensure you can export your data in a usable format. Any vendor that makes it hard to leave should be treated as a high lock-in risk.
- **Contract terms:** for significant spend, negotiate pricing caps, SLAs, and data portability terms up front.

### 5. The Build Trap

The build trap is the pattern of building everything yourself, driven by a preference for control and a systematic underestimation of the ownership cost.

Signs your team may be in the build trap:

- Significant engineering time is going to capabilities that aren't differentiating (internal tooling, infrastructure, commodity features)
- "Not invented here" is a cultural default — third-party solutions are dismissed quickly without serious evaluation
- Build decisions are made without explicit accounting for maintenance costs
- Engineers are proud of building things from scratch that mature, cheap solutions already provide

The build trap is particularly common at startups, where the early team takes pride in building everything, and the accumulated ownership cost of those decisions only becomes visible as the team scales.

**The correction:** adopt a default-to-buy stance for non-differentiating capabilities, and require an explicit business case for building instead. The business case should include: why this is differentiating, what the build TCO is versus the buy TCO, and what the team is not building as a result.

### 6. The Integration Decision

The open-source integration option sits between build and buy. It's often the right choice when:

- The capability is not differentiating, but the vendor options are immature, expensive, or too constraining
- You need customization that SaaS products don't support
- The open-source ecosystem around the capability is mature and well-maintained
- You're comfortable owning the deployment and maintenance burden

**The risks unique to integrate:**

- **Maintenance burden:** open-source software requires you to manage upgrades, security patches, and compatibility. A library that's no longer actively maintained becomes a liability.
- **Support model:** there's no vendor to call when something breaks. You own the debugging.
- **Customization debt:** forking a library to customize it creates the worst of both worlds — you own the maintenance burden *and* can't benefit from upstream improvements.

---

## In Practice

### The Build vs. Buy Decision Framework

```
## Build vs. Buy Decision: [Capability]

**The capability:**
[What specifically are we deciding how to provide?]

**Differentiation test:**
Is this a source of competitive differentiation?
[ ] Yes — users would notice and care how we implement this
[ ] No — this is infrastructure; any reasonable implementation is fine

**If yes → build (unless urgency or capacity argues otherwise)**
**If no → continue below**

**Build option:**
- Upfront cost: [engineer-weeks]
- Ongoing maintenance estimate: [hours/month]
- On-call/incident exposure: [High / Medium / Low]
- What we wouldn't build as a result: [opportunity cost]

**Buy/integrate options:**
- Option A: [vendor/library, price, key constraints]
- Option B: [vendor/library, price, key constraints]
- Lock-in risk: [High / Medium / Low — and why]
- Vendor reliability: [track record, SLA]

**Recommendation:**
[Build / Buy / Integrate — and the one-sentence reason]

**Migration path:**
[If buying: how would we move away if we needed to?
 What abstraction layer protects us from lock-in?]
```

### Communicating the Decision

Build vs. buy decisions affect product timeline, cost structure, and vendor dependencies — they should be made transparently, not unilaterally by engineering.

A brief summary for stakeholders:

```
We've decided to [build/buy/integrate] [capability] because [one sentence reason].

The alternative was to [the other option]. We didn't choose it because [one sentence].

The main risk with our choice is [one sentence]. We're mitigating it by [one sentence].

This decision [frees up / requires] approximately [X] engineering weeks and costs [price] in additional vendor spend.
```

---

## Common Mistakes

**Evaluating build cost without evaluating build TCO.** "It'll only take two weeks to build" is not a complete build cost estimate. Add maintenance, incidents, migrations, and opportunity cost.

**Dismissing buy options without serious evaluation.** "We could build this better" may be true. But better enough to justify the ownership cost? That requires actual comparison, not intuition.

**No abstraction layer around vendor integrations.** Directly coupling the product to a vendor's API makes switching expensive. An internal interface that the vendor implements behind is a small up-front investment with significant long-term flexibility.

**Choosing build for non-differentiating capabilities out of pride.** Building authentication from scratch, building an email delivery system, building an internal feature flag system — all of these are bets that the team's time is better spent on infrastructure than on product. They're almost never right.

**Underestimating lock-in until it's too late.** The time to evaluate vendor lock-in is before signing, not when you're trying to leave. Ask "how would we migrate away from this?" before committing to any significant vendor dependency.

---

## Practice

1. Apply the build vs. buy decision framework to one capability your team is currently building in-house. Run the differentiation test honestly: would your users notice or care if it were powered by a third-party service? Then estimate the build TCO vs. the buy TCO over two years — including maintenance, incidents, and opportunity cost.

2. Audit your product's top three vendor dependencies. For each: what's the lock-in risk (low / medium / high), do you have an abstraction layer, and what would migration look like if you needed to leave? Where are you most exposed?

3. Identify one place where your team may be in the build trap — spending engineering time on something that isn't differentiating. What's the opportunity cost? What's the best buy or integrate alternative? Write the one-paragraph case for switching, including what you'd need to stop building.

---

## Resources

- [Utility vs. Strategic Dichotomy](https://martinfowler.com/bliki/UtilityVsStrategicDichotomy.html) — Martin Fowler. Separates utility software, which you buy and avoid customizing, from strategic software, which is worth building. A short frame for the first question in any build-or-buy decision.
- [The Phoenix Project](https://www.amazon.com/Phoenix-Project-DevOps-Helping-Business/dp/1942788290) — Kim, Behr, Spafford. A narrative illustration of the build trap and its consequences for delivery velocity. Useful for understanding the organizational dynamics behind the decision.
- [Accelerate](https://itrevolution.com/accelerate-book/) — Forsgren, Humble, Kim. The data on what distinguishes high-performing engineering organizations — including how they manage the build vs. buy question in practice.
- [Staff Engineer](https://staffeng.com/book) — Will Larson. The sections on "doing the right work" and technical strategy include perspective on how senior ICs evaluate the build vs. buy question at the architectural level.

---

## What's Next

The System Design topic is complete: **architecture as capability** → **technical debt as product debt** → **build vs. buy vs. integrate**. The final topic to explore is [Leadership](../leadership/) — how product engineers develop influence, navigate organizational dynamics, and grow their scope beyond individual execution.
