# Deciding to Kill a Feature

> A feature that stays in the product is being chosen again every quarter, usually by nobody. Deciding to kill one means making that choice on purpose, with the costs written down.

Teams have a process for adding a feature: a proposal, a scope, a build, a launch. Almost none have a process for taking one away. So features stay by default. Nobody decides to keep the CSV importer that three accounts use. It is simply still there, and still has to work after every schema change.

This module is about the decision. It covers what keeping a feature costs, how to read its usage without fooling yourself, why features survive long after they stop earning their place, and what the options are short of removal. The next two modules cover what happens after the decision: deprecating it and removing it.

---

## Why This Matters

Adding is visible and rewarded. A launch has an announcement, a demo, a line in someone's review. The cost of keeping what was launched is paid later, in small amounts, by many people: the engineer who has to keep the old export working while changing the data model, the support agent who answers the same question about a confusing setting, the new user who has one more thing to look past on the settings page. No single payment is large enough to trigger a decision, so the total is never added up.

For a product engineer, this is part of owning outcomes. A surface you own includes the parts that no longer earn their place. You are also usually the first to see the cost, because it shows up in the code before it shows up anywhere else. Seeing it is not enough. "This code is painful" does not get a feature removed. A statement of what the feature costs, who uses it, and what they would do without it does.

[Technical Debt as Product Debt](../system-design/02-technical-debt.md) covers how to translate a code-level cost into product terms. This module applies the same translation to a whole feature, where the question is not "should we refactor it?" but "should it exist?"

---

## Core Concepts

### 1. The Keep Cost

The build cost of a feature was paid once and is gone. The keep cost is paid every cycle the feature exists. It comes in four forms.

- **Maintenance.** The feature has to keep working through every dependency upgrade, schema change, redesign, and platform migration. None of that work improves it. It only stops it from breaking.
- **Complexity.** Every new feature has to work alongside the old one. Each one adds cases to design for, states to test, and paths a change can break. This cost grows with the number of features, not with the usage of any one of them.
- **Support and documentation.** Tickets, help pages, onboarding explanations, and the sales answer to "what does this do?" all have to be kept current for a feature whether ten accounts use it or ten thousand.
- **Opportunity.** The feature occupies space in the interface, in the data model, and in the team's attention. A direction the product could take is harder, or not considered at all, because the old thing is in the way.

To estimate the keep cost, look back two quarters and count. How many changes touched the feature without improving it? How many incidents involved it? How many support tickets mention it? How many times did a design or estimate grow because the feature had to keep working? You will not get a precise number. You will get a list concrete enough to compare against the feature's value, which is all the decision needs.

### 2. Reading Usage Honestly

Usage is the first evidence people reach for, and the easiest to misread. Four questions make it honest.

**How many accounts used it recently?** Count distinct accounts or users in the last 90 days. Lifetime totals and page views both inflate the number: the first counts people who tried it once in 2021, the second counts people who landed there by accident.

**How often do they use it?** Frequency separates a habit from a visit. But read it against the natural rhythm of the job. A year-end tax export used once a year by a third of accounts is not a low-frequency failure. It is doing its job on schedule.

**Who are they?** A feature used by 2% of accounts looks removable until you find those accounts are your largest customers, or the segment the strategy is aimed at. Break usage down by plan, account size, and segment before you quote the percentage. Also check how much of the usage is your own team, test accounts, or automated traffic.

**What would they do instead?** This is the question usage data cannot answer. If the substitute is another feature in the product that does the job nearly as well, removal costs users little. If the substitute is a spreadsheet and an hour a week, it costs them a lot. Ask five of the people who use it. [User Research](../user-research/) covers how to run those conversations without leading them.

Two warnings. Low usage can mean low value, or it can mean nobody can find the feature. Check whether the people who did find it kept using it. If they did, you have a discoverability problem, and killing the feature would be the wrong fix. And if you cannot measure usage at all, that comes first: add the instrumentation (see [How to Instrument Your Product](../metrics/02-instrumentation.md)), wait one full usage cycle, and then decide.

### 3. Why Features Survive

