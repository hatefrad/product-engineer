# How to Read Retention and Decide What to Fix

> Active-user counts tell you how many people are here. Retention tells you whether the people who came are the ones still here, which is the only version of the question that says anything about the product.

A product's total active users can rise for a year while almost nobody who signs up stays. New arrivals replace the people leaving, and the top-line chart looks healthy until acquisition slows. Retention analysis removes that disguise. It follows each group of new users forward in time and asks what share of them are still doing the thing the product is for.

This module covers how to build and read that picture: cohort curves and what their shapes mean, why the right time window depends on the product, the difference between users who decide to leave and users who are dropped by a payment or access failure, users who come back, and how to choose which loss to work on first.

---

## Why This Matters

Retention is the closest thing a product has to a direct measurement of value. A user who returns at the product's natural rhythm, without being pushed, is telling you the product solved something for them. A user who doesn't is telling you the opposite, whatever they said in a survey.

It also sets the ceiling on everything else. Acquisition into a product that doesn't hold users is a cost with no accumulation. Monetization depends on users staying long enough to pay and renew. For an engineer, this means retention is the number that tells you whether the feature you shipped mattered. Launch-week usage says people noticed it. The cohort curve a month later says whether they kept it.

Reading retention is a skill because the data is easy to misread in ways that feel rigorous. A blended curve hides that recent cohorts are getting worse. A weekly window makes a monthly product look like it is failing. A churn number that mixes cancellations with failed card payments sends the team to redesign a feature when the problem is in the billing retry logic. The concepts below are mostly about avoiding those readings.

---

## Core Concepts

### 1. Cohorts, Not Averages

A cohort is a group of users who started in the same period, usually the same week or month. A cohort table follows each group forward and records what share was active in each later period.

The numbers below are *illustrative*:

| Signup month | Month 0 | Month 1 | Month 2 | Month 3 |
|--------------|---------|---------|---------|---------|
| January | 100% | 42% | 33% | 30% |
| February | 100% | 40% | 31% | 29% |
| March | 100% | 31% | 22% | — |
| April | 100% | 29% | — | — |

Read across a row to see how one group decays. Read down a column to compare groups at the same age. In this table the columns carry the finding: something changed between February and March that made month-one retention about ten points worse, and it has not recovered. A single blended retention number for the quarter would have averaged that away.

Two definitions have to be fixed before the table means anything. "Active" must be the core action that represents value, not a login or a page view; [How to Define Success Before You Build](../metrics/01-defining-success.md) covers why undefined "active users" misleads. And the cohort must be defined by a consistent starting event, normally signup or first activation. Changing either definition mid-analysis produces a change in the curve that has nothing to do with users.

### 2. What the Shape of the Curve Tells You

Plot a cohort's retained share against its age and the shape carries most of the information.

- **A curve that keeps falling toward zero.** No group of users has found lasting value. Every user eventually leaves, and growth depends entirely on replacing them. This is a product problem before it is a growth problem, and optimizing onboarding or acquisition will not fix it.
- **A curve that flattens.** After an early drop, the line levels off. The plateau is the set of users for whom the product works. The two things worth knowing are how high the plateau sits and how long it takes to reach it.
- **A curve that turns back up.** Some users who went quiet returned. This happens when the product gets more useful with time or with more of a team on it, or when lapsed users are brought back (see concept 5).

The early drop and the plateau are different problems. A steep fall in the first period followed by a healthy plateau says the product holds the people who get to value and loses many before they do, which points at [activation](01-activation.md). A gentle early drop and a line that never stops sinking says users reach value and it does not last, which points at the product itself.

Compare shapes across cohorts as well. If newer cohorts flatten higher than older ones, product changes may be working. If they flatten lower, the product may have got worse for new users. In both directions a change in who is signing up produces the same shift, so split by acquisition source before crediting or blaming the product.

### 3. Natural Usage Frequency

Every product has a rhythm set by the problem it solves. A team chat tool is used daily. An expense tool is used when there are expenses, perhaps monthly. A tax product is used once a year. Retention has to be measured at that rhythm.

