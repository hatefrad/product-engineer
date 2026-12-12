# Growth Loops and Where Engineers Move Them

> A funnel tells you how many of the people who showed up made it through. A loop tells you why anyone will show up next month. Products that keep growing without proportionally more spending usually have at least one loop, and most of its steps run through code.

Acquisition is usually treated as someone else's job: marketing fills the top of the funnel and the product team converts what arrives. That division describes how some products grow, for a while. The products that keep growing without proportionally more spending have a different structure, where what users do in the product produces the next users. That structure is a loop, and it is built from product surfaces: an invitation flow, a public page, a shared link, an email that goes out when something happens.

This module covers the difference between a funnel and a loop, the main loop types described by how they work, how to find the step that limits a loop, the engineering work that counts as growth work, and where growth tactics start costing the user trust the product depends on.

---

## Why This Matters

A funnel is linear. Its output is proportional to its input, and when the input stops, so does growth. A loop reinvests its output: some result of one cycle becomes the input to the next. The practical consequence is that improving a step in a loop pays off on every later cycle, while improving a step in a funnel pays off once per unit of input.

For an engineer, loops matter because their steps are mostly things you own. Whether a shared document renders for someone without an account, whether an invitation email is delivered and makes sense, whether a public page loads fast enough to be read and can be indexed: these decide how many new users each cycle produces, and none of them is usually on a growth team's roadmap. The engineer who can draw the product's loop and point at the weakest step has a stronger case for that work than "this page is slow."

There is also a reason for caution. Loops are powerful enough that teams are tempted to force them: asking for the address book, making the invitation mandatory, sending messages in the user's name. These tactics move the loop's numbers in the short term and spend trust that is slow to earn back. Knowing where that line sits is part of the skill.

---

## Core Concepts

### 1. Funnels and Loops

A funnel describes a sequence with losses at each step: visit, sign up, activate, pay. It is the right model for analyzing one pass through a flow, and [How to Instrument Your Product](../metrics/02-instrumentation.md) covers how to measure it.

A loop adds one thing: the last step feeds the first. A user creates something, the thing reaches people who are not users, some of them sign up, and they create things in turn. To check whether a growth mechanism is a loop, ask what the output of a cycle is and where it goes. If the answer is "new users, who then do the same thing," it is a loop. If the answer is "new users," it is a funnel with a source that someone has to keep supplying.

Most products have funnels inside loops. The invitation flow is a funnel. The fact that an invited user can invite others makes it a loop. Both views are useful: the funnel view finds the lossy step, and the loop view tells you why fixing it is worth more than its one-time conversion gain.

### 2. Four Loop Types, by Mechanism

Loops differ in what gets reinvested. Four mechanisms cover most products.

| Loop | How a cycle works | What is reinvested | Typical constraint |
|------|-------------------|--------------------|--------------------|
| **Content** | Users or the company produce pages (listings, answers, public profiles, articles). People find them through search or links, and some sign up and produce more. | Content | Whether pages are discoverable and useful to someone with no account |
| **Viral / invite** | A user gets more value by involving others, or their use is visible to others. They invite or share, recipients join, and recipients do the same. | Users | Whether inviting is a natural part of using the product, and whether the recipient's path works |
| **Paid** | Revenue from existing customers buys advertising, which brings new customers, who produce revenue. | Money | Whether a customer returns more than they cost to acquire, and how long that takes |
| **Sales-led** | Customers produce revenue, references, and expansion within their organizations. That funds and equips a sales team, which closes more customers. | Money and proof | Sales capacity, and whether the product can be deployed and expanded without heavy custom work |

A product usually has one loop doing most of the work and one or two minor ones. Naming the main one matters because it tells you which engineering work is growth work. In a content loop, rendering and page speed are growth-critical. In an invite loop, the invitation and acceptance path is. In a sales-led loop, it is the things that let a deal close and a deployment succeed: single sign-on, permissions, audit logs, data import. The paid and sales-led loops depend directly on what a customer pays; [Pricing & Monetization](../pricing-and-monetization/) covers that side.

### 3. Finding the Constraint in a Loop

Write the loop as a sequence of steps, and for each step record a rate and a time. For an invite loop in a team product, the steps might be: an active user sends invitations, invitations are delivered, recipients open them, recipients accept, new users activate, and activated users go on to invite.

