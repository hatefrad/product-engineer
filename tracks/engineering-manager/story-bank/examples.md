# Story Bank Examples — Engineering Manager → Product Engineering

Three stories showing the EM → Product Engineering transition in action. Each one is built around using management authority toward product outcomes — not just delivery outcomes.

*The stories below are illustrative composites, not verbatim accounts.*

---

## Story 1: The Feature Nobody Used

**Competencies:** Post-launch ownership · Roadmap pushback · Outcome connection
**Context:** Growth-stage SaaS, collaboration tools team, 6 engineers, 1 PM counterpart, 4 months into the transition

### Situation

We had just shipped a major feature — a notification preferences panel that let users customize which in-app notifications they received. Three months of engineering work. The PM was proud of it; it had been the top request in the last NPS survey. We shipped it, announced it, and moved on to the next sprint.

Six weeks later, during a routine data review, I noticed something: the notification preferences panel had a 4% adoption rate. Ninety-six percent of users had never opened it.

In my previous mode, I would have noted this, filed it away as "product's problem," and kept moving. Instead, I stopped.

### Task

I was the EM for the team that built it. I owned the delivery. But I had started to believe I also owned the outcome — and a 4% adoption rate on three months of work was a product outcome I couldn't ignore, regardless of whose "job" it was.

### Action

I spent two days investigating before I said anything to anyone. I pulled session recordings of users encountering our notification system, read every support ticket tagged "notifications" in the past six months, and ran a SQL query correlating notification volume with churn rate.

What I found: users weren't customizing notifications because they didn't know the panel existed — but more importantly, they weren't being overwhelmed by notifications in the first place. The original problem ("too many notifications") was a complaint from a vocal minority. Most users received fewer than three notifications per week. The NPS request for "notification control" had been interpreted as "notification preferences panel" when the underlying need was "fewer, more relevant notifications."

We had built a solution to the wrong problem.

I brought this to the PM with the data and a direct framing: "I think we built the wrong thing. Here's the evidence. I want to talk about what we should do." I also brought a proposal: a lightweight notification relevance algorithm that would reduce notification volume by an estimated 40% for the median user — no preferences panel required.

The PM was initially defensive. I kept the conversation anchored to the data, not to blame. By the end of the meeting, she agreed.

We shipped the relevance algorithm in three weeks. The notification preferences panel was quietly deprecated — we removed it from the nav to reduce cognitive load.

### Result

Notification-related support tickets dropped 61% in the 8 weeks following the relevance algorithm launch. Churn for users in the high-notification segment dropped 18%. We never shipped a v2 of the preferences panel.

More importantly: the team stopped treating "shipped" as "done." We now run a 30-day post-launch review for every significant feature. The PM and I co-own it. Two engineers on the team have started proactively pulling adoption data before I ask — they've internalized the question.

### Learning

I had been treating post-launch data as the PM's domain. Delivery was mine; what happened after delivery was someone else's. This experience broke that assumption permanently. The data that tells you whether you built the right thing lives in the same systems as the data that tells you whether you built it correctly. There's no principled reason for the EM not to own both. I just hadn't claimed the second half.

---

## Story 2: Protecting the Team from a Bad Quarter

**Competencies:** Roadmap pushback · Protecting the team · EM-PM renegotiation
**Context:** Series B enterprise software, infrastructure team, 8 engineers, 2 PM counterparts, 6 months into the transition

### Situation

It was Q4 planning. Leadership had just returned from a customer advisory board where three enterprise customers had each requested a different reporting feature. By the time the requests reached our planning meeting, they had been aggregated into one large reporting initiative: a flexible, customizable reporting dashboard.

The scope was enormous — our PM estimated 4 months of work. My team had two staff engineers whose instinct was to build it "properly": a flexible data model, a drag-and-drop builder, export to five formats. The PM was excited. Leadership was excited. My team was excited.

I was not excited.

### Task

I was the EM. Technically, I could have approved the scope and managed the delivery. The product direction was "the PM's call." But I had spent enough time in customer calls that quarter to know something the plan didn't reflect.

### Action

I asked for two weeks before we committed to the scope. I went back to the recordings of the three customer conversations from the advisory board and listened to them again — this time not for what customers asked for, but for the underlying workflow they described.

