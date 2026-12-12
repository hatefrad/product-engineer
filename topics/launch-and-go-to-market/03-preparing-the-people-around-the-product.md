# Preparing the People Around the Product

> On launch day the feature is the same for every user. What differs is whether the people they turn to already know what you shipped.

Users don't experience a feature on its own. They experience it together with the help article they search for, the support agent who answers their question, the salesperson who told them what it would do, and the account manager who said when it was coming. When any of those is wrong or missing, the user doesn't separate the feature from its surroundings. To them, the feature is broken.

This module covers how to get those people ready: what docs, support, sales, and customer success each need and when, the readiness checklist that confirms it happened, the first-week watch that catches what you missed, and the handover that ends the launch.

---

## Why This Matters

The knowledge these teams need exists in one place before launch: with the people who built the feature. You know which inputs it rejects, which plan it's limited to, what the error message means, and which edge case you deferred. Nobody else can find that out except by asking you or by watching a customer hit it.

If you don't hand that knowledge over ahead of time, you still hand it over. It just happens one escalation at a time, in the first week, while you're also watching the rollout. A support agent who can't answer forwards the ticket to engineering. A salesperson who guessed wrong creates a commitment you now have to honor or walk back. The work isn't avoided. It moves to the worst possible moment and arrives with an unhappy customer attached.

There's a product reason too. Support tickets and sales conversations in the first week are the densest feedback you'll get on the feature. Teams that were prepared send you organized signal: this confused people, this is missing, this broke. Teams that weren't send you noise, because every contact is some version of "what is this?"

---

## Core Concepts

### 1. What Each Group Needs, and When

Each group needs different things at different times. The common mistake is to send one announcement to everyone on launch day and call it enablement.

| Group | What they need | Needed by |
|-------|----------------|-----------|
| **Docs** | Behavior, prerequisites, limits, error messages and their meaning, screenshots of the final UI | Before the first external user sees the feature |
| **Support** | What changed, how to tell whether an account has it, known issues, diagnostic steps, what to escalate and to whom | Before the first rollout stage that reaches customers |
| **Sales** | What it does and doesn't do, which plans include it, when it's really available, a demo environment with it enabled | Before the announcement |
| **Customer success** | Which of their accounts are affected, what to tell them, which need a proactive conversation | Before any change notice goes out |

Two details matter more than the rest.

**Support needs to be ready earlier than you'd expect.** The first 5% of a rollout includes real customers, and some of them will write in. If support hears about the feature at 100%, they've already spent days answering questions about something they'd never seen.

**Sales needs the limits more than the features.** A salesperson will find the benefits without help. What they can't know is where the feature stops. Every limit left unstated will eventually be promised to someone.

### 2. The Enablement Note

Four briefings for four teams is more than most engineers will do, so it doesn't happen. One page, written once by the person who built the feature, covers all of them. Each team takes the part it needs.

A useful enablement note has these sections:

- **What it is:** two sentences in the user's language.
- **Who has it:** plans, platforms, rollout stage, and how to check whether a specific account has it.
- **How to use it:** the main task, step by step, as a user would do it.
- **What it doesn't do:** limits, deferred cases, things users will reasonably assume it does.
- **Known issues:** each with a workaround, if one exists.
- **When something goes wrong:** the likely failures, how to recognize each, what to tell the user, and when to escalate.
- **Who to ask:** a named person and a channel, for the first two weeks.

The help article grows out of the "how to use it" and "what it doesn't do" sections. If you organize docs with a framework like Diátaxis (see Resources), a launch needs at least a how-to guide for the main task and a reference entry for the limits. The longer explanation can come later.

Write the note when the feature is code-complete, not the night before. Then give it to one support agent and ask them to find the question it doesn't answer. There's always one.

### 3. The Launch-Readiness Checklist

A checklist confirms that the preparation happened. It works only if it stays short and each item has an owner.

