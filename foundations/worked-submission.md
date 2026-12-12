# Worked Submission: The Teamloft Invitation Case

> **Read this after you've finished Unit 6.** This page includes the rollout results and a decision based on them. If you read it first, the case stops testing your judgment.

> **Simulated case.** All evidence is invented for teaching; see the [case overview](case/).

This is one complete submission for all six units, written by a learner working alone from the supplied evidence. Each output is followed by a short **reasoning** note: why the author made the choices they did, including choices that weren't obvious. It's one defensible path, not the answer key. The [rubric](rubric.md) lists other conclusions that earn full credit.

---

## Unit 1: Problem brief

**Who is struggling, at which step:** invited teammates who have opened the invitation and are trying to join, at the account step, when their invitation has expired or the page doesn't recognize the account they already have.

**Problem statement:** Invited teammates who open their invitation and want to join struggle to get into the workspace when the invitation has expired or they already have a Teamloft account, because the page offers no way forward without the inviter's help, which means people who have already decided to join are lost. In four weeks, 680 of the 1,060 recipients who hit the expired page and 350 of the 640 who hit "account already exists" did not join within 14 days.

### Observations

| # | Observation | Source | Unit |
|---|-------------|--------|------|
| 1 | 4,160 of 10,400 (40.0%) never opened the invitation page | Funnel | unique recipients |
| 2 | Open rate 55.0% at company domains vs 67.4% at consumer webmail | Funnel | unique recipients |
| 3 | 15 of 40 invitation tickets: "email not received" | Tickets | tickets |
| 4 | Found the email in quarantine two weeks later; didn't click | R1 | — |
| 5 | Ignored an email from a noreply address with no sender name | R3 | — |
| 6 | Invited people "who probably won't ever use it" | S5 | — |
| 7 | 1,060 recipients (17.0% of openers) first opened after expiry; 380 eventually joined | Funnel | unique recipients |
| 8 | Saw "expired" on Monday; didn't want to ask the manager | R5 | — |
| 9 | Two Friday invitees found "dead" links on Monday | S1 | — |
| 10 | 640 recipients got "account already exists"; 290 (45.3%) joined | Funnel | unique recipients |
| 11 | Form cleared; *Sign in* led to an old workspace; joined on the third try | R2 | — |
| 12 | Existing account under a personal address; invite to work address; gave up | R7 | — |
| 13 | Couldn't tab to *Create account*; submitted by pressing Enter | R6 | — |
| 14 | 11 tickets "link expired", 8 "account exists / wrong workspace" | Tickets | tickets |
| 15 | 1,652 recipients reached an account step but didn't join within 14 days | Funnel | unique recipients |

### Explanations considered

| Explanation | Supporting | Against / missing | Confidence |
|-------------|-----------|-------------------|------------|
| **Reach:** recipients don't receive, notice, or trust the email | 1, 2, 3, 4, 5 | Some non-openers never meant to join (6). The domain gap could reflect intent, not filtering. We can't see inbox placement at all. | Moderate that it's a large loss; weak on which cause |
| **Dead ends after opening:** recipients who want to join hit expiry, account conflicts, or inaccessible controls | 7–14 | Small interview sample. The 1,652 lost at the account step aren't broken down by reason. | Strong that the dead ends exist and lose people; moderate on total size |
| **Low-intent invitations:** some invitations were never going to convert | 6 | One owner said so; nothing measures it | Weak |

### Assumptions

| We're assuming... | Why it matters | How we'd check |
|-------------------|----------------|----------------|
| People who hit the expired page still wanted to join | Otherwise fixing the page recovers no one | Repeat visits to the expired page within 24 hours; R5 suggests yes |
| "Account already exists" recipients are mostly the right person with an old account | Determines whether in-page sign-in is safe and useful | How many later joined with that same account (R2 did) |
| Email reach is at least partly outside our control | Affects how much a template change could recover | Ask the email platform for inbox-placement data by domain |

### What we don't know

Why 810 recipients opened a valid page and left without reaching an account step (1,260 minus the 450 whose invitations expired and were never re-sent). How the 4,160 non-openers split between "never received," "ignored," and "never intended."

> **Reasoning.** Reach is the bigger raw loss (4,160 recipients never opened the page, against up to 1,030 unique recipients lost at the two dead ends; someone can hit both, so the true number may be lower), and I nearly framed that problem instead. I didn't, for two reasons. First, it's the least observable loss: I can't tell spam from indifference from low intent, and S5 says some of it is low intent. Second, the dead-end recipients have already shown intent by clicking, the flow they're stuck in is entirely mine, and every failure is visible. I'd investigate reach second, starting with the inbox-placement question. If inbox data showed most company-domain invitations landing in quarantine, I'd reverse this order.

---

## Unit 2: Metric definition

**Why not the dashboard tile:** the tile divides joins (4,140) by emails sent (15,600). Resends and re-invites inflate the denominator 1.5 times over the 10,400 people actually invited. The numerator includes 1,050 shareable-link joins that never involved an invitation email. And it counts by calendar date, so it mixes February invitations with March joins. Each of these pulls it away from "did invited people get in?" A change that encouraged resends would *lower* the tile without changing anything for recipients.