An *illustrative* reading: of 100 active users, 20 send invitations in a month, averaging 3 each, for 60 invitations. 30 are accepted, 15 of those users activate, and it takes a median of nine days from invitation to activation. Each 100 active users produce 15 more per month.

Three questions find the constraint:

- **Which step has the lowest rate relative to what is plausible for it?** Half of invitations going unaccepted may be worse than it looks if most of them were sent to close colleagues who were expecting them.
- **Which step is slowest?** Cycle time matters as much as conversion. The nine days from invitation to activation are only part of the cycle here; the rest is how long an active user takes to send an invitation at all. A loop that returns 15 users in a month grows much faster than one that returns 15 in a quarter.
- **Which step is nobody looking at?** Steps that cross a boundary, such as email delivery, a logged-out landing page, or a recipient on a different device, tend to have no owner and no instrumentation.

Then fix one step and re-measure the whole loop, because the constraint moves. The [Teamloft case](../../foundations/case/) in Foundations is a worked example of one stretch of an invitation flow like this one: the evidence follows an invitation from the sender's dialog to the recipient's page, with a funnel and interviews from both sides. And [Experimentation](../experimentation/) covers how to test a change to a step, including what to do when the loop's traffic is too small for a controlled test.

A loop is only worth tuning if the users it produces stay. The output of each cycle passes through [activation](01-activation.md) and [retention](02-retention.md) before it becomes input again, which is why those modules come first.

### 4. Engineering Work That Is Growth Work

Some work that looks like infrastructure or polish is the direct lever on a loop. It is worth recognizing so it can be argued for in those terms.

- **Performance.** For content and paid loops, the first thing a prospective user experiences is a page load, often on a phone and a poor connection. A page that is slow to show its content loses readers before the product has made any case. Speed on logged-out and landing surfaces is acquisition work.
- **Sharing surfaces.** What a non-user sees when a user shares something: whether the link opens without an account, whether the preview in a chat tool shows a title and image, whether the page says what the product is and offers a next step. Each is a small build, and together they are the top of a viral loop.
- **Indexability.** For content loops, whether user-generated pages can be crawled, have stable URLs and sensible titles, and render their content without requiring a client-side session.
- **Notifications and email.** Messages triggered by real events (a mention, a reply, a finished import) bring users back and bring invitees in. This is deliverability, timing, deduplication, and preference handling, all engineering.
- **Onboarding infrastructure.** Invitation acceptance, domain-based joining, single sign-on, data import, sample data. These decide how much of a loop's output survives to the next cycle.
- **Attribution.** Knowing which shared link, invitation, or page produced a signup. Without it, the loop cannot be measured and the work above cannot be prioritized.

When proposing this work, state it as a step in the loop with a rate: "accepting an invitation on mobile fails for users who are logged in to a different account, and that step loses about a fifth of acceptances." That framing gets prioritized where "fix invite edge cases" does not.

### 5. Where Growth Tactics Cost Trust

Every loop step can be pushed past the point where it serves the user. The patterns are well known:

- Asking for the user's contacts and messaging all of them, or sending invitations the user did not individually choose.
- Making an invitation or a share a required step before the product can be used.
- Sending messages that appear to come personally from the user.
- Notifications about things that are not events, sent to create a visit.
- Making it easy to start a subscription and hard to cancel one.
- False urgency: countdowns that reset, scarcity that isn't real.

These tactics often raise the step's rate in a test, which is how they get shipped. What a short test does not measure is the cost: recipients who learn to ignore or block the product's email, users who feel tricked and say so, lower trust in every later prompt, and in some jurisdictions legal exposure.

Two practices keep a team on the right side of this. The first is a guardrail on every growth change, as described under guardrail metrics in [How to Define Success Before You Build](../metrics/01-defining-success.md): unsubscribe and spam-complaint rates for anything that sends messages, cancellation-related support contacts for anything that touches billing. The second is a plain test applied before building: would the user, fully understanding what this does, be glad they did it? An invitation a user chooses to send to a named colleague passes. An address-book import that emails everyone does not.

---

## In Practice

### The Loop Map

Draw the product's main loop once, with numbers. It takes an afternoon the first time and becomes the reference for arguing about growth work.

