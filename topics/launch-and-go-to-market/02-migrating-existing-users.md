# Migrating Existing Users

> A new user meets your product as it is. An existing user meets it as a change to something they already knew how to do, and nobody asked them first.

A purely additive feature is the easy case: it sits beside what was there, and people take it up when they're ready. Most real work is different. You redesign a screen people use every day, replace an editor, change how a setting behaves, retire a plan. For everyone already using the product, that is a migration, whether or not you call it one.

This module covers how to run that migration on purpose: how to choose between opt-in, default-on, and forced; when to let people keep the old thing; how to communicate before, during, and after; what's different about plan and price changes; and what to measure while people move.

---

## Why This Matters

Existing users have built on top of your current behavior. They have habits and muscle memory. They have internal docs with screenshots of your old UI, scripts that call your API, and teammates they trained. A change that is better on every axis you measured still costs them something, because they have to relearn a task that used to be automatic.

That cost is why people resist changes that test well. Jakob Nielsen's summary of the research is blunt: users hate change, so it's usually best to stay with a familiar design and evolve it gradually (see Resources). A migration plan doesn't make that reaction disappear. It decides whether the reaction is a week of adjustment or a lasting loss of trust.

For a product engineer the stakes are direct. You own the outcome of the change, and your most valuable users are the ones with the most invested in how things work today. If the migration breaks their workflow without warning, the metric you were trying to improve can move the wrong way for reasons unrelated to the quality of what you built.

---

## Core Concepts

### 1. Three Ways to Move People

There are three basic mechanisms, and they differ in who decides when the move happens.

| Mechanism | Who decides | What it costs you | When it fits |
|-----------|-------------|-------------------|--------------|
| **Opt-in** | The user turns the new thing on | Slow adoption; two versions to run for as long as it lasts | Early, while you're still learning what breaks; changes that need the user to prepare |
| **Default-on, with a way back** | You switch them; they can revert for a period | You maintain the old path until the period ends | Most changes to existing behavior, once the new version has held up under opt-in |
| **Forced** | You switch them; there's no way back | The highest risk of breaking someone's work | The old behavior is unsafe or can't be supported, or the change is invisible to users |

These are stages as much as alternatives. A large change usually goes through all three in order: opt-in while you find the problems, default-on while the way back catches what you missed, then forced on a date you announced at the start.

The stage teams most often skip is setting the dates. An opt-in with no end date becomes two products. Put the default-on date and the removal date in the first announcement, even if they're far out. You can move a date later with an explanation. It's much harder to introduce one after people have assumed the old version is permanent.

### 2. Find Out What People Depend On

Before choosing a mechanism, find out who is affected and how. You're looking for the uses you didn't design for as much as the ones you did: exports that feed a spreadsheet, bookmarked URLs, keyboard shortcuts, an API field someone parses, a quirk that a customer's process now relies on.

Query the usage data for the old behavior and sort users into four groups:

- **Unaffected:** they don't use the part that's changing.
- **Affected and better off:** the new version does their task with no action from them.
- **Affected and must act:** they need to update something, such as an integration, a setting, or a saved view.
- **Affected and losing something:** the new version doesn't do a thing they rely on.

The last two groups drive the whole plan. Count them, name the largest accounts in each, and talk to a handful of people in the "losing something" group before you commit to a design. They will tell you about uses you can't see in the data, and it's far cheaper to hear it now than in a support escalation.

### 3. Grandfathering

Grandfathering means letting existing users keep the old behavior, plan, or price while new users get the new one. It buys trust: nobody is forced into a decision they didn't choose. It also has a cost that is easy to underestimate, because the cost arrives later and lands on someone else.

Every grandfathered group is a version you keep supporting. That means a code path that has to keep working, a branch in the test matrix, a line in the support team's knowledge base, and a special case in billing. Three rounds of grandfathering later, "how does this account behave?" needs a lookup table.

So decide it as a product bet, with numbers:

- How many users or accounts are in the group, and how much do they matter?
- What does keeping the old path cost per year, in engineering and support time?
- Is there an end date, or is this indefinite?
- If it's indefinite, is the system designed to carry it?