Most features that should be removed survive for reasons unrelated to their value. Naming the reasons makes them easier to set aside.

- **Sunk cost.** "We spent six months on it." That time is spent whether the feature stays or goes. The only costs that belong in the decision are the ones still ahead: the cost of keeping it and the cost of removing it.
- **Authorship.** The person who built it is on the team, or runs the team. Nobody wants to propose deleting a colleague's work.
- **The one loud customer.** One account asked for it, uses it, and would complain. Their complaint is real and should be priced. It does not outvote every other user by default.
- **The checkbox.** It appears in a comparison table or a sales deck. Nobody uses it, but removing it changes a row from "yes" to "no."
- **"Someone might be using it."** This one is fear standing in for data. Get the data.

One question cuts through most of these: **knowing what you know now about its usage and cost, would you build this feature today?** If the answer is no, the value side of the argument is settled. What remains is the cost of taking it away, which is a different and more tractable question.

### 4. Options Short of Removal

Removal is one end of a range. Each option reduces a different part of the keep cost, so choose by which cost dominates.

| Option | What you do | What it reduces | What it leaves |
|--------|-------------|-----------------|----------------|
| **Freeze** | Keep it working, stop improving it, and say so | Opportunity cost | Maintenance, complexity, support |
| **Hide** | Remove it from the default interface for new accounts; existing users keep it | Clutter for new users, growth in dependence | Nearly all of the maintenance |
| **Fold** | Move the one job that matters into another feature and remove the rest | Most of the complexity | A smaller surface to maintain |
| **Hand off** | Offer an export, an integration, or an API so the job is done elsewhere | Maintenance of the feature itself | Maintenance of the hand-off |
| **Remove** | Take it out entirely | All four costs | Nothing, after the one-time removal cost |

Hiding is often the first stage of removal, because it stops new users from building a dependence you would later have to break. Folding is the right answer more often than teams expect: a feature with low usage frequently contains one job a specific group needs, wrapped in a lot of surface nobody does.

Freeze and hide carry a risk of their own. They feel like decisions, and they leave most of the cost in place. A frozen feature with no review date is a feature that has been forgotten, not ended. If you freeze or hide, write down the date you will look again and what would move you to the next step.

### 5. The Removal Cost and the Call

Removal is not free either. It has a one-time cost: the engineering work to migrate users and delete the feature, the disruption to the people who used it, any revenue attached to accounts that might leave, and some amount of trust. [Module 02](02-deprecating-without-breaking-trust.md) is about keeping that cost low.

The decision is a comparison between a recurring cost and a one-time cost. A feature with a modest keep cost and an expensive, risky removal can reasonably stay frozen. A feature with a high keep cost should go even if the removal is painful, because the keep cost is paid again every quarter.

Two more things shape the call. First, order the steps from reversible to irreversible. Hiding can be undone in a day. Deleting user data cannot be undone at all. A plan that moves through the reversible steps first lets you find out you were wrong while you can still act on it. Second, give the decision one owner, and consult the teams who talk to customers before it is announced inside the company as settled. Support and customer success often know which accounts depend on a feature in ways the usage data does not show.

---

## In Practice

### The Kill Proposal

Write the proposal before you raise the idea in a planning meeting. A proposal with numbers gets a decision. A complaint gets sympathy.

```
## Kill Proposal: [Feature Name]

**Recommendation:** [Freeze / Hide / Fold into X / Hand off / Remove]

**What it is and why it was built:**
[One or two sentences. Include the original goal if you can find it.]

**Usage (last 90 days):**
- Accounts using it: [number, and % of active accounts]
- Frequency: [how often a typical user uses it, against the job's natural rhythm]
- Who they are: [plan, size, segment; note any strategic or large accounts by count]
- Excluded from the count: [internal, test, and automated usage]

**Keep cost (last two quarters):**
- Maintenance: [changes that touched it without improving it]
- Complexity: [designs or estimates that grew because of it]
- Support: [tickets, docs, recurring questions]
- Opportunity: [what it blocks or crowds out]

**What users would do instead:**
[The substitute, and how you know. Conversations held: n.]

**Options considered:**
[Each option from freeze to remove, one line on why chosen or rejected.]

**Removal cost and risk:**
[Engineering effort, accounts at risk, revenue attached, what cannot be undone.]

**Would we build it today?** [Yes / No, and why]

**Decision owner:** [Name]
**Consulted:** [Support, success, sales, any team that depends on it]
**If approved, next step and date:** [e.g., hide for new accounts by <date>]
```

