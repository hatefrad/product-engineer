# Story Bank Examples — Founding Engineer → Product Engineering

Three stories showing product engineering thinking in action at the founding stage. Each one is built around a product decision — not just a technical one.

*The stories below are illustrative composites, not verbatim accounts.*

---

## Story 1: The Feature We Didn't Build

**Competencies:** Deliberate descoping · Customer-initiated product bet · Founder alignment
**Context:** Pre-PMF SaaS tool for freelance designers, 3-person team (2 founders + me), month 4

### Situation

We were six weeks from launch. The roadmap had twelve features. The founders wanted to ship all of them — they'd promised a "complete" product to the designers they'd demoed to. I was the only engineer. Twelve features in six weeks meant twelve features built poorly, or four features built well. We couldn't have both.

The founders were reluctant to cut anything. Every feature felt essential. The disagreement was starting to affect the relationship.

### Task

I was responsible for the technical build, but I also had more direct contact with potential users than the founders did — I'd been sitting in on user interviews and reading every response to our beta waitlist survey. I decided to use that access to make a product case, not just a technical one.

### Action

I spent a day going back through notes from 14 user interviews and the 80 waitlist survey responses. I built a simple grid: each proposed feature on one axis, each piece of user evidence on the other. I marked which features users had explicitly mentioned, which they'd described indirectly, and which had no user signal at all.

The result was clear: four features appeared repeatedly across interviews and surveys. Eight features had appeared once or not at all — they came from the founders' intuitions, not from user evidence.

I brought the grid to the founders and made a simple argument: we should ship the four high-signal features and drop the rest from v1. Not forever — but for launch. Every week we spent building features nobody had asked for was a week we weren't learning from users who were actually using the product.

One founder pushed back hard. He felt we'd promised the fuller product. I asked him to name a user who had specifically asked for one of the low-signal features. He couldn't.

We cut eight features. We launched with four.

### Result

Launch went out six weeks later as planned. Two of the four features we shipped were immediately adopted by over 60% of users. One of the eight features we cut was requested by a user in the first week — we built it in two days, with actual user context this time, and it fit their workflow precisely because we'd talked to them first.

Three months later, two of the original eight cut features were still on the backlog because we still had no user evidence for them. We never built them.

### Learning

The most useful thing I brought to that conversation wasn't a technical argument — it was evidence. Founders respond to user data, especially when they've been collecting it themselves. The grid worked because it made the absence of evidence visible. Before this, I would have made the case purely on technical grounds ("we can't build twelve things in six weeks"). The product argument — "we shouldn't build eight of these things at all, based on what users actually told us" — was far more powerful.

---

## Story 2: Talking to Users Before Writing Code

**Competencies:** Customer-initiated product bet · Uncertainty absorption · Defined success before building
**Context:** Early-stage developer tools startup, 4-person team, 5 months in, pre-revenue

### Situation

We had built the first version of our product — a CLI tool that helped backend engineers manage environment configurations. We had 40 beta users. Usage was flat. The founders wanted to add more features: a web dashboard, team management, RBAC. The assumption was that the product was too limited.

I wasn't sure that was the problem. Flat usage could mean many things. Adding features to a product nobody was using felt like the wrong response.

### Task

I volunteered to spend two weeks talking to users before we committed to any new development. The founders were skeptical — "we already know what they need" — but agreed to give me the time.

### Action

I reached out to 20 of our 40 beta users with a simple message: "I'm an engineer on the team — not sales. I want to understand how you're using the product and where it breaks down. 20 minutes?" Twelve agreed to talk.

I used *The Mom Test* discipline: no asking if they liked the product, no pitching features, just asking about their actual workflow. "Walk me through the last time you had to manage environment configs. What did you do? Where did it break down? What did you end up doing instead?"

