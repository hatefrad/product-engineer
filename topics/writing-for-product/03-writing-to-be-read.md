# Writing to Be Read

> If you can't write it down clearly, you don't understand it yet. The confusion in the draft is confusion in the thought — writing is just the first place you notice.

The previous two modules gave you formats: one-pagers, briefs, PRFAQs, decision docs. A format is a container. This module is about what goes in it — the craft that decides whether the document gets read and understood, or skimmed and misfiled. Most workplace writing fails not because the idea is bad but because the writing wasn't built for a real reader: someone busy, skeptical, and one tab away from something else.

For an engineering audience the bar is specific. Engineers read for the claim and the evidence, distrust anything that sounds like marketing, and lose patience with a paragraph that takes four sentences to say one thing. Writing well for them isn't about eloquence. It's about respect for their time and their skepticism — getting to the point, backing it up, and stopping.

---

## Why This Matters

There are two reasons to take writing seriously, and the second is the one people underrate.

The first is obvious: unread writing does nothing. A brilliant analysis buried in paragraph nine of a wall of text has the same impact as no analysis at all. If the goal of a document is to move a decision, then clarity isn't a nicety — it's the entire mechanism. A worse idea, written clearly, beats a better idea nobody finished reading.

The second reason is that writing is a thinking tool, not just a transmission tool. The act of putting an idea into words is what reveals whether you actually have the idea. Paul Graham makes this point directly: writing about something you think you understand usually shows you that you understood it less well than you believed. Vague prose is almost always a symptom of vague thought — and the fix isn't better word choice, it's finishing the thinking. This is why the discipline of writing clearly pays off even when nobody reads the result. The draft is where you find the holes in your own reasoning while they're still cheap to fix. Clear writing and clear thinking are close to the same skill.

For a product engineer, this compounds. The judgment you develop across every other topic in this collection — a metric, a scope call, a strategy, a bet — only becomes leverage when you can put it into words someone else can act on. Writing is the medium your judgment travels through.

---

## Core Concepts

### 1. Lead With the Conclusion

The most reliable improvement you can make to almost any document: move the conclusion to the top. State what you found, what you recommend, or what you need — then support it.

This runs against instinct. It feels more rigorous to build the case first and reveal the conclusion at the end, the way you discovered it. But the reader isn't retracing your discovery; they're trying to extract your point with minimum effort. Give it to them first, and everything after reads as support for a claim they can already hold in mind. Withhold it, and they're assembling context with no idea what it's for.

An engineering audience especially rewards this. Lead with "we should move exports to a background job — here's why," not with three paragraphs of latency history that arrive at the recommendation on the last line. Front-load the answer; let the reader decide how deep to go.

### 2. One Idea Per Paragraph, One Point Per Sentence

Structure carries meaning before the words do. A reader who can see the shape of your argument from the headers and the first line of each paragraph can navigate it; a reader facing an undifferentiated block has to read every word to find the one they need, and often won't.

The rules are mechanical and they work. **One idea per paragraph** — when a paragraph turns to a second idea, start a new one. **The point of the paragraph in its first sentence** — so a skimming reader who reads only first sentences still gets your argument. **Headers that form an outline** — reading the headers alone should tell the story. **Lists for things that are actually a list** — parallel items belong in a list, not buried in a sentence with three commas and an "and."

Write so the document degrades gracefully. Full attention gets the full argument; a ten-second skim gets its shape; nobody who stops early leaves with the wrong idea.

### 3. Omit Needless Words

Strunk's rule is the most useful sentence ever written about writing: "Vigorous writing is concise. A sentence should contain no unnecessary words, a paragraph no unnecessary sentences." Concision isn't about being terse or dropping detail. It's about making every word do work.

Most first drafts are padded by a third, and the padding follows patterns you can learn to see. Filler phrases: *at this point in time* (now), *in order to* (to), *due to the fact that* (because), *a number of* (several, or a count). Hedges that add nothing: *very, really, just, quite, actually, basically*. Throat-clearing openers: *it is important to note that, I think that, what I'm trying to say is*. Cut them and the sentence gets stronger, not shorter-but-weaker — because the reader's attention stops being spent on words that carry no information.

This matters doubly for an engineering audience, which reads padding as either sloppiness or spin. Tight prose signals that you respect the reader and that you're confident enough in the point to state it plainly.

### 4. Write for the Engineer Reading It

Knowing your audience changes concrete choices. For an engineering audience:

**Claim, then evidence.** Engineers evaluate assertions against support. "Exports are too slow" invites a shrug; "exports over 50k rows fail 100% of the time" invites agreement. Attach a number or an example to every claim that can carry one.

**Precision over persuasion-by-adjective.** "A massive improvement" persuades no one who's skeptical; "cut p95 latency from 4.2s to 0.6s" persuades everyone. Adjectives are what you reach for when you don't have the number; when you have the number, use it.

**Define the terms you don't share.** Cross-team writing fails on unshared vocabulary. A term that's obvious inside your team may be opaque one team over. Define it once, in a clause, and move on.

