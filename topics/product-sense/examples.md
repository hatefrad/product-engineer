# Product Sense — Worked Examples

Six worked examples showing the 7-step framework applied across different roles and contexts — one through each track's lens, and one for a feature built on a model.

*The examples below are illustrative composites, not verbatim accounts.*

---

## Example 1: Staff Engineer — "Should we build an internal rate-limiting service?"

**Context:** Platform team at a growth-stage SaaS company. Multiple product teams are independently implementing rate limiting in inconsistent ways.

### 1. Clarify

**Question:** Should we build a centralized rate-limiting service, and if so, what scope?
**Constraints:** Platform team has 3 engineers, 2 other platform projects in flight, product teams need this within 6 months.
**Good answer:** A clear build/buy/defer decision with a scoped proposal if "build."

### 2. Segment

- **Product engineers** — currently implementing rate limiting themselves, inconsistently
- **DevOps/SRE** — dealing with incidents caused by rate limit inconsistencies
- **End users** — experiencing degraded service during traffic spikes

**Primary segment:** Product engineers (they're the ones doing duplicate work and creating the inconsistency problem)

### 3. Empathize

**Job-to-be-done:** When I'm building a new API endpoint, I want rate limiting that just works, so I can ship without becoming an expert in distributed rate limiting.

**Current journey:**
1. Engineer needs rate limiting for a new endpoint
2. Searches the codebase for examples from other teams
3. Finds 3 different implementations with different semantics
4. Picks one, copies it, adapts it (usually incorrectly)
5. Ships — problems surface in production 2 weeks later

**Friction:** No canonical implementation, high cognitive load, inconsistent behavior, production incidents.

**Workaround:** Copying-and-modifying existing implementations.

### 4. Define the Problem

Product engineers struggle to implement consistent, correct rate limiting because there is no shared standard or service, which means every team reinvents it with different bugs and operational overhead for SRE.

**Evidence:** 4 incidents in the last quarter traced to rate limiting inconsistencies. 6 separate implementations found in codebase audit.

### 5. Brainstorm

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Document the standard | Write docs, pick one implementation as canonical | Fast, low cost. Doesn't prevent drift or reduce implementation work. |
| Shared library | Extract the best existing implementation into a shared library | Reduces duplication. Still each team's responsibility to integrate correctly. |
| Centralized service (full) | Build a standalone rate-limiting service | Highest consistency and control. Highest build cost, new operational surface area. |
| Buy (e.g. Envoy, Kong) | Use a proxy-layer rate limiter | Fast to adopt if we standardize on a gateway. May require infra changes. |
| Defer | Do nothing until a team explicitly needs it | No cost now. Debt accumulates, incidents continue. |

### 6. Prioritize

**Recommended:** Shared library (option 2), with a documented migration path to a service if we hit the library's limits.

**Why:** 80% of the value of a centralized service (consistency, reduced duplication) at 20% of the cost. A service is the right answer at 10x our current scale; a library is the right answer now. This also teaches us the right abstractions before we build something permanent.

**Ruled out:** Full service — correct direction, wrong time. Buy — requires infra changes we're not ready for.

### 7. Define Success

**Primary success metric:** Zero rate-limiting-related production incidents per quarter.
**Input metrics:** % of new endpoints using shared library (target: 80% in 6 months); number of distinct implementations in codebase (target: 1 within 9 months).
**Failed outcome signal:** Adoption below 50% after 3 months — indicates the library is harder to use than rolling your own.
**Tradeoffs:** The library approach means we're still trusting teams to implement correctly. We'll need a linting rule to flag non-standard implementations.

---

## Example 2: Technical PM — "Should we add bulk export to our analytics dashboard?"

**Context:** B2B SaaS analytics product. Feature has been requested by 12 enterprise customers in the last 6 months.

### 1. Clarify

**Question:** Should we build bulk data export, and if so, what format and scope?
**Constraints:** Engineering has 6 weeks before the next planned release. We have one data engineering team available.
**Good answer:** A build/defer decision with a clear scope if "build."

### 2. Segment

- **Data analysts at enterprise customers** — the primary users of the dashboard
- **IT/data engineering teams** — who set up integrations and data pipelines
- **Executive buyers** — who care about reporting and compliance

**Primary segment:** Data analysts (making the actual export requests)

### 3. Empathize

**Job-to-be-done:** When I'm preparing a monthly report for leadership, I want all my dashboard data in a spreadsheet, so I can format it the way my company needs it.

**Current journey:**
1. Analyst opens dashboard, finds the data they need
2. Takes screenshots or manually transcribes numbers into a spreadsheet
3. Reformats for their internal reporting template
4. Submits report — process takes 2+ hours per report

**Friction:** No export means manual data extraction. High time cost, error-prone.

**Workaround:** Manual copy-paste; some customers using our API to build their own exports.

### 4. Define the Problem

Enterprise data analysts struggle to use dashboard data in their existing reporting workflows because there is no bulk export functionality, which means they spend hours on manual work and are at risk of transcription errors.

**Evidence:** 12 enterprise customer requests in 6 months. Two churned customers cited lack of export in exit interviews. API usage for export-like patterns up 40% QoQ.

### 5. Brainstorm

| Option | Description | Trade-off |
|--------|-------------|-----------|
| CSV export (current view) | Export whatever the user is currently viewing | Fast to build, solves immediate pain. Limited for large datasets. |
| CSV export (full dataset) | Export all data for a given date range | Higher value. More complex for large data volumes. |
| Excel export | Export with formatting, charts | Higher fit for analyst workflow. Significantly more build complexity. |
| Scheduled email export | Send a CSV on a schedule | Solves the recurring report use case. New delivery surface area. |
| API improvements | Better docs + examples for existing API | Zero UI work. Only helps technical users; doesn't solve analyst pain. |

### 6. Prioritize

**Recommended:** CSV export (full dataset, option 2), with a 10k row limit in v1.

**Why:** Solves the core job-to-be-done for the primary segment. Excel formatting is a nice-to-have that 20% of analysts want; a CSV unblocks 80%. The 10k row limit lets us ship in 6 weeks and observe actual usage patterns before we optimize the pipeline for large volumes.

**Ruled out:** Excel export (3x the complexity for marginal gain); scheduled export (worth doing, but separate initiative).

### 7. Define Success

**Primary success metric:** Reduction in time analysts spend on monthly reporting (target: 50% reduction, measured via NPS follow-up survey).
**Input metrics:** % of enterprise users using export within 30 days of feature launch (target: 60%); support tickets mentioning manual data extraction (target: -70%).
**Failed outcome signal:** Adoption below 30% — may indicate the UX is unclear or the row limit is too restrictive for real use cases.
**Tradeoffs:** CSV doesn't map cleanly to every analyst's reporting template. Some customers will still want Excel. We're deliberately accepting that in v1.

---

## Example 3: Founding Engineer — "Should we build the QuickBooks integration our biggest customer keeps asking for?"

**Context:** Seed-stage startup (8 people, no PM) building scheduling software for small field-service businesses. The largest customer has asked three times for a QuickBooks integration.

### 1. Clarify

**Question:** Should we build a QuickBooks integration now, and if so, how deep?
**Constraints:** Two engineers on product work; no PM. Runway means anything we build must help close or retain revenue within a quarter.
**Good answer:** A build/defer decision, plus what evidence would change it.

### 2. Segment

- **Office managers at existing customers** — schedule jobs, invoice customers, chase payments
- **Owner-operators at prospects** — do everything themselves, judge tools on setup time
- **The loud customer** — our largest account, with a bookkeeper and sophisticated workflows

**Primary segment:** Office managers (the repeatable business; the loud customer may be an outlier)

### 3. Empathize

**Job-to-be-done:** When a job is completed, I want the invoice in our books without retyping it, so I can get paid faster and close the month cleanly.

**Current journey:**
1. Technician marks job complete in our app
2. Office manager retypes the details into QuickBooks
3. Creates and emails the invoice
4. Cross-checks our records against QuickBooks at month end
5. Discrepancies take hours to trace

**Friction:** Double data entry on every job, reconciliation errors, delayed invoicing.

**Workaround:** Manual retyping; one customer pays a bookkeeper to import CSV exports.

### 4. Define the Problem

Office managers at small field-service companies struggle to get completed jobs into their accounting system because our product doesn't connect to it, which means every job is entered twice and month-end reconciliation eats a full day.

**Evidence:** Mom Test-style calls with 6 of 15 customers: 5 describe re-entry as routine cost, 2 pay for a workaround. The loud customer is an outlier on sophistication, not the problem.

### 5. Brainstorm

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Full two-way sync | Sync jobs, invoices, payments both ways | Solves everything. Months of work; permanent sync-conflict support burden. |
| One-way invoice push | Push completed jobs into QuickBooks as draft invoices | Solves the double-entry core. Doesn't cover payments or reconciliation. |
| CSV export | Structured export formatted for QuickBooks import | A week of work. Still manual; helps bookkeepers more than office managers. |
| Zapier connector | Expose webhooks; a no-code layer does the mapping | Fast. Setup burden lands on our least technical users. |
| Defer | Revisit after the next fundraise | Zero cost now. Risks churn at our largest account. |

### 6. Prioritize

**Recommended:** One-way invoice push (option 2), scoped to draft invoices only.

**Why:** It attacks the highest-friction step — double entry — and is the fastest path to learning whether the integration drives retention and sales. Two-way sync is the eventual answer if this works; building it first bets a quarter of runway on an unvalidated assumption.

**Ruled out:** Full sync — right destination, wrong first step. CSV export — relocates manual work instead of removing it.

### 7. Define Success

**Primary success metric:** % of completed jobs invoiced through the integration at connected customers (target: 70% within 60 days).
**Input metrics:** Customers connected in the first month (target: 8 of 15); integration mentions in sales calls that convert.
**Failed outcome signal:** Customers connect but keep retyping — the mapping doesn't fit their books; the real need is deeper sync.
**Tradeoffs:** No payments or reconciliation in v1. The loud customer stays partially unsatisfied — accepted to ship this quarter.

---

## Example 4: Engineering Manager — "Should we build an in-app notification center?"

**Context:** EM of a 6-engineer team at a B2B expense-management company. The PM's draft roadmap includes a notification center requested by sales; the team is skeptical.

### 1. Clarify

**Question:** Should we spend a quarter on a notification center — and is it solving the right problem?
**Constraints:** 6 engineers, one quarter, a competing project (approval-flow performance). The output is a position for the PM, not a unilateral call.
**Good answer:** A recommendation — build, reshape, or replace — with the user problem made explicit.

### 2. Segment

- **Approvers (finance managers)** — approve expense reports, live mostly in email
- **Submitters (employees)** — file expenses, want to know when they're paid back
- **Admins** — configure policies, care about audit trails

**Primary segment:** Approvers (both sales requests and support data trace to approval delays)

### 3. Empathize

**Job-to-be-done:** When expense reports are waiting on me, I want to know without hunting, so I can keep reimbursements moving and stop being the bottleneck.

**Current journey:**
1. Approval request email lands in the approver's inbox
2. It gets buried among dozens of other notifications
3. Submitter waits, then pings the approver on Slack
4. Approver logs in and clears the backlog in one batch
5. Cycle repeats the next week

**Friction:** Approvers live in email, not our product; our emails lose the inbox battle.

**Workaround:** Submitters chase approvers manually; some finance teams run a weekly "approval hour".

### 4. Define the Problem

Approvers struggle to act on pending expense reports promptly because requests reach them in a channel where they're easily buried, which means reimbursement cycles stretch and submitters lose trust.

**Evidence:** Tickets mentioning "stuck" approvals up 30% in two quarters. Median approval time: 4.2 days — 80% of it time-to-first-view. In five customer calls, approvers asked to approve without logging in, not for notifications.

### 5. Brainstorm

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Notification center | In-app inbox for all product notifications | Matches the roadmap line. Doesn't help users who never open the app. |
| Approve from email | Action buttons in the notification email itself | Attacks time-to-first-view directly. Email-client quirks; needs security review. |
| Slack/Teams approvals | Approve from a chat integration | Meets approvers where they are. Only covers customers on those platforms. |
| Digest + escalation | Daily summary email with aging and escalation | Cheap. Softens the symptom without removing the step. |
| Approval-flow performance | The competing project — a faster approvals page | Real but secondary; the delay is upstream. |

### 6. Prioritize

**Recommended:** Approve from email (option 2); Slack approvals as fast-follow if adoption confirms the pattern.

**Why:** The evidence points at where approvals reach approvers, not at a missing in-app surface — a notification center serves users already logged in, the ones without the problem. Approve-from-email is a third of the cost and acts on time-to-first-view.

**Ruled out:** Notification center as scoped — a solution inherited from sales calls without a named problem. Digest emails — noise without removing the login step.

### 7. Define Success

**Primary success metric:** Median time from approval request to decision (baseline: 4.2 days; target: under 1 day).
**Input metrics:** % of approvals actioned from email (target: 50%); tickets about stuck approvals (target: -40%).
**Failed outcome signal:** Email actions below 15% after 6 weeks — deliverability or trust issues, or inboxes more broken than we think.
**Tradeoffs:** Sales loses a demo-friendly feature short-term; the notification center gets revisited once the approval metric moves — or doesn't.

---

## Example 5: Designer — "Should we turn our empty home screen into an interactive first-habit builder?"

**Context:** Consumer mobile habit-tracking app. A designer owns the home surface end-to-end. New users land on an empty home screen with a "Add your first habit" button that few of them press.

### 1. Clarify

**Question:** Should we replace the static empty home screen with an interactive builder that walks a new user through creating their first habit?
**Constraints:** The designer can build a working version; hardening takes one engineer about a week. Ship this cycle or defer a quarter.
**Good answer:** A build/defer decision, scoped if "build."

### 2. Segment

- **Brand-new users** — just installed, no habits, deciding in the first minute whether this app is for them
- **Returning lapsed users** — reopened after weeks to a near-empty home screen
- **Power users** — many habits; never see the empty state

**Primary segment:** Brand-new users (the empty screen is their first real moment, and where activation is decided).

### 3. Empathize

**Job-to-be-done:** When I open a habit app for the first time, I want to feel a quick win, so I believe it can actually change my routine.

**Current journey:**
1. User finishes signup, lands on a blank home screen
2. Taps "Add your first habit" and hits an empty form: name, frequency, reminder, icon
3. Abandons at the form, or creates a throwaway habit and never returns

**Friction:** The blank screen offloads all the work onto a user with no momentum.

**Workaround:** Some create a joke habit to get past the wall; most just leave.

### 4. Define the Problem

Brand-new users struggle to set up their first habit because the empty home screen asks them to define everything from scratch at the moment they have the least momentum, so many never create a real habit and churn in the first session.

**Evidence:** 61% of new users never create a habit that survives 48 hours. Session recordings show hesitation on the empty form. Day-1 retention is 24%.

### 5. Brainstorm

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Interactive builder | A guided flow suggesting common habits with details pre-filled | Highest activation potential. Most to design and build. |
| Template gallery | A grid of prebuilt habits to tap and adopt | Fast to build. Less guided; choice can still overwhelm. |
| Prefilled example habit | Seed one editable sample habit on the home screen | Cheap. May feel fake or get deleted without teaching anything. |
| Copy-only fix | Rewrite the empty state to be warmer and clearer | Trivial. Doesn't remove the blank-form work. |
| Defer | Leave the empty state; revisit next quarter | No cost now. Activation keeps leaking. |

### 6. Prioritize

**Recommended:** Interactive builder (option 1), scoped in v1 to three suggested habits the user can accept in one tap.

**Why:** It attacks the real problem — the blank-slate burden at the lowest-momentum moment. The template gallery is a lighter cousin worth folding in as the builder's second step, and because the designer can build the working version, the cost is smaller than it looks.

**Ruled out:** Copy-only fix (softens the wall without removing it); prefilled example (risks feeling fake).

### 7. Define Success

**Primary success metric:** % of new users with a habit that survives 48 hours (baseline: 39%; target: 60% within 60 days).
**Input metrics:** First-habit creation rate in session one (target: 70%); taps on a suggested habit vs. the blank form.
**Failed outcome signal:** Creation rises but 48-hour survival doesn't — users accept a suggestion that doesn't fit their life.
**Tradeoffs:** Suggested habits bias users toward common ones; we accept less personalization in v1 to remove the blank-slate wall.

---

## Example 6: A Model-Backed Feature — "Should we add an AI assistant that answers customer questions from our help docs?"

**Context:** B2B invoicing product, 60-person company, support team of five. The CEO has seen a competitor's chatbot and asked for one. The request reaches the product engineer who would build it as "build a docs chatbot."

### 1. Clarify

**Question:** Should we build a model-backed assistant that answers customer questions, and if so, for which questions and with how much autonomy?
**Constraints:** Two engineers for a quarter. Support answers within four hours today. Wrong answers about tax or payment settings can cost a customer money.
**Good answer:** A build/narrow/defer decision, with the simplest option that would help and what evidence would change it.

### 2. Segment

- **Bookkeepers at customer companies** — daily users, ask precise questions about settings and exports
- **Business owners** — occasional users, ask "why did this happen?" about a specific invoice or payment
- **Support agents** — answer both, and already search the help docs to do it

**Primary segment:** Bookkeepers (highest question volume, and their questions are the most often answerable from the docs)

### 3. Empathize

**Job-to-be-done:** When I hit something I don't know how to do, I want the right steps for my account right away, so I can finish the month's invoicing without waiting on a ticket.

**Current journey:**
1. Bookkeeper gets stuck on a setting or an export
2. Searches the help center; the search matches on keywords and often returns the wrong article
3. Opens a ticket and switches to other work
4. Gets an answer hours later, usually a link to an article that existed all along
5. Returns to the task, having lost the thread

**Friction:** The answer exists but can't be found. The wait breaks the task.

**Workaround:** Asking a colleague; keeping a personal document of links to help articles.

### 4. Define the Problem

Bookkeepers struggle to find the right help article at the moment they're stuck because help search matches keywords instead of questions, which means questions the docs already answer become tickets with a wait of up to four hours.

**Evidence:** Read 200 recent tickets: 110 were answered with a link to an existing article. 50 needed account-specific data the docs don't hold. 40 were about tax or payment behavior, where agents check the account before answering.

### 5. Brainstorm

| Option | Description | Trade-off |
|--------|-------------|-----------|
| Chat assistant that answers anything | Model answers every question from docs and account data | Matches the request. Wrong answers on tax and payments are costly and hard for the customer to spot. |
| Answer with sources, docs questions only | Model answers how-to questions, quotes the article, links to it; hands off everything else | Covers about half of tickets. Needs a reliable way to decline. |
| Better search | Semantic search over help articles, shown where users get stuck | No generated text to be wrong. Users still read the article themselves. |
| Suggested article for agents | Model proposes the article to the agent, who sends it | Speeds up replies. Customer still waits for a person. |
| Defer | Fix the ten most-linked articles' titles so keyword search finds them | A few days' work. Helps only the top questions. |

### 6. Prioritize

**Recommended:** Better search first (option 3), shipped in two weeks, then answers with sources for docs questions only (option 2), with tax, payment, and account-specific questions handed to support.

**Why:** Search addresses the stated problem (the answer exists and can't be found) without generating text that could misstate the article. It can still return the wrong article. Its query logs give real questions to build option 2's evaluation set from, once each has an expected answer. Answers with sources add speed where a mistake is cheap to check, because the article is one click away.

**Ruled out:** Answer-anything assistant — 40 of the 200 sampled tickets are tax and payment questions, where a confident wrong answer could cost the customer money and be hard to catch in time. Agent-side suggestions — useful, but the customer's wait is the problem.

### 7. Define Success

**Primary success metric:** Share of help searches on docs-answerable questions that end with no ticket in the next 24 hours. Measure the baseline for two weeks before launch. The ticket sample can't supply it, because every question in it became a ticket. Target: halve the share that still leads to a ticket, within 60 days of launch.
**Input metrics:** Searches that end in an article view and no ticket within an hour; for generated answers, share where the user opens the source, and share followed by a ticket anyway.
**Failed outcome signal:** Usage climbs while the primary metric stays flat. Read the tickets opened after an answer was shown to find what was missing.
**Tradeoffs:** Customers with tax and payment questions still wait for a person. The feature will look less impressive than the competitor's chatbot, and that was accepted to avoid wrong answers about money.