Measure a monthly product with a weekly window and most healthy users look churned most of the time. Measure a daily product with a monthly window and a user who showed up once in thirty days counts as retained. Both readings are wrong, and both lead to bad decisions: panic in the first case, complacency in the second.

To find the rhythm, look at how often your clearly healthy users perform the core action, and set the retention window at about that interval. Then hold it fixed.

The same idea limits what you should try to change. Pushing users to come more often than the underlying problem occurs produces visits without value. A weekly reporting tool that sends daily notifications may raise daily active users for a while. It will also raise unsubscribes, and the weekly retention that matters will not move.

### 4. Voluntary and Involuntary Churn

Users leave in two ways that share a line on the dashboard and have nothing else in common.

**Voluntary churn** is a decision. The user cancelled, downgraded, or stopped showing up because the product was not worth it to them, they finished the job they had, or they moved to something else. The fix is in the product's value and requires understanding why.

**Involuntary churn** is a failure. The user did not decide to leave. A card expired or was declined and the subscription lapsed. The account owner left the company and nobody could log in. A single sign-on change locked a team out. These users often wanted to stay. Billing teams usually reserve the term for failed payments; it is used more broadly here, for any exit the user did not choose.

Separating the two is the first step in any churn analysis, and for paid products the involuntary share is worth measuring before you assume it is small. It is also the more tractable part. The fixes are engineering and operations: retrying failed payments on a sensible schedule, notifying before a card expires, a grace period before access is cut, a clear path to update payment details, a way to transfer account ownership. Billing providers supply much of this; [Engineering the Monetization Layer](../pricing-and-monetization/03-engineering-the-monetization-layer.md) covers where to draw the line between what you configure and what you build. Before redesigning anything to reduce churn, check how much of it nobody chose.

### 5. Resurrection

A user who goes quiet is not always gone. Some return, and at any moment your active users are a mix of people who are new, people who have been continuously active, and people who came back after a gap. Tracking the third group separately is useful for two reasons.

First, it changes what you conclude from a curve. A product with a modest plateau and a steady flow of returning users is healthier than the plateau alone suggests. Second, it tells you what brings people back, which is often cheaper to act on than winning a new user.

Returns that last are usually triggered by something real: a teammate did something that involves the user, new data arrived, the season for the task came around again, or the product now does a thing it did not do when they left. Returns triggered by a generic "we miss you" message tend to be a single visit. Engineering affects this in a specific way: a returning user should find their account, data, and settings as they left them. A product that deletes or archives aggressively makes every return a second onboarding.

### 6. Choosing Which Leak to Fix First

A retention analysis usually surfaces several losses at once. Three questions put them in order.

**Where in the lifecycle is the loss?** Earlier losses are usually the ones to fix first, because every later stage only sees the users who survive the earlier ones. Improving month-six retention for a product that loses most users in week one helps a small group.

**How large is it, in users and in value?** A cliff that removes a third of a cohort in one period outranks a slow leak. But weigh who is leaving: losing many free accounts that were never going to pay may matter less than losing a few accounts with large teams.

**Is the cause known and fixable?** A sharp drop at a specific moment, such as trial end, the first invoice, or a particular product event, usually has a findable cause. A slow, even decay across all segments usually does not, and needs research before it needs engineering.

Before settling on a cause, split the cohort by plan, acquisition source, team size, and platform. A loss that looks general is often concentrated in one segment, and the fix for "users on the mobile app who signed up from a paid campaign" is different from the fix for "everyone." And when the split shows a feature that almost nobody returns to, that is retention evidence too: it belongs in the conversation covered in [Ending Things](../ending-things/).

---

## In Practice

### The Retention Read

Run this once per quarter for the product, and once for any significant feature about a month after it ships. It is a one-page document, and the discipline is in filling every field.