Some companies do choose indefinite, deliberately. Stripe pins each account to the API version it first used and keeps old versions working through a dedicated translation layer, so the cost is contained by design; the [Stripe case study](../../case-studies/stripe-api-versioning.md) walks through that bet. 37signals publishes a policy committing to keep legacy products available to paying customers (see Resources). Both built the commitment into how they operate. What doesn't work is indefinite grandfathering by default, where nobody decided and nobody counted the cost.

### 4. Communicating Before, During, and After

One rule covers most of it: nobody should learn about the change by being surprised in the middle of a task.

**Before.** Tell affected users what is changing, when, what they need to do, and where to get help. Scale the notice period to the work they have to do. A moved button needs a few days. A change that requires a customer to modify their own code needs months, because the work has to get onto their roadmap. Use the channel they will see: a notice at the place in the product where the old behavior lives reaches people that an email doesn't. Say it more than once.

**During.** At the moment of change, explain it in the product: what's different, where the old thing went, and how to go back if there's a way back. This is when people need the explanation, and most won't remember the email from three weeks ago.

**After.** Confirm that the migration is complete. Record what was removed in the changelog. Contact the people who haven't moved directly, by name if they're few enough.

Write to the "must act" and "losing something" groups separately. A message that tries to reassure the unaffected majority and instruct the affected minority at once usually fails the minority, who skim past the instructions.

### 5. Plan and Price Changes

A plan or price change is a migration with the highest trust cost, because it touches what people pay. The packaging decision itself belongs to [Packaging and Tiers](../pricing-and-monetization/02-packaging-and-tiers.md). The migration is where engineering decides whether the change lands cleanly.

There are three common ways to treat existing customers: keep them on the old plan and price, move them after a notice period, or move them with something added so the new price comes with more value. Whichever is chosen, the engineer's part is concrete:

- **The entitlement system has to represent legacy plans.** If "which plan is this account on?" has one answer in billing and another in the feature checks, customers will see features appear or vanish on the wrong day. [Engineering the Monetization Layer](../pricing-and-monetization/03-engineering-the-monetization-layer.md) covers the model.
- **The notice has to match what billing will do.** Check dates, amounts, and proration against real account shapes: annual contracts, mid-cycle upgrades, discounts, accounts in a trial.
- **The invoice must never be the first notice.** A customer who discovers a price change on a charge treats it as a billing error, then as a breach of trust.

State the date, the old amount, the new amount, what they get, and what their options are. Vague notices generate more support contacts than the change itself.

### 6. What to Measure During a Migration

A migration is a rollout with a human side, so it needs its own measures alongside the technical guardrails from [Foundations Unit 5](../../foundations/05-ship-and-observe.md).

- **Progress:** the share of affected users on the new version, split by the four groups. The overall number hides the "must act" stragglers.
- **Reverts:** how many people use the way back, and why. Ask for a reason at the moment they revert. One optional sentence is enough.
- **Support contacts tagged to the change:** volume and theme, read daily in the first week.
- **Task success on the new path:** completion, time, and error rate for the task that changed, against the same measures on the old path.
- **Stragglers:** a named list of the accounts that haven't moved, ordered by importance.

Be careful comparing migrated users to those who haven't moved yet. During opt-in, the migrated group chose to move, so they differ from everyone else in ways that have nothing to do with your change. [How to Design a Valid Experiment](../experimentation/02-designing-valid-tests.md) covers why that comparison misleads.

Define "done" before you start. A migration is finished when the old path is removed, and removing it is its own piece of work, covered in [Ending Things](../ending-things/).

---

## In Practice

### The Migration Plan

Write this before the first user is moved. The dates and the way-back rule are the two lines people most often leave blank, and they're the two that cause the most trouble later.

