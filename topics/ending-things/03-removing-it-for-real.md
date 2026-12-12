# Removing It for Real

> A deprecation that ends at "nobody should be using this anymore" leaves almost all of the cost in place. The feature is gone when its code, its data, its jobs, and its dashboards are gone too.

By the time a deprecation reaches its date, the team has usually spent its energy. The announcement went out, the users moved, the hard conversations are over. What is left looks like cleanup, and cleanup loses to the next feature on the roadmap.

This module is about finishing. It covers shutting a feature down in stages, what to do with the data inside it, how to delete everything that supported it, what to watch afterward, and the short retrospective that turns one removal into better decisions about what to build.

---

## Why This Matters

The benefit of ending a feature is collected only at the end. Maintenance cost falls when the code is deleted. Complexity falls when the feature leaves the test matrix and the data model. Until then, the team has paid the full price of the removal, including the disruption to users, and received very little of the return.

A half-removed feature can be worse than one that was never touched. It is hidden but still running. Its flag is off, but the code behind the flag still has to compile, pass tests, and survive refactors. Its data is still stored, still backed up, and still within scope of any obligation that applies to user data. And nobody remembers the details any longer, so the eventual cleanup is harder than it would have been in the week after shutoff.

Finishing is also product work. Users' data is in the feature. What they do after it disappears tells you whether the decision was right. A product engineer who drove the decision and the deprecation owns this part too, and owns writing down what was learned.

---

## Core Concepts

### 1. Shut Down in Stages

Turning a feature off in a single step gives you one chance to find out what you missed. Stages give you several, and every stage before the last can be reversed.

| Stage | What changes | What it tells you |
|-------|--------------|-------------------|
| **Stop new use** | Entry points removed; no new accounts or new records | Whether anyone was still starting to depend on it |
| **Read-only** | Existing data can be viewed and exported, not changed | Who still relies on writing to it, and which automated processes do |
| **Off** | The feature returns a clear message pointing to the replacement | What still calls it: other features, internal tools, customer scripts |
| **Deleted** | Code, data, and supporting machinery removed | Nothing more. This is the stage that cannot be undone |

Three practices make the stages work. First, stay at each one long enough to cover a full usage cycle. A monthly billing job or a quarter-end report will not show up in a two-week window. Second, give each stage an exit condition written in advance, such as "no writes for 30 days" or "no tickets mentioning it for two weeks." Third, make the off state informative. A removed page should say what happened and where to go. A removed API endpoint should return a specific, documented error such as HTTP 410 Gone, not a generic failure that looks like an outage.

### 2. Data: Export, Retention, Deletion

A feature usually holds data that users created. That data needs three decisions, and they should be made before shutdown begins.

**Export.** Give users a way to take their data out in a format they can use elsewhere, and make it available before the read-only stage ends. An export that produces a file nobody can open does not count.

**Retention.** Decide how long the data is kept after the feature is off, and whether a user can still request it in that period. Tell users the date. People discover they needed something weeks after it stopped being visible.

**Deletion.** Set the date the data is actually removed, including from derived tables, analytics stores, and anywhere else copies live. Schedule deletion as its own step, separate from and later than the shutoff. It is the single irreversible action in the whole process, and it should not share a deploy with anything else.

Do not guess at the obligations. Contracts, privacy law, and your own published terms may set how long data must be kept or how quickly it must be deleted, and backups have their own rules. Ask whoever handles legal and privacy questions, early, with a specific list of what the feature stores. The GOV.UK guidance in Resources covers the user side of retiring a service, including telling users what will happen to their data.

### 3. Delete the Machinery

A feature is more than its code paths. Its supporting machinery is spread across systems that different people own, and each leftover piece keeps some of the cost alive.