The pattern that emerged from 10 of the 12 conversations: they weren't using our tool for config management. They'd tried it, found the setup too complex for their existing workflow, and gone back to their previous solution (a mix of .env files and manual documentation). The problem wasn't missing features — it was that the onboarding to the first working configuration took too long. Users gave up before they got value.

Before we wrote a line of code, I wrote down three things: the behavior we expected to change (time-to-first-working-config), the metric we'd track (median time from signup to first successful config push, measured in our logs), and the failure signal (if median time doesn't drop by 50% in 6 weeks, our hypothesis is wrong).

### Result

We rebuilt the onboarding flow — not the product. We added a guided setup wizard, reduced the required config fields from 14 to 4 for the happy path, and added inline error messages with specific remediation steps.

Median time-to-first-working-config dropped from 47 minutes to 11 minutes. Weekly active users doubled within 6 weeks. One user emailed us unprompted to say setup had taken "literally 8 minutes" — she'd tried the product twice before and given up both times.

We never built the web dashboard. Team management came 4 months later, when three users asked for it independently in the same week.

### Learning

I used to assume that low usage meant missing features. This experience taught me that low usage usually means something is broken earlier in the funnel — and features are the last thing you should add until you've fixed it. The Mom Test changed how I run user conversations: I don't ask what people want, I ask what they do. The gap between those two answers is where product decisions live.

---

## Story 3: The Pivot I Helped Initiate

**Competencies:** Pivoting without attachment · Technical decision with product consequences · Uncertainty absorption
**Context:** 6-person startup building a B2C fitness app, 8 months in, moderate traction but retention declining

### Situation

We had 8,000 monthly active users — decent for our stage, but 30-day retention was declining each month (58% → 51% → 43%). The founders were focused on acquisition: more marketing, more features, better onboarding. The theory was that if we grew the top of the funnel fast enough, the retention problem would solve itself.

I had been reading every churned user survey response for three months. Something was bothering me.

### Task

I wasn't responsible for the retention problem — that was the CEO and the head of growth. But I had data access they weren't fully using, and I'd started to form a hypothesis they hadn't.

### Action

I pulled every churned user survey from the past 90 days and did a manual qualitative pass — not looking for what I expected to find, but looking for patterns I hadn't predicted. One pattern appeared in 34% of responses: users weren't leaving because the app was bad. They were leaving because their goal had changed. "I hit my target weight." "I got back into running." "I don't need this anymore."

This wasn't a retention problem — it was a success problem. We were building for a goal that users *completed*. Once they reached it, we had nothing to offer them.

I wrote a two-page memo and sent it to the founders before our weekly strategy meeting. Not a solution — just the pattern and what I thought it meant: our current product had a structural ceiling on retention because it was built for a finite user goal. The only paths to durable retention were expanding the goal (lifelong fitness, not weight loss) or changing who we sold to (enterprise wellness programs where the "user" was an HR benefit, not an individual goal-setter).

The founders were skeptical at first. We spent two weeks pressure-testing the hypothesis with follow-up interviews. Eight of nine users we spoke to confirmed it.

We pivoted to B2B wellness programs four months later. I rebuilt the core data model to support teams and organizations — an architectural change I'd resisted making earlier because it would have over-committed us before we understood the user. That restraint paid off: the rebuild took three weeks, not three months.

### Result

Within six months of the pivot, we had 12 enterprise clients. Monthly recurring revenue was 4x what it had been with the consumer product. The retention metric we'd been trying to fix was no longer meaningful — enterprise contracts ran annually.

The consumer product was sunset. Eight months of work, mostly deprecated. It didn't feel like failure — it felt like we'd learned what we needed to learn to find the right business.

### Learning

Two things: First, data you already have is almost always more informative than data you go looking for. I'd been reading those churn surveys for months before I looked at them differently. The pattern was always there. Second, technical restraint early creates optionality later. I was tempted at month 3 to build the multi-user architecture "just in case." I didn't, and we were glad. Premature architecture is a bet that you've found your direction before you have. I hadn't.
