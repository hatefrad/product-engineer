# Support as a Product Signal

> A support ticket is a user telling you, unprompted and in their own words, where the product failed them. It is also a biased sample. Using support well means holding both facts at once.

Most engineers meet the support queue only when a ticket is escalated to them: one account, one bug, a request to look at it today. That view hides almost everything useful. The queue as a whole is a continuous record of where the product confuses people, breaks for them, or makes them ask a human for something they should have been able to do themselves.

This module covers how to read that record as evidence. It deals with what tickets can and can't tell you, how to count them so the numbers mean something, what you learn by sitting with the people who answer them, and how to turn a recurring ticket into a product change. The [User Research](../user-research/) topic treats tickets as one input to discovery; this module is about working with the support team that produces them.

---

## Why This Matters

Support is one of the few places where users describe product problems without being asked, and usually the one with the most volume. Interviews are scheduled and prompted. Analytics show what people did, not what they were trying to do. A ticket arrives at the moment of failure with the user's own description attached, and tickets keep arriving whether or not anyone on the product team reads them.

That evidence usually goes unused by the product team for a structural reason. Support is measured on response time and resolution, so its job ends when the customer is unblocked. Engineering is measured on what ships, so its job starts when something reaches the backlog. Nobody owns the step in between: noticing that the same question has been answered forty times and asking why the product makes people ask it.

For a product engineer, that gap is an opening. You don't need a research budget or a planning cycle to read thirty tickets. And the fixes that come out of the queue are among the easiest to justify, because the cost of not fixing them is already being paid in agent hours every week.

---

## Core Concepts

### 1. What a Ticket Is Evidence Of

A ticket is strong evidence that a problem exists and of how users experience it. It is weak evidence of how many users have the problem and of what you should build.

The weakness comes from who writes in. Contacting support takes effort, so the people who do it are not a random sample of your users:

- **They are blocked, not annoyed.** Users who hit a mild irritation rarely write. They work around it or stop using the feature.
- **They are invested.** Paying customers, admins, and people mid-task with a deadline write in. Trial users and casual users leave quietly.
- **They know the channel exists.** In B2B products the ticket often comes from an admin relaying a problem that end users had, with the detail lost on the way.
- **They can describe the problem.** Failures that users can't put into words ("it just feels slow") are underrepresented compared with failures that produce an error message.

So a problem with five tickets may affect five accounts or five hundred. The tickets tell you where to look. Sizing the problem takes product data: how many users reached the same step, how many hit the same error, how many abandoned there. Treat the queue as the place hypotheses come from and your instrumentation as the place they get sized. [How to Synthesize User Research](../user-research/02-synthesizing-research.md) covers weighing a small number of observations against each other.

### 2. Counting: Tags and the Denominator

To use tickets as more than anecdotes, you need to count them, and counts are only as good as the categories behind them.

**Tags.** Most support tools let agents tag tickets. Ask the support lead what the taxonomy is and how it's applied. Useful tags name the product area and the cause ("billing: card declined, no retry," "import: date format rejected"). Tags that name only the symptom ("bug," "how-to," "account issue") can't be acted on. A taxonomy also decays: agents tag under time pressure, new problems get filed under old tags, and "other" grows. Before you trust a count, read twenty tickets under the tag and check that they describe the same thing.

**The denominator.** A raw count tells you where support spends its time. It doesn't tell you where the product is worst. For that, divide by use. A feature with 40 tickets a month and 50,000 uses is in better shape than one with 15 tickets and 200 uses (*illustrative*). The usual form is a contact rate: tickets per thousand active accounts, or per thousand uses of the feature. Track it over time and a release that made things worse shows up within weeks.

**Cost.** Two tags with the same count can cost very different amounts. Ask for typical handle time and for how often the ticket comes back. A question answered in two minutes with a saved reply is a small cost. One that needs an engineer to run a script is a large one, even at a tenth of the volume.

