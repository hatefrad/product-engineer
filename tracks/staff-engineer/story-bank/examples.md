# Story Bank Examples — Staff Engineer → Product Engineering

Three stories showing the transition from staff engineer to product engineer in action. Each one demonstrates a moment of crossing the engineering/product boundary with evidence and impact.

*The stories below are illustrative composites, not verbatim accounts.*

---

## Story 1: Killing a Feature Before It Was Built

**Competencies:** Pushed back on a feature for product reasons · Brought user evidence into a technical decision · Cut scope based on user value reasoning
**Context:** Growth-stage B2B SaaS, search team, 3 months into the product engineering transition

### Situation
The PM came to the team with a spec for a "saved searches" feature — users could save search queries and run them later with one click. It had been on the roadmap for two quarters, was well-scoped, and engineering had already estimated it at 3 weeks. The PM was excited. Nobody had questioned it.

### Task
I was the staff engineer on the search team. My job was to implement it. But something felt off about the spec — I wasn't sure we understood *why* users wanted this.

### Action
Before we started implementation, I asked the PM if I could spend two days looking at the data. She agreed, though she seemed surprised I was asking.

I pulled search query logs for the past 90 days and looked at how often users ran the same query more than once. The answer: 94% of queries were unique. The repeat-query pattern we'd imagined — users running the same search over and over — barely existed in practice. I also read through 40 support tickets tagged "search" and found zero mentions of wanting to save queries. What I did find, in 12 tickets, was users asking for better filtering on the results page.

I brought this to the PM with a simple summary: saved searches solves a problem our users almost never have. Better filtering solves a problem 12 users explicitly named and the logs suggest is much more common.

We scrapped the saved searches spec. We built improved filtering instead — in 2 weeks, slightly faster than the original estimate.

### Result
Filtering adoption was 34% in the first month — meaning a third of active users used the new feature within 30 days. The PM cited this as one of the highest-adoption feature releases of the quarter. We also avoided building something that, by the data, would have been used by almost nobody.

More importantly: the PM started sending me user research before writing specs. That relationship changed.

### Learning
I used to assume PMs had already validated the problem. This experience taught me that validation is often thin, and that I have access to data (query logs, system usage patterns) that PMs don't always think to pull. The product-minded move is to check before you build, not after.

---

## Story 2: Writing the Metric Before Writing the Code

**Competencies:** Defined success metrics before shipping · Built something that moved a business metric · Connected a technical investment to a product outcome
**Context:** Early-stage startup, platform team, 5 months into the transition

### Situation
We were rebuilding the onboarding flow — the first-time user experience after signup. The engineering work was clear: rearchitect the step-by-step wizard, improve performance, make it easier to add new steps. The PM had a spec. Engineering had a plan. Everyone was ready to build.

I realized nobody had written down what "working" meant in product terms. We knew what "done" meant technically. We didn't know what "done" meant for the user.

### Task
I volunteered to write the success definition before we started implementation — something I'd never done on previous projects.

### Action
I spent a day talking to the PM and the growth analyst. I asked two questions: what user behavior changes if onboarding is better? And what do we believe is the biggest drop-off point today?

The answers were uncomfortable. The PM's hypothesis was that completion rate would improve. The analyst pulled data and found that 70% of users who started onboarding completed it — that wasn't the problem. The problem was that users who completed onboarding weren't activating: they finished the wizard but never performed the key action (connecting their first integration) that correlated with retention.

We rewrote the success metric: not "onboarding completion rate" but "integration connection within 7 days of signup." Then we redesigned the onboarding flow around that metric specifically — adding a step that prompted users to connect an integration during onboarding, not after.

### Result
Integration connection within 7 days went from 31% to 58% over the following 6 weeks. 30-day retention for users who connected an integration during onboarding was 2.4x higher than for users who connected it later. The CEO referenced this metric in the next board update.

### Learning
Technical "done" and product "working" are not the same thing. I now write the success metric and the failure signal before any implementation starts — not as a formality, but because it changes what we build. If we'd built the original spec (wizard performance + easier steps), completion rate might have gone from 70% to 75% and we'd have called it a success. The metric forced us to see the real problem.

---

## Story 3: The Technical Proposal That Became a Product Strategy

**Competencies:** Connected a technical investment to a product outcome · Identified a product opportunity from a technical vantage point · Co-owned a roadmap decision with a PM
**Context:** Series B company, infrastructure team, 8 months into the transition

### Situation
Our data pipeline had significant reliability issues — roughly 3% of events were being dropped under load, causing inconsistencies in customer-facing analytics dashboards. I had been planning to propose a pipeline refactor as a technical investment: better queue management, retry logic, backpressure handling.

The classic staff engineer move would have been to write a technical RFC and ask for 6 weeks of infra time.

### Task
I decided to try framing this differently — as a product proposal rather than a technical one — to see if it changed how the investment was prioritized and scoped.

### Action
Before writing anything, I quantified the user impact. I pulled the accounts most affected by data drops and mapped them to our customer tier data. The 3% drop rate was distributed unevenly: high-volume enterprise customers were seeing 8–12% data loss because the drops correlated with their traffic spikes. These were our highest-value accounts.

I then talked to two of the affected customers through the CS team. Both had noticed the inconsistencies. One had filed a bug report that had been sitting open for 4 months categorized as "low priority." The other had started exporting raw data into their own BI tool as a workaround — which was a churn signal.

I rewrote my proposal. Instead of "pipeline reliability refactor," it became: "Enterprise data reliability — why we're losing trust with our highest-value accounts and what it costs us." I included the customer quotes, the churn signal, an estimate of the revenue at risk, and then the technical solution.

The VP of Product read it in the same meeting where she had been planning to deprioritize infrastructure work entirely. She moved the project into the next sprint.

### Result
The pipeline refactor shipped in 5 weeks. Data loss dropped from 3% overall to under 0.1%. The customer using the BI workaround removed it and told their CSM they'd regained confidence in the platform. The open bug report was closed and the customer renewed the following quarter.

The more lasting result: the PM started asking me to review support tickets with her monthly, specifically to identify technical issues with product-level impact that were being miscategorized as low-priority engineering work.

### Learning
Technical proposals compete with product proposals for prioritization — and they usually lose, because they're written in the wrong language. Translating a technical problem into user and business terms isn't spin; it's accuracy. The pipeline issue *was* a product problem. I just hadn't described it that way. Now I ask: "who is experiencing this, and what does it cost them?" before I write any significant technical proposal.
