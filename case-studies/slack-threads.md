# Slack's Off-to-the-Side Threads Bet

| Field | Detail |
|-------|--------|
| **Company** | Slack |
| **Decision** | Add threaded conversations without breaking Slack's channel-first simplicity — by moving replies *out* of the channel into a right-hand sidebar, capping each thread at a single level of replies (no forum-style nesting), and making "send this reply back to the channel" an opt-in — rather than nesting replies inline, shipping a lightweight quote-reply, or never building threads at all. |
| **Decision window** | Threads shared a project channel (`#feat-rxns`) with Emoji Reactions from 2014-08-19 (Florin, part 1); the design went through six major internal versions (Florin, part 1) before shipping publicly on 2017-01-18 (Rosania, 2017; Lynley, 2017). |
| **Sources** | 1. Paul Rosania, ["Weaving Threads"](https://slack.engineering/weaving-threads/), Engineering at Slack — 2017-01-18 (updated 2020-06-29) <br> 2. Hubert Florin, ["Threads in Slack, a long design journey (part 1 of 2)"](https://slack.design/articles/threads-in-slack-a-long-design-journey-part-1-of-2/), Slack Design — 2020-10-13 (originally published 2016) <br> 3. Hubert Florin, ["Threads in Slack, a long design journey (part 2 of 2)"](https://slack.design/articles/threads-in-slack-a-long-design-journey-part-2-of-2/), Slack Design — 2020-12-16 <br> 4. Matthew Lynley, ["Slack launches threaded messaging to take conversations off to the side"](https://techcrunch.com/2017/01/18/slack-launches-threaded-messaging-to-take-conversations-off-to-the-side/), TechCrunch — 2017-01-18 |

This is a retrospective read of a real decision through the [7-step product sense framework](../topics/product-sense/). Slack's threads shipped in January 2017 after a multi-year design struggle that its own designers documented (Florin, part 1 & 2), so the sources explain how the design was arrived at rather than record the meeting where the strategy was set. The goal isn't to claim we know what Slack's team debated; it's to reconstruct the reasoning the framework would have surfaced, using only what public sources document, and to mark clearly where we're inferring. Read it as a worked example, not a history.

## 1. Clarify

The question Slack faced wasn't "should we build threads." Threads were, in Rosania's words, "one of our most requested features" (Rosania, 2017). The harder question was structural: **how do you add threading — a feature that is fundamentally about nesting and hierarchy — to a product whose entire value is the flat, everyone-sees-everything simplicity of the channel?**

Two facts sharpened the question. First, threading and channel readability pull in opposite directions. Slack's early internal attempts proved this the hard way: "We thought linking messages together would streamline conversation. In practice, Threads encouraged people to talk over each other, making channels harder to read" (Rosania, 2017). The most-requested feature, built the obvious way, made the core product worse. Second, this wasn't a small surface. April Underwood, then Slack's VP of product, described threading as something they'd been "hearing this demand for customers" but conceded "it was nontrivial and non-obvious on how to get it there" (Lynley, 2017).

So the real thing to clarify was a category choice: is threading a *channel feature* — replies that live inside the channel's flow — or a *separate surface* that hangs off the channel without becoming part of it? A good answer here isn't a reply button; it's a threading model that adds organization without subtracting the channel readability Slack was built on.

*Inferred: framing the decision as a channel-feature-vs-separate-surface category choice is our reconstruction. The sources document the readability conflict (Rosania, 2017) but don't record the team weighing it as a discrete fork.*

## 2. Segment

A channel-based chat tool has more constituencies than "users":

- **Power users in busy channels** — the people drowning in interleaved conversations, where three topics braid together in one stream. This is the segment that filed the feature requests; threading is aimed squarely at their pain.
- **Peripheral channel members** — people who skim a channel to stay aware without participating heavily. For them, channel readability *is* the product; anything that fragments the stream or hides content behind a click costs them the thing they came for.
- **The channel itself, as Slack's core artifact** — the flat, shared, catch-up-in-one-scroll channel is Slack's differentiator. Its simplicity is a "segment" in the sense that the product's identity has a stake in the decision.

The instinct is to serve the loud, requesting segment — the power users — by giving them a rich, expressive threading model. Slack's shipped design does the opposite at the margin: it protects the peripheral reader and the channel's legibility, keeping channels "easy to read and focused" (Florin, part 2) even at the cost of how much threads can express.

*Inferred: the segment prioritization is our reconstruction. The readability-first outcome is documented (Florin, part 2); ranking the peripheral reader and the channel's simplicity as the segment to protect is an inference consistent with that outcome.*

## 3. Empathize

**Job-to-be-done:** When a channel has several conversations happening at once, I want to follow or reply to one specific topic without my reply getting lost in the noise — or adding to it — so I can have a focused side conversation without derailing the channel or fragmenting it for everyone else.

**Current journey (pre-threads Slack):**

1. A topic comes up in a busy channel.
2. Several people reply to different messages at nearly the same time; the replies interleave in one chronological stream.
3. To answer an older message, you either quote it by hand or just post and hope readers connect your reply to the right thing.
4. Everyone else reads a channel where two or three conversations are braided together message-by-message.
5. To escape the braid, people spin off a direct message or a new channel — moving the conversation somewhere else and burying its context.

**Where the friction is:** there's no way to attach a reply to a specific message, so a single channel carries many topics at once and readers have to untangle them. Underwood captures the escape hatch people were forced into: they felt "the only option is to take things into a private channel or direct message" (Lynley, 2017).

**Current workaround:** manual quoting, spinning up DMs and private channels for side topics, or simply tolerating the interleaved mess.

*Inferred: the step-by-step journey and the specific workarounds are general context about pre-threads group chat, not details drawn from the cited sources — though the DM/private-channel escape is anchored in Underwood's quote (Lynley, 2017).*

## 4. Define the Problem

People in busy Slack channels can't hold a focused side conversation on a single message, because everything is a flat chronological stream where independent topics interleave — which forces them either to add to the channel's noise or to flee into a separate DM or channel that fragments the discussion and buries its context.

Note the shape of this statement. The problem isn't "we need a reply button." A reply button that posts back into the channel doesn't remove the collision — it *is* the collision, which is exactly what Slack's own early versions produced: threading that "encouraged people to talk over each other, making channels harder to read" (Rosania, 2017). The unmet need is that a flat stream can't carry parallel conversations without the parallel conversations degrading each other.

**Evidence:** Rosania's documented finding that in-channel linking made channels harder to read, not easier (Rosania, 2017); Underwood's account of customers demanding a way to have side conversations without exiling them to a DM (Lynley, 2017).

## 5. Brainstorm

The option space — the endpoints Slack could have shipped, plus the intermediate explorations its designers actually built and rejected — looked roughly like this:

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Never build threads | Keep the pure flat channel; tell users to use new channels or DMs for side topics | Preserves absolute simplicity. Leaves the most-requested pain unsolved and keeps pushing side conversations into fragmentation. |
| Quote-reply only | Let people quote a message inline; no persistent thread object | Cheap, minimal change to the model. Doesn't group an ongoing discussion; the channel still braids topics together. |
| Inline nesting, forum-style (arbitrary depth) | Replies nest under any message, and under replies, to any depth, in the channel | Maximally expressive, familiar from forums. "Because you could reply to any message, including replies, Threads quickly became extremely complex" (Florin, part 2) — and it's the family of design that made channels unreadable. |
| Inline expanding threads | Replies shown in the channel, expanding it in place when opened | Keeps replies in context. The "expanding" effect pushed messages up and down so you'd "lose your bearings when closing a thread" (Florin, part 1) — disruptive enough that they turned it off. |
| Overlay threads | A thread opens in a floating overlay on top of the channel | Separates the thread onto its own layer. "Having to constantly open and close the overlays proved to be very tedious" (Florin, part 1). |
| Sidebar threads, one level, opt-in broadcast (**shipped**) | Replies leave the channel into a right-hand sidebar; each thread is one level deep; a reply can be echoed back to the channel by choice | Protects channel readability and is simpler to build and use. Adds a second place to look; threads are less ambient and less discoverable than channel messages. |

The three middle explorations are the documented iteration path Slack designers walked before landing on the sidebar (Florin, part 1 & 2); the endpoint options — never, quote-reply, forum nesting, sidebar — are the reconstruction of the strategic menu the framework would have generated.

*Inferred: presenting these as a discrete menu is our reconstruction. The inline-expanding, overlay, one-level, and shipped sidebar designs are documented (Florin, part 1 & 2); "never build" and "quote-reply only" are standard alternatives the framework would have surfaced.*

## 6. Prioritize

Slack chose the option that was hardest to accept internally — Rosania calls it "a controversial change" (Rosania, 2017): **replies leave the channel into a right-hand sidebar, each thread capped at one level, with broadcasting a reply back to the channel made optional.**

**Why (the model):** it's the only option that adds organization by *subtraction*. The decisive move wasn't adding structure to the channel — it was removing replies from it. In Florin's words, "Hiding replies from the channel content turned out to be the single most meaningful change we made while designing Threads. Channels were once again easy to read and focused" (Florin, part 2). Rosania frames the same move as the launch's core bet: "we took replies out of channels. You can still start a thread from any message, but now that discussion happens without cluttering the channel" (Rosania, 2017).

**Why one level (the sharp sub-choice):** arbitrary nesting was the thing that broke readability — "Threads quickly became extremely complex" (Florin, part 2). Capping every thread at a single level of replies was, per Florin, "an instant success on all fronts. The design was simpler, it was easier to build, and of course, easier to understand and to use" (Florin, part 2). Slack traded expressive power for legibility, and the constrained version won.

**Why opt-in broadcast (the escape valve):** pulling replies out of the channel hurt a minority for whom in-channel replies were exactly right. Rather than reverse the decision, Slack added a release valve: "By adding the ability to also send your reply back to the channel, we allowed people the flexibility to use Threads in whichever way made sense to them" (Florin, part 2). Threads stayed secondary by design — Rosania's stated intent was that threads not replace the main message input: "Our expectation is not that threads we're gonna replace the message input […] If that were the case we'd make the feature more prominent" (Lynley, 2017).

**What this ruled out:** never-building (leaves the demand unmet), quote-reply and forum nesting (either don't remove the collision or actively worsen it), and the inline-expanding and overlay explorations (both documented failures). Slack rejected the whole visible-in-channel family precisely because visibility *in the channel* was the source of the collision it was trying to solve.

## 7. Define Success

**Primary success metric:** *The sources don't state Slack's internal north star.* Inferred: the metric that captures whether the bet worked is **whether channels stay readable while threaded side-conversations happen — i.e., threads absorb side topics without the channel getting noisier.** The documented proxy is behavioral: after replies left the channel, "Channels were once again easy to read and focused" (Florin, part 2) and people "went back to posting normal messages for most conversations" (Rosania, 2017). Thread adoption on its own can't validate this bet; the point is that channel legibility survives the feature.

**Input metrics (leading indicators):**
- Share of side conversations that stay in threads rather than spilling back into the channel as normal messages. *Inferred: Rosania describes people returning to normal messages for most conversations (Rosania, 2017), but the source doesn't name this as a tracked metric.*
- Reduction in side-topic DMs and private channels spun up purely to escape channel noise — the fragmentation workaround shrinking. *Inferred: the DM/private-channel escape is documented as the pain (Lynley, 2017), but no source reports measuring its decline.*

**Failed outcome signal:** threads make channels *harder* to read — the exact failure Slack hit in its early versions, where in-channel threading "encouraged people to talk over each other" (Rosania, 2017) — or threads go unused because a second place to look is too much friction to bother with.

**Tradeoffs (what gets worse):** you add a second surface, so conversations now live in two places and threads are less ambient and less discoverable than a message in the channel; you take on the complexity of notifications, mobile parity, and the broadcast-back rules (Florin, part 2); and you deliberately cap expressive power at one level, disappointing anyone who wanted forum-style depth.

## What Actually Happened

Threads shipped on 2017-01-18 (Rosania, 2017; Lynley, 2017), the end of a project that had shared a channel with Emoji Reactions since 2014-08-19 and passed through six major internal versions along the way (Florin, part 1). The design arc is documented in Slack's own retrospective: the inline "expanding" model, the tedious overlay, the one-level constraint that finally clicked, and then the decisive move of pulling replies out of the channel entirely into the right sidebar (Florin, part 1 & 2). Florin is candid that the path was mostly failure: "failing is an essential part of the design process, and you just have to be okay with it" (Florin, part 2).

Rosania's launch post frames the out-of-channel change as controversial but credits it with teaching people to treat threads as separate discussions and return to normal messages for most talk (Rosania, 2017). Press coverage read the launch the same way the framework does — as Slack adding a long-demanded feature while defending its "dead-simple" identity, with the threads themselves tucked into what Slack called the flexpane, "a panel that pops out on the right side of your screen" (Lynley, 2017). Underwood's public verdict was that the demand was real but the design genuinely hard: "nontrivial and non-obvious on how to get it there" (Lynley, 2017).

*Inferred: beyond these sources, threads went on to become a permanent, central part of how teams use Slack. That longer-run outcome isn't documented in the four cited pieces.*

## What This Teaches

**Sometimes you organize by subtraction, not addition.** The change that finally made threading work was *removing* replies from the channel, not adding more structure to it (Florin, part 2). When a surface is getting noisier, the fix is often to take things off it rather than layer more organization on top.

**Protect the thing that makes you different — even from your most-requested feature.** Channel readability was Slack's core value, so the design bent threads around protecting it (hiding replies, capping depth) instead of bending channels around threads. The feature users were shouting for was the one most capable of eroding the product's identity — so know which simplicity is load-bearing before you build the thing that threatens it.

**Cap expressiveness to buy legibility.** One level of replies was "an instant success on all fronts" because simpler beat richer (Florin, part 2). Arbitrary nesting is more powerful and less usable; the constraint *was* the feature.

**Ship the escape valve, not the mandate.** Taking replies out of the channel hurt a minority who wanted them visible; opt-in broadcast-back served that minority without re-imposing the noise on everyone (Florin, part 2). When a new default helps most people and hurts some, an opt-in for the old behavior beats forcing the change on all — and beats letting the minority veto it.

**Dogfood long enough to fail on purpose.** Six internal versions and years of iteration were what surfaced that the obvious designs — inline, overlay, deep nesting — all broke channels, a truth only visible when real people used them (Florin, part 1 & 2). Shipping failures internally taught Slack what the framework can only hint at from the outside: which trade-off the users actually can't tolerate.
