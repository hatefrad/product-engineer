# PRFAQs and Decision Docs

> Writing the announcement before you build forces the most useful question in product to the front: if this shipped exactly as planned, would anyone actually care?

A one-pager wins a bounded decision. Some decisions are bigger — a new product, a platform bet, a change that reshapes how a whole surface works — and a page isn't enough to think them through, let alone to align a group on them. For those, product teams reach for two heavier artifacts: the **PRFAQ**, which forces you to imagine the finished thing from the customer's side, and the **decision doc**, which records a consequential choice and the reasoning behind it so the decision survives the people who made it.

Both are writing-as-thinking taken seriously. Neither is busywork. Each exists because a certain class of mistake — building something nobody wants, or re-litigating a settled decision because nobody wrote down why — is expensive enough to be worth an afternoon of prose.

---

## Why This Matters

The costliest product failures are the ones you can't see while you're making them. You build something for six months, ship it, and discover the value was never there — the demo was compelling, the engineering was clean, and no customer's life changed. The PRFAQ is designed to catch exactly this failure before it costs anything, by moving the moment of truth to the start. If you can't write a press release that a real customer would find compelling, you've learned something crucial while it's still free to learn.

The decision doc addresses a different loss: organizational amnesia. A team makes a hard call, moves on, and six months later a new set of people — or the same people with faded memories — reopen it, because the context that made it obvious is gone. A written decision record turns a moment of judgment into a durable asset. It lets the reasoning be inherited instead of reconstructed, and it lets a future team change the decision *deliberately*, because they can see what it was responding to.

For a product engineer, both are leverage. Writing a PRFAQ pulls you into the framing of what gets built, not just its construction. Writing decision docs makes you the person whose reasoning the org can trust and cite — which is how technical judgment turns into influence that outlasts any single meeting.

---

## Core Concepts

### 1. Working Backwards: the PRFAQ Idea

The PRFAQ — press release plus frequently asked questions — is the best-known artifact of Amazon's "working backwards" approach, in which teams start from the customer and reason back to the product rather than starting from what's easy to build. The practice is documented in detail in *Working Backwards* by Colin Bryar and Bill Carr, two former Amazon executives who ran and observed the process for years.

The core move is counterintuitive: **write the launch announcement first, before building anything.** You draft a short internal press release describing the finished product as if it had already shipped — what it is, who it's for, and why they'd care — in plain, customer-facing language. Then you write an FAQ answering the hard questions the idea raises. Only after that document is compelling does building begin.

Why front-load it? Because the press release is a brutally honest test of value. Features are easy to justify from the inside, where you can see the effort. A press release has to justify the thing from the *outside*, where the customer only sees the benefit. An idea that produces a boring press release is usually a boring idea, and it's far cheaper to discover that in a document than in a shipped product.

One publicly documented piece of the surrounding culture is worth borrowing: Amazon famously replaced slide decks with narratively structured written memos, read silently at the start of the meeting before any discussion. The point isn't the exact page count — it's that prose forces complete thoughts in a way bullet points don't. A slide can hide a gap behind a confident phrase; a paragraph has to finish its sentence.

### 2. Anatomy of the Press Release

The PR half is short — a page or so — and customer-facing throughout. A workable shape:

- **Headline.** The product in one line, from the customer's point of view.
- **Subheadline.** Who it's for and the core benefit, in one sentence.
- **Summary paragraph.** What it is and why it matters, written as if announcing it publicly today.
- **The problem.** The customer pain this addresses, stated the way the customer would state it.
- **The solution.** How the product solves it, in plain language — no internal jargon, no architecture.
- **A quote and a customer voice.** A stand-in for how a satisfied customer would describe the value in their own words.
- **How to get started.** What the customer does to begin.

The discipline is in the constraints: future tense, plain language, customer benefits rather than features, and short enough that its weaknesses have nowhere to hide. Write these as invented, illustrative stand-ins — never with a real customer's or colleague's name and words.

### 3. Anatomy of the FAQ

The FAQ is where the honesty lives, and it comes in two halves.

**Customer FAQs** answer what a real user would ask: How much does it cost? How is this different from what I use now? What happens to my data? These keep you grounded in the customer's actual concerns rather than your internal excitement.

**Internal (stakeholder) FAQs** answer the questions that decide whether the idea is worth pursuing: What does this cost to build? What's the business model? What are the biggest risks and unknowns? What has to be true for this to work? What are we choosing *not* to do? This is where you argue with yourself in writing — and where a strong PRFAQ separates itself from a hopeful one. The internal FAQ that lists the three ways this could fail is more credible than the one that pretends there are none.

### 4. Decision Docs and ADRs

Not every consequential decision deserves a full PRFAQ. Many are technical or operational calls that simply need to be recorded well: which datastore, which API shape, whether to build or buy, which of two migration paths to take.