### An Illustrative Case

*Illustrative.* A scheduling product has a "custom report builder" shipped three years ago. The proposal finds: 41 of 2,300 active accounts opened it in the last 90 days, and 9 saved a report. Of those 9, 7 built the same thing, a weekly no-show summary. The builder was touched by 14 changes in two quarters, none of which improved it, and it added a week to the estimate for a data model change. Five conversations with users show the no-show summary is the job. Nobody would miss the builder itself.

The recommendation is to fold, not remove: ship the no-show summary as a standard report, hide the builder for new accounts now, and remove it for everyone after the nine accounts have been moved. The proposal names the nine accounts, the engineer who owns the migration, and the date of each step.

The point of the example is the shape of the reasoning. Usage alone said "remove." Asking what users did with it found one job worth keeping.

---

## Common Mistakes

**Counting lifetime usage.** "Used by 4,000 accounts" means little if 3,900 of them tried it once, years ago. Count recent, distinct, real users.

**Deciding from the percentage alone.** A feature used by 2% of accounts may be used by your ten largest customers. Break usage down by who before you decide how much it matters.

**Reading low usage as low value.** A feature nobody can find will have low usage whatever it is worth. Check whether the people who found it kept using it before concluding it should go.

**Letting the build cost vote.** How long a feature took to build has no bearing on whether it should exist next year. If the argument for keeping it starts with what was spent, it is a sunk-cost argument.

**Freezing as a way to avoid the decision.** A frozen or hidden feature still has to work after every change. Without a review date and a next step, freezing only postpones the question.

**Proposing removal with no substitute.** "What will the people who use it do instead?" will be the first question you are asked. If you cannot answer it, the proposal is not ready.

---

## Practice

1. List every feature on a surface your team owns and pull 90-day usage for each: distinct accounts and frequency. Which three have the lowest usage? For each, write one sentence on whether you believe that is a value problem or a discoverability problem, and what evidence would tell you which.

2. Pick one feature you suspect should go and estimate its keep cost from the last two quarters: changes that touched it, incidents, tickets, and any estimate it inflated. Write the cost in product terms a PM could repeat. What surprised you once it was added up?

3. Write a kill proposal for that feature using the template. Before you share it, talk to three people who use the feature and ask what they would do without it. Did the conversations move your recommendation along the range from freeze to remove?

---

## Resources

- [Before you plan your product roadmap](https://www.intercom.com/blog/before-you-plan-your-product-roadmap/) — Des Traynor, Intercom. The feature audit: plot every feature by how many people use it and how often, then decide for each low-adoption feature whether to kill it, increase its adoption, increase how often it's used, or improve it. The quickest way to see your product's keep cost on one chart.
- [The One Cost Engineers and Product Managers Don't Consider](https://review.firstround.com/the-one-cost-engineers-and-product-managers-dont-consider/) — Kris Gale, First Round Review. The case that every feature carries a complexity cost paid long after it ships. Useful language for explaining the keep cost to people who only see the build cost.
- [Product strategy means saying no](https://www.intercom.com/blog/product-strategy-means-saying-no/) — Des Traynor, Intercom. A list of the arguments that let features into a product. Read it backward: the same arguments are the ones that keep features alive past their usefulness.
- [Sunk cost](https://en.wikipedia.org/wiki/Sunk_cost) — Wikipedia. A plain reference for the fallacy, with the research behind it. Worth having to hand when the argument for keeping a feature is what it cost to build.

---

## What's Next

A decision to end a feature takes something from the people who rely on it. How much notice they get, what path they are offered, and how they hear about it decide whether the removal costs you their trust. The next module covers that: [Deprecating Without Breaking Trust](02-deprecating-without-breaking-trust.md).
