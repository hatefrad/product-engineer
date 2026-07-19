# Understanding Product Strategy

> Strategy is not a list of things you're going to do. It's a set of choices about where to play and how to win — and most of those choices are about what you're *not* going to do.

Most engineers encounter product strategy as a document: a vision statement, a roadmap, a set of OKRs. They read it (if they read it at all), absorb which features are coming next, and get back to building. Strategy, in this framing, is something that happens to them.

Product engineers engage with strategy differently. They read it as a set of choices that can be understood, evaluated, and influenced. They ask: why these problems and not others? Why in this order? What assumptions are baked in — and what happens to the plan if those assumptions are wrong?

This module establishes the conceptual foundation: what strategy actually is, how it relates to the other work you do, and what it looks like to participate in it rather than just execute it.

---

## Why This Matters

Strategy literacy is a leverage multiplier. An engineer who understands the strategy can:

- Make better local decisions that compound in the right direction — without needing to escalate every judgment call
- Identify when a feature request or roadmap item doesn't actually serve the strategy — and name it constructively
- Spot opportunities that aren't on the roadmap yet, because they can see the gap between where the product is and where the strategy says it should go
- Influence the strategy itself, by surfacing technical constraints, user evidence, or market signals that should change the plan

None of this requires organizational authority. It requires understanding what strategy is and developing the habit of reading it carefully.

---

## Core Concepts

### 1. What Strategy Is (and Isn't)

Strategy is a set of choices that define:

1. **Where to play** — which users, which problems, which market
2. **How to win** — what will make you the best option for those users solving those problems
3. **What not to do** — the opportunities you're deliberately passing on to stay focused

The classic definition, from Roger Martin: *strategy is an integrated set of choices that uniquely positions a company to win.*

**Strategy is not:**