For these, a lightweight **decision record** is the right tool. The best-known form is the **Architecture Decision Record (ADR)**, introduced by Michael Nygard, which captures a single decision in a handful of fields: **context** (the forces at play), **decision** (what we're doing), **status** (proposed, accepted, superseded), and **consequences** (what becomes easier and harder as a result). It's short by design — the goal is a durable record, not an essay.

The consequences field is the one people skip and the one that matters most. Recording what a decision makes *harder*, not just what it enables, is what lets a future team evaluate whether the trade still holds. The [decision log](../../templates/decision-log.md) template in this repo is a product-side sibling of the ADR: same instinct, applied to a product call rather than an architectural one.

### 5. Match the Document to the Decision

The size of the artifact should track two things: how big the decision is, and how hard it is to reverse. The [Execution](../execution/03-decisions-under-pressure.md) topic frames this as one-way versus two-way doors — reversible decisions deserve speed, irreversible ones deserve deliberation.

A reversible, bounded call needs a one-pager or a short decision record, and over-documenting it is a tax. An irreversible, expensive bet — a new product, a platform migration, a public API you'll support for years — earns a PRFAQ or a full decision doc, because the cost of getting it wrong dwarfs the cost of the writing. The skill isn't knowing how to write each format; it's choosing the lightest one the decision can safely bear.

---

## In Practice

### A PRFAQ Outline

A first draft, in order:

1. **Press release** (≈ 1 page) — headline, subheadline, summary, problem, solution, an illustrative customer voice, how to get started.
2. **Customer FAQ** — the questions a user would ask, answered plainly.
3. **Internal FAQ** — cost, business case, top risks, key unknowns, dependencies, and the explicit "what we're not doing."

Write the press release first and rewrite it until it's genuinely compelling to someone outside the team. If it stays flat no matter how you phrase it, treat that as the finding: the idea, not the wording, is what's flat.

### Running a Review

The document is only half the value; the review is the other half. A workable format, adapted from the publicly described narrative practice:

- **Circulate the doc in advance, or read it silently together at the top of the meeting.** No presenting. The author doesn't get to narrate around the gaps.
- **Collect questions and objections against the FAQ.** Every hard question the room raises that isn't already answered becomes a new FAQ entry. The doc gets stronger through the review.
- **End with a decision or a clear next step**, not a vague "let's keep thinking." The point of the artifact is to force a call.

### The Lightweight Decision Record

For everyday technical and product calls, keep a running log. A single entry:

```
# Decision: [Title]

**Status:** Proposed | Accepted | Superseded by [link]
**Date:** [YYYY-MM-DD]

**Context:**
The forces at play — constraints, requirements, what's pushing on this.

**Decision:**
What we're doing, stated plainly.

**Consequences:**
What this makes easier. What it makes harder. What we're accepting.
```

Five minutes to write, and it saves the hour-long "why did we do it this way?" conversation six months later.

---

## Common Mistakes

**Writing the press release in insider language.** If it's full of internal terms, feature names, and architecture, it's not a press release — it's a spec wearing a costume. Write it for a customer who has never seen your codebase.

**An FAQ with no hard questions.** A PRFAQ whose internal FAQ lists only softballs is marketing, not thinking. The questions you're avoiding are precisely the ones the document exists to surface. Write them down and answer them, or admit you can't yet.

**Using a PRFAQ for a two-day decision.** The heavy format has real cost. Reserve it for decisions large or irreversible enough to justify it; for everything else, a one-pager or a short decision record is faster and just as honest.

**Decision docs with no consequences section.** Recording what you decided but not what it costs you produces a record that can't be evaluated later. The "what this makes harder" line is the one your future team will thank you for.

**Fabricating specifics to sound authoritative.** Don't invent customer quotes, adoption numbers, or internal details from other companies to dress up a document. Label illustrative content as illustrative. A made-up figure that gets treated as real is worse than no figure at all.

---

## Practice

1. Pick an idea your team is considering and write the press release half of a PRFAQ for it — one page, future tense, plain language, from the customer's side. Is it compelling to someone outside the team? If you have to strain to make it interesting, you've learned something before spending a sprint.

2. Write the internal FAQ for that same idea, and force yourself to include the three hardest questions — the ones you'd rather not answer. Answer them honestly. Notice whether the idea survives its own FAQ.

3. Take a significant technical or product decision your team made in the last quarter that was never written down. Write the decision record for it now: context, decision, consequences. Would a new teammate understand *why*, or only *what*?

---

## Resources

- [Working Backwards](https://www.workingbackwards.com/) — Colin Bryar & Bill Carr. The authoritative public account of Amazon's working-backwards process, including the PRFAQ and the narrative-memo culture, written by two executives who ran it. The chapters on the press release and the FAQ are the source most other write-ups are drawing from.
- [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Michael Nygard. The original, short essay that introduced the ADR. The four-field structure — context, decision, status, consequences — is the whole idea, and it transfers directly to product decisions.
- [Architecture Decision Records](https://adr.github.io/) — A community collection of ADR templates, tooling, and examples across the lightweight-to-heavyweight spectrum. Useful for picking a format that fits your team rather than inventing one.

---

## What's Next

You now have the artifacts: one-pagers for bounded decisions, PRFAQs for big reversible-once bets, decision docs for the record. But an artifact only works if it's actually read and understood — and most writing isn't, because it wasn't built for a real, busy, skimming reader. The last module is about the craft that makes any of these land: [Writing to Be Read](03-writing-to-be-read.md).
