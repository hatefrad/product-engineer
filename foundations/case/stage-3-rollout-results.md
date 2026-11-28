# Stage 3: Rollout Results

> **Stop if you haven't written your prediction.** [Unit 6](../06-make-the-post-launch-call.md) asks you to write down what you expect the primary metric and the guardrail to show, and what you'd decide in each case, **before** reading this page. If you haven't, go back and do that first.

> **Simulated evidence.** Everything on this page is invented for teaching. See the [case overview](./) for how the stages work.

**Used in:** [Unit 6: Make the post-launch call](../06-make-the-post-launch-call.md).

---

## 1. What shipped

The team worked on the acceptance flow. Your own Unit 4 scope may differ. These are the changes that actually went out behind one workspace-level flag, using the change letters from [Stage 2](stage-2-design-and-delivery.md). Change F also had its own kill switch, so it could be turned off without disabling the rest:

- **A, B:** *Create account* is a real button. Errors appear next to their fields, an error summary takes focus, and the name the user typed survives an error.
- **C:** if the invited address already has an account, the invitation page asks for that account's password and joins the workspace in one step.
- **D:** the expired page has a **Send a new link** button. It creates a new invitation to the *invited* address and tells the inviter.
- **E:** retry-safe submit. If an earlier attempt already created the account, a retry signs in and finishes the join.
- **F:** *"Have a Teamloft account under a different email? Sign in with it."* The recipient can join with an existing account under any address. Security signed off on this for the rollout, on two conditions: the owner's member list shows "joined as *x*, invited as *y*", and removals of these members are reported separately.
- **G:** `invitation_sent` gained `send_reason` (`initial` / `resend` / `self_serve`), `member_joined` gained `email_matches_invitation`, and a server-side signup error event was added. The events were verified in staging before launch.

Not shipped: **H** (email sender name and subject line), **I** (reminders), **J** (CSV import), and **K** (visual refresh).

## 2. How it was released

| Dates (2026) | What happened |
|--------------|---------------|
| Mon 20 Apr – Fri 1 May | Build (10 working days) |
| Mon 4 May – Tue 5 May | Safety ramp: flag on for 5% of workspaces. Recipients first invited on these days are **excluded** from the analysis. |
| Wed 6 May – Tue 26 May | **Enrollment (21 days):** flag on for 50% of workspaces, assigned by a stable hash of `workspace_id`. Every recipient whose first invitation was created in this period is in the analysis, in the arm of their workspace. |
| through Tue 2 Jun | **Join observation:** each recipient followed for 7 days from their first invitation. The last enrolled recipients completed their join window on 2 June. |
| through Tue 9 Jun | **Guardrail observation:** each join followed for 7 days. A recipient first invited on 26 May could join as late as 2 June and be removed as late as 9 June, so the guardrail isn't complete until then. The flag stayed at 50% during this week; recipients first invited after 26 May aren't analyzed. |
| Wed 10 Jun | Results reviewed. The primary metric and the guardrail were each analyzed once, at this point. |

**Pre-registered before enrollment:**

- **Primary:** share of unique recipients (workspace + invited address) who joined through an email invitation within 7 days of their first invitation.
- **Guardrail:** share of members who joined through an email invitation and were removed by an owner or admin within 7 days of joining.
- **Stop condition** (checked daily during enrollment): pause if the server error rate on invitation submissions in the treatment arm exceeded 1% over any rolling 3-day window, or if the treatment arm's guardrail exceeded 3.0% with at least 15 removals. Neither was triggered.
- **Planned breakdown:** primary and guardrail split by `email_matches_invitation`, as security required.

### Safety monitoring during enrollment

These are the figures the team looked at while the rollout was live (treatment arm unless stated). Daily guardrail figures count only the removals observed **so far**, so they are immature by design.

| Check | Worst value during enrollment | Notes |
|-------|-------------------------------|-------|
| Server errors, single day | 2 of 164 submissions (1.2%), Sat 16 May | Every other day at or below 0.6% |
| Server errors, rolling 3 days | 3 of 497 submissions (0.60%), 15–17 May | |
| Server errors, single hour | 1 error | The busiest hour had 23 submissions; no hour had more than one error |
| Early removals so far, highest daily read | 6 of 181 joins so far (3.3%), Mon 11 May | Below the 15-removal minimum, so not a trigger |
| Early removals so far, end of enrollment (Tue 26 May) | Treatment 24 of 1,126 (2.1%); control 11 of 968 (1.1%) | Still maturing; final figures are in section 5 |