```
## Loop Map: [Product] — [Date]

**Loop type:** [Content / viral-invite / paid / sales-led]

**One-sentence description:**
[e.g., "Users share reports by link; recipients without accounts view
them, some sign up, and some of those create and share reports."]

**What is reinvested each cycle:** [content / users / money / proof]

**Steps:**
| Step | Rate | Median time | Instrumented? | Owner |
|------|------|-------------|---------------|-------|
| 1.   |      |             |               |       |
| 2.   |      |             |               |       |
| 3.   |      |             |               |       |
| 4.   |      |             |               |       |
| 5. (feeds step 1) |  |    |               |       |

**Output per cycle:**
[New activated users, pages, or revenue per 100 units of input,
and the length of one full cycle.]

**Do the users this loop produces stay?**
[Retention of loop-acquired users vs. others, at the same age.]

**Constraint:**
[The step that limits the loop: lowest rate, longest time, or unowned.]

**Proposed change and expected effect on the step:**

**Guardrails:**
[e.g., unsubscribe rate, spam complaints, cancellation contacts.]

**Trust check:**
[Would a user who fully understood this change be glad they did it?]
```

### Using the Map

**Fill the table from data, and mark the blanks.** The steps with no rate are usually the ones that cross a boundary: email delivery, the logged-out page, the recipient's first screen. Instrumenting them is often the first piece of work the map produces.

**Walk the loop as the recipient.** Share something or send an invitation to an address with no account, and open it on a phone. Most loop problems are visible in five minutes from the receiving side and invisible from the sending side.

**Check the loop's users before tuning the loop.** Compare the retention of users who arrived through the loop with those who arrived another way. If invited users retain far worse, a higher invitation rate produces more accounts and little else.

**Change one step and re-draw the map.** The constraint will have moved. A loop is improved by a sequence of small fixes at whichever step is currently limiting, not by one redesign.

---

## Common Mistakes

**Calling a funnel a loop.** A referral page that nobody uses, bolted on beside the product, does not make growth compound. A loop exists when a normal use of the product produces something that reaches non-users.

**Tuning the loop before the product retains.** A faster loop feeding a product people leave produces more churned accounts. Check that the curve flattens first.

**Optimizing the step you own and ignoring the handoff.** The sending side of an invitation gets attention because it is in the app. The losses are usually on the receiving side, in email clients and logged-out pages.

**Measuring a step's rate and ignoring cycle time.** A change that raises acceptance slightly and doubles the time to accept can make the loop slower overall.

**Shipping a tactic because the test won.** A forced share or an aggressive notification can win a two-week test on its primary metric. Without guardrails on complaints, unsubscribes, and later retention, the test measured the gain and none of the cost.

---

## Practice

1. Fill in the loop map for your product's main growth mechanism. If you can't say what is reinvested each cycle, the mechanism may be a funnel with an external source; write down what that source is and who supplies it. Which steps have no rate because nothing measures them?

2. Send yourself whatever your product's users send to non-users: an invitation, a shared link, a public page. Open it logged out, on a phone. List everything that would stop a stranger from understanding what it is and taking the next step. Which item on the list is the cheapest to fix?

3. Find one growth-related prompt, email, or notification in your product. Apply the trust check: would a user who fully understood it be glad it exists? Then look up its guardrail numbers, such as unsubscribe or dismissal rate. If nobody tracks them, that is the finding.

---

## Resources

- [The Racecar Growth Framework](https://www.lennysnewsletter.com/p/the-racecar-growth-framework) — Lenny Rachitsky and Dan Hockenmaier. Separates the few self-sustaining growth engines from one-off boosts and from optimizations. A good check on whether the thing you're calling a loop is one.
- [What's Your Viral Loop?](https://andrewchen.com/whats-your-viral-loop-understanding-the-engine-of-adoption/) — Andrew Chen. An early, concrete description of viral loops as a sequence of steps with rates, which is the same exercise as the loop map.
- [Why Does Speed Matter?](https://web.dev/learn/performance/why-speed-matters) — web.dev. The case for performance as a user-facing and business concern, with pointers to how to measure it. Useful when arguing that load time on landing and shared pages is growth work.
- [Deceptive Patterns](https://www.deceptive.design/) — Harry Brignull. A catalog of manipulative interface patterns with named types and real examples. Read it to recognize a tactic before it ships under a neutral name.

---

## What's Next

A loop describes how users arrive and return. Whether that growth sustains a business depends on what those users are worth and what they pay for. The paid and sales-led loops in particular run on revenue, and failed payments were already a retention problem in the last module. That is the subject of [Pricing & Monetization](../pricing-and-monetization/).