Google's SRE organization, which ran launch reviews across the company, wrote about what keeps such a checklist usable. Their guidelines include that every question's importance must be substantiated, ideally by a previous launch disaster (see Resources). That's the right test for your own list. Start with a few items and add one only after a launch has gone wrong in a way the item would have caught. A checklist that grows by imagination ends up being skimmed.

A reasonable starting set has six areas: the product itself, docs, support, sales and success, measurement, and the way back. The template in this module gives one or two items for each.

The checklist is a go or no-go gate for the announcement, and it's separate from the rollout's stop condition. A rollout can be healthy while the launch isn't ready. When that happens, hold the announcement and leave the rollout alone.

### 4. The First-Week Watch

The first week after a launch is when problems are cheapest to fix and most likely to be missed, because the team has mentally moved on. A watch is a small, explicit plan: who looks at what, how often, and what happens when a line is crossed.

| Signal | Who watches | How often | Trigger | Action |
|--------|-------------|-----------|---------|--------|
| Guardrail metrics and the stop condition | The engineer who shipped | Daily, plus alerts | Stop condition met | Roll back or pause, per the rollout plan |
| Errors specific to the feature | The engineer who shipped | Daily | A new error class, or a rising rate | Fix forward if contained and understood; otherwise disable |
| Support contacts tagged to the launch | Support lead and the engineer | Daily | The same question several times | Update the docs or the in-product copy that day |
| Adoption funnel | PM or the engineer | Days 2, 7, and 14 | Exposure well below the target | Fix the entry point or the announcement |
| Direct feedback channel | Whoever is named in the note | Continuously | A customer blocked with no workaround | Escalate to the engineer the same day |

The technical stop condition and its thresholds come from the rollout plan in [Foundations Unit 5](../../foundations/05-ship-and-observe.md). The watch adds the human signals around it.

The three responses are different, and it helps to decide in advance which applies. **Roll back** when harm is ongoing and a fix isn't hours away. **Fix forward** when the problem is contained and you understand it. **Communicate** when the feature works as designed and people are still confused, because the fix then is in the docs, the copy, or the announcement, not the code.

Name one person per day. "The team is watching" usually means nobody is.

### 5. Read the Tickets Yourself

For the first week, read every support contact tagged to the launch. Don't wait for a summary. Summaries tell you the count and the category. The ticket tells you the words the customer used, what they were trying to do, and what they expected to happen, which is the part that changes what you build next.

Then close the loop with support. When a ticket leads to a fix, a doc change, or a decision not to change something, tell the agent who raised it. It takes a minute, and it's the main reason support teams keep sending detailed reports instead of giving up.

This is user research that arrives without scheduling. [User Research](../user-research/) covers how to turn it into product decisions, and [Working with Sales, Support & Success](../working-with-customer-teams/) covers the standing version of this relationship.

### 6. The Post-Launch Handover

A launch needs an end. Without one, its temporary arrangements become permanent: the flag stays in the code, the builder stays the escalation path for every question, and the known-issues list lives in a document nobody maintains.

The launch is over when the feature is ordinary, meaning it's supported, documented, and owned the same way as everything else. The handover is the short list of things that get you there:

- The flag and the old code path are removed, on the date set when the flag was added (see [How to Ship Iteratively](../execution/02-iterative-shipping.md)).
- The docs reflect what the first weeks taught you, including the questions support kept getting.
- Known issues are in the backlog with owners, not in the enablement note.
- Support no longer needs a special escalation path for this feature.
- The dashboard has an owner and a place on the team's regular review.
- The post-launch review is scheduled. [How to Act on Data](../metrics/03-acting-on-data.md) covers running it.

Write a three-line handover message when these are done: what shipped, what was learned, where things live now. It tells everyone, including you, that the launch is finished.

---

## In Practice

### Launch Readiness and First-Week Watch

One page, filled in before the announcement and kept open for the week after it. Trim the checklist to the items your own past launches justify.

