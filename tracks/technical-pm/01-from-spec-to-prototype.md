# From Spec to Prototype

> You've always been able to imagine the product clearly. You can describe it in a PRD, wireframe it, spec the edge cases, and write the acceptance criteria. The gap is that you still need an engineer to make it real. Closing that gap — even partially — changes what kind of product leader you can be.

Technical PMs are closer to the builder role than most PMs ever get. The combination of product instinct and technical fluency is rare. The missing step is usually not more knowledge — it's the practice of actually building, which is different from understanding building.

This module is about taking that step: from writing the spec to shipping something yourself — even when it's rough, even when an engineer would do it better, even when the end result is something you'll hand off for production. The value isn't the artifact. It's what building teaches you about your own product assumptions.

---

## Why Prototyping Changes the Product Work

Technical PMs who prototype discover things that specs never surface.

**Feasibility instinct is physical, not conceptual.** You can know intellectually that a feature is "complex." But when you've sat with the actual data model and realized that the design assumes a relationship that doesn't exist, your body knows it differently. Prototyping builds this physical sense of what's hard — and that sense makes you a better spec writer, a better prioritizer, and a better partner in design conversations.

**Assumptions become visible.** Every product assumption that doesn't hold shows up when you try to build. The "simple" sharing feature requires authentication, permissions, and a notification system that hasn't been built. The "quick" data export requires cleaning data you assumed was clean. Prototyping is the fastest available check on product assumptions — faster than discovery, faster than design review.

**The spec-to-build translation loss is real.** Even the best spec loses information in translation to code. Engineers make interpretive decisions constantly — and they make them with engineering criteria, not product criteria, because they're the ones building. When you build, you make those decisions yourself. You see exactly where the translation would have gone wrong.

**Speed of iteration changes.** A PM who can prototype tests ideas in hours rather than sprint cycles. The product conversation shifts from "let me write a spec and schedule a sprint" to "let me show you what I mean." This changes what decisions get made and how fast.

---

## What "Building" Means for Technical PMs

You don't need to build production code. The goal is functional artifacts that test assumptions — not polished, not scalable, not maintainable. The prototype's job is to answer questions, not to ship.

**The useful forms:**

**Clickable mockups with real data.** A Figma prototype backed by a spreadsheet with actual production-shaped data tests much more than a mockup with placeholder content. If you can query your database and format the output, you can build prototypes that reveal real product questions.

**Internal tools.** Many PM workflows — dashboards, bulk operations, data exports, admin tooling — are buildable with a basic understanding of SQL and a no-code tool. Building these yourself removes them from the engineering backlog and teaches you the data model from the inside.

**Working prototypes in limited scope.** A subset of the feature, built to test one specific assumption. Not the full interaction — the critical unknown. "Does this approach to notifications actually surface the right signal?" is answerable with a prototype that only implements notifications. Everything else can be stubbed.

**Scripted automation.** Analysis, reporting, and one-off data transformations you currently ask engineering to do can often be scripted. Learning to do them yourself eliminates the queue and builds your data model intuition.

---

## The First Build

The shift from spec-writer to builder usually requires one specific project where you commit to building something yourself rather than handing it off.

**Choose well:** Pick something that's unambiguously useful but not on the critical path. An internal dashboard, a support tool, a data report that gets run manually every week. If you pick something too large or too visible, the risk of not finishing becomes a reason not to start.

**Pick the right scope:** Identify the one assumption you most want to test. Build only that. Every additional feature is scope creep — and scope creep in your prototype will teach you why scope discipline matters in ways that no amount of sprint planning will.

**Timebox it:** Two days. If it takes more than two days to build something that tests your assumption, either the assumption is more complex than you thought (product insight) or you don't yet have the tools you need (skills gap to address separately). Either way, you've learned something.

**Ship it internally:** The act of shipping — giving someone else access to the thing you built — changes your relationship to the work. It's not a thought experiment anymore. The internal stakeholders who use it will tell you what's wrong in ways that your own testing never will.

---

## Learning What You Can Build

The fastest way to expand what you can build is to understand the tools available to you and spend deliberate time with each.