### 3. Reading Tickets Properly

Summaries and counts tell you which tickets to read. They don't replace reading them. Set aside an hour, pick one tag, and read thirty tickets from start to finish, including the agent's replies.

For each one, note four things:

- **What the user was trying to do.** This is usually different from the feature they named.
- **What they expected to happen.** The gap between expectation and behavior is the defect, even when the product worked as designed.
- **The words they used.** If users call it "the export" and your interface calls it "Reports → Download," that mismatch is causing some of the tickets.
- **What the agent did to resolve it.** If the agent used an internal tool to do something the user couldn't, that tool is a missing feature.

After thirty tickets you will usually find that one tag contains two or three distinct causes, and that one of them accounts for most of the volume. That split is what turns "import is a mess" into a specific thing to fix.

### 4. Shadowing and Taking a Shift

Reading tickets shows you the written record. Sitting with an agent for an hour shows you what the record leaves out: which questions they can answer without thinking, which make them sigh, and what they do when the official answer doesn't work.

Three things are worth asking to see:

- **The saved replies.** Every support team keeps a list of canned answers, often called macros. Each macro exists because a question was asked often enough to be worth writing down. Sorted by use, it is a ranked list of known product problems.
- **The internal tools.** Admin panels, scripts, and database queries that agents use on customers' behalf show you what users can't do for themselves.
- **The questions for engineering.** Ask which questions they send to engineers most often and how long the answers take. Slow answers are a cost you can remove directly.

Some companies go further and put everyone on a support rotation. 37signals described adopting this after a talk by Wufoo's Kevin Hale, who called the practice "support-driven development" (see Resources). You don't need a company policy to do a version of it. Ask the support lead whether you can answer tickets in your own product area for half a day each month, with an agent reviewing your replies.

### 5. Fix It Two Ways

Joel Spolsky's rule for support is that almost every problem has two solutions: solve it for the customer in front of you, then find a way to keep it from happening to anyone again (see Resources). Support owns the first. The second is product work, and it's where engineers come in.

A macro is the sign that the first solution has been industrialized and the second never happened. When a ticket cause has a macro, there are four kinds of permanent fix, in rough order of preference:

1. **Remove the cause.** Change the product so the situation can't arise: accept the date format, retry the card, raise the limit.
2. **Make the product explain itself.** If the situation must exist, say what happened and what to do next at the point where it happens. A specific error message with a next step removes tickets that a help article never will.
3. **Make it self-serve.** If agents resolve the ticket by doing something on the user's behalf, let the user or the account admin do it.
4. **Document it.** A help article is the weakest fix, because users have to leave the product, find it, and recognize their problem in it. Use it when the first three aren't worth their cost.

Rank candidates by contact volume times handle time, then by effort. The best ones are often small: a changed default, a clearer message, a button that exposes something an internal tool already does.

### 6. Closing the Loop

Agents stop flagging problems when nothing comes back. If you want the queue to keep working as a signal, the people who feed it need to see results.

- **Tell the agent who flagged it.** Name the ticket, say what you changed, or say that you decided not to change anything and why. A clear "no, because" keeps the channel open. Silence closes it.
- **Let support tell the customers.** Support can reply to the original tickets when a fix ships. Hearing "you reported this and it's fixed" is a reason for a customer to report the next problem.
- **Re-count.** Pick a date two to four weeks after the fix and check the contact rate for that tag. If it didn't drop, the fix missed the cause, and you've learned that from the same data that raised the problem.

---

## In Practice

### The Support Signal Review

Run this for one product area, once a month or once per release cycle. It takes about two hours the first time and less after that. Do it with the support lead or an agent who knows the area, not from an export on your own.

