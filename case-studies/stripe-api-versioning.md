# Stripe's No-Breaking-Changes Bet

| Field | Detail |
|-------|--------|
| **Company** | Stripe |
| **Decision** | Treat the API as infrastructure rather than a product: ship improvements as small, dated, backward-incompatible versions, pin every account to the version it first used, and never break a running integration — rather than release global `/v2`-style versions or force migrations. |
| **Decision window** | Date-based versioning was in place from Stripe's early API — every version since 2011 was still supported when the system was written up (Leach, Stripe 2017). The design and its rationale were documented publicly on 2017-03-17 (Leach, brandur 2017) and 2017-08-05 (Leach, Stripe 2017). A separate "V2" API line launched in October 2024 (Leach, 2024). |
| **Sources** | 1. Brandur Leach, ["APIs as infrastructure: future-proofing Stripe with versioning"](https://stripe.com/blog/api-versioning), Stripe Blog — 2017-08-05 <br> 2. Brandur Leach, ["Why Doesn't Stripe Automatically Upgrade API Versions?"](https://brandur.org/api-upgrades), brandur.org — 2017-03-17 <br> 3. ["Versioning"](https://docs.stripe.com/api/versioning), Stripe API Reference — accessed 2026-07-19 <br> 4. Brandur Leach, ["Stripe V2"](https://brandur.org/fragments/stripe-v2), brandur.org — 2024-12-28 |

This is a retrospective read of a real decision through the [7-step product sense framework](../topics/product-sense/). Stripe's date-based, per-account versioning was designed early — every API version since 2011 was still supported when the system was documented in 2017 (Leach, Stripe 2017) — so the sources explain a working strategy rather than record the meeting where it was chosen. The goal isn't to claim we know what Stripe's engineers debated; it's to reconstruct the reasoning the framework would have surfaced, using only what public sources document, and to mark clearly where we're inferring. Read it as a worked example, not a history.

## 1. Clarify

The question Stripe faced wasn't "how do we design a good API." Any competent team can design a clean interface once. The harder question was temporal: **as Stripe keeps improving the API and its base of integrations keeps growing, how should the interface change over time without breaking the businesses already running on it?**

Two facts sharpened the question. First, an API is not private code. Leach's framing is that once even a single external user consumes an interface, the provider forfeits the freedom to iterate on it the way it iterates on internal software (Leach, Stripe 2017). Second, this particular API moves money: an integration whose behavior silently changes isn't a cosmetic regression, it's a payments incident for a real business.

So the real thing to clarify was a category choice: is Stripe's API a *product* — something you ship changes to, and users are expected to keep up — or *infrastructure* — something like a power grid or a water main that other people build on precisely because it doesn't change under them? The title Stripe eventually put on its own writeup answers it: "APIs as infrastructure" (Leach, Stripe 2017). A good answer here is a durable policy plus a mechanism to enforce it, not a one-time cleanup.

*Inferred: framing the decision as a product-vs-infrastructure category choice is our reconstruction. The sources articulate the infrastructure stance (Leach, Stripe 2017) but don't record the team weighing it as a discrete fork.*

## 2. Segment

An API has more constituencies than "developers":

- **Existing integrators** — businesses with live production code calling Stripe today. For them the only thing that matters is that what worked yesterday still works tomorrow; any behavior change is unplanned maintenance on a system that touches revenue.
- **New integrators** — developers wiring up Stripe for the first time this week, who want the newest, cleanest version of the API and carry no legacy.
- **Stripe's own API engineers** — the people who need to keep fixing mistakes and adding capability, and who lose the ability to do so cleanly the moment the interface is frozen.

The instinct is to optimize for the newest, most vocal developers and keep the surface pristine. Stripe's mechanism optimizes for the opposite pole: the existing integrator whose running business would break. New integrators still get the latest version by default on their first call (Leach, Stripe 2017); it's the installed base whose stability the design is organized around.

*Inferred: the segment prioritization is our reconstruction. The pinning-on-first-use behavior is documented (Leach, Stripe 2017; Leach, brandur 2017); ranking the installed base as the primary segment is an inference consistent with the safety-first stance both sources take.*

## 3. Empathize

**Job-to-be-done:** When Stripe ships an improvement to its API, I want my existing, working integration to keep behaving exactly as it did the day I shipped it, so I never have to drop everything and do emergency maintenance because my payments provider changed something under me.

**Current journey (integrating against a versionless or globally-versioned API):**

1. A team integrates against the API as it exists on integration day.
2. The provider ships an improvement that changes an existing field, response shape, or default.
3. The change reaches every caller at once — including this team's untouched production code.
4. Something breaks in a payment path; the team finds out from failed charges or an alert, not a changelog.
5. They scramble a fix under incident pressure, on the provider's timetable rather than their own.

**Where the friction is:** on a payments API, "we improved something" and "we caused you an outage" are the same event whenever the improvement touches existing behavior. The cost of change lands on whoever is least prepared for it — the integrator who wasn't planning to touch that code.

**Current workaround (industry-standard):** big global version numbers (`v1`, `v2`) with long, painful migration deadlines — or providers who simply freeze and stop improving. Leach's anchor is that for APIs, unlike ordinary software, change itself is the adversary: the freedom to iterate evaporates as soon as the interface has consumers (Leach, Stripe 2017).

*Inferred: the step-by-step journey and the specific workarounds are general context about consuming a changing web API, not details drawn from the cited sources.*

## 4. Define the Problem

Businesses that build on Stripe can't absorb breaking changes on the schedule Stripe wants to ship them, because the API is critical payments infrastructure where any change to existing behavior can become a production incident — which forces a lose-lose: Stripe either freezes the API and stops improving it, or ships improvements and breaks its customers' running integrations.

Note the shape of this statement. The problem isn't "we need a version number." A version number is a label; it doesn't decide who bears the cost when behavior changes. The unmet need is that improvement and stability are in direct conflict on a surface where instability means broken payments.

**Evidence:** Leach's account that API iteration freedom disappears once the interface is consumed, and that Stripe's answer treats stability as the governing constraint (Leach, Stripe 2017); the companion essay's premise that Stripe deliberately does *not* move users off their version even when it could, on safety grounds (Leach, brandur 2017).

## 5. Brainstorm

The policy-level option space looked roughly like this:

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Never break anything (freeze) | Fix the API's semantics once and never change existing behavior again | Maximum stability for integrators. Stops the API from ever improving; early mistakes become permanent. |
| Global major versions (`/v2`, `/v3`) | Batch breaking changes into numbered releases; integrators migrate to keep up | Familiar, easy to reason about. Forces mass migrations on the provider's deadline; every consumer pays at once. |
| Deprecation windows | Change behavior, but announce sunsets and give notice before old behavior is removed | Lets the API evolve on a humane timeline. Still forces every integrator to do scheduled work or break; the churn never stops. |
| Per-account pinned rolling versions | Ship small dated versions; pin each account on first use and never move it without explicit action | No forced migrations, ever; the provider absorbs the complexity. You now support every version, forever. |

The chosen policy forces a second, technical decision — how to actually serve every version at once:

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Conditionals through the codebase | Sprinkle "if version < X" branches across the code | Simple to start. Every old version's behavior tangles into current code paths; unmaintainable as versions accumulate. |
| Version change modules | Encapsulate each backward-incompatible change as a self-contained transform, replayed to downgrade a modern response to the caller's pinned version | Keeps current code written for the present; each change stays isolated and reviewable. A pipeline to build and a growing stack of transforms to carry. |

The chosen policy and the module mechanism are what Stripe documents as what it built (Leach, Stripe 2017).

*Inferred: presenting the four policy options as a discrete menu is our reconstruction. The chosen policy and the module mechanism are documented; the rejected alternatives are the standard industry approaches the framework would have surfaced.*

## 6. Prioritize

Stripe chose the hardest-for-the-provider combination: **small, dated, backward-incompatible versions; every account pinned to the version it first used; and version change modules to serve them all from one clean codebase.**

**Why (the policy):** it dissolves the freeze-vs-break dilemma instead of trading along it. Stripe keeps shipping improvements as new dated versions, but — in Leach's words — "the first time a user makes an API request, their account is automatically pinned to the most recent version available" (Leach, Stripe 2017), and it stays there. Existing integrations never change under their owners; new integrators still start on the latest. Each version is deliberately small — backward-incompatible but incremental — so an integrator who *chooses* to upgrade faces a short diff rather than a rewrite (Leach, Stripe 2017).

**Why not auto-upgrade (the sharp sub-choice):** Stripe could move accounts forward automatically, and refused to. Leach's reasoning is a measurement argument: Stripe can see which endpoints an account calls, but not whether a given change would actually break it — knowing an account hits charge endpoints doesn't reveal whether it reads the specific field a new version collapses, so the safety of the upgrade is unmeasurable, and Stripe won't perform an action it can't verify is safe (Leach, brandur 2017). The default is inaction, by design.

**Why (the mechanism):** the pinning promise is only credible if serving old versions doesn't rot the codebase. Version change modules make each backward-incompatible change a self-contained transform; a request pinned to an old version is served by taking the modern response and replaying the intervening transforms in reverse until it matches what that version promised (Leach, Stripe 2017). Current code stays written for the present; the past lives in isolated modules.

**What this ruled out:** global `/v2`-style forced migrations, deprecation-window churn, and the freeze. All three are defensible; the first two push the cost of change onto every integrator on the provider's schedule, and the third buys stability by surrendering improvement. Stripe rejected all three by choosing to carry the cost itself instead.

## 7. Define Success

**Primary success metric:** *The sources don't state Stripe's internal north star.* Inferred: the metric that captures whether the bet worked is **the share of existing integrations that keep working, unchanged, across every API release — i.e., zero forced migrations.** The documented fact that Stripe maintained compatibility with every version since 2011 (Leach, Stripe 2017) is the observable proxy: the bet works exactly as long as no integrator is ever compelled to touch working code because Stripe shipped.

**Input metrics (leading indicators):**
- Number of new dated versions shipped without breaking any older one — improvement velocity that costs the installed base nothing. *Inferred: this reads as a leading indicator; the sources describe the cadence of small versions (Leach, Stripe 2017) but don't name it as a tracked metric.*
- Share of accounts still running safely on old versions long after release — evidence the pin holds and nobody is being quietly forced off (Leach, brandur 2017).

**Failed outcome signal:** integrators discovering broken payment paths after a Stripe change, or a global migration deadline that forces the whole base into unplanned work at once. Either would mean the API had reverted to being a product that changes under its users.

**Tradeoffs (what gets worse):** Stripe takes on permanent, compounding complexity — every version ever shipped has to keep working, and the stack of version change modules and its test surface only grow. Old accounts can sit on stale behavior indefinitely with no forcing function to modernize, and because auto-upgrade is off by design (Leach, brandur 2017), the distance between the newest version and the oldest live one only widens. The provider trades a one-time migration cost it could have imposed on customers for an open-ended maintenance cost it imposes on itself.

## What Actually Happened

The strategy held, and kept holding. When Stripe documented the system in 2017, it was still compatible with every API version released since 2011 (Leach, Stripe 2017), and the companion essay confirms the deliberate choice never to move a pinned account without the owner's action (Leach, brandur 2017).

Years on, the same model is what the API reference still describes: date-based versions, now grouped into named major releases with backward-compatible monthly releases in between, and accounts pinned to a default version they control — the current release listed as `2026-06-24.dahlia` (Stripe API Reference, accessed 2026-07-19). The shape Leach described in 2017 is the shape the docs still describe.

In October 2024 Stripe did introduce a separate "V2" API line — JSON request bodies instead of form encoding, URL-based (`next_page_url`) pagination, opt-in expansion — written up by Leach at the end of that year (Leach, 2024). Read closely, this is a new API surface added alongside the existing one, not a repudiation of the pinned, no-breaking-changes model that governs the original API — which had run for over a decade without a forced migration.

*Inferred: characterizing V2 as additive rather than a reversal of the versioning strategy is our reading of (Leach, 2024); the source critiques V2's REST design but doesn't frame it as ending per-account pinning.*

## What This Teaches

**Decide whether you're shipping a product or infrastructure — the answer sets your whole change posture.** A product iterates and expects users to keep up; infrastructure earns its value by *not* changing under the people who build on it. Stripe named its API infrastructure (Leach, Stripe 2017) and let that classification dictate everything downstream. Get the classification wrong and every later versioning argument is unanchored.

**Put the cost of change on whoever can best absorb it — even when that's you.** The freeze-vs-break dilemma looks binary until you ask *who pays.* Stripe moved the entire cost onto itself — permanent complexity, an ever-growing stack of transforms — so its customers pay nothing when Stripe improves. That is often the right trade for a provider whose customers vastly outnumber it and depend on it operationally.

**Don't automate a helpful action whose safety you can't measure.** Stripe could auto-upgrade accounts and chose not to, because visibility into which endpoints you call is not visibility into whether an upgrade breaks you (Leach, brandur 2017). When you can't verify an action is safe, the disciplined default is to not take it — even when it would look like a favor.

**A per-consumer mechanism can dissolve a dilemma that's only binary in aggregate.** "Freeze or break" is a forced choice only if every consumer has to be on the same version. Pinning each account individually turns one global, all-or-nothing decision into millions of independent, opt-in ones — and the dilemma disappears. When a trade-off feels binary, check whether it's binary only because you're deciding for everyone at once.

**Elegance for the consumer is usually expense for the provider.** Stripe's "no breaking changes" is beautifully simple from the outside and relentlessly complex on the inside. The simplicity users feel was bought with complexity someone chose to carry. When an interface feels effortless, ask where the effort went — it didn't vanish, it moved.
