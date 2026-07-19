# One-Pagers and Briefs

> The point of a one-pager isn't to fit everything on one page. It's to force you to decide what actually matters — and to respect the reader enough to say only that.

Most product decisions don't fail in the building. They fail in the alignment — the moment, weeks later, when a room of people who each half-understood the plan discover they understood it differently. A one-pager is the cheapest insurance against that failure. It's a single page that says what you want to do, why, and what you need — written well enough that someone can read it in three minutes and either agree, disagree, or ask the right question.

For a product engineer, the one-pager is often the highest-leverage artifact you produce. A week of code moves one feature. A good one-pager can move a decision — and the decision sets the direction of the next quarter of code.

---

## Why This Matters

Decisions in most organizations are made in documents, not meetings. The meeting is where a decision gets ratified; the document is where it actually gets made — where someone thought it through, where the objections got answered, where the reader who couldn't attend still gets a vote. As teams grow and go asynchronous, this only gets more true. The engineer who can write a tight one-pager gets pulled into decisions earlier than the engineer who can only argue in standup.

There's a forward reason and a backward reason to care about this. Forward: a one-pager forces you to finish thinking before you ask anyone to commit. You cannot write "the ask" clearly until you know what you're actually asking for, and the act of writing surfaces the gaps in your own reasoning while they're still cheap to fix. Backward: a one-pager is portable evidence of judgment. It outlives the meeting, gets forwarded to people you'll never sit with, and becomes the record of a call you made and why. That record is what earns you the next, larger decision.

The transition signal here is subtle but real. Engineers in execution mode wait to be handed a decision and then build it. Engineers in outcome mode write the document that frames the decision in the first place. The one-pager is how you move from the second chair to the first.

---

## Core Concepts

### 1. What a One-Pager Is — and Is Not

A one-pager is a persuasion document. Its job is to get a specific reader to make a specific decision. That framing rules a lot of things out.

It is **not** a spec. A spec describes how to build something for the people building it; it assumes the decision to build is already made. A one-pager argues that the decision *should* be made, for the people making it.

It is **not** a status update, a brain dump, or a design doc. Those have their place, but they optimize for completeness. A one-pager optimizes for a decision. Everything that doesn't move the reader toward that decision is cut, not shrunk.

And it is genuinely one page. The constraint is the feature, not a limitation to apologize for. One page is roughly what a busy person will read carefully before their attention breaks. If your case needs five pages, you don't have a one-pager — you have a PRFAQ or a design doc, covered in the next module.

### 2. Lead With the Answer

The single most important structural rule: put the conclusion first. Open with the recommendation and the ask, then support them. This inverts how most people write — building context, laying out options, and arriving at a recommendation on page four. That order is comfortable to write and miserable to read.

Journalists call this the inverted pyramid: most important information first, detail in descending order, so a reader who stops halfway still has the point. The military calls the same move BLUF — Bottom Line Up Front. Whatever you call it, the discipline is the same: a reader who reads only your first three sentences should still know what you want and roughly why.

This feels risky. Won't people disagree before they've heard the reasoning? Sometimes. But a reader who knows your conclusion reads your evidence as evidence *for a claim* — which is far easier to evaluate than evidence floating free of any point. Leading with the answer respects the reader's time and makes your argument easier to attack, which is exactly what a good argument wants.

### 3. One-Pager, Brief, or Spec — Choosing the Format

These words get used loosely; the distinction that matters is decision size.

A **one-pager** proposes a bounded decision: a change, a small investment, a direction for one team. It's the everyday workhorse. You can write one in under an hour, and you should write them often.

A **brief** is a one-pager's close cousin, usually written to *kick off* work rather than to win approval for it — a project brief, a design brief, a research brief. It frames the problem, the constraints, and what a good outcome looks like, then hands off to the people who'll do the work. The [success brief](../metrics/01-defining-success.md) from the Metrics topic is a brief in this sense: it defines what "working" means before anyone builds.