```
## Retention Read: [Product or Feature] — [Date]

**Retained means:**
[The core action that counts, and the window. e.g., "Sent or approved at
least one invoice in the calendar month."]

**Why this window:**
[The natural usage frequency, and how you know.]

**Cohort table:** [link, or paste the last 6 cohorts]

**Curve shape:**
[Falls to zero / flattens at ___ after ___ periods / turns back up.]

**Cohort-over-cohort:**
[Are newer cohorts flattening higher, lower, or the same? Since when?]

**Churn split:**
- Voluntary: ___   (top stated or observed reasons)
- Involuntary: ___ (payment failure, access loss, other)

**Returning users:**
[Share of this period's active users who were inactive last period.
What brought them back, if known.]

**Losses, in order:**
| Loss | Lifecycle stage | Size | Segment where it concentrates | Cause known? |
|------|-----------------|------|-------------------------------|--------------|
|      |                 |      |                               |              |

**The one we fix first, and why:**

**What we don't know yet, and how we'll find out:**
```

### Building the Cohort Table

**Use the event data you already have.** You need a user identifier, a start timestamp, and timestamps for the core action. A query that buckets users by start period and counts distinct users active in each later period is enough. Most analytics tools produce this table directly, but writing the query once teaches you what the tool assumes.

**Check the definitions against individual users.** Pick five users the table counts as retained and five it counts as churned. Look at what each actually did. If a "retained" user only opened a notification, or a "churned" user is a healthy customer on an annual rhythm, fix the definition before reading the curve.

**Keep incomplete periods out.** The most recent cohort has not had time to be measured at later ages, and the current period is not over. Showing partial periods makes every recent cohort look like it is collapsing.

**Annotate product and marketing changes on the table.** A pricing change, a new acquisition channel, an onboarding redesign: mark the cohort where each began. Most cohort-over-cohort shifts line up with one of them.

---

## Common Mistakes

**Reading one blended curve.** An all-time retention curve averages every cohort together and hides whether things are getting better or worse. Always look at cohorts side by side.

**Counting presence as retention.** A login, an app open, or an email click is not the product delivering value. Define retained by the core action, or the number will hold up while users quietly stop getting anything.

**Measuring at the wrong rhythm.** A window shorter than the product's natural frequency manufactures churn. A window longer than it hides real churn. Set the window from how healthy users behave.

**Treating all churn as dissatisfaction.** Without the voluntary and involuntary split, a spike in failed renewals reads as a product problem and gets a product response. Check the billing and access failures first.

**Raising return visits with notifications.** More reminders can lift short-term activity while the underlying retention stays flat and unsubscribe rates climb. If the metric moved and the core action did not, nothing was retained.

---

## Practice

1. Build a cohort table for your product for the last six monthly cohorts, using the core action as the definition of active. Describe the shape in one sentence. Then compare the newest complete cohort with the oldest at the same age: better, worse, or unchanged? What changed in the product or in acquisition between them?

2. Take last month's churned paying accounts, or lapsed accounts if the product is free. Sort each into voluntary or involuntary by looking at what actually happened: a cancellation, a failed payment, a lost owner, a trial end. What share did nobody choose? What is the cheapest change that would have kept some of them?

3. Write down your product's natural usage frequency and the evidence for it. Then check whether your team's dashboards and notification schedules match that rhythm. Where they don't, which one is wrong?

---

## Resources

- [Retention](https://articles.sequoiacap.com/retention) — Sequoia Capital, from the Data-Informed Product Building series. A clear walk through cohort tables and retention curves, including what flattening and upward-turning curves indicate.
- [Mastering Retention](https://amplitude.com/books/mastering-retention) — Amplitude. Free playbook. Covers choosing the critical event and the product usage interval, and analyzing new, current, and resurrected users as separate groups.
- [What Is Good Retention](https://www.lennysnewsletter.com/p/what-is-good-retention-issue-29) — Lenny Rachitsky. Collected benchmarks by product category. Use it to calibrate what a plateau in your category tends to look like, not as a target.
- [Revenue Recovery](https://docs.stripe.com/billing/revenue-recovery) — Stripe documentation. Named here as one example of what a billing provider offers for failed payments: retry schedules, customer emails, and recovery reporting. Read it to see what involuntary churn handling consists of before deciding what to build.

---

## What's Next

Activation and retention describe what happens to users once they arrive. The remaining question is where the next users come from, and whether the product's own use can produce them. The next module covers how growth compounds and the engineering work that drives it: [Growth Loops and Where Engineers Move Them](03-growth-loops.md).