```
## Launch Readiness: [Feature]

**Announce date:** [date]   **Go / no-go decided by:** [name] on [date]

### Readiness (every item has an owner and a link)
Product
- [ ] On for the full intended audience, no open stop condition  [owner]
- [ ] The way back is tested: we have turned it off and on once  [owner]
Docs
- [ ] How-to for the main task and the limits are published      [owner]
- [ ] Changelog entry written                                    [owner]
Support
- [ ] Enablement note read by the support team                   [owner]
- [ ] Launch tag exists and agents know to use it                [owner]
Sales and success
- [ ] Limits and plan availability briefed                       [owner]
- [ ] Affected accounts listed; proactive contacts made          [owner]
Measurement
- [ ] Exposure, first-use, and repeat-use events verified        [owner]

### First-week watch
| Day | Named watcher | Guardrails | Errors | Tagged tickets | Notes |
|-----|---------------|------------|--------|----------------|-------|
| 1   |               |            |        |                |       |
| 2   |               |            |        |                |       |
| 3–7 |               |            |        |                |       |

**We roll back if:** [stop condition from the rollout plan]
**We fix forward if:** [contained, understood, fix within hours]
**We update docs or copy if:** [same question from N users]

### Handover (target date: [date])
- [ ] Flag and old path removed
- [ ] Docs updated with first-week questions
- [ ] Known issues moved to backlog with owners
- [ ] Escalation path back to normal
- [ ] Post-launch review scheduled for [date]
```

### Running the Daily Check

Ten minutes, same time each day for the first week, in a shared channel so support and the PM can see it. The named watcher posts four lines: guardrails, errors, what the tagged tickets said, and anything that changed as a result. On a quiet day the post says so. The value is that someone looked, and that everyone can see they did.

---

## Common Mistakes

**Telling support on launch day.** The rollout has been reaching customers for two weeks. Support has been answering questions about a feature they'd never seen, and learns its name from the announcement.

**Enabling sales from the roadmap.** Sales hears what the feature will eventually do and sells that. Brief them on what's in production today, with the limits stated first.

**A checklist with no owners.** Every box is ticked and nobody can say who checked. An unowned item is one that everyone assumed someone else had verified.

**Watching only the error rate.** The service is healthy, so the launch is declared fine, while the same confused question keeps arriving in support. Technical health and user success are separate signals.

**A launch that never ends.** Months later the flag is still in the code, the builder still gets every question, and the known issues sit in a stale document. Set the handover date when you set the announcement date.

---

## Practice

1. Write the enablement note for a feature you're building now, using the seven sections in concept 2. Give it to one support agent or whoever answers customer questions on your team. What was the first question they asked that the note didn't answer?

2. Look back at your last launch and reconstruct its first week. Who was watching each signal in the watch table, and how often? Find one problem that surfaced later than it should have. Which row of the table would have caught it?

3. Find a feature your team launched more than three months ago and check it against the handover list. Is the flag gone? Are the known issues in the backlog? Does support still escalate questions about it to the person who built it? Finish one item this week.

---

## Resources

- [Reliable Product Launches at Scale](https://sre.google/sre-book/reliable-product-launches/) — Google SRE Book, chapter 27. How Google ran launch reviews with a shared checklist, and the rules that kept the checklist from growing out of control. Written about infrastructure readiness, and the approach carries over to the human side.
- [Diátaxis](https://diataxis.fr/) — Daniele Procida. A framework that splits documentation into tutorials, how-to guides, reference, and explanation. Useful for deciding which docs a launch needs on day one and which can follow.
- [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) — Olivier Lacan. A short convention for changelogs written for people instead of generated from commits. A good default for the one launch artifact that every change needs, whatever its size.

---

## What's Next

A launch prepares these teams for one change. The lasting gain comes from working with them all the time: reading support tickets as product evidence, weighing a sales request that comes from a single large deal, and knowing what customer success sees after the contract is signed. That's covered in [Working with Sales, Support & Success](../working-with-customer-teams/). And once the launch is behind you, the question becomes whether people keep using what you shipped, which is the subject of [Growth & Lifecycle](../growth-and-lifecycle/).
