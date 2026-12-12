# Prototype Before the Spec

> A spec asks the reader to imagine the product. A prototype asks them to react to one. Only one of those reliably produces alignment.

For most of software's history, the order was fixed: decide, write it down, then build. Prototyping came late if it came at all, because building anything — even something rough — was slow and expensive. So teams aligned on documents, and only discovered what they actually disagreed about once the code existed.

That constraint is gone. The marginal cost of a working artifact has collapsed. You can now produce something a user can touch in the time it used to take to write the spec that described it. When building becomes that cheap, the question "should we prototype first?" stops being a resourcing decision and becomes a judgment call — and for a large class of product work, the answer flips to yes.

---

## Why This Matters

The reason to prototype before writing the spec is not speed for its own sake. It's that a working artifact and a document do fundamentally different things to a group of people trying to agree.

A document encodes one person's intent in words. Every reader decodes those words through their own assumptions, and the decoding is invisible — everyone nods, and nobody notices they nodded at three different products. The disagreement is still there. It just surfaces later, in code review, in QA, in the launch retro, at the most expensive possible moment to discover it.

A prototype is a shared referent. When everyone is reacting to the same concrete thing, disagreements surface early and specifically. "That's not what I meant by inline editing" is a sentence that only gets said out loud when there's an actual inline-editing interaction to point at. The prototype doesn't create the disagreement — it was always there — it just moves the discovery forward to when it's cheap to act on.

For a product engineer, this is leverage. The skill that used to gate prototyping — being able to build a working thing quickly — is now widely available. What remains scarce is the judgment about *what* to prototype and *what the prototype is telling you*. Owning that judgment, and using the artifact to align a room, is a product engineering behavior, not a tooling trick.

---

## Core Concepts

### 1. The alignment gap

Between "what I meant" and "what you understood" there is always a gap. Specs try to close it with precision — more detail, more edge cases, more diagrams. But precision in prose has diminishing returns, because the failure mode isn't ambiguity the reader notices. It's ambiguity the reader silently resolves in a direction you didn't intend.

A prototype closes the gap differently: it removes the decoding step. There's nothing to interpret because the thing is right there, behaving. The alignment you get from ten minutes of watching someone use a prototype is deeper than the alignment you get from an hour of them reading a spec, because the prototype can't be misread into agreement.

### 2. The prototype is the cheapest place to be wrong

Every product decision is a bet, and every bet is eventually tested against reality. The only variable you control is *when* — and therefore how expensively — you get the feedback.

A wrong assumption discovered in a prototype costs an afternoon. The same assumption discovered after the sprint costs the sprint. Discovered after launch, it costs the launch plus the credibility of the next launch. Prototyping before the spec is a deliberate choice to fail in the cheapest available location.

This reframes what a "failed" prototype is. A prototype that reveals the idea doesn't work is not a waste — it's the entire point, delivered early. The waste is a prototype so polished and so invested-in that the team can no longer afford to hear what it's telling them.

### 3. When to prototype, when to write

Prototyping first is not a universal replacement for the spec. The two answer different risks, and the discipline is knowing which risk you're facing.

**Prototype first when the risk is in the experience or the feasibility.** Will this interaction feel right? Does this flow actually make sense when a human moves through it? Is this technically possible in the shape we're imagining? These are questions no document can answer, because the answer lives in the doing. Build first.

**Write first when the risk is in alignment on scope, sequencing, or commitment.** What are we explicitly not building? How does this trade off against the other three things the team could do? What are we promising other teams, and by when? These are questions a prototype can't settle — they're about intent and agreement across people, and they belong in prose.

Most significant features carry both kinds of risk. The mature pattern is not "prototype instead of spec" — it's "prototype to resolve the experience and feasibility risk, then write the spec that the prototype made you smart enough to write."

### 4. Throwaway by default

A prototype built before the spec should be assumed disposable until proven otherwise. Its job is to answer a question. Once the question is answered, the prototype has delivered its value, and keeping it alive as production scaffolding is usually a mistake — one large enough that the next module is devoted to it.

Treating the artifact as throwaway is what keeps prototyping fast and honest. The moment you decide the prototype must survive, you start building it to survive — adding the error handling, the structure, the care that production demands — and you lose exactly the speed that made prototyping-first worthwhile. Build it to be discarded. If it turns out to be worth keeping, that's a decision to make deliberately, later, with eyes open.

### 5. What the workflow change actually is

It's tempting to describe this shift as "the tools got good." That framing ages badly and misses the point. The durable change is economic: the cost of producing a working artifact fell far enough that prototyping stopped being a luxury reserved for high-stakes features and became a reasonable default for ordinary ones.

When production was the expensive part, the bottleneck was building, and it made sense to think hard on paper before spending the build budget. Now that a working draft is cheap, the bottleneck moves upstream — to deciding what's worth building and reading what the prototype reveals. The tools that lower the cost will keep changing names. The workflow consequence — prototype first, decide from the artifact — is what's worth learning, because it survives whichever tool you happen to be holding.

---

## In Practice

### Start from the riskiest assumption

Before building anything, name the single assumption that, if wrong, would waste the most work. Not the whole feature — the one unknown that scares you. Then build only enough to test that one thing. Everything else is stubbed, faked, or hard-coded.

