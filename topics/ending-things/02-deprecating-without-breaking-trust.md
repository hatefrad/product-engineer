# Deprecating Without Breaking Trust

> People built a habit, a workflow, or an integration on your word that a feature would be there. How you take it away decides whether they believe you about the next thing you ship.

The decision to end a feature is internal. The deprecation is the part users experience. Between the announcement and the day the feature stops working, every person who depends on it has to find out, understand what to do, and do it, usually while busy with something else.

This module is about that period. It covers how long the notice should be, what has to exist before you announce, how to reach the people affected, what makes a deprecation finish instead of drifting, how removing an API differs from removing a screen, and what to do about the customers who cannot or will not move.

---

## Why This Matters

Adopting a feature means coming to depend on it, and users weigh that against how you have treated things they depended on before. A removal handled badly raises the cost of everything you ship afterward. The customer who rebuilt an integration on three weeks' notice will think hard before adopting your next API. That hesitation never shows up in the removed feature's metrics. It shows up, unattributed, in the adoption curve of the next launch.

Handled well, a deprecation can do the opposite. Users who got clear notice, a working path, and help when they were stuck learn that depending on your product is safe even when it changes.

For a product engineer, most of what makes a deprecation go well is engineering work: the migration tooling, the usage telemetry that says who is still affected, the warnings placed where the user will see them, the staged failure behavior. Treat it as a launch in reverse. It has an audience, a message, a date, and a number that tells you whether it is working. [Migrating Existing Users](../launch-and-go-to-market/02-migrating-existing-users.md) covers the communication side of changing things under people who already use them. This module covers what is specific to taking something away.

---

## Core Concepts

### 1. Size the Notice to the Cost of Migrating

There is no correct notice period in general. The right length depends on what the affected user has to do and when they can schedule it.

| What the user has to do | Typical scale of notice |
|-------------------------|-------------------------|
| Change a habit in the interface | Days to a few weeks |
| Export or move their data | Weeks |
| Change a workflow that involves other people or retraining | A month or more |
| Rewrite an integration, which has to be planned into someone else's roadmap | One or more quarters |
| Anything covered by a contract or a published policy | Whatever the commitment says |

These are starting points, not rules. To set the period for a specific deprecation, answer three questions. Who has to do work? How much? And when could they realistically fit it in? An integration owned by a customer's engineering team competes with that team's own roadmap, which is why API deprecations need quarters and not weeks.

Two details matter. The clock starts when the user finds out, not when you publish. A ninety-day notice that most affected users first read on day sixty was a thirty-day notice. And check commitments before you choose a date. Contracts, service terms, and published deprecation policies may set a minimum, and the people who know are in legal and customer success, not in the codebase.

### 2. Build the Migration Path First

Do not announce a deprecation until the path off the feature exists and has been used.

The best path asks nothing of the user: you migrate their data or configuration for them and they notice only that things moved. The next best is a self-serve tool that does it in one step. After that come an export in a usable format, a mapping from each old capability to its replacement, and a written guide. Every manual step you ask for loses some users, so the work you put into automation directly reduces the number of people you will be chasing in the final month.

Prove the path before you rely on it. Migrate your own usage and one or two real accounts, including a hard one, before announcing. The gaps you find are the gaps every user would have found, at the same time, in public. Will Larson's migration playbook (see Resources) names this sequence: derisk the path on real cases, enable everyone to use it with tooling and documentation, and then finish.

Sometimes the replacement cannot do something the old feature did. Decide what to do about each such gap before the announcement: close it, offer a workaround, or state plainly that the capability is going away. A gap discovered by a customer mid-migration turns a deprecation into an escalation.

### 3. Reach the People Affected, Where They Are

A deprecation notice has two failure modes. It reaches nobody who needs it, or it reaches everybody, including the large majority who never used the feature and now wonder what else is being taken away.

Target it. You have the usage data from the decision, so use it.

- **In the product, at the point of use.** A notice on the feature itself, shown to people who use it, at the moment they are using it. This is the most reliable channel for interface features because it selects the audience automatically.
- **Directly, to the account's owner or admin.** The person using the feature may not be the person who can change the workflow or approve the migration. Email the people responsible, by name of the feature and with the count of their own usage if you can.
- **In the response, for APIs.** Nobody reads a banner on behalf of a script. Put the warning where the integration's owner will meet it: a `Deprecation` response header (RFC 9745) that marks the endpoint as deprecated, a `Sunset` header (RFC 8594) that gives the date it will stop responding, entries in the usage dashboard, and email to whoever owns the API key.
- **In the public record.** The changelog and documentation, so that anyone who searches for the feature finds the date and the replacement.