**SQL fluency.** If you can query your production database (read-only), you can answer most product questions without an engineer. This is the highest-leverage technical skill for a PM. It changes your relationship to data, reduces your dependency on analytics engineering, and builds your intuition for data model constraints.

**No-code and low-code tools.** Retool, Notion, Airtable, internal tools platforms — these close a large gap between "I can query the data" and "I can build an interface on top of it." Understanding what they can and can't do tells you when the right answer is an internal tool vs. a production feature.

**Scripting.** Python or JavaScript at the level of: read a CSV, transform data, write output. This is the level that enables data analysis, bulk operations, and quick proof-of-concepts without engineering support. You don't need to be a software engineer — you need to be able to script a single workflow.

**API exploration.** Most modern products have internal or third-party APIs. Being able to call an API, inspect the response, and understand what's in the data — without asking an engineer — is a significant capability unlock. The tools: a REST client, basic authentication, JSON parsing.

---

## What Prototyping Isn't

**A replacement for engineering.** The prototype exists to test assumptions, not to ship. When you hand it off for production, you're handing off the answer to a question — not a codebase to maintain. Be explicit about this so engineers don't feel like you're trying to do their job badly.

**A way to skip the spec.** The prototype informs the spec — it doesn't replace it. The assumptions you validated or invalidated in the prototype belong in the spec. The decisions you made while building need to be documented. The prototype is discovery, not documentation.

**Reserved for technical people.** The instinct that "I'm not a real engineer" is a reason to stick to specs is a mistake. You don't need to build production-quality software. You need to build good-enough prototypes to test product assumptions. That's a much lower bar, and it's available to any PM with an engineering background.

---

## In Practice

### The Prototype Briefing

Before you build, write this:

```
## Prototype: [Name]

**The assumption I'm testing:**
[One sentence — the thing this build will prove or disprove]

**What I'm building:**
[The minimum scope that tests the assumption — nothing more]

**Timebox:** [2 days / 4 hours / etc.]

**How I'll know if the assumption held:**
[What outcome would tell me I was right? Wrong?]

**What I'll do with the result:**
[Inform the PRD / share with engineering / show the founder / etc.]
```

### The Build Log

As you build, track decisions that would affect the production version:

```
[Thing I assumed was true] — [Was it? What I found instead]
[Decision I made while building] — [Why, and whether engineering should make the same call]
[Scope I cut] — [Why, and whether it matters for production]
```

This log is the most valuable output of the prototype. It's the translation between "what I assumed" and "what's actually true" — and it makes the engineering handoff faster.

---

## Common Mistakes

**Building for quality instead of for learning.** The prototype is ugly. That's correct. The instinct to clean it up before showing it is the instinct that makes prototyping slow. Ship the rough version; learn from it.

**Solving the wrong assumption.** Build the thing that tests the specific assumption you're least sure about — not the part that's most interesting to build, not the part that will look most impressive. The value is in the uncertainty, not the familiar.

**Not sharing it.** A prototype that only you use confirms your assumptions rather than testing them. Get it in front of internal users, early adopters, or the engineer who'll build the production version. Their first encounter will tell you things your own use won't.

**Treating the prototype as a commitment.** When the prototype reveals that the assumption was wrong, that's a success — the most valuable kind. Treat it as information, not as a sunk cost you have to defend.

---

## Practice

1. Identify one question from your current roadmap that could be answered by building something in two days. Write the prototype brief. Then build it. What did you learn that wouldn't have surfaced in a design review?

2. Pick one task you currently ask engineering to do — a data export, a report, an admin operation — and do it yourself using SQL or a script. What did you learn about the data model? What about the request would you specify differently now?

3. Review your last three PRDs. For each: what assumption did you make that building a prototype might have validated or invalidated before the sprint started?

---

## What's Next

Prototyping closes the gap between spec and reality. The next challenge is using your technical agency to participate in engineering conversations as a peer — not just as an informed observer, but as a contributor to technical decisions. That's covered in the next module: [Earning Technical Peer Status](02-earning-technical-peer-status.md).
