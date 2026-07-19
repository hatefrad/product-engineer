# From Mockup to Working Artifact

> You've always been able to make the product real on screen. You can compose the layout, tune the interaction, specify every state, and annotate the handoff so nothing is ambiguous. The gap is that "real on screen" and "real" are still two different things, and the distance between them is where your intent goes to die. Closing that distance — even partially — changes what kind of designer you can be.

Designers are closer to the builder role than almost anyone gives them credit for. You already think in components, states, systems, and constraints — the same primitives the front-end is made of. The missing step is usually not more design knowledge. It's the practice of actually building, which is a different thing from understanding building.

This module is about taking that step: from handing off a mockup to shipping a working artifact yourself — even when it's rough, even when an engineer would write cleaner code, even when the end result is something you'll hand off to harden. The value isn't the artifact. It's what building teaches you about the design you thought was finished, and the fact that when you build the first version, your intent is the thing that survives.

---

## Why Building Changes the Design Work

Designers who build discover things that mockups never surface.

**Feasibility instinct becomes physical, not conceptual.** You can know intellectually that an interaction is "expensive." But when you've built it and watched a scroll-linked animation stutter on a mid-range phone, your body knows it differently. Building gives you a physical sense of what's cheap and what's costly — and that sense makes you a better designer, a better prioritizer, and a real participant in the trade-off conversation instead of a spectator.

**The states you skipped become impossible to skip.** Every design assumption that doesn't hold shows up the moment you try to build. The "simple" list needs an empty state, a loading state, an error state, a single-item state, and a two-hundred-item state. The elegant form needs to say what happens when the field is invalid. Mockups let you show the happy path and move on. Building makes the whole surface's reality unavoidable — which is exactly why the built version is a more honest spec than the annotated one.

**The translation loss is real, and it's usually yours to lose.** Even a perfect handoff loses information in translation to code. Engineers make interpretive decisions constantly, and they make them with engineering criteria — because they're the ones building. That spacing that "looks about right," that transition that got simplified, that responsive breakpoint nobody specified: those are your decisions, made by someone else, at the moment you weren't in the room. When you build the first version, you make them yourself.

**Speed of iteration changes.** A designer who can build tests an idea in hours instead of a handoff-and-sprint cycle. The conversation shifts from "let me mock this up and schedule a build" to "let me show you the working version." That changes which ideas get tried and how fast.

---

## What "Building" Means for Designers

You don't need to write production code. The goal is working artifacts that carry your intent and answer real questions — not polished, not scalable, not maintainable. The artifact's job is to be used, not to ship.

**The useful forms:**

**Working prototypes that run.** Not a higher-fidelity mockup — a version a person can actually click through, type into, and break. Modern tooling, including [AI-assisted coding](../../topics/prototyping-with-ai/README.md), has made this dramatically more reachable: you can describe an interaction and get a running version to react to, then shape it by hand. Keep it tool-agnostic — the point is that it runs, not which stack you used to get there.

**Small front-end changes in the real product.** Many of the divergences that bother you — spacing, type scale, a broken transition, a wrong empty state — are small enough to change directly in the codebase. Making these yourself removes them from the backlog and teaches you the real system your designs live in.

**Coded interactions and motion.** The interactions that are hardest to specify in a static tool — physics, gesture, transitions that respond to real input — are often clearer to just build. A coded interaction is unambiguous in a way no annotation is.

**Design-system contributions.** Tokens, component variants, and the rules that connect them are where design and code are already the same object. Contributing to the system in code — not just the design file — is one of the highest-leverage ways to make your intent durable across every surface, not just the one you're on.

---

## The First Build

The shift from handoff designer to builder usually requires one specific project where you commit to building something yourself instead of handing it off.

**Choose well:** Pick something unambiguously useful but not on the critical path. A settings page nobody loves, an empty state that's been wrong for months, a small internal tool. If you pick something too large or too visible, the risk of not finishing becomes a reason not to start.

**Pick the right scope:** Identify the one piece of the experience you most want to get right in reality — the interaction, the state, the transition. Build only that. Everything else can be stubbed or borrowed. Scope creep in your first build will teach you why scope discipline matters more effectively than any amount of process.

**Timebox it:** Two days. If it takes longer than two days to build something that carries your intent, either the design is more complex than it looked (a design insight) or you don't yet have the tools you need (a skills gap to close separately). Either way, you've learned something real.

