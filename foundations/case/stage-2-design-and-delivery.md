# Stage 2: Design and Delivery Evidence

> **Simulated evidence.** Everything on this page is invented for teaching. See the [case overview](./) for how the stages work.

**Used in:** [Unit 2](../02-define-success.md) (sections 1–2), [Unit 3](../03-choose-a-bet.md) (section 3), [Unit 4](../04-design-and-scope.md) (section 4), and [Unit 5](../05-ship-and-observe.md) (section 5).

This stage is what you learn once you start planning: what the analytics can and can't see, the constraints on the cycle, how the flow behaves when things go wrong, and the release tooling available to you.

---

## 1. Event definitions (current)

These are the events that fire today. Every event also carries a timestamp.

| Event | Fires when | Properties |
|-------|------------|------------|
| `invitation_created` | A new invitation record is created: a first invitation, or a new one after the previous invitation expired | `invitation_id`, `workspace_id`, `recipient_email_hash`, `inviter_id` |
| `invitation_sent` | An invitation email is handed to the email platform: the first send **and every resend** | `invitation_id`, `workspace_id`, `recipient_email_hash` |
| `invitation_email_bounced` | The email platform reports a hard bounce | `invitation_id` |
| `invitation_page_viewed` | The invitation page loads, **including refreshes and repeat visits** | `invitation_id`, `state` (`valid` / `expired` / `revoked`), `signed_in` (true/false) |
| `signup_error_shown` | The sign-up form shows an error. **Sent from the browser** | `invitation_id`, `error` (`validation` / `email_exists` / `network`) |
| `account_created` | A new user account is stored | `user_id`, `source` (`invitation` / `organic`), `invitation_id` (when the source is an invitation) |
| `member_joined` | A user is added to a workspace | `workspace_id`, `user_id`, `join_method` (`email_invite` / `invite_link` / `domain_auto`), `invitation_id` (email invitations only) |
| `member_removed` | A member leaves or is removed | `workspace_id`, `user_id`, `removed_by` (`owner` / `admin` / `self`) |

Two things worth knowing:

- No property tells a first send from a resend. To count *people invited*, you have to deduplicate on `workspace_id` + `recipient_email_hash`. Deduplicating on `invitation_id` still double-counts anyone who was re-invited after an expiry.
- `signup_error_shown` is sent from the browser. When the connection itself fails, the event often never arrives, so `network` errors are undercounted by an unknown amount.

### One recipient's events (simulated)

Dana was invited to workspace `w_204` (this is S4's "resent six times," shortened):

| When (2026) | Event | Detail |
|-------------|-------|--------|
| Mon 2 Mar 09:10 | `invitation_created` | `inv_a` |
| Mon 2 Mar 09:10 | `invitation_sent` | `inv_a` |
| Wed 4 Mar 14:02 | `invitation_sent` | `inv_a` (resend) |
| Thu 5 Mar 08:45 | `invitation_sent` | `inv_a` (resend; `inv_a` expires at 09:10) |
| Sat 7 Mar 11:30 | `invitation_page_viewed` | `inv_a`, state `expired` |
| Mon 9 Mar 10:00 | `invitation_created` | `inv_b` |
| Mon 9 Mar 10:00 | `invitation_sent` | `inv_b` |
| Mon 9 Mar 10:20 | `invitation_page_viewed` | `inv_b`, state `valid` |
| Mon 9 Mar 10:24 | `account_created` | source `invitation` |
| Mon 9 Mar 10:24 | `member_joined` | `join_method` `email_invite`, `inv_b` |

One person, one join. That is 2 invitation records and 4 `invitation_sent` events.

---

## 2. The current dashboard

The Activation dashboard has one tile for this flow:

> **Invite acceptance (last 28 days)** = count of `member_joined` events ÷ count of `invitation_sent` events

For 2–29 March 2026 it showed **26.5%**: 4,140 `member_joined` events (3,090 with `join_method` = `email_invite` and 1,050 with `invite_link`) ÷ 15,600 `invitation_sent` events.

Compare that with the baseline funnel in [Stage 1](stage-1-discovery.md), which follows 10,400 unique recipients. The tile counts joins by calendar date, so its numerator includes joins from February invitations and leaves out April joins from late-March invitations. It also includes joins that never involved an invitation email.

---

## 3. Delivery constraints for this cycle

- **Appetite:** you, for one two-week cycle, Monday 20 April to Friday 1 May 2026 (10 working days). There's no designer this cycle. You write the copy.
- **Email:** template changes go through the email platform team. Review takes about 5 working days, and each release can include one template change. A **new** scheduled email, such as a reminder, needs a new job in their service, and their queue is full until June.
- **Expiry:** the 72-hour limit stays. The security team sets it.
- **Identity:** any change that lets someone join under an address other than the invited one needs security sign-off. Reviews happen weekly and take about 30 minutes.
- **Components:** the design system has an accessible form field with inline errors, and an error summary that moves focus to itself when shown. Neither is used on the invitation page today.
- **Analytics:** events reach the warehouse with about a one-hour lag. An analyst can give you about two hours a week.

### Rough estimates for changes the team has discussed

These are your own estimates in working days, including tests. You may propose changes that aren't listed. If you do, estimate them the same way.

| | Change | Estimate |
|---|--------|---------:|
| A | Make *Create account* a real, focusable button | 0.5 |
| B | Inline field errors and an error summary that takes focus; keep the name the user typed after an error | 1 |
| C | If the invited address already has an account, sign in on the invitation page and join in one step | 2 |
| D | Expired page: a "Send a new link" button that emails a fresh invitation to the **invited** address (it reuses the existing invitation email, so no template change) | 1.5 |
| E | Retry-safe submit: if an earlier attempt already created the account, a retry signs in and finishes the join instead of failing | 2 |
| F | Let someone join with an existing account under a different address (needs security sign-off) | 1.5 |
| G | Instrumentation: a `send_reason` property on `invitation_sent`, an `email_matches_invitation` property on `member_joined`, and a server-side signup error event | 1 |
| H | Email: inviter's name in the sender name and subject line (uses the cycle's one template slot; about 5 working days of review) | 0.5 of your time |
| I | Reminder email before the invitation expires | Blocked until June |
| J | CSV bulk invite | 3 |
| K | Visual refresh of the invitation page to match the new brand | 2 |