What I found: all three customers were describing the same underlying problem — they couldn't share a specific view of their data with their finance team without exporting it manually. They wanted one thing: a shareable link to a filtered view. The "customizable dashboard" was a generalization of this need, built by someone who hadn't heard the original conversations.

I brought a counterproposal: two weeks of work instead of four months. A shareable filtered view with a link. No drag-and-drop, no custom data models, no five export formats. Just: copy this link, send it to your finance team, they see what you see.

The PM pushed back hard — she had already socialized the larger initiative with leadership. I asked her to let me run a quick validation: I emailed the three customers directly, described the simple version, and asked if it would solve their problem. All three said yes within 48 hours.

We shipped the simple version in two weeks. We never built the larger initiative.

### Result

All three customers who requested the feature adopted it within their first week. One of them mentioned it unprompted in their renewal call as a reason they were expanding their contract. The four months of engineering capacity we didn't spend on the large initiative went to three other features that shipped that quarter.

The PM's reaction was the most meaningful result: she started bringing me into customer conversations earlier — before requirements were written, not after. The relationship shifted from "I scope, you deliver" to "we figure out what to build together." We've operated that way for three quarters since.

### Learning

The most expensive roadmap mistakes happen when customer requests are generalized before they're understood. I had the technical and organizational standing to slow that down — I just hadn't been using it. The validation email I sent to those three customers took 20 minutes. It saved four months of engineering work. I now insist on at least two direct customer touchpoints before we commit to any initiative over three weeks of scope. The PM and I made this a standing practice.

---

## Story 3: Building a Product-Minded Team

**Competencies:** Team product coaching · Discovery leadership · Outcome connection
**Context:** Early-stage startup, core product team, 5 engineers, no dedicated PM, 8 months in

### Situation

We were an engineering-first startup — no PM on the core product team. I was the EM and, by default, the closest thing to a product owner the team had. Engineers received direction from the founders, built features, and shipped them. There was no discovery process, no post-launch review, no shared understanding of why we were building what we were building.

Three months into my time there, I noticed a pattern: engineers were proud of their technical work but disconnected from whether it mattered. One engineer had spent six weeks on a data export feature that, by the logs, was used by fewer than 2% of our users once in its first month. He didn't know that. Nobody had told him. Nobody had looked.

### Task

I was the EM. There was no PM to push this problem to. If the team was going to develop product sense, it was going to have to start with me — and then spread.

### Action

I started with three interventions, each designed to be repeatable without me driving them indefinitely.

**First: the weekly outcome review.** I set up a 30-minute weekly meeting where we looked at one feature the team had shipped in the past 90 days and asked: what did users do with it? What did we expect them to do? What's the gap? I ran the first three myself. Then I rotated facilitation to engineers. Within two months, the engineers were pulling the data themselves before the meeting.

**Second: customer interview pairing.** I started attending customer calls and bringing one engineer from the team each time — rotating through so everyone went at least once per quarter. The rule: the engineer's job on the call was to listen for the problem, not the feature request. After each call, we spent 20 minutes debriefing: what was the customer actually trying to do? What would we build if we were solving that problem, not the one they described?

**Third: the "why before how" norm.** I made it explicit in sprint planning: before we estimate any feature, we answer one question on the whiteboard: what specific user problem does this solve? Two sentences. If we couldn't answer it, we didn't estimate it — we went back to find the answer first. It felt slow at first. It became fast within two months because engineers started showing up to planning having already done the research.

### Result

Six months after starting these interventions, two engineers on the team had independently initiated product changes based on user observations they'd made — without being asked by me or the founders. One of those changes became our highest-adopted feature of the year.

Engineer retention improved. Exit interviews from engineers who had left before I started cited "I didn't know why I was building things" as a top reason for leaving. Nobody cited that reason in the following year. The founders began treating the team as a source of product ideas, not just product execution.

### Learning

Product thinking doesn't spread by telling engineers to think about the product. It spreads by creating the conditions where product thinking is the natural way to do the job: where the data is visible, where the customer is present, and where the question "why" is asked before the question "how." My job was to create those conditions — not to have all the product answers myself. Once I stopped trying to be the product-minded person on the team and started trying to make the team product-minded, the results were faster and more durable than anything I'd done as an individual.
