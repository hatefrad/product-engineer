# Rollout Is Not Launch

> A rollout is finished when the code is on for everyone. A launch is finished when the people it was built for know it exists, have used it, and can get help when it goes wrong.

Engineers tend to treat the last rollout stage as the finish line. The flag reaches 100%, the error rate holds, the ticket closes. From the inside this feels complete, because everything the engineer controls is done.

From the user's side, nothing has happened yet. They open the product and it looks the way it did yesterday, apart from one new item in a menu they rarely open. Whether the change ever matters to them depends on work that sits outside the deploy pipeline. This module covers what that work has to accomplish, how much of it a given change deserves, and which parts need you.

---

## Why This Matters

Product engineering measures itself by outcomes, and an outcome needs adoption. A metric moves only when people use the thing. A feature at 100% rollout that nobody has discovered is an output with good uptime.

The more expensive problem is what an unlaunched feature does to your judgment. Six weeks after shipping, the team looks at flat usage and concludes that users didn't want it. That conclusion is only sound if users had a fair chance to want it: they knew it existed, could find it, and could get through first use. When those conditions weren't met, you have tested your distribution and learned nothing about demand. Teams kill good ideas this way, and worse, they record the lesson as "we tried that, it didn't work."

You are also the person the rest of the launch depends on. The announcement, the help article, and the support reply all need facts that live in your head and your pull requests: exactly what changed, who has it, what it doesn't do, how it fails. If you treat launch as someone else's job, those facts arrive late or wrong, and users find the gaps.

---

## Core Concepts

### 1. Deploy, Release, Launch

These are three separate events, and most confusion about "is it shipped?" comes from collapsing them.

| Event | What changes | Who notices | Done when |
|-------|--------------|-------------|-----------|
| **Deploy** | The code is in production | Nobody outside engineering | The build is live and healthy |
| **Release** (rollout) | The behavior is exposed to users, usually in stages | Users who happen to run into it | It's on for the whole intended audience and no stop condition has fired |
| **Launch** | Users are told, and the people around the product are ready | The intended users, support, sales | The conditions in concept 2 are true |

Feature flags are what separate the first two, and [How to Ship Iteratively](../execution/02-iterative-shipping.md) covers them. The rollout plan and its stop condition are covered in [Foundations Unit 5](../../foundations/05-ship-and-observe.md). This module is about the third row, which neither of those finishes for you.

Keeping the three apart gives you room to work. You can deploy weeks before anyone sees the change, release to a small group while the help article is still a draft, and hold the announcement until you trust what you built.

### 2. What a Launch Has to Make True

A launch is a set of conditions, and it can be checked like one. Four have to hold:

- **Aware.** The intended users know the change exists. Ask: if I stopped ten of them today, how many could tell me about it?
- **Able.** They can reach it and get through first use without help. Ask: where is the entry point, and is it somewhere they already look?
- **Supported.** When it fails or confuses them, someone can help. Ask: could a support agent answer the three most likely questions right now?
- **Measurable.** The team can tell whether it's being used and whether it's working. Ask: can I see exposure, first use, and repeat use on a dashboard today?

If any of the four is false when the rollout reaches 100%, the launch isn't done, whatever the flag says. The list also works in reverse as a planning tool: each condition names a piece of work with an owner and a date.

### 3. Sizing the Launch to the Change

Launches come in sizes, and choosing the size is a product decision. Three sizes cover most cases:

| Size | When it fits | What it includes |
|------|--------------|------------------|
| **Silent** | Fixes, performance work, changes users benefit from without doing anything | A changelog entry; support is told |
| **Announced** | A new capability for existing users, or any change to how an existing task is done | Changelog, in-product notice at the point of use, help article, support and customer success briefed |
| **Campaign** | A capability that gives a new customer a reason to buy, or changes what the product is | Everything above, plus external announcement, sales material, a set date, and coordination across teams |

Four questions settle the size:

1. Does the user have to do anything to benefit? If not, lean silent.
2. Does it change something they already do? If so, it's at least announced, and [Migrating Existing Users](02-migrating-existing-users.md) applies.
3. Is it mainly valuable to existing users, or would it bring in new ones?
4. Is it new to the market, or does it fill a gap where competitors already have an answer?

Intercom published a version of this tiering that uses the last two questions as its axes and maps each tier to a fixed set of announcement tactics (see Resources). The exact scheme matters less than having one, because the failure runs in both directions. Launch everything at full volume and users stop reading your announcements. Launch everything silently and adoption depends on luck.

### 4. Who Owns Which Part

On a larger team the launch is spread across several roles. On a small one it falls to whoever built the feature. In both cases the engineer supplies something specific to each part.

| Part | Usual owner | What the engineer supplies |
|------|-------------|----------------------------|
| Announcement | PM or product marketing | An accurate description of what changed, who has it, and when |
| Positioning | PM or product marketing | What it does not do, so the claim stays true |
| Docs and help | Technical writer, PM, or the engineer | Behavior, prerequisites, limits, error messages and what they mean |
| Support readiness | Support lead | Known issues, how to diagnose them, what to escalate |
| Sales and success | Their leads | Plan availability, real dates, the accounts affected |
| Measurement | The engineer | Adoption events and a dashboard, in place before the announcement |

Read the right-hand column as your launch task list. None of it is marketing work. It is the information only the builder has, delivered early enough for other people to use it.

If your team has none of these roles, the parts don't go away. An announcement still has to be written and someone still answers the confused email. Decide who, even if the answer is you for all six.

### 5. The Announcement Follows the Rollout

The default sequence is: deploy dark, release in stages, reach 100%, then announce. Announcing last means everyone who reads the announcement has the feature, and it means you have real usage behind you before you make a public claim.