Compare these with the stop conditions you wrote in Unit 5. For each one, can you evaluate it from this data? Would it have triggered? If you can't evaluate it, say what data you would have needed.

## 3. Sample check

| | Control | Treatment |
|---|---:|---:|
| Workspaces that sent at least one first invitation | 712 | 698 |
| Unique recipients enrolled | 3,915 | 3,870 |

The workspace split is consistent with 50/50 (chi-square = 0.14, p ≈ 0.71). Recipient counts are not the unit of randomization, so they're expected to differ slightly.

## 4. Primary metric

**Unique recipients who joined through an email invitation within 7 days of their first invitation:**

| | Joined | Enrolled | Rate |
|---|---:|---:|---:|
| Control | 1,207 | 3,915 | 30.8% |
| Treatment | 1,404 | 3,870 | 36.3% |
| **Difference** | | | **+5.4 percentage points** |

- **Per-recipient 95% interval** for the difference: about +3.35 to +7.54 points. You can reproduce this from the counts. It treats recipients in the same workspace as independent, so it's too narrow.
- **Approximate 95% interval using the historical design effect** (1.4, from Stage 2): about **+2.97 to +7.93 points**. This widens the per-recipient interval by √1.4. It is **not** estimated from this rollout's workspace-level data, which the analyst didn't have time to run, so treat it as an approximation. Read its lower end carefully against the threshold you set in Unit 2.

**Treatment joins by whether the joining account's address matched the invited address:**

| Treatment arm | Joined | Share of 3,870 enrolled |
|---------------|-------:|------------------------:|
| Address matched the invitation | 1,260 | 32.6% |
| Joined with a different address (change F) | 144 | 3.7% |
| **Total** | **1,404** | **36.3%** |

In control, joining under a different address wasn't possible, so every control join matched. This split isn't a randomized comparison. Some of the 144 might have joined with the invited address if F hadn't existed.

## 5. Guardrail

**Members removed by an owner or admin within 7 days of joining** (among email-invitation joins in the primary metric):

| | Removed | Joined | Rate |
|---|---:|---:|---:|
| Control | 15 | 1,207 | 1.2% |
| Treatment, all | 31 | 1,404 | 2.2% |
| — address matched | 13 | 1,260 | 1.0% |
| — different address | 18 | 144 | 12.5% |

The analyst didn't compute an interval for the guardrail. The counts are small, and removals can cluster within a workspace (one owner tidying up several members at once), so a simple per-member interval would be too narrow and there's no workspace-level analysis for this outcome. Read these counts descriptively. The breakdown by address was planned but isn't randomized.

**Follow-up on the 18 removals in the different-address group**, pulled by the analyst on 10 June: 7 of the 18 removed people were invited again within 48 hours at the originally invited address and joined with it. For the other 11, the data shows no reason for the removal.

## 6. Diagnostics

| Measure | Control | Treatment | Unit |
|---------|--------:|----------:|------|
| Opened the invitation page at least once | 2,370 (60.5%) | 2,342 (60.5%) | unique recipients |
| First opened after expiry (saw the expired page) | 297 | 287 | unique recipients |
| — of those, requested a new link (D) | — | 192 | unique recipients |
| — of those, joined within 7 days | 56 | 119 | unique recipients |
| Invited address already had an account | 243 saw "account already exists" | 237 shown sign-in in place (C) | unique recipients |
| — of those, joined within 7 days | 107 | 182 | unique recipients |
| Invitation submissions with a server error | 10 of 3,360 (0.30%) | 12 of 3,555 (0.34%) | submissions |
| Accounts created through an invitation with no membership 24 hours later | 17 | 1 | accounts |
| Support tickets tagged *invitation* | 29 | 17 | tickets, by the workspace's arm |

## 7. What the old dashboard tile would have shown

The *Invite acceptance* tile, recomputed separately for each arm's workspaces over 6–26 May:

| | `member_joined` events (all join methods) | `invitation_sent` events (including resends and self-serve links) | Tile value |
|---|---:|---:|---:|
| Control | 1,530 | 5,910 | 25.9% |
| Treatment | 1,722 | 5,970 | 28.8% |

## 8. What this design can and can't tell you

- Workspaces were assigned at random, the split checks out, and both arms ran over the same dates. So the **difference in the primary metric** can reasonably be attributed to the change as a whole, within the interval above.
- The release shipped several changes together. The results can't say **which change** produced how much of the lift. The per-path diagnostics are descriptive, not randomized.
- The window is **7 days**. Joins after day 7, and whether the new members stay active, aren't measured here.
- The guardrail is a proxy. A removal doesn't tell you why the person was removed.