---

## 4. The current flow and its failure states

The normal path for a signed-out recipient:

1. **Email.** Subject *"You've been invited to Teamloft,"* from `noreply@teamloft.example`. The body says "Priya Shah invited you to join **Northside Ops** on Teamloft" and has one link.
2. **Invitation page (valid).** Shows the workspace name and inviter, and a sign-up form: *Full name*, *Email* (prefilled and locked to the invited address), and *Password* (at least 10 characters).
3. **Submit.** The *Create account* control is a styled `<div>` with a click handler. Pressing Enter inside the password field also submits the form.
4. **Server.** One request creates the account, then adds the membership, then redirects into the workspace.
5. **Workspace.** The recipient lands in *Northside Ops*, signed in.

What happens off that path today:

| Situation | What the user sees | Does their input survive? | How they recover today |
|-----------|-------------------|---------------------------|------------------------|
| Keyboard only (no mouse) | Tab moves from *Password* to the footer links. *Create account* can't be focused. | — | Press Enter in the password field, if they think to try it |
| Password too short | The page reloads with a red banner at the top: "Please fix the errors below." No message next to the field. Focus goes back to the top of the page. Screen readers don't announce the banner. | Name kept; password cleared | Work out which field is wrong, re-enter the password |
| Email already has an account | Form cleared. Banner: "An account with this email already exists. Sign in." The link goes to the general sign-in page. | Nothing kept | Sign in, land in their most recent workspace, go back to the email and open the link again while signed in. Most people don't know to do this (see R2). |
| Invitation expired | Full page: "This invitation has expired. Ask the person who invited you to send a new one." No buttons. | — | Contact the inviter outside Teamloft and wait for a new invitation |
| Connection drops or times out during submit | Toast: "Something went wrong. Try again." | Name kept; password cleared | Retry. If the account was already created before the connection dropped, the retry hits "account already exists" and the form is cleared. The account now exists but has no membership. |
| Signed in as a different email than the one invited | "This invitation was sent to `d•••@acme.example`. Sign out and use that address." | — | Sign out and sign up again with the invited address, creating a second account (see R7) |

In the four weeks of the baseline cohort, support logs show **23** accounts created through the invitation flow that still had no workspace membership 24 hours later.

---

## 5. Release tooling

- **Feature flags** at workspace level, with percentage rollouts by a stable hash of `workspace_id`. A flag change takes effect within about a minute and needs no deploy.
- **Traffic:** about **2,600 unique recipients** get a first invitation each week, from roughly **560 workspaces**.
- **Monitoring:** the invitation endpoints report server error rates, and alerts can be set on any warehouse query, subject to the one-hour lag.
- **Experiments:** there's no experimentation platform, but a flag assigned by `workspace_id` hash, with a fixed analysis plan, works as a randomized comparison between workspaces.
- **The analyst's rule of thumb:** recipients in the same workspace behave alike (the same owner, the same email domain), so in past workspace-randomized analyses the variance of a recipient-level rate came out about **1.4 times** what a simple per-recipient formula gives. That is a design effect of 1.4. Multiply a per-recipient standard error by about 1.18 (√1.4) for a fair estimate.
- **A quick sample-size formula** for comparing two rates at α = 0.05 (two-sided) and 80% power, with *n* recipients per arm and baseline rate *p*: the minimum detectable effect is about **2.8 × √(2p(1 − p) / n)**. Apply the design effect on top.
