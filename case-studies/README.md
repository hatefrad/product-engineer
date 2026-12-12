# Case Studies

Real, public product decisions read through the repo's [7-step product sense framework](../topics/product-sense/) — Clarify, Segment, Empathize, Define the Problem, Brainstorm, Prioritize, Define Success.

A case study takes a decision a company actually made, one you can trace to dated public sources, and reconstructs the reasoning the framework would have surfaced. The point isn't to admire the outcome. It's to practice the framework on a real bet with real stakes, so the steps become instinct rather than a checklist you fill in once.

## How to read these

Each case study follows the same structure:

- **A front table** — the company, the decision, and the dated sources it's built from.
- **The 7 framework steps, applied retrospectively** — the same steps you'd run before a decision, run backward against one that already happened.
- **What Actually Happened** — the documented outcome.
- **What This Teaches** — the transferable lessons, stated plainly.

Read a case study *after* you've read the [framework](../topics/product-sense/) and worked through the [blank template](../topics/product-sense/template.md) at least once. The value isn't in the story — it's in watching each step do real work against a decision you can't hand-wave. For extra practice, cover the analysis, run the steps yourself from the front table alone, then compare.

## Cases

| Case | Company | The decision |
|------|---------|--------------|
| [Figma's Multiplayer Bet](figma-multiplayer.md) | Figma | Make real-time multiplayer collaboration the always-on foundation of a browser-based design tool — despite designers saying they didn't want it. |
| [Stripe's No-Breaking-Changes Bet](stripe-api-versioning.md) | Stripe | Treat the API as infrastructure — ship rolling dated versions and pin each account to the one it first used, so existing integrations never break — instead of global `/v2` releases or forced migrations. |
| [Slack's Off-to-the-Side Threads Bet](slack-threads.md) | Slack | Add threaded conversations without breaking Slack's channel-first simplicity — move replies out of the channel into a right-hand sidebar, cap each thread at one level, and make broadcasting back to the channel opt-in — instead of inline nesting, a quote-reply, or no threads at all. |
| [Google Wave's One-Model-for-Everything Bet](google-wave.md) | Google | Build one new communication model to span email, chat, and documents, and pursue it as a product, a platform, and an open protocol at once — instead of a narrower tool for one group, or live editing as a feature of products people already used. |

## Find a case by type

| Case | Product | How the bet turned out | Read it alongside |
|------|---------|------------------------|-------------------|
| [Figma](figma-multiplayer.md) | Design tool for teams | Paid off | [Product Strategy](../topics/product-strategy/) — a bet against what users said they wanted |
| [Stripe](stripe-api-versioning.md) | Developer platform and API | Paid off | [System Design](../topics/system-design/) — architecture as a product promise |
| [Slack](slack-threads.md) | Workplace messaging | Paid off | [Design Craft for Engineers](../topics/design-craft/) — an interaction model reached through six major internal versions |
| [Google Wave](google-wave.md) | Communication and collaboration tool | Did not pay off; shut down | [Product Sense](../topics/product-sense/) and [Ending Things](../topics/ending-things/) — a model that came before a named user, and a careful shutdown |

Have a decision worth analyzing? Open a [proposal](https://github.com/hatefrad/product-engineer/issues/new/choose).

## A note on method

These analyses are **retrospective interpretations of public sources, not insider knowledge.** We don't know what any company's team actually debated. Every case is built only from dated, linkable public material (engineering blogs, founder interviews, published talks), and every analytical claim either cites a source or is explicitly marked as an inference. Where we reconstruct reasoning the sources don't record, we say so. Treat the reconstructions as a way to exercise the framework — not as the definitive account of how the decision was made.