If you're unsure whether a new data view is legible to users, build the view over realistic-looking data and skip the settings, the permissions, the empty states. If you're unsure whether an integration is feasible in the shape you imagined, build the integration path and fake the entire UI around it. The prototype should be lopsided — deep on the risk, absent everywhere else.

### Let the prototype write the spec

Invert the usual order. Instead of speccing and then building to the spec, build the risky slice, then write the spec informed by everything the build taught you. The assumptions the prototype invalidated, the edge cases it surfaced, the interaction that turned out to be wrong — all of that belongs in the document, and you only know it because you built first.

This produces a better spec than the pre-build version, because it's written by someone who has already collided with reality. The prototype is discovery; the spec is the record of what you decided as a result. Skipping the spec because "the prototype exists" is a different mistake, covered below.

### Align the room with the artifact, not the doc

When it's time to get agreement, demonstrate the prototype before you circulate the document. Watch people react. The disagreements that surface while someone is using the thing are the real disagreements — the ones that would otherwise have detonated mid-sprint. A ten-minute walkthrough of a working artifact resolves more misalignment than a scheduled doc review, because nobody can nod along to a product they're actively watching behave in a way they didn't expect.

Tools like Cursor, Claude Code, Replit, Bolt, Lovable, and Figma Make are among the current ways to produce these artifacts quickly. Which one you reach for matters far less than the discipline of reaching for a working artifact at all, early, before the intent has hardened into a document everyone has already signed off on.

### The Prototype Brief

Write the top half before you build and the bottom half after people have used the prototype. It takes ten minutes and keeps the prototype small.

```
## Prototype Brief: [idea] — [date]

**Riskiest assumption:** [the one unknown that would waste the most work if it's wrong]
**Kind of risk:** [experience or feasibility: prototype first / scope, sequencing, or commitment: write first]
**The question this prototype answers:**

**Built for real:** [the slice that tests the assumption]
**Faked, stubbed, or hard-coded:** [everything else]
**Time box:** [hours or days]
**Who will use it, and when:**
**What would tell us the idea doesn't work:** [decided before the walkthrough]

**After the walkthrough**
- What people did that we didn't expect:
- Assumptions it proved wrong:
- Edge cases it surfaced:
- Disagreements it exposed:

**What goes into the spec because of it:**
**The prototype itself:** [discard / keep parts only after a deliberate production-readiness review]
```


---

## Common Mistakes

**Polishing the prototype.** The instinct to clean it up before showing it is the instinct that makes prototyping slow and turns a throwaway artifact into something you feel obligated to defend. Rough is correct. Ugly is correct. The prototype's only job is to answer the question.

**Prototyping the part you already understand.** It's comfortable to build the well-understood 80% and skip the scary 20%. That's backwards. The known parts don't need a prototype — you already know how they'll behave. Build the part that might be wrong.

**Treating the prototype as a commitment.** Once a working thing exists, teams feel they've decided to ship it. But the prototype was built to test an assumption, not to ratify one. When it reveals the idea was wrong, that's the most valuable outcome available — not a sunk cost to defend.

**Mistaking a demo for a decision.** A prototype that everyone admires is not the same as a decision that's been made. The artifact aligns people on *what the thing is*; it does not settle scope, sequencing, or trade-offs. Those still need to be written down and agreed to.

**Skipping the spec entirely.** The prototype informs the spec — it doesn't replace it. The alignment-on-commitment questions the prototype can't answer still need answering. A team that ships from a prototype with no spec has resolved the experience risk and left the scope-and-commitment risk completely open.

---

## Practice

1. Take the next feature on your roadmap and write down its single riskiest assumption — the one that would waste the most work if it's wrong. Build only enough to test that one assumption, stubbing everything else. Time-box it to a day. What did you learn that a design review would not have surfaced?

2. Find a spec you wrote in the last quarter that led to rework mid-sprint. Identify the assumption that broke. Would a one-day prototype, built before the spec, have surfaced it? Write the one paragraph of the spec that would have changed if you'd built first.

3. For your next significant decision, run the alignment two ways deliberately. Circulate the document to half the stakeholders and demonstrate a rough prototype to the other half. Compare the questions each group asks. Which group found the real disagreement?

---

## Resources

- [Manifesto for Agile Software Development](https://agilemanifesto.org/) — The original 2001 statement. "Working software over comprehensive documentation" is the whole idea of this module in six words; the value it names is exactly why a prototype aligns a team better than a spec.
- [Shape Up](https://basecamp.com/shapeup) — Ryan Singer. A full methodology for shaping work before betting on it, including why concrete-but-rough artifacts ("fat marker sketches") align teams better than detailed specs that over-constrain the solution.
- [Low-Fidelity vs. High-Fidelity Prototypes](https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/) — Nielsen Norman Group. A practical guide to choosing how rough a prototype should be for the question you're trying to answer — directly applicable to deciding how little to build.

---

## What's Next

A prototype that answers its question has done its job — and most should be thrown away. But some are good enough that the team wants to keep them, and that's where the real trouble starts. The gap between a prototype that works and code that can be trusted in production is wider than it looks, and generated code hides specific debts. That's the next module: [From Prototype to Production](02-from-prototype-to-production.md).
