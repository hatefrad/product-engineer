# Figma's Multiplayer Bet

| Field | Detail |
|-------|--------|
| **Company** | Figma |
| **Decision** | Make real-time multiplayer collaboration a foundational, always-on part of a browser-based design tool — and build a custom sync engine to support it — even though designers said design wasn't a collaborative activity. |
| **Decision window** | Browser-collaboration ambition dates to ~2013 (Lincoln, 2021); public preview announced December 2015 (Field, 2015); the custom multiplayer engine was built from ~2015 and documented in 2019 (Wallace, 2019). |
| **Sources** | 1. Dylan Field, ["Design, meet the internet"](https://www.figma.com/blog/design-meet-the-internet/), Figma Blog — 2015-12-03 <br> 2. Evan Wallace, ["How Figma's multiplayer technology works"](https://www.figma.com/blog/how-figmas-multiplayer-technology-works/), Figma Blog — 2019-10-16 <br> 3. Kevin Lincoln, ["How Figma's Dylan Field Won Over the Haters"](https://www.sequoiacap.com/article/dylan-field-figma-spotlight/), Sequoia Capital — 2021-12-08 |

This is a retrospective read of a real decision through the [7-step product sense framework](../topics/product-sense/). The goal isn't to claim we know what Figma's founders were thinking — it's to reconstruct the reasoning the framework would have surfaced, using only what public sources document, and to mark clearly where we're inferring. Read it as a worked example, not a history.

## 1. Clarify

The question Figma faced wasn't "how do we build a better design tool." It was more fundamental: **what kind of tool should design be — a single-player document you own, or a shared space your whole team lives in?**

Figma's founders had already committed to two constraints that made the question sharper. First, the tool would run in the browser: Dylan Field describes a 2011 moment when Evan Wallace showed him WebGL and they realized "we could use this thing to build creative tools in the browser" (Field, 2015). Second, Field framed the product's whole reason for existing around a specific claim: "the biggest pain point designers face on a day-to-day basis is collaboration with their teams," and "software should be online, real-time, and collaborative" (Field, 2015).

So the real question to clarify was: should collaboration be *the* product — the thing the architecture is built around — or a feature bolted onto a conventional editor? A good answer here is a direction, not a spec: a bet about what design tooling should become, defensible enough to organize years of engineering around.

*Inferred: the framing above reconstructs the decision from Field's 2015 statements. The sources don't record the founders explicitly weighing "core vs. add-on" as a discrete choice.*

## 2. Segment

A design tool has more users than the person pushing pixels:

- **Individual designers** — the people who open the editor and do the craft. When Figma launched, this group was skeptical: public reception included a commenter saying "If this is the future of design, I'm changing careers," another quipping "A camel is a horse designed by committee," and a broader sentiment Field summarizes as "design is not a collaborative thing" (Lincoln, 2021).
- **Design teams** — multiple designers working toward one product, who lose time reconciling separate files.
- **Cross-functional stakeholders** — PMs, engineers, and executives who need to see and comment on design work but don't own a copy of the design tool.

The instinct would be to serve the loudest segment — individual designers — and give them what they asked for. Figma did the opposite. It bet that the **team**, and the stakeholders locked out of static files, were the segment whose unmet need mattered most, even though that segment wasn't the one filing the complaints.

*Inferred: the segment prioritization is our reconstruction. The user-resistance quotes are documented (Lincoln, 2021); the choice to treat the team as the primary segment is an inference consistent with Field's collaboration-first framing (Field, 2015).*

## 3. Empathize

**Job-to-be-done:** When I'm designing a feature with my team, I want everyone to be looking at and working on the same live design, so I can stop losing hours to versioning, exports, and handoff.

**Current journey (the pre-Figma workflow):**

1. A designer works in a desktop tool on a local file.
2. To share, they export static images and send them over email or chat.
3. Feedback comes back in a different tool, or scattered across threads.
4. The designer manually reconciles changes into the "real" file.
5. At handoff, they redline specs so engineers can rebuild the design.

**Where the friction is:** design lives in single-player files, so every act of collaboration means exporting, versioning, and manually merging. Files drift out of sync ("final_v3" problem), stakeholders see stale snapshots, and handoff is lossy.

**Current workaround:** exporting flattened images, elaborate file-naming conventions, and separate sharing/review products layered on top of a single-player editor.

Field's 2015 claim that collaboration was the "biggest pain point designers face on a day-to-day basis" is the documented anchor here.

*Inferred: the step-by-step journey and the specific workarounds are general context about the pre-Figma design workflow, not details drawn from the three cited sources.*

## 4. Define the Problem

Design teams struggle to work together because design lives in single-player files that must be exported, shared as static snapshots, and manually reconciled — which means version drift, lossy handoff, and stakeholders who are shut out of the actual work.

Note the shape of this statement: the problem is *collaboration friction*, not "designers need a sharing feature." A sharing feature relocates the problem; it doesn't remove it. The unmet need is that the artifact itself is single-player.

**Evidence:** Field's public framing that collaboration was designers' biggest day-to-day pain point (Field, 2015). The counter-signal — designers saying they didn't want collaboration (Lincoln, 2021) — is real, and a rigorous problem definition has to hold both: the stated preference was "no," while the described daily pain was collaboration.

## 5. Brainstorm

Retrospectively, the option space looked roughly like this:

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Better single-player tool | A faster, browser-based editor; sharing/handoff handled by separate products | Market-proven path. Leaves the core artifact single-player — relocates the problem instead of solving it. |
| Collaboration as review layer | Conventional editor plus commenting/presentation on exported files | Cheap, low-risk. Doesn't touch the editing model; the file is still owned by one person. |
| Real-time multiplayer editing | Multiple people edit the same live document, in the browser, at once | Attacks the root problem directly. Hardest thing to build; unproven demand. |
| Off-the-shelf sync (operational transforms) | Use OTs, the algorithm behind Google Docs, for the multiplayer engine | A known, standard approach. "Unnecessarily complex for our problem space" for a design tool's data (Wallace, 2019). |
| Custom CRDT-inspired engine | Build a bespoke sync system inspired by CRDTs, optimized for Figma's data | Maximum control and simplicity for their case. You now own a hard distributed-systems problem forever. |

The last two rows are the documented technical sub-decision (Wallace, 2019). The product-level rows are a reconstruction of the choices the framework would have generated.

*Inferred: the product-level options and their framing are reconstructed. Only the OT-vs-custom sub-decision is documented in the sources.*

## 6. Prioritize

Figma chose the hardest combination: **real-time multiplayer as the foundation, powered by a custom, CRDT-inspired sync engine.**

**Why (the product bet):** it's the only option that removes the root cause rather than relocating it. If the problem is that the artifact is single-player, the fix is to make the artifact multiplayer — everything else is a workaround on a workaround. Field's public rationale — collaboration is the core pain, software should be "real-time and collaborative" (Field, 2015) — is a bet on the team and the stakeholders, the segment that wasn't asking, over the vocal individual designers who were.

**Why (the technical bet):** Wallace is explicit that they "didn't want to use operational transforms" because OTs were "unnecessarily complex for our problem space," and that "a simpler system is easier to reason about which then makes it easier to implement, debug, test, and maintain" (Wallace, 2019). The tie-breaker wasn't theoretical correctness — it was shipping speed and maintainability. They chose the simpler thing that let them move fast over the "standard" thing that was harder to reason about.

**What this ruled out:** the safe path of a better single-player editor, and OT as the sync mechanism. Both were reasonable, lower-risk choices. Figma rejected them because neither served the actual bet — one leaves the core problem intact, the other taxes every future feature with complexity.

## 7. Define Success

**Primary success metric:** *The sources don't state Figma's internal north star.* Inferred: the metric that best captures whether the bet worked is **the share of files with more than one editor or active collaborator** — i.e., whether teams actually use the thing as multiplayer, rather than as a single-player tool that happens to support sharing. Adoption alone can't validate this bet; collaboration has to be the behavior, not just the capability.

**Input metrics (leading indicators):**
- Cursor and edit responsiveness under multiplayer load — the felt latency of two people editing at once. Lincoln (2021) describes keeping cursor lag from undermining the drawing experience as a core technical challenge Figma had to solve. *Inferred: responsiveness works as a leading indicator here — a laggy multiplayer tool wouldn't earn genuine collaborative use — but the source doesn't credit it as the decisive factor.*
- Number of non-designer stakeholders invited into files (the locked-out segment showing up).

**Failed outcome signal:** designers adopt Figma but use it single-player — files stay one-editor, invites don't happen. That outcome would mean the skeptics were right and the whole architectural bet bought nothing.

**Tradeoffs (what gets worse):** you take on a hard distributed-systems problem you now own permanently — a custom sync engine to build, debug, and maintain forever (Wallace, 2019). You also risk alienating the vocal individual-designer segment that explicitly said it didn't want this (Lincoln, 2021), and you spend years of engineering before the bet can pay off.

## What Actually Happened

Figma announced its browser-based, collaborative design tool publicly in December 2015 (Field, 2015). The early reaction from designers was skeptical to hostile — the "I'm changing careers" and "design is not a collaborative thing" responses are documented in Sequoia's retrospective (Lincoln, 2021).

The technical bet held. In 2019, Wallace published a detailed account of the custom multiplayer engine: a client/server architecture where "Figma clients are web pages that talk with a cluster of servers over WebSockets," with a separate server process per document, and a design "inspired by" CRDTs rather than built on operational transforms (Wallace, 2019). The system they chose for simplicity and shipping speed was, four years on, stable enough to write up as a reference.

The product bet held too. Lincoln (2021) describes making multiplayer responsive — keeping cursor lag from undermining the drawing experience — as a technical challenge Figma had to solve, and credits the product's overall quality and approachability with eventually winning over the skeptics; by 2017, when Figma began charging, adoption accelerated. The article's framing is in its title: the haters were won over.

*Inferred: beyond these sources, Figma went on to become the category-defining design platform, and real-time multiplayer is now the feature every competitor is measured against. That broader outcome isn't documented in the three cited pieces.*

## What This Teaches

**Bet on the job, not the survey.** Designers told Figma they didn't want collaboration (Lincoln, 2021) while describing collaboration as their biggest daily pain (Field, 2015). When the stated preference and the observed pain disagree, trust the pain — especially when the workaround (export, version, reconcile) is elaborate. People are bad at wanting a thing they've never experienced; they're reliable about what wastes their time.

**Your primary segment isn't always the one shouting.** The loudest voices were individual designers defending single-player craft. The unmet need belonged to the team and the locked-out stakeholders. Choosing whom to serve — and being willing to disappoint a vocal segment — is the highest-leverage move in the whole framework.

**A product bet often forces a technical bet, and the technical choice should serve shipping, not elegance.** Wallace picked the simpler, non-standard engine over "correct" OT because simpler meant faster to build and maintain (Wallace, 2019). When you're betting years on an unproven direction, optimize the substrate for iteration speed, not for theoretical purity.

**Define success by the mechanism, not the download count.** A collaboration tool that people use single-player is a failed collaboration bet, no matter how good the adoption chart looks. Pick the metric that can only move if the actual bet is working.

**Contrarian-and-right is separated from contrarian-and-wrong by execution.** Figma's bet paid off because they made multiplayer genuinely good — responsive enough that it didn't get in the way (Lincoln, 2021). The vision was necessary but not sufficient. A bold, correct bet executed poorly is indistinguishable from a wrong one.
