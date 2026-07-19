# Story Bank Examples — Technical PM → Product Engineering

Three stories showing the Technical PM → Product Engineering transition in action. Each one is built around closing the handoff gap: building rather than directing, owning rather than coordinating.

*The stories below are illustrative composites, not verbatim accounts.*

---

## Story 1: The Prototype That Became the Product

**Competencies:** Prototype-to-ship · Execution resilience · Outcome accountability
**Context:** Series A B2B SaaS, onboarding team, 3 engineers, 7 months in

### Situation

We were redesigning our onboarding checklist — the in-app guide new users followed during their first week. Engineering had deprioritized it twice because it was "not complex enough to be interesting" and always lost to higher-priority work. It had been on the roadmap for six months. Meanwhile, 40% of new users were dropping off at the same step: connecting their first integration.

The PM instinct was to write a more detailed spec and advocate harder for prioritization. I decided to try something different.

### Task

I was the PM for the onboarding surface. I owned the activation metric (users who complete the core workflow in week one) and had been watching it flatline. The engineering team had the capacity but not the appetite. I needed to reduce the cost of building this to make it worth their time.

### Action

I spent a weekend building a working prototype using our existing component library and a no-code tool that could connect to our API. It wasn't pretty. The error handling was nonexistent. But it worked: a user could click through all four checklist steps, and each one triggered the right state in the backend.

Monday morning I brought it to the sprint planning meeting and said: "Here's a working version. I need you to make it production-ready — handle edge cases, error states, and mobile. The interaction design is validated. You don't need to spec it, you just need to harden it."

The lead engineer looked at it for ten minutes and said it would take three days, not three weeks. We shipped two weeks later.

### Result

Activation rate (users completing the core workflow in week one) went from 31% to 54% over the following 6 weeks. The integration connection step — the specific drop-off point I'd been watching — went from 44% completion to 71%.

The more lasting result: the team's relationship with "PM work" shifted. Two engineers told me afterward that seeing a working prototype changed how they thought about prioritization — it made the ask concrete in a way a spec never had. We now prototype every onboarding change before it enters the sprint.

### Learning

A spec asks engineers to imagine the product. A prototype asks them to improve it. The cognitive and emotional difference is enormous. I used to think the spec was my deliverable. Now I think the prototype is my deliverable and the spec is just the handoff document. This only became clear once I built something and watched the room change.

---

## Story 2: The Query That Changed the Roadmap

**Competencies:** Data self-sufficiency · Outcome accountability · Feasibility challenge · Unassisted technical call
**Context:** Growth-stage SaaS, analytics product team, 4 engineers, 5 months in

### Situation

The engineering team had just finished a major refactor of our data pipeline — three months of work, zero user-facing output. Leadership was pushing for us to ship something visible immediately. The roadmap had three options: a new chart type, a CSV export feature, and an alert notification system. The consensus in planning was the chart type — it was fastest and most requested in support tickets.

Something felt off to me. Support tickets measure who complains loudly, not who churns quietly. I wanted to know which of these three features correlated most with the users we were actually losing.

### Task

I owned the product decision. But the data work — correlating feature usage with churn — was always something I'd sent to our analyst, who had a two-week queue. I decided to pull it myself.

### Action

I spent an afternoon writing SQL queries against our data warehouse. I'm not a strong SQL writer — I used our internal documentation and, honestly, a lot of trial and error. Three hours in, I had what I needed: a table correlating feature adoption with 60-day retention, segmented by plan tier.

The result was not what I expected. The chart type had near-zero correlation with retention. CSV export had moderate correlation on our free tier. Alert notifications had the highest correlation with retention across every tier — and current adoption was only 11%, meaning most users who would benefit from it hadn't discovered it.

I brought the analysis to the planning meeting. Not "here's a request" — "here's the data, here's what I think it means, and here's what I think we should build." I also flagged that the alert notification feature had a dependency the team hadn't accounted for: our notification infrastructure only supported email, and the users who correlated most with retention were mobile-first. That would add scope.

We chose alert notifications anyway, scoped to email-only in v1 with a mobile follow-up committed for the next cycle.

### Result

Alert notifications shipped in four weeks. 60-day retention for users who enabled alerts within their first week was 2.1x higher than for users who didn't. Mobile alerts shipped six weeks later and brought the adoption rate from 11% to 34%.

The chart type was deprioritized and has stayed deprioritized — no one has asked for it since.

### Learning

I had always deferred data work to analysts because I assumed SQL was their domain. It is — for complex analyses. But for the basic correlation queries that drive product decisions, the two-week queue was costing me information I needed in real time. Now I treat SQL as a core PM skill, not a technical one. The analysis that changed our roadmap took three hours of mediocre SQL and a lot of patience with error messages. I could have done this years earlier.

---

## Story 3: Making the Architecture Call

**Competencies:** Unassisted technical call · Technical co-discovery · Scope discipline
**Context:** Early-stage startup, payments product, 3 engineers, 4 months in

### Situation

We were building a real-time payment status feature — users would see whether a payment was processing, settled, or failed without refreshing the page. The engineering team was split between two approaches: WebSockets (real-time, persistent connection) and polling (periodic HTTP requests). The debate had been going for two sprint planning sessions and was blocking the build.

The technical lead wanted WebSockets. The other two engineers preferred polling — simpler, less infrastructure. Both sides had reasonable arguments. They brought it to me to make a call, which was unusual: architecture decisions had always been engineering's domain.

### Task

I owned the product and the delivery timeline. The decision was genuinely mixed — it wasn't obviously a product question or an engineering question, which is probably why it landed with me. I could have escalated it, tabled it, or asked them to decide. Instead I told them I'd research it and come back the next day.

### Action

I spent four hours reading: the WebSocket vs. polling trade-off literature, our payment processor's webhook documentation, our current infrastructure setup, and two case studies from companies with similar real-time requirements at our scale.

What I found: WebSockets were the right choice at high connection volumes. At our current scale (estimated 200–300 concurrent users at peak), polling every 3 seconds was operationally simpler and nearly indistinguishable in user experience. More importantly, our payment processor's webhook latency averaged 800ms — meaning the "real-time" feel we were optimizing for was already constrained by the upstream delay. WebSockets would deliver updates faster to the client but wouldn't make the overall experience feel faster, because the bottleneck was upstream.

I came back with a recommendation: polling at 5-second intervals in v1, with a flag to switch to WebSockets if we hit 1,000 concurrent users or if the payment processor improved their webhook latency. I documented the reasoning in a one-page decision note.

The technical lead pushed back. I walked through the upstream latency argument — which she hadn't factored in — and she agreed the conclusion followed from it.

### Result

We shipped polling-based real-time status in two weeks. It performed well within the expected user concurrency range. We never hit the WebSockets threshold in the following year.

More importantly: the decision note became a template the engineering team started using for architecture decisions. The "what would change this decision" section — the explicit threshold for when to revisit — became a standard part of their ADR format.

### Learning

I used to think architecture decisions were outside my jurisdiction. This experience taught me they're only outside my jurisdiction if I let them be. The call I made wasn't deeply technical — it was analytical, and I had the access and the time to do the analysis. The engineers hadn't weighted the upstream latency correctly because it wasn't their problem — it was a product constraint. I was the right person to bring that to the table. Now I look for architecture decisions where product constraints are undercounted, because that's where I can add the most value.