- **Code and interface.** Routes, components, handlers, and the branches in shared code that exist only for this feature.
- **Feature flags.** A flag left in the "off" position is dead code with a switch attached. Pete Hodgson's article on feature toggles (see Resources) describes their carrying cost and argues for removing them deliberately.
- **Background work.** Scheduled jobs, queues, workers, webhooks, and retries. These fail quietly and are easy to forget.
- **Data structures.** Tables, columns, indexes, caches, and search indexes, after the deletion date.
- **Access and packaging.** Permissions, roles, plan entitlements, and billing line items that refer to the feature.
- **External surface.** API routes, SDK methods, and third-party connections, including vendor contracts, keys, and callbacks that existed only to support it.
- **Words.** Help pages, in-product tips, onboarding emails, the pricing page, the comparison table, sales decks, and screenshots.
- **Observation.** Dashboards, alerts, analytics events, and tests. An alert for a feature that no longer exists will eventually page someone.

Remove these in dependency order and in small changes, so that anything that breaks can be traced to one deletion. Expect surprises. Hyrum's Law (see Resources) says that with enough users, every observable behavior of a system will be depended on by somebody. In practice that means another feature reading the old tables, an internal tool built on the old endpoint, or a customer script that parsed the old page. The staged shutdown exists to find these before the deletion does.

### 4. Watch What Happens Next

After shutoff, watch two things for a period you set in advance.

**What breaks.** Error rates in adjacent features, requests still arriving at removed routes, failures in internal tools, and support tickets that mention the feature by name or describe its job. A steady trickle of requests to a removed endpoint is a user or an integration you did not reach.

**What users do.** Did the accounts that used the feature move to the substitute you expected? Did their overall activity or retention change compared with similar accounts that never used it? Did any cancellation or downgrade cite the removal? These answer the question the kill proposal could only predict: what would they do instead?

Write the watch plan before the feature goes off: the signals, the window, who looks, and the result that would make you reverse course while reversal is still possible. Then compare what happened with what the proposal predicted. The logic is the same as any post-launch review, and [How to Act on Data](../metrics/03-acting-on-data.md) covers how to run one without reading too much into noise. A removal has one extra trap, which is that silence is ambiguous. No complaints can mean nobody cared, or it can mean the people affected left without telling you. Check the retention of the affected accounts directly.

### 5. The Removal Retrospective

A removed feature is evidence about how your team decides what to build. Collecting it takes thirty minutes and one page.

Ask five questions:

1. **Why was it built?** What problem, for whom, on what evidence at the time?
2. **What did we expect, and what happened?** Was there a success metric? Did anyone check it after launch?
3. **When could we have known?** What was the earliest signal that it was not working, and how long before the kill decision did that signal exist?
4. **What did ending it cost?** Engineering time, accounts affected, anything lost. How did that compare with the proposal's estimate?
5. **What will we do differently when adding things?** One or two concrete changes, not a list of values.

Keep it blameless. The purpose is to improve the process that let the feature in and kept it alive, not to identify who proposed it. The Google SRE chapter in Resources describes the practice for incidents, and the same rules apply here.

The answer to question three is usually the most useful one. Often the earliest signal was visible within a quarter of launch and nobody was assigned to look. The fix is cheap: give every new feature a success metric and a review date when it ships, so the question "is this earning its place?" gets asked on a schedule. Record the retrospective where the next person will find it. The [decision log template](../../templates/decision-log.md) is a reasonable home.

---

## In Practice

### The Removal Checklist

Fill this in before the first shutdown stage, and keep it updated until the last box is ticked. A removal with an open checklist is still in progress.

```
## Removal Checklist: [Feature Name]

**Owner through to deletion:** [Name]

### Stages
| Stage         | Date | Exit condition                                                       | Reached |
|---------------|------|----------------------------------------------------------------------|---------|
| Stop new use  |      | [e.g., no create attempts for 14 days; each remaining caller named]  | [ ]     |
| Read-only     |      | [e.g., no rejected writes for 30 days, by caller]                    | [ ]     |
| Off           |      | [e.g., no requests for 14 days]                                      | [ ]     |
| Deleted       |      | [retention period complete]                                          | [ ]     |

Count attempts, not successes. Once a stage blocks an action, successful
uses are zero by definition; a job that still tries and fails is a
dependency you haven't moved. Cover a full usage cycle (a month-end run,
a quarterly export) before calling a stage reached.

### Data
- [ ] Export available in a usable format, from [date] until [date]
- [ ] Retention period decided and communicated: [length]
- [ ] Obligations confirmed with legal/privacy: [who, when]
- [ ] Deletion date set, scheduled separately from shutoff: [date]
- [ ] Derived data covered: analytics tables, caches, search indexes

### Machinery
- [ ] Code paths and interface
- [ ] Feature flags
- [ ] Scheduled jobs, queues, workers, webhooks
- [ ] Tables, columns, indexes (after the deletion date)
- [ ] Permissions, roles, plan entitlements, billing items
- [ ] API routes, SDK methods, vendor contracts and keys
- [ ] Help pages, in-product tips, emails, pricing and sales material
- [ ] Dashboards, alerts, analytics events, tests

### Watch (from the off date)
- Window: [length, covering at least one full usage cycle]
- What breaks: [errors, requests to removed routes, tickets] reviewed by [name]
- What users do: [move to substitute, retention of affected accounts] reviewed by [name]
- Reverse if: [specific result], possible until [deletion date]

### Close
- [ ] Results compared with the kill proposal's predictions
- [ ] Retrospective written and filed: [link]
```