A **spec or design doc** comes after the decision, for a larger or more technical effort, and optimizes for the people implementing it.

The failure mode is reaching for the heavy format when the light one would do. A three-page design doc to justify a two-day change is a tax on everyone who has to read it. Match the artifact to the size of the decision.

### 4. Write for the Reader Who Skims and Stops

Assume your reader is busy, half-distracted, and reading on a phone between meetings. Assume they will skim, and that some of them will stop halfway. Write so that both the skimmer and the stopper still get what they need.

In practice this means **bolded labels** so the structure is visible at a glance, **short paragraphs** built around one idea each, and **the most important sentence of each section placed first**. It means writing the section headers so that reading only the headers gives a coherent outline of your argument. A one-pager should degrade gracefully: full attention gets the full case, a ten-second skim gets the shape of it, and nobody who stops early walks away with the wrong impression.

### 5. The One-Pager as a Forcing Function

The document is the deliverable, but the thinking is the point. You cannot write a clean "problem" statement without deciding whose problem it is and what evidence you actually have. You cannot write "the ask" without deciding what, specifically, you need and by when. You cannot write "scope" without deciding what you're *not* doing — usually the hardest and most valuable decision in the document.

This is why writing the one-pager is worth the hour even when nobody requires it. Half the value is delivered before anyone reads a word, because the empty fields are a checklist of decisions you were about to make implicitly and can now make on purpose. A fuzzy field in the draft is a fuzzy decision in the plan.

---

## In Practice

### The One-Pager Skeleton

Every field earns its place by moving the reader toward a decision. A copy-ready version of this template lives in [templates/one-pager.md](../../templates/one-pager.md).

```
# One-Pager: [Title]

**Author · Date · Status:** [Name] · [YYYY-MM-DD] · [Draft | In review | Decided]

**TL;DR:**
The recommendation and the ask, in one or two sentences. A reader who stops here should still know what you want.

**Problem:**
What's wrong today, for whom, and why it matters now. Evidence, not assertion.

**Proposal:**
What we'll do — in enough detail that someone could disagree with it.

**Why now:**
What makes this the moment. What the cost of waiting is.

**Scope:**
What's in. What's explicitly out.

**Risks & open questions:**
What could go wrong, and what you don't yet know.

**Success looks like:**
The metric or observable outcome that will tell us this worked.

**The ask:**
The specific decision, resource, or approval you need — and by when.
```

### A Worked Example

Here is the skeleton filled in for an invented decision. The scenario, company, and numbers are an *illustrative composite* — not a real product or team.

```
# One-Pager: Move large exports to an async pipeline

Author · Date · Status: J. Rivera · 2026-03-04 · In review

TL;DR: Exports over ~50k rows time out and fail for our largest accounts.
We propose moving export to a background job that emails a download link
when it's ready. Asking for one engineer for two sprints and a decision
by 2026-03-14.

Problem: Export runs synchronously in the request path and is capped by a
30-second gateway timeout. Accounts above roughly 50,000 rows — our top 8%
by revenue — hit the cap and get a failed download with no explanation.
Support logged 47 tickets on this in Q1, and two enterprise renewals named
it as a blocker. The workaround we give today (filter to a smaller date
range and export in pieces) is manual and easy to get wrong.

Proposal: Replace the synchronous export with a background job. On request,
we enqueue the export, return immediately, and email a signed, expiring
download link when the file is ready. Small exports still feel instant;
large ones complete reliably instead of failing.

Why now: Two enterprise renewals in Q2 cite this explicitly. Fixing it
after those conversations close costs us the leverage. The job queue we'd
build on shipped last month, so the marginal cost is low.

Scope: In — CSV export from the reports page, async pipeline, email
delivery, progress state in the UI. Out — new formats (XLSX, PDF),
scheduled recurring exports, and export from the API. Those are worth
doing later; bundling them roughly triples the estimate.

Risks & open questions: Signed links must expire and must not leak data
across accounts — needs a security review before launch. Open question:
keep a synchronous fast path for small exports, or route everything
through the queue for one code path? Leaning toward one path for simplicity.

Success looks like: Export failure rate for accounts above 50k rows drops
from ~100% to under 1%. Export-related support tickets fall by at least
80% within one month of launch.

The ask: One engineer for two sprints, plus a 30-minute security review
slot. Decision by 2026-03-14 so this lands before the Q2 renewals.
```