The message itself answers the five questions in [Migrating Existing Users](../launch-and-go-to-market/02-migrating-existing-users.md): what is changing, when, what to do, why, and where to get help. Then repeat it. Send at announcement, at the midpoint, and again as the date approaches, each time only to those who are still using the feature.

### 4. A Deprecation Needs a Date and a Driver

*Software Engineering at Google* (see Resources) distinguishes advisory deprecations, which have no deadline and no resources committed to them, from compulsory ones, which come with a deadline for removal and a team empowered to enforce it. Its verdict on the advisory kind is "Hope is not a strategy." The point applies well beyond Google: migrating is work and the old thing still functions, so a deprecation nobody is driving rarely reaches zero.

If you need the feature gone, the deprecation needs four things: a date, a named person driving it, a count of remaining usage that someone looks at every week, and resources to help the stragglers. If you only want to steer new users toward a replacement and can live with the old feature indefinitely, say that instead, and do not call it a removal.

For APIs and integrations, a scheduled brownout is a useful tool late in the period. You make the deprecated behavior fail for a short, announced window, then restore it. The GitHub notice in Resources describes the purpose: a brief failure triggers alerts in customers' systems and surfaces the calls nobody knew were still being made. A brownout reaches the integration whose owner has ignored every email, while there is still time to fix it.

Hold the date once it is set. A date that moves each time someone objects teaches every user that your dates are negotiable, and the next deprecation inherits that lesson. If the date has to move, because the migration path had a real gap or a commitment was missed, move it once, for everyone, and say why.

### 5. APIs and Integrations Versus Interface Removals

The same principles apply to both, but the two fail in different ways.

| | Interface removal | API or integration removal |
|---|---|---|
| Who is affected | A person, present when it changes | Code, running unattended |
| How they find out | They see the notice in the product | Only if the owner reads email, logs, or response headers |
| How it fails | Visibly, and the person adapts or complains | Silently and completely, often at night |
| Who can fix it | The user, usually on the spot | An engineer who may have left the customer's company |
| Hidden cost | Retraining, screenshots in the customer's own docs | A rewrite scheduled against the customer's roadmap |
| Notice needed | Shorter | Longer |