### When the Watch Says You Were Wrong

Sometimes the watch shows a real problem: an affected segment's retention drops, or a job you thought was covered by the substitute turns out not to be. If the data has not been deleted, you still have choices. You can restore the feature for the affected accounts, build the missing piece into the replacement, or accept the loss with the numbers in front of you. Decide which, write down why, and add what you missed to the retrospective. Reversing a removal on evidence is a decision like any other. The staged plan was designed to leave you room to make it.

---

## Common Mistakes

**Stopping at "off."** A feature that is disabled but not deleted keeps its maintenance cost, its complexity, and its stored data. The decision to end it has not paid back anything yet.

**Deleting data on the day of shutoff.** Shutoff is reversible and deletion is not. Putting them together removes your only chance to recover from a mistake, and users' only chance to retrieve what they forgot.

**Leaving the flag.** "It's off behind a flag" means the code is still there and can still be turned on, deliberately or by accident. Remove the flag and what it guards.

**Removing the feature but not its mentions.** A help page, a pricing row, or a sales slide that still describes the feature creates support tickets and broken promises long after the code is gone.

**Reading silence as success.** No complaints is not the same as no harm. Check what the affected accounts did afterward before declaring the removal clean.

**Skipping the retrospective.** Without it, the team learns only that removing things is tiring. With it, the team learns which of its habits produced a feature that had to be removed.

---

## Practice

1. Search your codebase and configuration for a feature that was turned off but never deleted: a flag that has been off for months, a job that no longer does anything useful, a table nothing writes to. List everything still in place for it using the machinery checklist. What would it take to finish, and why did it stop where it did?

2. For a feature you plan to remove, write the staged shutdown: the four stages, a date and an exit condition for each, and the result during the watch window that would make you reverse. Which stage are you least sure how to verify?

3. Run the five-question retrospective on a feature your team has already removed, or one that everyone agrees should be. Spend the most time on question three: what was the earliest signal, and when did it appear? Then write the one change to how you ship features that would have surfaced it sooner.

---

## Resources

- [Hyrum's Law](https://www.hyrumslaw.com/) — Hyrum Wright. "With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody." The reason staged shutdowns find things the plan did not.
- [Feature Toggles (aka Feature Flags)](https://martinfowler.com/articles/feature-toggles.html) — Pete Hodgson, martinfowler.com. Read the closing section on managing the carrying cost of toggles: flags are inventory, and removing them has to be planned work.
- [Retiring your service](https://www.gov.uk/service-manual/agile-delivery/retiring-your-service) — GOV.UK Service Manual. A plain checklist for shutting down a service people depend on: how their need will be met afterward, how to tell them, and what to do once it is retired. Written for government services and directly usable elsewhere.
- [Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/) — Google SRE Book. The case for blameless written reviews. The same practice, applied to a feature that did not work out, is the removal retrospective.

---

## What's Next

The retrospective usually ends in the same place: the feature would have been easier to end, and ended sooner, if it had shipped with a clear definition of success and a date to check it. That is where the loop closes. Go back to [How to Define Success Before You Build](../metrics/01-defining-success.md) and apply it to the next thing you add, so that keeping it or ending it is a decision the evidence makes easy.