```
## Support Signal Review: [Product area] — [Period]

**Volume:** [tickets in this area] / [active accounts or feature uses]
  = [contact rate]
**Change from last period:** [up / down / flat, and by how much]

**Top causes:**
| Cause (tag) | Tickets | Typical handle time | Has a macro? | Users' own words |
|-------------|---------|---------------------|--------------|------------------|
|             |         |                     |              |                  |

**Tickets read in full:** [how many, under which tags]
**What the tags got wrong:** [causes that were split, merged, or mislabeled]

**What the tickets can't tell us:**
[Who is likely affected but not writing in, and which product data would size it]

**Candidate fixes:**
| Cause | Fix type (remove / explain / self-serve / document) | Effort | Expected effect on contacts |
|-------|------------------------------------------------------|--------|-----------------------------|
|       |                                                      |        |                             |

**Decision:** [what we fix this period; what we leave, and why]

**Loop closed with:** [agents who flagged it; customers support will notify]
**Re-count date:** [when we check this tag's contact rate again]
```

### Your First Shadowing Session

Ask the support lead for one hour beside an agent who handles your product area. Explain that you're there to learn where the product causes work, not to evaluate anyone.

During the session, don't fix things and don't explain how the feature is supposed to work. Watch, and ask "what would you normally do here?" when the agent pauses. Write down every moment where the agent leaves the support tool to look something up, runs an internal tool, or asks a colleague. Each of those is a gap in either the product or the information the product gives them.

Afterward, send the agent a short note listing what you took away and the one thing you intend to act on. Then do it, and tell them when it ships.

---

## Common Mistakes

**Treating ticket count as demand.** Volume shows where blocked, invested users write in. It doesn't show how many users have the problem or how much it matters to them. Size the problem with product data before ranking it.

**Reading the summary instead of the tickets.** A monthly support report says "import issues up 20%." It can't tell you that most of those are one date-format bug. Only reading the tickets does.

**Counting without a denominator.** The most-used feature will always have the most tickets. Without a contact rate, you will keep fixing the popular parts of the product and ignoring the broken ones.

**Answering with a macro and moving on.** A saved reply makes the problem cheaper to handle and removes the pressure to fix it. If a macro has existed for a year, the product has had a known defect for a year.

**Never telling support what happened.** A fix that ships without a word to the agents who flagged it teaches them that flagging is pointless. The next problem reaches you later, or not at all.

---

## Practice

1. Ask your support lead for the ten most-used saved replies in your product area. For each, write down which of the four fix types would remove the need for it, and a rough effort estimate. Which one would you ship first, and what contact rate would tell you it worked?

2. Pick one tag and read thirty tickets under it, noting what each user was trying to do and what they expected. How many distinct causes are there? How does that compare with what the tag implied?

3. Take the feature in your area with the most tickets and the one with the fewest. Compute a contact rate for each using feature uses as the denominator. Does the ranking change? What does that tell you about where to look next?

---

## Resources

- [Seven Steps to Remarkable Customer Service](https://www.joelonsoftware.com/2007/02/19/seven-steps-to-remarkable-customer-service/) — Joel Spolsky. The first step, "fix everything two ways," is the source of the idea in Core Concept 5: resolve the ticket, then change the product so the ticket can't happen again.
- [Everyone on Support](https://signalvnoise.com/posts/3676-everyone-on-support) — 37signals, Signal v. Noise. A short account of why the company put designers and programmers in direct contact with customers, with Kevin Hale's "support-driven development" talk embedded.
- [Designing Your Product's Continuous Feedback Loop](https://www.sachinrekhi.com/designing-your-products-continuous-feedback-loop) — Sachin Rekhi. Catalogs the common sources of customer feedback, including support, with the strengths and weaknesses of each. Useful for placing tickets alongside interviews, surveys, and sales feedback.

---

## What's Next

Support tells you where the product fails the customers you have. Sales brings a different kind of signal: what a prospect says they need before they'll buy, with a deal size and a deadline attached. That pressure is harder to weigh, because the request comes with revenue on it. The next module covers how to handle it: [Sales Requests and the One-Customer Feature](02-sales-requests-and-the-one-customer-feature.md).