**Ship it internally:** The act of shipping — giving someone else the running thing — changes your relationship to the work. It stops being a portfolio piece and becomes a product. The people who use it will tell you what's wrong in ways your own click-through never will.

---

## Learning What You Can Build

The fastest way to expand what you can build is to get concrete about the material your designs are actually made of, and spend deliberate time with each layer.

**Reading the front-end.** HTML and CSS are the medium your visual work becomes. You don't need to author production components — you need to read them, understand how a layout is constructed, and know what a given design detail costs to implement. This is the single highest-leverage technical skill for a designer, because it turns "the build looks wrong" into "the padding token is applied to the wrong element."

**Component thinking in code.** You already think in components. Seeing how they're expressed in code — props, variants, state — connects your design system to the real one, and makes you far more precise about what you're actually asking for.

**AI-assisted building.** The tooling that turns a description into a running interface is what makes this transition tractable on a designer's time budget. Use it to get to a working version fast — then read and shape what it produced, so you're learning the material, not just generating it.

**Enough of the data and state layer to be dangerous.** Where does the content come from? What happens while it loads? What varies by user? You don't need to build the backend. You need to understand enough about state and data shape to design surfaces that survive contact with real content instead of lorem ipsum.

---

## What Building Isn't

**A replacement for engineering.** The working artifact exists to carry intent and answer questions, not to ship. When you hand it off to harden, you're handing off a resolved experience — not a codebase to maintain. Be explicit about this so engineers don't read it as you trying to do their job badly.

**A way to skip the craft.** Building doesn't replace the design thinking — it grounds it. The composition, the hierarchy, the restraint: that's still the work, and it's still your edge. Building just makes sure it survives.

**Reserved for "real engineers."** The instinct that "I'm not technical, so I should stick to mockups" is the exact belief this module exists to dismantle. You don't need to write production-quality code. You need to build good-enough working artifacts that carry your intent — a much lower bar, and one that modern tooling has put well within reach of any designer willing to try.

---

## In Practice

### The Build Brief

Before you build, write this:

```
## Build: [Name]

**The experience I'm resolving:**
[One sentence — the interaction, state, or surface this build will make real]

**What I'm building:**
[The minimum that carries the intent — nothing more]

**Timebox:** [2 days / 4 hours / etc.]

**What "carries the intent" means here:**
[What would tell me the built version feels right? What would tell me it doesn't?]

**What I'll do with it:**
[Hand off to harden / show the PM / validate with users / ship as-is]
```

### The Build Log

As you build, track the decisions that would affect the production version:

```
[Detail I assumed was simple] — [Was it? What it actually took]
[Decision I made while building] — [Why, and whether engineering should make the same call]
[State I hadn't designed] — [What I did about it, and whether it needs real design]
```

This log is the most valuable output of the build. It's the translation between "what I designed" and "what's actually true," and it makes the handoff faster and more faithful.

---

## Common Mistakes

**Building for polish instead of for truth.** The first build is rough. That's correct. The instinct to make it pixel-perfect before showing it is the instinct that makes building slow. Ship the rough version; learn from the reality it exposes.

**Building the part that's fun instead of the part that's uncertain.** Build the interaction or state you're least sure survives reality — not the hero moment that's already resolved in your head. The value is in the uncertainty.

**Not shipping it.** A working artifact only you ever touch confirms your intent instead of testing it. Get it in front of a teammate, a user, or the engineer who'll harden it. Their first encounter tells you what your own use can't.

**Treating the built version as precious.** When building reveals that the design doesn't hold up in reality, that's a success — the most useful kind. Treat it as information, not as a sunk cost to defend.

---

## Practice

1. Take one design you've handed off recently and rebuild one screen of it as something that runs, in two days. What did building reveal that the mockup hid? Which of your decisions would an engineer otherwise have made for you?

2. Find one small divergence between your intent and the built product — a spacing value, a transition, a wrong state — and fix it in the code yourself. What did you learn about the real system your designs live in?

3. Review your last three handoffs. For each: which state or interaction did you leave to interpretation that building the first version would have resolved?

---

## What's Next

Building closes the gap between mockup and reality and keeps your intent intact through the one translation it used to lose. The next challenge is using that technical agency to participate in engineering conversations as a peer — not just to protect the visual layer, but to contribute to the technical decisions that shape what's possible. That's covered in the next module: [Earning Engineering Peer Status](02-earning-engineering-peer-status.md).