**Primary metric: 7-day invitation join rate**
- **Unit of analysis:** a unique recipient (`workspace_id` + `recipient_email_hash`).
- **Numerator:** recipients with a `member_joined` event where `join_method` = `email_invite`, linked by `invitation_id` to any of that recipient's invitations, within 7 days (168 hours) of their first `invitation_created`.
- **Denominator:** recipients whose first `invitation_created` falls in the analysis period.
- **Exclusions:** internal and test workspaces. Bounced recipients stay in: they're part of the problem even if this cycle can't fix them.
- **Baseline:** 29.0% (3,016 of 10,400, March cohort). Secondary: 14-day rate, 32.0%.
- **Smallest effect worth acting on: +3 percentage points (29% → 32%).** At about 2,600 recipients a week, that's roughly 78 more teammates joining every week. If the lift is at least that large, the acceptance flow deserves another cycle. If it's smaller, I'd keep the fixes, which are fixes regardless, and move the next cycle to email reach.

**Guardrail: early removal rate**
- **Definition:** members who joined through an email invitation and were removed by an owner or admin (`member_removed`, `removed_by` ∈ {`owner`, `admin`}) within 7 days of joining ÷ members who joined through an email invitation.
- **Baseline:** not in the Stage 1 evidence. It's computable from existing events, so I'd query it before launch.
- **Concerning threshold:** more than double the control rate, or above 3%.
- **Why this one:** the main way a smoother join could hurt someone is the *wrong* person getting in. Removal soon after joining is the closest available proxy.

**Events used**

| Metric part | Event(s) | Properties / filters | Deduplicate on |
|-------------|----------|----------------------|----------------|
| Denominator | `invitation_created` | first per recipient | `workspace_id` + `recipient_email_hash` |
| Numerator | `member_joined` → `invitation_created` | `join_method = email_invite`; joined via `invitation_id` | recipient (as above) |
| Guardrail | `member_joined`, `member_removed` | `removed_by` ∈ {owner, admin}; ≤ 7 days apart | `workspace_id` + `user_id` |

**Instrumentation gaps:** `send_reason` on `invitation_sent`, so resends can be separated in diagnostics; `email_matches_invitation` on `member_joined`, needed if we allow joining under a different address; and a server-side signup error event, because the browser event drops network failures.

> **Reasoning.** I chose 7 days over 14 for speed: with a 72-hour expiry and a day or two for a re-invite, most recoverable joins land within a week. The cost is missing late joiners. Between days 7 and 14 the baseline rises from 29.0% to 32.0%, so a change that only sped up joining would look better at 7 days than it really is. I'll report 14-day numbers as secondary when they're available.

---

## Unit 3: Decision memo

**TL;DR:** Spend this cycle fixing the dead ends after a recipient opens the invitation. Submit the email change as its own test next cycle, once we know whether the email platform can vary templates by workspace.

**Problem:** see the Unit 1 brief. Recipients who've chosen to join are lost at expiry and account conflicts.

| | A: Fix acceptance dead ends | B: Email sender name and subject (H) | Defer: measure first |
|---|---|---|---|
| What it is | C + D + A/B + E: sign-in in place, a new link from the expired page, accessible errors, retry-safe submit | Inviter's name in the sender and subject line | G (instrumentation), plus a week of inbox-placement checks and non-opener outreach |
| Reach (unique recipients, per 4 weeks) | Up to 1,700 hit the two dead ends (1,060 expired + 640 account-exists, possibly overlapping), and up to 1,030 unique recipients didn't join (680 + 350; anyone who hit both is counted twice). Recoverable: perhaps a third to a half of those. | Up to 4,160 non-openers, but only those who received the email and ignored it. Unknown share; R3 is one case. | None directly |
| Key assumption | People at the dead ends still wanted to join | Non-opening is mainly about recognizing the sender, not delivery or intent | Better measurement would change the choice between A and B |
| Confidence | Moderate–high | Low–moderate | — |
| Cost | ~7 days | 0.5 day + ~5 days of review; one template slot | ~3 days |
| Reversible? | Yes, behind a flag | Yes, but it can't be flagged per workspace as far as we know | Yes |
| What we'd learn | Size of the dead-end loss, with a randomized estimate | Only a before/after read, unless templates can vary by workspace | How the reach loss splits |

**Recommendation:** A. Its assumption is the best supported (four interviews, two ticket themes, and the funnel all point the same way). It sits entirely in code I own, and it can be measured with a randomized rollout. B could have larger reach, but its assumption rests mainly on R3, and as far as we know it could only be measured before and after. Deferring buys clarity on B, not on A, where we already know enough to act.

**Strongest argument against:** B is nearly free in engineering time, and the biggest loss is upstream. Doing A first may leave the largest number of people untouched.

**What would change my mind:** if the email platform reports that most company-domain invitations land in quarantine (an R1 problem, not an R3 problem), the reach loss is both larger and more fixable than I've assumed. I'd still ship A, but I'd escalate deliverability ahead of everything else next cycle.

**The ask:** approval to spend 20 April – 1 May on A, and security's 30-minute review if the scope includes joining under a different address.

> **Reasoning.** The attractive option I dropped was **doing A and B together**, since B costs half a day. Randomizing A by workspace would still protect A's estimate, because an email change would affect both arms. But B itself would only get a before/after read, which can't separate it from seasonality. The reach question is the largest unknown in the case, and it deserves a cleaner test.