- A roadmap (a roadmap is a delivery plan — it's downstream of strategy)
- A vision (a vision describes where you want to end up — strategy is how you get there)
- A list of priorities (priorities follow from strategy; they're not the strategy itself)
- A set of OKRs (OKRs measure whether the strategy is working — they don't define the strategy)

The confusion between these things is common and costly. Teams that treat the roadmap as the strategy lose sight of *why* items are on it. Teams that treat OKRs as the strategy optimize metrics without building toward anything coherent.

### 2. The Three Levels of Strategy

Strategy exists at multiple levels. Understanding which level you're operating at matters for knowing what kind of input is appropriate.

**Company strategy:** What market is the company in? What's the theory of how it wins? What's the business model? This is usually set by founders or senior leadership. ICs rarely set company strategy, but they should understand it.

**Product strategy:** Within the company's market position, which user problems does the product focus on? In what order? This is where PMs, product leads, and senior engineers can and should have input. It translates company strategy into product direction.

**Feature strategy:** Within the product direction, which specific features and behaviors get built, in what form? This is the level where individual contributors have the most direct influence. A feature strategy that doesn't connect to product strategy is just a backlog.

The skill for product engineers is knowing how to read up and down these levels — translating between them, identifying where they're misaligned, and working at the feature level in a way that serves the levels above.

### 3. Strategy vs. Roadmap

The roadmap is not the strategy. The roadmap is the strategy expressed as a delivery plan.

This distinction matters because:

**The strategy explains the why.** A roadmap item without a strategic rationale is a bet without a thesis. When the roadmap changes — which it will — you need the strategy to evaluate whether the change is coherent or reactive.

**The roadmap will be wrong.** Every roadmap starts to diverge from reality the moment it's written. Strategy is the anchor that helps you decide *how* to deviate — which deviations are acceptable and which violate the strategic direction.

**Good strategy constrains the roadmap.** If anything is eligible for the roadmap, there's no strategy — there's just a wish list. A clear strategy makes roadmap decisions faster because it eliminates a large class of options: "that's not where we play."

A practical test: if a new feature request came in tomorrow, could you quickly evaluate whether it fits the strategy or doesn't? If not, the strategy isn't clear enough (or hasn't been communicated clearly enough) to be useful.

### 4. The IC's Role in Strategy

Individual contributors don't set strategy, but they're not passive recipients of it either. There are three ways ICs participate in strategy:

**Reading the strategy clearly.** This is the baseline. Most ICs have a vague sense of the strategy — a few keywords, the general direction. Reading it clearly means understanding the specific choices that have been made, the assumptions behind them, and the evidence (or lack of it) that supports them.

**Contributing signal.** ICs are closest to the technical constraints and, often, to the users. They have signal the strategy authors don't. Contributing that signal — "the users I talked to are describing a different problem than the one the strategy assumes" — is legitimate strategic input, not overreach.

**Identifying gaps and misalignments.** When a roadmap item doesn't connect to the strategy, or when the strategy's assumptions are contradicted by what you're seeing in the product, naming it is valuable. Not as a critique but as information: "I'm trying to understand how this connects to our 'win with power users' strategy — can you help me see it?"

What ICs should not do: substitute their own strategy for the official one without surfacing the disagreement. The pattern of silently disagreeing with the strategy and building what you personally think is right is one of the most corrosive dynamics in product teams.

### 5. Coherence: The Quality Test for Strategy

The most useful question to ask about any strategy is: *is it coherent?*

A coherent strategy has:

- **Internal consistency.** The choices don't contradict each other. "Win with enterprise customers" and "optimize for viral individual sign-up" aren't coherent together.
- **A clear theory of winning.** It explains why these choices will make the product better for the target user than the alternatives. Not just "we'll build more features" — a specific theory.
- **Explicit trade-offs.** It names what's being deprioritized and why. A strategy with no trade-offs isn't a strategy — it's an attempt to do everything.
- **Connection to evidence.** The assumptions behind the strategy are either validated by user research and data, or explicitly acknowledged as bets that need to be tested.

When you evaluate your team's strategy against these criteria, gaps usually become visible quickly. That visibility is the starting point for constructive strategic conversation.

---

## In Practice

### The Strategy Alignment Check

Before starting a significant project, run a quick alignment check:

```
## Strategy Alignment Check: [Project Name]

**The strategy says we're winning by:**
[One sentence — what's the strategic theory of winning?]

**This project serves the strategy by:**
[How does this work contribute to that theory?]

**The assumptions this project rests on:**
[What has to be true about users, the market, or the product for this to be the right bet?]

**What would falsify this project's strategic fit:**
[What would you need to observe to conclude this project is off-strategy?]
```

This isn't a gate — it's a thinking tool. If you can't fill it in, that's a signal to have the strategic conversation before building.

### Reading a Strategy Document

When you receive a strategy document (vision, roadmap, OKRs), read it as a set of choices — not as a to-do list.

**Questions to ask while reading:**

- What is this strategy explicitly *not* doing? (If there are no trade-offs named, there's no strategy.)
- What assumptions are baked in? Are they validated or is this a hypothesis?
- How does this connect to what we know about users? Is there user evidence for the "where to play" choice?
- What are the decision rules? If a new opportunity comes up, how does this strategy help us evaluate it?
- Where is this strategy silent? What kinds of decisions does it not help with?

A strategy that can answer all these questions clearly is a good strategy. Most strategies can't, and that's useful to know.

---

## Common Mistakes

**Treating the roadmap as the strategy.** The roadmap is a delivery plan, not a strategic document. When the roadmap changes (and it will), having a clear strategy is what prevents the change from being disorienting.

**Assuming strategy is someone else's job.** Strategy is made at every level. The choices you make about which edge cases to handle, which users to optimize for, and what to cut from scope are strategic choices. Making them unconsciously doesn't make them less strategic.

**Confusing activity with strategy.** "We're going to build five major features this quarter" is not a strategy. Activity without a theory of winning is just motion.

**Mistaking a clear strategy for a safe strategy.** A strategy can be clear and wrong. Clarity is necessary but not sufficient — the choices still need to be good ones. Don't stop evaluating just because the strategy is well-articulated.

**Strategic incoherence as politeness.** Sometimes strategies are incoherent because making the trade-offs explicit would require disappointing someone. This is a real dynamic — but an incoherent strategy is more expensive than a clear one that disappoints someone early.

---

## Practice

1. Fill out the Strategy Alignment Check for your current project. Can you complete all four fields? If the "strategy says we're winning by" field is vague or empty, that's the conversation to have before building further.

2. Read your team's current strategy document — roadmap, OKRs, or strategy deck — and apply the five coherence questions from this module. What trade-offs are named? What assumptions are load-bearing? Where is the strategy silent? Write your honest assessment in a paragraph.

3. Name one decision you made in the past month (about scope, an edge case, or polish) without consciously connecting it to the strategy. What strategic assumption were you implicitly making? Was it a valid one?

---

## Resources

- [Playing to Win](https://www.amazon.com/Playing-Win-Strategy-Really-Works/dp/142218739X) — Roger Martin & A.G. Lafley. The clearest framework for what strategy actually is: a set of integrated choices about where to play and how to win. The definition used throughout this module comes from Martin.
- [Good Strategy Bad Strategy](https://www.amazon.com/Good-Strategy-Bad-Difference-Matters/dp/0307886239) — Richard Rumelt. The best book on what distinguishes a real strategy from strategic-sounding fluff. The concept of "the kernel of strategy" (diagnosis, guiding policy, coherent actions) is directly applicable.
- [Empowered](https://www.svpg.com/books/empowered-ordinary-people-extraordinary-products/) — Marty Cagan & Chris Jones. The product management framing for strategy as "enabling outcomes" — directly relevant for product engineers understanding their role.
- [7 Powers](https://www.amazon.com/7-Powers-Foundations-Business-Strategy/dp/0998116319) — Hamilton Helmer. A rigorous framework for the sources of durable competitive advantage. More advanced — useful once you understand the basics.

---

## What's Next

Understanding what strategy is gives you the lens. Using it requires being able to *read* a specific strategy clearly — and know when and how to push back or contribute. That's covered in the next module: [Reading and Shaping a Strategy](02-reading-and-shaping.md).