Two situations change the order.

**The change alters existing behavior.** People need notice before their workflow changes, so communication starts ahead of the release. Module 02 covers this.

**The date is fixed from outside.** A conference, a contract, or a coordinated campaign sets the announcement date. Work backward from it: the rollout has to finish with margin, and you decide in advance what gets announced if a stop condition fires the week before. "Available to everyone today" and "rolling out over the next two weeks" are both honest announcements. Choose which one you can keep, before the date arrives.

### 6. Adoption Is the Launch Metric

The rollout has guardrails: errors, latency, the stop condition. The launch needs its own measure, and it's a short funnel:

1. **Exposure:** of the intended users, how many saw the entry point?
2. **First use:** of those, how many tried it?
3. **Repeat use:** of those, how many came back to it?

Each drop points to a different problem with a different owner. Low exposure is a launch problem: people don't know, or the entry point is somewhere they don't look. Low first use is a design or messaging problem: they saw it and didn't see why it was for them. Low repeat use is a value problem: they tried it and it didn't help enough.

Without the funnel, all three look like one flat usage line, and the team argues about whether users "want" the feature. Instrument all three steps before you announce. [How to Define Success Before You Build](../metrics/01-defining-success.md) covers defining the metric itself; this funnel is how you tell whether the launch gave that metric a fair test.

---

## In Practice

### The Launch Brief

Write this when the rollout plan is written, not when the rollout ends. It fits on one page and takes about twenty minutes. Most of that time goes to the lines you can't fill in yet, which is the point.

```
## Launch Brief: [Feature]

**What changes for the user:**
[One sentence, in their words. Not the implementation.]

**Who gets it:** [segments / plans / platforms]
**Rollout:** [stages and dates] → 100% on [date]
**Announce on:** [date, after 100%, or state why earlier]

**Launch size:** [silent / announced / campaign]
**Why this size:** [the four sizing questions, answered]

**Before we announce, these are true:**
- [ ] On for 100% of the intended audience, no open stop condition
- [ ] Entry point is visible where the user already works: [where]
- [ ] Help article is live: [link]
- [ ] Support has known issues and an escalation path: [link]
- [ ] Exposure, first-use, and repeat-use events are firing: [dashboard]

**Who owns what:**
Announcement: [name]   Docs: [name]   Support briefing: [name]
Sales / success briefing: [name]   Measurement: [name]

**What it doesn't do yet:**
- [Limit a user or a salesperson might otherwise assume away]

**Adoption check:**
Exposure [target] / first use [target] / repeat use [target], read on [date]

**If the rollout pauses before the announce date:**
[What we say instead, and who decides]
```

### Running It

**Start the brief with the "doesn't do yet" list.** It's the section only you can write, and every other part of the launch is checked against it. A limit that isn't written down tends to turn into a promise someone makes on your behalf.

**Put the entry point where the task already happens.** A feature for exporting reports belongs on the report, not in a "What's new" panel. Most awareness comes from running into the feature at the moment it's useful.

**Set the adoption check date now.** Two weeks after the announcement is a reasonable default. Without a date in the calendar, the funnel gets looked at when someone remembers, which is usually after the team has formed an opinion from anecdotes.

---

## Common Mistakes

**Treating 100% as done.** The flag is fully on, the ticket is closed, and nobody has been told. The rollout succeeded and the launch never started.

**Announcing before the rollout finishes.** Users read about a feature they don't have yet, go looking, and file a ticket. If you must announce early, say plainly that it's rolling out and by when.

**Launching everything at the same volume.** Every change gets an email, so no email gets read. Or every change is silent, so adoption depends on users stumbling into things. Size each one.

**Leaving the limits out of the handoff.** The engineer describes what the feature does and stays quiet about what it doesn't. Marketing and sales fill the gap with the reasonable assumption, and the first customer to rely on it finds the edge.

**Reading low usage as low demand.** Usage is flat, so the team concludes users don't want the feature, without checking how many ever saw it. Look at exposure before deciding anything about value.

---

## Practice

1. Take the last feature you shipped and check the four conditions as of today: aware, able, supported, measurable. For each, write the evidence you have, not your impression. Which condition has the weakest evidence, and what would it take to close it this week?

2. List the last five changes your team released. Assign each a size: silent, announced, or campaign. Then note how each was actually launched. Where the two differ, was it over-launched or under-launched, and what did that cost?

3. For a feature currently in development, write the "What it doesn't do yet" section of the launch brief. Give it to whoever will write the announcement or answer the first support question. Which of the limits surprised them?

---

## Resources

- [Prioritizing product announcements in a SaaS world](https://www.intercom.com/blog/prioritizing-product-announcements-saas-world/) — Matt Hodges, Intercom. A published tiering scheme (P1, P2, P3) that sizes each announcement by who it's valuable to and how new it is, then maps each tier to a fixed set of tactics. A good starting point for your own sizes.
- [A Quickstart Guide to Positioning](https://www.aprildunford.com/post/a-quickstart-guide-to-positioning) — April Dunford. How to say what a product or feature is, who it's for, and what it replaces. Useful background for reading (and correcting) the announcement someone else writes about your work.
- [Dark Launching](https://martinfowler.com/bliki/DarkLaunching.html) — Martin Fowler. A short definition of running new behavior in production before users can see it. The clearest statement of why deploying a change and exposing it to users are separate steps.

---

## What's Next

Sizing a launch is simplest when the feature is purely additive. Most changes aren't: they alter something people already use, and those people have habits, integrations, and expectations built on the old behavior. The next module covers how to move them without breaking their work or their trust: [Migrating Existing Users](02-migrating-existing-users.md).