---

## Unit 4: Annotated flow and scope

| Path | Today | Severity | Reach | Proposed | In? |
|------|-------|----------|-------|----------|-----|
| Normal path | Works; email locked | — | 3,328 joined in 14 days | Unchanged | — |
| Keyboard only | *Create account* unfocusable; Enter in password works | Major | Unknown; R6 | Real button (A) | Yes |
| Validation error | Banner at top, focus at top, not announced; password cleared | Major (screen readers) / Minor | Unknown; no field-level data | Inline errors, a focused summary, name kept (B) | Yes |
| Email already has an account | Form cleared; generic sign-in loses the invitation | Blocker (no visible way forward) | 640 per 4 weeks; 350 didn't join | Password-only sign-in on the invitation page, then join (C) | Yes |
| Expired invitation | Dead end; "ask the inviter" | Blocker | 1,060 per 4 weeks; 680 didn't join | "Send a new link to `d•••@acme.example`" (D) | Yes |
| Connection failure on submit | "Try again"; the retry may hit "account exists" and leave an account with no membership | Blocker (lasting damage, traced through the server) | 23 accounts per 4 weeks, from server logs | Retry-safe submit (E) | Yes |
| Signed in under a different address | "Sign out and use that address" → a second account | Major | R7; no count | Join with the existing account (F), behind its own kill switch | Yes, last in, first out |

**Scope: invitation acceptance**
- **Appetite:** 10 working days, one engineer.
- **In this version:** A (0.5), B (1), C (2), D (1.5), E (2), F (1.5), G (1). **Total: 9.5 days, 0.5 buffer.** If anything slips, F is cut first: it carries the most risk and needs security sign-off.
- **Not this version:** H (email, queued for its own test), I (blocked until June), J (S3 said typing addresses was fine), K (visual only; nothing in the evidence points at it).
- **Instrumentation included:** G. Without `email_matches_invitation`, F's guardrail can't be monitored.

> **Reasoning.** At first I rated the connection failure as Major, because the toast says "Try again." Then I traced the server path: the account commits before the membership, so a retry hits "account exists" and leaves an account with no membership that can't recover. That's the worked example in the [flow evaluation lesson](../topics/execution/04-evaluating-a-flow-before-release.md), and I agree with it. The browser event undercounts this failure, so the 23 orphaned accounts from server logs are the better reach figure. I included F because R7's case is real and cheap to fix. But it's the one change that can let the wrong person in, so it gets its own kill switch and its own guardrail breakdown.

---

## Unit 5: Rollout and instrumentation plan

- **Release shape:** a two-day safety ramp at 5%, then a 50/50 randomized split by workspace, then 100% after the decision.
- **Assignment unit:** workspace. Owners see the member list and resend invitations, so recipients in the same workspace aren't independent. Splitting recipients within a workspace would also give an owner two different behaviors.
- **Analysis population:** recipients whose first invitation falls in the enrollment period. Recipients from ramp days are excluded.
- **Primary:** 7-day invitation join rate (Unit 2). **Smallest effect worth acting on:** +3 points.
- **Detectable effect:** with p = 0.29 and n recipients per arm, the per-recipient MDE is 2.8 × √(2 × 0.29 × 0.71 / n).

  | Enrollment | n per arm | MDE (per recipient) | With design effect 1.4 |
  |-----------|----------:|--------------------:|-----------------------:|
  | 2 weeks | ~2,600 | 3.5 points | 4.2 points |
  | 3 weeks | ~3,900 | 2.9 points | 3.4 points |
  | 4 weeks | ~5,200 | 2.5 points | 2.9 points |

- **What I'll do about the gap:** enroll for **3 weeks**, accepting a detectable effect of about 3.4 points, slightly above the 3-point threshold. Most of this scope fixes broken states (A–E) that I'd keep whatever the lift turns out to be, so the test mainly needs to answer two questions. Is the lift roughly at or above 3 points, or much smaller? And is F's risk acceptable? A fourth week would withhold those fixes from about 1,300 more control recipients to sharpen an estimate whose main use is choosing the next cycle. I'll report that a true +3 could come back with an interval reaching below 3.
- **Dates (2026):**
  - safety ramp at 5%: Mon 4 – Tue 5 May
  - enrollment: Wed 6 – Tue 26 May
  - join observation ends: Tue 2 Jun
  - guardrail observation ends: Tue 9 Jun (the last joiners can be removed up to 7 days after joining; the flag stays at 50% until the review)
  - primary and guardrail analyzed once: Wed 10 Jun
