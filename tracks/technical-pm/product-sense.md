# Product Sense for Technical PMs in Transition

> You already have the frameworks. You understand user segmentation, prioritization models, and how to define success metrics. The question isn't whether your product sense is good — it's whether it's grounded in the physical reality of building.

The gap most Technical PMs carry isn't a product thinking gap. It's a **feasibility intuition gap** — the difference between understanding that something is technically complex and having felt what that complexity actually costs.

---

## What You Already Have

Technical PMs enter this transition with a substantial product sense foundation:

- **Structured prioritization** — RICE, Kano, impact/effort frameworks are second nature
- **User research discipline** — you know how to run discovery, read research, and synthesize signal
- **Metric fluency** — you define success before building and track outcomes after
- **Stakeholder alignment** — you can translate between business priorities and product decisions

This is the foundation engineers spend years building toward. You have it. The transition is not about rebuilding it — it's about adding the layer underneath it.

---

## The Feasibility Intuition Gap

Engineers build an almost physical intuition for what's hard vs. easy — not from reading, but from having built things and watched them break. They carry this intuition into every product conversation.

You approximate this from proximity. You've been in the room for enough technical discussions that you have a rough model of complexity. But there's a gap between approximating and owning.

**What this costs you:**
- Estimations that are systematically off in one direction — because you've never felt a specific class of problem from the inside
- Architecture reviews where you're listening and pattern-matching rather than contributing
- Technical pushback you can't fully evaluate — "this is more complex than it looks" — that you have to accept on faith
- Specs that are technically valid but miss implementation constraints that an experienced engineer would have caught

**How to close it:**
The only real path is building. Not studying, not reading documentation, not sitting in on more architecture reviews — building things and encountering the friction directly. The goal isn't to become a senior engineer. It's to have enough firsthand experience with implementation that your product judgment is calibrated by reality, not just by proximity to it.

---

## Product Sense Questions That Are Different for You

When you apply the 7-step product sense framework (in [topics/product-sense](../../topics/product-sense/README.md)), these questions matter more for you than for most product thinkers:

**On problem definition:**
"Am I solving the problem, or am I specifying a solution to the problem?" Technical PMs, trained to write detailed specs, sometimes mistake a well-specified solution for a well-defined problem. The product sense question is always: what changes for the user if this works?

**On solution brainstorming:**
"What are the technical options I'm not seeing?" Your brainstorm will naturally surface the solutions that are visible from the product side. The solutions that are only visible from inside the codebase — the abstraction that makes something 10x cheaper, the API that removes the need for a feature entirely — require technical depth to see. Close this gap by including an engineer in your early brainstorming, not just your design review.

**On prioritization:**
"How confident am I in the effort estimates?" RICE and similar frameworks require reasonably accurate effort input. Your effort estimates are only as good as your technical intuition. When you're unsure, make the uncertainty explicit: "I'm estimating 3 weeks but I have low confidence — here's the assumption I'm most uncertain about."

**On success metrics:**
"Can I instrument this myself?" Owning a metric end-to-end means owning the instrumentation. If you define a metric but can't set up the tracking without engineering help, you don't fully own it yet. The technical depth goal here is modest — you should be able to write event tracking, build a basic dashboard, and query the resulting data yourself.

---

## The Specific Development Areas

**SQL and data access.** Most product questions can be answered with intermediate SQL. If you're routing basic data questions to analysts, you're adding latency to your own product decisions. Learn enough SQL to answer your own questions — this is the highest-leverage technical skill for a PM making this transition.

**Prototyping tools.** The ability to build a working prototype — even rough, even using no-code or AI tools — changes your relationship with engineering. You're no longer describing a product; you're showing one. Invest in whatever prototyping stack lets you go from idea to working interaction in a day.

**Reading production code.** Not writing it — reading it. Being able to read a pull request, understand what changed, and have a meaningful conversation about it closes the black-box problem. You don't need to write production code; you need to understand what it says.

**Architecture primitives.** Databases, APIs, caching, queues, webhooks, rate limiting — understanding what these do and when they're appropriate is enough to participate in architecture conversations as a peer rather than an observer. You don't need depth; you need breadth.

---

## The Full Framework

The 7-step product sense framework lives in [topics/product-sense](../../topics/product-sense/README.md). Use it to pressure-test both your product intuitions *and* your technical ones — the frameworks that help you evaluate user problems also help you evaluate whether a technical investment is worth making.