Read it the way a busy reader would. The TL;DR alone carries the decision. Every section leads with its point. The scope section does the heavy lifting — it's specific about what's *out*, which is what keeps the estimate honest. And the ask is concrete: a named amount of engineering, a named review, and a date.

### How to Write One in Forty-Five Minutes

You don't need a whole afternoon. A working sequence:

**Draft the TL;DR first, in one sentence.** If you can't, you don't yet know what you're proposing — that's the real work, and it's better to hit it now than in review.

**Fill the fields fast and ugly.** Get a rough answer into every section before polishing any of them. The empty fields tell you where your thinking is thin.

**Attack your own scope.** The "out" list is usually too short on the first pass. What are you quietly assuming is included that would double the cost? Move it to "out" or defend keeping it.

**Cut by a third.** First drafts are padded. Read each sentence and ask whether the decision survives without it. Most do.

**Re-read the headers and bolded lines alone.** If that skim tells a coherent story, a skimming reader will get your point. If it doesn't, fix the structure, not the prose.

---

## Common Mistakes

**Burying the ask.** The most common failure: the reader finishes the page and still doesn't know what you want from them. If there's no explicit ask with an owner and a date, it isn't a one-pager — it's a memo that will be read, nodded at, and forgotten.

**Describing instead of arguing.** A one-pager that only explains what you'd build, without making the case that it's worth building, hands the reader no decision to make. State the recommendation and defend it.

**No baseline in the problem.** "Exports are slow" is an assertion. "Exports over 50k rows fail 100% of the time, and that's our top 8% of accounts by revenue" is a case. Numbers turn opinion into evidence — see the [Metrics](../metrics/) topic on defining the baseline before you argue from it.

**An empty or dishonest scope section.** Leaving "out" blank signals you haven't thought about boundaries, which invites scope creep in the very first review. The willingness to name what you're *not* doing is what makes the rest of the document credible.

**Writing five pages and calling it one.** The constraint is the discipline. If it won't fit on a page, the decision may be too big for this format — reach for a PRFAQ or a design doc instead of shrinking the font.

---

## Practice

1. Take a decision your team is about to make — a change, an investment, a direction — and write a one-pager for it using the skeleton in this module. Draft the TL;DR first, in one sentence. If you can't, notice that the gap is in your thinking, not your writing.

2. Find the last significant thing you built that had no written case behind it. Write the one-pager you *would* have written. Does the exercise change your view of whether it was the right thing to build?

3. Take any one-pager or proposal — yours or a teammate's — and read only the headers and bolded lines. Does the skim tell a coherent story on its own? If not, the fix is structural: reorder so the argument is visible without the prose.

---

## Resources

- [Shape Up — "Write the Pitch"](https://basecamp.com/shapeup/1.5-chapter-06) — Ryan Singer, Basecamp. Free online. The "pitch" is a rigorous one-pager form: problem, appetite, solution, rabbit holes, and no-gos. The "rabbit holes" and "no-gos" sections are a masterclass in scoping a proposal honestly.
- [Lenny's Newsletter](https://www.lennysnewsletter.com/) — Search the archive for "PRD," "one-pager," and "narrative." Some of the most practical, example-heavy writing on product documents available, with real templates from working teams.

---

## What's Next

The one-pager is the everyday tool for bounded decisions. Some decisions are bigger — a new product, a strategic bet, a change that touches many teams — and need a heavier artifact that forces you to think through the whole thing from the customer backward. That's the next module: [PRFAQs and Decision Docs](02-prfaqs-and-decision-docs.md).