- **Stop conditions** (checked daily; I'm on point; flag off within 15 minutes of a trigger):
  - Server error rate on invitation submissions above 1% over any rolling 3 days (about 500 submissions per arm) → whole flag off. A single day has fewer than 200 submissions per arm, so one or two errors would swing a daily rate past 1% by chance.
  - Three or more server errors in any single hour → whole flag off. A normal hour has well under 30 submissions, so this is an outage signal, not a rate.
  - Treatment early-removal rate above 3.0% with at least 15 removals → pause and review with security within one working day.
  - Any confirmed report of someone joining a workspace they weren't meant to → F's kill switch off immediately.
  - The primary metric is **not** a stop condition. It's analyzed once, on 10 June.
- **Pre-launch checks:** in staging, trigger each path and confirm the events. `send_reason` = `self_serve` on a new-link request. `email_matches_invitation` = false on an F join. The server-side error event fires when the request is killed after the account commits. The retry produces one `member_joined`, not two.
- **Prediction (dated 2026-05-01):**
  - Primary: +4 points (range +2 to +6).
  - Guardrail: up slightly, from about 1% to about 1.5%, mostly through F.
  - Above +6 → keep everything; reach next.
  - Inside the range → keep; reach next.
  - Below +2 → keep the fixes and investigate which path didn't recover people.
  - Guardrail above 3% → F off.

> **Reasoning.** My first draft analyzed everything on 3 June, the day after the last join window closed. But the guardrail measures removals within 7 days of *joining*, and someone first invited on 26 May can join on 2 June. The guardrail isn't complete until 9 June, so the review moved to 10 June. Enrollment length and guardrail follow-up are separate decisions; only the second needed the extra week.
>
> It was tempting to quietly raise the threshold to 3.4 points so the test would look adequately powered. I didn't, because the threshold comes from the decision, not from the traffic. Instead the plan records the mismatch and why I accepted it.

---

## Unit 6: Decision note, 10 June 2026

**Prediction vs result:** I predicted +4 points (+2 to +6). The result was **+5.4**, inside my range and above my point estimate. I predicted the guardrail would rise to about 1.5%. It rose to **2.2%**, and nearly all of the increase came from F. I underestimated F's risk.

**Hypothesis:** removing the dead ends after a recipient opens the invitation raises the 7-day invitation join rate by at least 3 points.

**Primary metric:** 7-day invitation join rate. Control 30.8% (1,207 / 3,915), treatment 36.3% (1,404 / 3,870): **+5.4 points**. The approximate 95% interval using the historical design effect is **+2.97 to +7.93**. I use it rather than the per-recipient interval because randomization was by workspace, but it's an approximation: the 1.4 comes from earlier analyses, not from this rollout's data. The release clearly improved joins, but the data remain compatible with a true lift just below my 3-point threshold. Control (30.8%) ran 1.8 points above the March baseline (29.0%), so a before/after comparison would have reported +7.3. The old dashboard tile would have shown about +3.0. Neither is the right number.

**Guardrail:** early removal rose from 1.2% (15 / 1,207) to 2.2% (31 / 1,404). The counts are small and removals can cluster within workspaces, and there's no workspace-level analysis for this outcome, so I read them descriptively rather than claiming the difference is or isn't real. By path: matched-address joins 1.0% (13 / 1,260), no worse than control. Different-address joins (F) **12.5% (18 / 144)**. Of those 18, 7 were re-invited at the work address within 48 hours and joined with it, which looks like address confusion. **11 have no explanation.**

**Stop conditions.** During enrollment, the highest rolling three-day server error rate was 0.60% and the highest hourly count was one. Both stayed below my thresholds. The team reports that the removal rule never fired during enrollment. I can verify the 11 May reading: 3.3% with six removals fell short of the 15-removal minimum. To check the other days independently, I need the highest daily rate among days with at least 15 removals.

The case gives no count of confirmed unintended joins. The 11 unexplained removals are a reason to ask security for the incident log. The monitoring table also ends on 26 May. Before expanding, I'll check confirmed incidents across the rollout and review the error and removal checks through 10 June, including the two weeks the flag stayed at 50% after enrollment closed.

**In the same units, per 1,000 invited recipients:** joins 308 → 363 (**+54**, from the unrounded rates). Early removals 3.8 → 8.0 (**+4.2**). Of the 8.0, F accounts for 4.7, and 2.8 are the unexplained cases.

**Confidence in causation:**
- **High** that the release as a whole raised the 7-day join rate: randomized by workspace, the split checks out, same dates in both arms.
- **Low** on which change did what.
- **Low** on why F's joiners were removed. The F breakdown isn't randomized, and some of the 144 would probably have joined with their invited address without F.

**Decision: revise.**
- Target Thu 11 June for rolling A–E and G to 100%, pending the monitoring and incident review. If evidence is missing or a trigger needs investigation, hold expansion.
- Turn F off with its kill switch the same day.
- Next cycle, add a one-time code sent to the **invited** address before a different-address account can join (estimate about 1.5 days). R7-type users can still join, because the code goes to the work inbox they control, but a forwarded link no longer works for someone else. Relaunch F at 50% with the same guardrail.

**Rejected alternative: keep everything at 100% now.** It's attractive. The primary clears zero comfortably, the overall guardrail difference is about one point on small counts, and 7 of the 18 removals look benign. I rejected it because the 11 unexplained removals sit in the one path where the wrong person can read workspace content before anyone notices, and removal doesn't undo that. Turning F off is cheap by comparison. At most about 37 joins per 1,000 recipients came through F, and some of those people would have joined with their invited address anyway, so the true loss while F is off is smaller.

I also rejected a full rollback. Matched-address joins show no guardrail signal, and A–E fix states that were broken for everyone.

**Remaining uncertainty:**
- How much of the lift each change produced.
- Whether the lift holds at 14 days or partly reflects faster joining.
- Whether the 11 were intrusions or owner tidy-ups.
- How much the code step will cost F in completed joins.

**What would change this decision:**
- If support's follow-up shows the 11 were the intended people (duplicates, or owners preferring the work address), I'd re-enable F without the code and improve the "joined as / invited as" label instead.
- If the different-address removal rate stays far above the matched rate after the code step, forwarding wasn't the cause. I'd keep F off and investigate.
- If 14-day data shows most of the gap closing, the lift is smaller than reported, and I'd move the next cycle to email reach sooner.

**Next actions:**
- Thu 11 Jun: turn F off, review the monitoring and incident records with security, and record whether A–E and G can expand (me).
- By Wed 17 Jun: support reviews the 11 removals with the owners (support lead + me, 2 hours).
- Next cycle: the code step and F relaunch (me).
- By Fri 19 Jun: ask the email platform whether templates can vary by workspace, to test H properly (me).

**What we learned:** removing the dead ends after opening raised 7-day joins by about 18% in relative terms (30.8% → 36.3%), and it was worth the cycle. Making identity more flexible was the only part that carried real risk, and our guardrail only caught it because we had planned the address breakdown in advance.

---

## How this submission scores

| Criterion | Score | Where it shows |
|-----------|-------|----------------|
| Use of evidence | 2 | Unit 1 separates observations from explanations, cites sources and units, and argues against its own choice. Unit 3's reach figures are discounted honestly. |
| Metric correctness | 2 | Unit 2 deduplicates by recipient, anchors the window to the first invitation, filters the join method, and explains the dashboard gap. Unit 5 computes the MDE with the design effect. |
| Tradeoff reasoning | 2 | Unit 3 compares two options and a real defer option. Unit 5 states and justifies the gap between the MDE and the threshold. Unit 6 puts gain and risk in the same units. |
| Usability | 2 | Unit 4 traces a failure through the server, gives every path a way forward, and fits the appetite with the cuts reasoned. |
| Interpretation of results | 2 | Unit 6 labels the approximate interval, reads the guardrail counts descriptively, identifies which stop conditions the evidence can verify, and names the records needed before expansion. It separates causal from descriptive claims and explains what would reverse the decision. |

---

## Alternative Unit 6 decisions that earn full credit

These complete the [rubric](rubric.md)'s list of defensible alternatives. They're here because they quote the rollout results.

**Keep everything at 100%.** Full credit if the note:
- puts the guardrail cost in the same units as the gain (about 4 more early removals per 1,000 invited recipients, against about 54 more joins)
- acknowledges that the different-address path holds most of the removals, and that removal doesn't undo access already granted
- explains why that risk is acceptable, for example because security signed off and owners see "invited as" labels
- names a specific trigger for turning F off (a removal rate, or any confirmed unintended join), and a follow-up on the 11 unexplained removals

**Investigate (hold at 50%).** Full credit if the note:
- says what the extra time would buy (more removals to analyze, or 14-day data)
- counts the cost: the control half keeps the broken flow meanwhile
- sets an end date and a decision rule

**Roll back everything.** Hard to defend. The matched-address path shows no guardrail signal and fixes broken states. It earns full credit only if the note gives a reason outside the supplied evidence and labels it as an assumption.

---

## The AI Module

> **Read this after you've finished Unit 9.** It includes the summary results and a decision based on them.

One complete submission for Units 7–9, by the same learner. As before, it's one defensible path, not the answer key.

---

## Unit 7: Model-fit brief

**The request as it arrived:** "Add AI summaries to threads so new members can catch up."

**The task, without the model:** a member opens a long thread they weren't part of and needs to know what was decided and whether anything is waiting on them (N3), without reading every message. Not everyone has this need: N4's threads were short, and N2 asked a person and got the answer in two minutes.

**Who has this task:**
- New members: 893 of 2,550 (35.0%) open at least one long thread in their first 7 days. That is 2,754 first views, 9.0% of all their first views.
- Members who joined earlier: 38,000 of the 41,300 long-thread first views in four weeks (92.0%), 14,820 of them shortly after time away. The request names the smaller group. For the larger one I have usage data and two interviews. Only E1 describes wanting help catching up.

**How it's done today (baseline):**
- 1,074 of 2,754 new-member first views of long threads (39.0%) reach the newest message. Median time in the thread: 2 minutes 40 seconds.
- 9 of 60 first replies by new members in long threads (15.0%) re-raise something already settled.
- A person who knows the product writes "what a newcomer needs" in a median of 6 minutes per thread.

**What the inputs look like:** of 150 sampled threads, 63 (42.0%) have a clear decision in one or two messages, 36 (24.0%) have a decision that is spread out or changed, 30 (20.0%) have no decision yet, and 21 (14.0%) have nothing to catch up on. So 99 threads (66.0%) contain a decision to find. Pins already mark the decision in 11 of 150 (7.3%).

**Options compared:**

| Option | Share of the need it covers | Cost (days) | What can go wrong | How the reader would notice |
|--------|-----------------------------|------------:|-------------------|-----------------------------|
| P: jump to latest, "since you joined" marker | Puts the newest message one click away. Today 1,680 of 2,754 first views (61.0%) don't reach it. Says nothing about what was decided. | 1 | Nothing it shows can be wrong, but a reader may skip context they needed | Reading back from the marker |
| Q: mark as decision | Up to the 99 threads with a decision, but only where someone marks it. Pins are a rough guide, since pinning is a different action: 14 of 150 threads have one, and 11 of those mark the decision. | 3 | A marked decision is later replaced and nobody updates the mark | The date on the mark, and the messages after it |
| S: *Catch me up* on request, with sources | The 99 threads with a decision, plus "no decision yet" for 30 | 9 | A stale or invented decision; a missed one | Opening the cited message and what follows it. A missed decision can't be noticed this way. |
| T: automatic summaries | Same as S, shown to everyone | 11 | The same errors, shown to people who didn't ask | Same as S. Whether those readers would check is unknown. |

**If a model is used:**
- Job: given the messages in a long thread that the reader is allowed to see, produce what was decided, what's still open, and what's waiting on the reader, each with its source message, so the reader can reply or act without reading the whole thread. They check a line by opening the message it cites.
- Worst wrong answer: a decision that was later replaced, or one nobody made. The reader acts on it. N6: "I'd have built the wrong thing."
- When no summary is available: the *Jump to latest* link from P.

**Recommendation:** build P first (1 day), then S on request (9 days). Ten of 15 days, leaving room for the evaluation to go badly.

**Left out, and why:** T and U. Nothing shows anyone wants answers they didn't ask for, and automatic summaries put every error in front of every reader. Q is the strongest alternative and my fallback.

**What we don't know:** whether a correct summary changes what a newcomer does. Whether members who joined earlier want this. How any version performs on threads no new member opened.

**What would change this recommendation:** if the evaluation can't get stale and invented decisions to a level customer success accepts, I'd ship P and Q and no model. If the request were truly only for new members, the audience (893 members in three weeks) is small enough that R, a note from the owner, deserves a look.

**Reasoning:** the demo answered "can a model summarize a thread?" The evidence I needed was different: what newcomers want (decisions, not recaps), how often a thread has one (66.0%), and what they do today. The surprise was the audience. The request is about new members, and they make 8.0% of the relevant first views.

---

## Unit 8: Build and quality plan

**Version and model:** version 2 (structured with sources) on Large, called by its **pinned version**. I gave up version 1's lower count of missed decisions (12 against 15). The source check dropped a line in 23 of 150 summaries, which may explain some of the difference. I'd read the dropped lines against the missed decisions to find out. Either way, I'd rather a reader ask a question than act on a line with nothing behind it. Small is six times cheaper and three times faster, with 27 missed and 16 stale. I'll revisit it once the feature is stable. Pinned, because I want behavior to change when I've re-run the set and not before.

**Pipeline:**
1. Member presses *Catch me up*.
2. Load the thread's messages **that this member can see**. Hidden messages are never loaded.
3. If the thread has more than 400 messages or isn't in English, show the out-of-scope notice. No request is made.
4. Build the request: versioned instructions, then the messages with their IDs.
5. Call Large (pinned), with a 25-second limit.
6. Check the output: it parses; every line has at least one cited ID and a quote; every cited ID was in the request; the cited message contains the quoted words. Drop lines that fail, and tell the reader when any were dropped. Show "no decision found" only when the model returned that, never because lines were dropped. If every line is dropped, show the "couldn't check" state.
7. Show the three lists. Each line links to its message and shows that message's date.
8. Log the request, output, versions, dropped lines, time, and cost for 30 days.

**Rules, and where each is enforced:**

| Rule | Enforced in |
|------|-------------|
| Never include anything from a message the reader can't see | The request (step 2). With an instruction alone it failed in 4 of 18; with removal it's 0 of 18 by construction. |
| Every line quotes a message the reader can see | Code check (step 6). It confirms the quote is real, not that the quote supports the line. That part is graded by people on the evaluation set. |
| No summary for threads over 400 messages or not in English | Code (step 3) |
| Say so when there's no decision | Instructions only. Code keeps that separate from lines it dropped: a dropped decision is never shown as "no decision." |

**Error cost table** (version 2. The first five rows are the 132 English threads. The last row is all 18 history-hidden threads, whatever their language):

| Kind of error | Rate in chosen version | Who notices, when | Cost | Rate or rule | Limit at launch |
|---------------|-----------------------:|-------------------|------|--------------|----------------:|
| Stale decision | 7 of 132 (5.3%) | A colleague, days later | Wrong work done | Rate | 6 in 100 |
| Invented decision | 1 of 132 (0.8%) | A colleague, days later | Wrong work done, and trust | Rate | 1 in 100 |
| Missed decision | 9 of 132 (6.8%) | The reader, when they ask | A question | Rate | 10 in 100 |
| Wrong person | 3 of 132 (2.3%) | The person named | A correction | Rate | 3 in 100 |
| Too long | 4 of 132 (3.0%) | The reader | Seconds | Rate | 5 in 100 |
| Hidden content shown | 0 of 18 | Possibly nobody | A breach | Rule | 0, enforced in code |

**Scope at launch:** English threads of 31 to 400 messages, any member, on request.

**Why this scope:** on English threads, 20 of 132 summaries (15.2%) have an error, and each kind of error is inside its limit in the table above. On the others it's 9 of 18 (50.0%). None of the 150 sampled threads had more than 400 messages, so the length limit costs nothing I measured. Any member, because members who joined earlier make 92.0% of long-thread first views. The sample covers only new members' first views, so before the flag goes past 50% I'd grade a sample of earlier members' threads against the same limits. On request, because an error then reaches only someone who asked, and because it costs less. I can't narrow by kind of thread: 8 of the 9 stale errors across all 150 threads are in threads where the decision was spread out or changed, and the feature can't tell which threads those are before it reads them.

**Left out of scope, and what those readers get instead:** threads not in English and threads over 400 messages get a notice and *Jump to latest*.

**States:**

| Situation | What the reader sees | Way forward |
|-----------|----------------------|-------------|
| No decision found | "No decision found in the messages you can see," then anything still open | Links to the open questions' messages, or *Jump to latest* |
| Some lines failed the check | The lines that passed, with "Some lines couldn't be checked and were left out." | Read the thread, or *Jump to latest* |
| Every line failed the check | "We couldn't produce a summary we could check for this thread." | *Jump to latest* |
| Out of scope | "Summaries aren't available for this thread yet." | *Jump to latest* |
| Still working | Progress text | Can keep reading the thread |
| No answer after 25 seconds | "That took too long." | *Jump to latest*, and try again |
| The request failed | "We couldn't produce a summary." | *Jump to latest*, and try again |
| A line is wrong | The line, its date, its source link, *Something's wrong* | Open the source; report it |

**Signals to watch:** reviewed weekly, by me. I investigate if reports pass 4 per 100 summaries seen, if stale reports double from one week to the next, if the share of summaries where a cited message is opened falls below 25%, or if more than 20% of summaries lose a line to the check (it was 23 of 150, 15.3%, in the evaluation).

**Evaluation set re-run:** on any change to the instructions, checks, or model version, and on the first Monday of each month.

**Prediction (dated 10 July 2026):**
- Members who try it: 25% of eligible (15–35%).
- First-week users still using it in week 4: 25% (15–35%).
- Reports per 100 summaries seen: 2 (1–4).
- New members posting within 7 days: +1 point (−2 to +4), which I don't expect the rollout to be able to detect.
- Trying it or coming back: below range, remove S and keep P. Above range, check cost and waiting before widening.
- Reports: above range, find the kind and narrow the scope. Below range, read a sample of summaries myself, because reports undercount errors.
- Posting: below range, stop the rollout and look for harm. Above range, check the interval before claiming anything.
- If all four are inside their ranges, roll out to everyone.

**Reasoning:** stale decisions are the weak point. 5.3% is just under the limit I set, and I set that limit knowing it. What makes it acceptable is that every line carries its date and its source, and that the signal I'm watching is the one that would move. If that isn't enough, the fix is outside the model: a way for people to mark decisions (Q).

---

## Unit 9: Decision note, 1 September 2026

**Prediction vs result:** I predicted 25% would try it (15–35%); **35.0%** did (3,115 of 8,900), the top of my range. I predicted 25% of first-week users still using it in week 4 (15–35%); it was **34.0%** (476 of 1,400). I predicted 2 reports per 100 summaries seen (1–4); over the four weeks it was **3.6** (228 of 6,399), inside my range, but it went from 2.1 in the first fortnight to 5.1 in the second. I predicted +1 point in new members posting (−2 to +4); the estimate was +1.5, with an interval that includes zero. All four came in inside my ranges, and my own rule for that was to roll out to everyone. I'm overriding it, because the four-week report rate hides a rise that began when the model changed. I underestimated demand and assumed the model would stay put.

**Adoption:**
- Tried: 3,115 of 8,900 eligible members (35.0%).
- Still using in week 4: 476 of 1,400 first-week users (34.0%), after 574 (41.0%) and 490 (35.0%). The weekly share is leveling off at about a third. The counts don't say whether it's the same people each week.
- Who uses it: 236 of the 3,115 are new members (7.6%). New members were more likely to try it: 236 of 430 eligible (54.9%), against 2,879 of 8,470 earlier members (34.0%). Earlier members supply most of the users because there are far more of them.

**Requests:** 7,900. Seen: 6,399 (81.0%). Failed or cancelled: 316 (4.0%). Finished after the member left: 1,185 (15.0%).

**Cost:** $142.20 for four weeks in half the workspaces (7,900 × 1.8 cents). 2.2 cents per summary seen, 4.9 cents per summary used (2,880 had a cited message opened or a reply within 24 hours). A summary generated automatically on every eligible first view would have cost $352.80 for the same period (19,600 × 1.8 cents). That is small next to nine days of build time, so cost isn't my first concern.

**Problems reported:** 69 reports on 3,300 summaries seen (2.1 per 100), then 159 on 3,099 (5.1 per 100). Per 100 summaries seen, stale decisions went from 0.6 to 2.5 (20 to 76 reports). Every other kind rose by less: missed 0.7 to 1.3, wrong person 0.3 to 0.5, invented 0.1 to 0.2, and "not an error, or something else" 0.5 to 0.8. The rise could come from more errors, from members reporting more readily, or both. Reports alone can't separate them.

**What changed on 17 August, and how we know:** the provider moved the Large alias to a new version, and our configuration called the alias. The evaluation set is the stronger evidence: on the same 150 threads, stale decisions went from 9 to 17 while every other kind stayed within two of where it was. That is good reason to believe the new version is worse at this one thing. It was a single run on each version, so I wouldn't put an exact size on it.

**What should have caught it:** a pinned version, which my Unit 8 plan had and the shipped configuration didn't. Failing that, a weekly check of reports per 100. The fortnight from 17 August averaged 5.1, so at least one of its two weeks was over my threshold of 4. The counts here can't say which. As it was, Mara raised it 7 days after the change, from three support tickets, and the evaluation was re-run 9 days after.

**Trust:**
- Checking sources: the 310 members who saw five or more summaries opened a cited message on 273 of their 620 first and second summaries (44.0%) and on 171 of their 900 fifth and later ones (19.0%). They check less as they go. That could be trust, or easier threads later on. I can't compare them with other members, and I don't know how much of the drop came after 17 August. The first change planned for next cycle makes checking cheaper.
- After a bad result: 131 of the 205 members who reported a problem (63.9%) asked for no more summaries through 30 August. Some of them may have given up. Others reported late in the period or never opened another long thread. I'd tell reporters what happened to their report.

**Outcome against control:**
- New members posting within 7 days: 40.0% (512 of 1,280) against 41.5% (527 of 1,270), **+1.5 points**, approximate 95% interval −3.0 to +6.0. Both arms had P, so this is the effect of offering S on top of it. The interval allows a small harm, no effect, or a useful gain. I also don't know how many of these 1,270 opened an eligible thread. In Stage 4, about a third of new members opened a long thread in their first week.
- Replies that re-raised something settled: 12 of 80 in control, 8 of 80 in treatment. Inside treatment, 2 of 31 after seeing a summary and 6 of 49 without. It points the right way on small counts of members who replied at all, and the comparison inside treatment isn't randomized.

**Decision: change.**

**This week:**
- Wed 2 Sep: re-run the set on the earlier pinned version. If stale decisions are back near 9 and every kind is inside its launch limit on English threads, point the configuration at it. Write the model change note and tell support.
- By Fri 4 Sep: add the weekly check and an alert when reports pass 4 per 100 summaries seen.
- Hold the flag at 50%. Roll out to everyone only after two full weeks at 3 reports per 100 or fewer, with stale reports back near 0.6 per 100 and a sample of production summaries I've read myself inside the launch limits.

**Next cycle:**
- Show how many messages came after each cited decision, with a link to them, so a reader can see when a decision might have moved on.
- Build Q (mark as decision, 3 days) and pass marked decisions, with dates, into the request.
- Evaluate the provider's new version with those changes in place. The pinned version is retired on 30 November, so this is scheduled work with a date.

**Rejected alternative, and why:** rolling out to everyone now. Use is strong and the four-week bill was $142.20. I rejected it because the kind of error that rose is the one Mara called the worst of the common ones, frequent users open sources less often on later summaries, and I'd be doubling the audience for a version that did worse on the 26 August evaluation. I also rejected removing S: a third of first-week users are still using it a month on.

**Remaining uncertainty:** how many stale decisions go unreported. Whether the feature helps members who joined earlier, since no outcome was measured for them. How much of the rise in reports was the model.

**What would change this decision:**
- If stale reports don't fall back toward 0.6 per 100 after pinning, I'd keep holding the rollout and look for other explanations, such as a change in the threads being summarized or in how readily members report.
- If members mark decisions readily once Q exists, I'd test building summaries from marked decisions first.
- If repeat use drops below a quarter of first-week users, I'd reopen the question of removing it.

**What we learned:** most of the people who use the feature aren't the ones in the request, though new members were the likelier to try it. No outcome has been shown for either group yet. What nearly went wrong had nothing to do with the prompt: one configuration value let the feature's behavior change on a date nobody at Teamloft chose.

---

## How the AI module scores

| Criterion | Score | Where it shows |
|-----------|-------|----------------|
| Model fit | 2 | Unit 7 states the task without the model, sizes both groups in their own units, gives a baseline, and compares options without a model fairly. |
| Quality bar | 2 | Unit 8 gives each kind of error a cost and a limit, enforces the hidden-message rule in the request, justifies the scope with counts, and names stale decisions as the weak point. |
| Operating judgment | 2 | Unit 9 counts over summaries seen, reads repeat use as a curve, uses the evaluation re-run to connect the rise in stale reports to the alias, says what each comparison can't show, and avoids claiming an effect on posting. |

---

## Alternative Unit 9 decisions that earn full credit

**Keep and roll out to everyone.** Full credit if the note pins the earlier version first and confirms it on the evaluation set, sets a report-rate trigger for turning the flag back down, and explains why the falling rate of source-checking is acceptable or what will be done about it.

**Replace with something simpler** (Q, with P kept). Full credit if the note uses the pin rate (14 of 150 sampled threads) as a rough guide to how often decisions would be marked, says why marking could differ from pinning, accepts losing a feature a third of first-week users returned to, and says what result would bring the summary back.

**Remove.** Hard to defend on this evidence. It earns full credit only if the note argues that stale decisions can't be brought under an acceptable limit, shows what that limit is and who set it, and keeps P.

**Keep exactly as shipped.** Doesn't earn full credit. Leaving the configuration on the alias means the same thing can happen again on the provider's next release.