With an API, also ask whether removal is necessary at all. Versioning lets old behavior keep working for existing integrations while new ones get the new behavior. [Stripe's No-Breaking-Changes Bet](../../case-studies/stripe-api-versioning.md) is this repo's case study of that choice and what it costs to maintain. The trade is real in both directions: versioning protects integrators and makes the keep cost permanent.

### 6. The Customers Who Can't or Won't Move

As the date approaches, the remaining users fall into three groups, and each needs a different response.

- **They haven't heard.** This is a reach problem. Find another channel: a different contact, their account manager, a notice in the product, a brownout.
- **They can't.** Something they need is missing from the replacement, or they lack the people to do the migration. Missing capability is a gap for you to close or to decide against. Missing capacity can sometimes be solved by doing the migration with them.
- **They won't.** They prefer the old feature and intend to wait you out.

For the last two groups you have four options: a time-limited extension for a named account, paid extended support, hands-on migration help, or accepting that the account may leave. Any of them can be right. What matters is deciding the rules before the first escalation arrives: who can grant an exception, the longest it can run, and what the customer commits to in return. Work this out with customer success and sales, who will be the ones delivering the answer.

An exception with no end date is a second product that you now maintain for one customer. If you grant one, write the end date down and tell the customer what it is.

---

## In Practice

### The Deprecation Plan

Write this before the announcement. Every blank you cannot fill is something users will hit.

```
## Deprecation Plan: [Feature Name]

**What is going away:** [Precisely. Name what is NOT going away too.]
**Replacement:** [What users should use instead, or "none" with the reason]
**Owner driving this to zero:** [Name]

**Who is affected (from usage data):**
- Accounts: [number], including [n] strategic or contracted accounts
- What each has to do: [habit change / data move / workflow change / code change]
- Commitments checked: [contracts, terms, published policy, and who confirmed]

**Migration path:**
- Automatic for: [what we migrate for them]
- Self-serve for: [tool, export, guide]
- Known gaps in the replacement: [each gap and the decision: close / workaround / drop]
- Proven on: [our own usage, plus accounts migrated before announcing]

**Timeline:**
- Announce: [date]
- Hidden from new users: [date]
- Reminders: [dates, sent only to those still using it]
- Brownouts (APIs): [dates and durations]
- Read-only or stop new use: [date]
- Off: [date]

**Channels:**
- In product: [where the notice appears and who sees it]
- Direct: [who is emailed, by role]
- API: [response header or field, dashboard, key-owner email]
- Public: [changelog, docs]

**Tracking:** [Metric for remaining usage, where it lives, who reviews it weekly]

**Exceptions:** [Who can grant one, maximum length, what the customer commits to]

**Help:** [Where affected users go, and who answers]
```

### Writing the Notice

A deprecation notice follows the same five questions as any change notice (see [Migrating Existing Users](../launch-and-go-to-market/02-migrating-existing-users.md)). What a removal adds is below. The example wording below continues the *illustrative* report builder case from [module 01](01-deciding-to-kill-a-feature.md#an-illustrative-case).

- **Lead with what and when.** "The custom report builder will be removed on 1 March." Do not open with how excited you are about the future.
- **Tell them exactly what to do.** Link the tool, the export, or the guide. If you have already migrated them, say so and say what changed.
- **Say why in one sentence, truthfully.** "Few teams use it, and maintaining it slows work on reports that most teams rely on" is better than a paragraph about focus.
- **Make it about their usage.** "Your team has 4 saved reports that will be affected" gets read. A general announcement gets archived.
- **Name a way to reach a person.** Some users will have a case you did not anticipate. Those cases are how you learn about gaps in the path.

---

## Common Mistakes

**Announcing before the replacement is ready.** A deprecation notice that points to a replacement arriving "soon" asks users to plan around something that does not exist. Ship and prove the path, then announce.

**Reminding everyone instead of whoever is left.** A reminder sent to accounts that already migrated teaches them to ignore your notices. Narrow each send to those still using the feature, and tell them what they still have to move.

**One notice period for everything.** Thirty days is generous for a moved button and reckless for an API. Size the notice to the work the user has to do.

**Letting the date drift.** Each quiet extension tells users the date was not real. Either hold it, or move it once, publicly, with a reason.

**Open-ended exceptions.** An extension without an end date leaves the feature alive for one customer and the keep cost in place for you. Every exception needs a date and an owner.

**Notifying everyone.** A banner shown to all users announces a loss to people who never had the feature. Target the notice using the same usage data that justified the decision.

---

## Practice

1. Find the last feature or API your product removed or changed in a breaking way. Reconstruct what happened: how much notice was given, through which channels, and how many affected users were still on the old behavior the week before the date. What would the plan template have forced the team to answer earlier?

2. Take a feature you would like to remove and list the affected accounts by what each would have to do to move off it: habit change, data move, workflow change, or code change. What notice period does the hardest group need, and what could you build that would move them into an easier group?

3. Write the deprecation notice for that feature in five sentences: what, when, why, what to do, where to get help. Give it to someone outside the team and ask them what they would do after reading it. If their answer is not the action you wanted, rewrite the notice.

---

## Resources

- [Software Engineering at Google, Chapter 15: Deprecation](https://abseil.io/resources/swe-book/html/ch15.html) — Hyrum Wright. Starts from the premise that code is a liability, not an asset, and separates advisory deprecations from compulsory ones. The clearest treatment of why deprecations stall and what it takes to finish one.
- [Migrations: the sole scalable fix to tech debt](https://lethain.com/migrations/) — Will Larson. A three-stage playbook: derisk, enable, finish. Written about internal platform migrations, and it transfers directly to moving customers off a feature.
- [Deprecating API authentication through query parameters](https://developer.github.com/changes/2020-02-10-deprecating-auth-through-query-param/) — GitHub. A real deprecation notice worth reading as a model: what is changing, what to do instead with examples, a dated timeline, and scheduled brownouts to surface unmigrated calls.
- [RFC 9745: The Deprecation HTTP Response Header Field](https://www.rfc-editor.org/rfc/rfc9745) and [RFC 8594: The Sunset HTTP Header Field](https://www.rfc-editor.org/rfc/rfc8594) — IETF. `Deprecation` marks a resource as deprecated while it still works; `Sunset` gives the date it is expected to stop responding. Together they put the warning and the date where an integration's owner will find them.

---

## What's Next

A deprecation that reaches its date has only stopped the feature from being used. The code, the data, the jobs, and the dashboards are all still there, along with most of the cost. The next module covers finishing the job: [Removing It for Real](03-removing-it-for-real.md).