```
## Migration Plan: [Old thing] → [New thing]

**What changes for an existing user:**
[One sentence, in their words.]

**Who is affected:**
Unaffected: [count]
Affected, better off: [count]
Affected, must act: [count], largest accounts: [names]
Affected, losing something: [count], what they lose: [...]

**Mechanism and dates:**
Opt-in from: [date]
Default-on from: [date]   Way back available until: [date]
Old path removed on: [date]

**Grandfathering:**
[None / who keeps what / until when / who owns the cost]

**Communication:**
Before: [channel, date, audience] — repeated on [dates]
During: [in-product message at the point of change]
After: [confirmation, changelog entry, direct follow-up owner]

**For the "must act" group:**
What they need to do: [steps]   Help available: [docs / contact]

**Measures:**
Progress by group: [dashboard]
Revert rate and reasons: [where collected]
Tagged support contacts: [tag, who reads them]
Task success, new vs old: [metric]

**We pause the migration if:**
[Stop condition, e.g. revert rate above X%, or a broken workflow
 for any account in the "must act" group with no workaround]

**Done means:**
[Old path removed, flags deleted, docs and support notes updated]
```

### Writing the Change Notice

A notice that works answers five questions in this order, in under 150 words:

1. **What is changing?** Name the thing as the user knows it, not by its internal project name.
2. **When?** A date, not "soon" or "in the coming weeks."
3. **What do I need to do?** If nothing, say "you don't need to do anything" in those words.
4. **Why?** One sentence. People accept changes more easily when they know the reason, and they can tell when the reason is filler.
5. **Where do I get help or go back?** A link and, where it exists, the way back and its end date.

Have someone from support read it before it goes out. They know which sentence will generate tickets.

---

## Common Mistakes

**Assuming better means welcome.** The new version tested well with new users, so the team expects thanks from existing ones. Existing users are paying a relearning cost that new users aren't, and their first reaction reflects that cost.

**Opt-in with no end date.** The new version launches as optional, adoption stalls partway, and the team maintains two versions indefinitely because nobody ever said the old one would go.

**Grandfathering without counting.** Each exception is granted because it's cheap today. Nobody adds up what the exceptions cost together, and a few years later every change has to be checked against a matrix of legacy behaviors.

**Announcing once, by email.** One email, sent to the account owner, weeks before the change. The people who use the feature daily aren't the account owner and never saw it.

**Removing the way back before reading why people used it.** The revert reasons are the best research you'll get on what the new version lacks. Closing the way back on schedule without reading them wastes it.

---

## Practice

1. Pick a change to existing behavior that your team shipped in the past year. Sort the affected users into the four groups from concept 2, using the data you have now. How large was the "losing something" group, and did the team know about it before the change went out?

2. Find something in your product that is grandfathered today: a legacy plan, an old API version, a setting only older accounts have. Estimate how many users or accounts are on it and what it costs to keep. Is there an end date? If not, who would decide one?

3. Take a change you're planning and write the change notice using the five questions, under 150 words. Give it to a support colleague and ask which sentence will generate tickets. Rewrite that sentence.

---

## Resources

- [Fresh vs. Familiar: How Aggressively to Redesign](https://www.nngroup.com/articles/fresh-vs-familiar-aggressive-redesign/) — Jakob Nielsen, Nielsen Norman Group. Why the team that stares at a design all day wants it replaced and the users who rely on it don't, and when a redesign is worth the disruption anyway.
- [APIs as infrastructure: future-proofing Stripe with versioning](https://stripe.com/blog/api-versioning) — Brandur Leach, Stripe. How Stripe keeps old API versions working for the accounts pinned to them. The clearest public example of grandfathering treated as an architecture decision instead of a pile of exceptions.
- [Migrations: the sole scalable fix to tech debt](https://lethain.com/migrations/) — Will Larson. Written about internal system migrations, but its derisk, enable, finish sequence applies directly to moving users: start with the hardest cases, make the move easy, then actually finish.
- [Until the End of the Internet](https://basecamp.com/about/policies/until-the-end-of-the-internet) — 37signals. A published commitment to keep legacy products available to existing customers. Worth reading as an example of a company deciding its grandfathering policy on purpose and saying so.

---

## What's Next

A migration plan covers the users. It doesn't yet cover the people those users turn to when something confuses them: the help center, the support queue, their account manager. If those people learn about the change at the same time as the customer, the best-planned migration still feels broken. The next module covers getting them ready: [Preparing the People Around the Product](03-preparing-the-people-around-the-product.md).