**Skip the marketing voice entirely.** Superlatives, exclamation points, and breathless framing read as a tell that the substance is thin. State what's true, plainly. An engineering reader trusts a flat, precise sentence more than an enthusiastic one.

### 5. Revision Is Where the Writing Happens

The first draft's job is to exist. The writing happens in revision — and skipping it is the most common reason otherwise-capable people produce weak documents.

A practical loop: write the draft without stopping to polish, then leave it if you can, even for an hour. Come back and cut ruthlessly — first whole sections that don't serve the point, then sentences, then words. Read it aloud; your ear catches tangled sentences your eye skims past. Finally, read only the headers and first lines and check that the skeleton tells the story. Most of the improvement in any document comes from this pass, not the first one.

---

## In Practice

### An Editing Pass

The gap between a padded draft and a tight one, on the same content.

**Before** (58 words):

> At this point in time, we are currently in the process of investigating a number of different potential approaches that could possibly help to address the issue of the latency that a subset of our users have been experiencing, and we will endeavor to provide a further update in the near future once we have more information available to share.

**After** (13 words):

> We're investigating the latency some users are hitting. Update by Friday.

Nothing of substance was lost — in fact substance was *added*, because "Friday" is a real commitment where "in the near future" was a way to avoid one. The cut didn't just shorten the sentence; it forced the vagueness out into the open and made it answer for itself. That's the pattern: concision and honesty tend to arrive together, because padding is often where the hand-waving hides.

### The Pre-Send Checklist

Before you send anything meant to be read and acted on, run it against this:

```
□ Is the conclusion / ask in the first two sentences?
□ Can a skimmer get the point from headers + first lines alone?
□ Every sentence: does the meaning survive if I cut it? If yes, cut it.
□ Any filler? (very, just, actually, in order to, at this point in time)
□ Is every claim backed by evidence — or clearly flagged as opinion?
□ Did I define any term the reader might not share?
□ Read aloud: does any sentence make me stumble? Fix that one.
```

Two minutes. It catches most of what makes writing hard to read.

---

## Common Mistakes

**Burying the point.** The conclusion sits in the last paragraph because that's where you arrived at it. The reader needed it in the first. Move it up.

**Confusing length with rigor.** A longer document feels more thorough, so padding masquerades as diligence. It isn't. The most rigorous writing is the shortest version that still makes the case — length is a cost you're imposing on every reader, not evidence of effort.

**Hedging everything.** "This might possibly suggest that we could perhaps consider" is not caution — it's a refusal to make a claim the reader can evaluate. Say what you believe and how confident you are. Precise uncertainty ("I'm ~70% on this") beats vague hedging.

**Marketing voice to a technical reader.** Superlatives and enthusiasm read as a substitute for substance to exactly the audience you're trying to convince. Trade the adjectives for numbers and the exclamation points for periods.

**Shipping the first draft.** The draft is raw material, not a document. Nearly all the quality is added in the revision pass — and the writers who seem naturally clear are almost always just the ones who edit hardest.

---

## Practice

1. Take something you wrote recently — a PR description, a design doc, a Slack post that mattered — and cut it by a third without losing any substance. Time yourself. Notice how much of what you cut was filler that was hiding vagueness.

2. Find a document of yours where the conclusion arrives at the end. Rewrite it to lead with the conclusion. Does the argument get easier or harder to follow? Ask a colleague which version they'd rather read.

3. Run the pre-send checklist on your next real document before you send it. Keep a note of which line catches the most — that's the habit to build first.

---

## Resources

- [The Elements of Style](https://www.cs.toronto.edu/~yuana/elements-style/style.html) — William Strunk Jr. Free (public domain). The original short edition. "Omit needless words" and the rules on concision and structure are the foundation of everything in this module, and it can be read in an afternoon.
- [Putting Ideas Into Words](https://www.paulgraham.com/words.html) — Paul Graham. A short essay on writing as a thinking tool — why the act of writing reveals that you understood an idea less well than you thought, and why that's the point rather than a failure.
- [Technical Writing Courses](https://developers.google.com/tech-writing) — Google. Free, self-paced courses built specifically for engineers who write. Practical, exercise-driven, and aimed squarely at the audience and problems this module describes.
- [Politics and the English Language](https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/) — George Orwell. The classic essay on how vague language and vague thought reinforce each other. Orwell's six rules for clear writing are as usable today as in 1946.

---

## What's Next

Writing is the skill that compounds every other one in this collection. A metric, a strategy, a scope call, a bet — each changes something only once you can write it down well enough for someone else to act on. This topic closes the [reading sequence](../../README.md) for that reason: it's the multiplier on everything before it, not another link in the chain.

There's no next module to advance to. Instead, the next document you write is the exercise — and you'll notice the hard part was never the prose. It was having something worth saying, which is what every other topic here was for. Head back to the [reading sequence](../../README.md) to revisit any of it, or return to [your track](../../README.md#choose-your-path) to put it to work on your own transition.
