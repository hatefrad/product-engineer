# Stage 1: Discovery Evidence

> **Simulated evidence.** Everything on this page is invented for teaching. See the [case overview](./) for how the stages work.

**Used in:** [Unit 1: Find the problem](../01-find-the-problem.md).

This is what you could gather in your first two weeks on the problem: how the product works, what senders and recipients say, and what the funnel shows. It doesn't tell you what to fix. Several explanations fit parts of it.

---

## 1. Product facts

- An **owner or admin** opens *Invite people*, types one or more email addresses, and selects **Send**.
- Teamloft keeps one **invitation** per workspace and email address. It holds a token that expires **72 hours** after it is created. The security team sets that limit, and it isn't changing this quarter.
- Inviting an address that already has a live invitation **resends the same invitation**; the expiry doesn't reset. Once an invitation has expired, inviting the address again creates a **new** invitation with a new 72-hour token.
- The email comes from `noreply@teamloft.example` with the subject line *"You've been invited to Teamloft."* The workspace name and the inviter's name appear in the body, not in the subject or sender name.
- Selecting the link opens the **invitation page**. Signed-out recipients see a sign-up form with their email address locked to the invited address. Signed-in recipients see a **Join workspace** button.
- Separately, an owner can create a **shareable invite link** and paste it anywhere (for example, a group chat). Joins through that link don't involve an invitation email.
- Internal analysis from last year (correlational, not causal): workspaces where at least two invited teammates joined within 14 days of creation were 2.1 times as likely to still be active at day 60.

---

## 2. Sender evidence

Five 30-minute interviews with workspace owners, held 23 March to 3 April 2026. Owners were recruited from workspaces that had sent at least three invitations in March.

> **S1** (owner, design agency, 12 members): "I sent the invites on a Friday afternoon. On Monday two of them told me the link was dead. I sent it again and one of them joined that day. The other one, I don't know. I think she gave up."

> **S2** (owner, volunteer nonprofit, 26 members): "Half my volunteers have work email through their employers. They swear they never got anything. In the end I made one of those shareable links and pasted it in our group chat, and that worked."

> **S3** (owner, operations team, 8 members): "What I really want is a CSV import. I've got forty people to add for the next phase." *(When asked what happened with the last batch of invites:)* "I typed them in. That part was fine, honestly. It's getting them to actually show up."

> **S4** (admin, software consultancy, 15 members): "I resend every couple of days until they appear in the member list. I've probably resent Dana's invite six times."

> **S5** (owner, finance team, 6 members): "I invited a few people from the wider department who probably won't ever use it. I just wanted them to have access if they need it."

---

## 3. Recipient evidence

Seven 20-minute interviews with people invited in March, held 23 March to 3 April 2026. Three had joined and four had not. Recruiting non-joiners was hard: 31 were emailed and 4 agreed. People who agree to talk about something they abandoned may differ from the ones who didn't reply.

> **R1** (did not join; work email at a large company): "I found it in our email quarantine about two weeks later. By then I assumed it was dead, so I didn't click."

> **R2** (joined on the third attempt): "It said an account with my email already exists and cleared everything I'd typed. I'd signed up last year for a different team. So I clicked *Sign in* and it dropped me into my old workspace. No sign of the new one. I only got in because I went back to the email and clicked the link again."

> **R3** (did not join): "It said 'You've been invited to Teamloft' from a noreply address. I didn't know who'd sent it, so I ignored it. If it had said it was from Priya I'd have opened it."

> **R4** (joined): "Easy. Clicked it, made a password, I was in."

> **R5** (did not join): "I clicked it on my phone on Monday and it said the invitation had expired. I didn't want to bother my manager about it, so I figured I'd wait until she brought it up again."

> **R6** (joined; uses the keyboard instead of a mouse because of a wrist injury): "I couldn't tab to the *Create account* button. Focus skipped straight past it. I pressed Enter in the password field and it went through, more by luck than anything."

> **R7** (did not join): "My Teamloft account is under my personal Gmail. The invite went to my work address, and the form wouldn't let me change it. I didn't want two accounts, so I left it."

---

## 4. Support tickets

A sample of 40 tickets tagged *invitation*, opened 2–29 March 2026 (all invitation-tagged tickets in that period, from both owners and recipients):

| Theme | Tickets |
|-------|--------:|
| Invitation email not received | 15 |
| Link expired | 11 |
| "Account already exists," or landed in the wrong workspace | 8 |
| Other: bulk import requests, permissions questions | 6 |
| **Total** | **40** |

---

## 5. Baseline funnel

**Cohort:** every *unique recipient*, meaning a distinct workspace and email-address pair, whose **first** invitation was created between Monday 2 March and Sunday 29 March 2026 (28 days). Each recipient is followed for **14 days** from their first invitation, so the data was complete on Sunday 12 April. A recipient counts once at each step, however many invitations or emails they received.

| Step | Unique recipients | % of invited |
|------|------------------:|-------------:|
| Invited (first invitation created) | 10,400 | 100.0% |
| Opened the invitation page at least once | 6,240 | 60.0% |
| Reached an account step (saw the sign-up form or the signed-in *Join workspace* screen on a valid invitation) | 4,980 | 47.9% |
| Joined through an email invitation within 14 days | 3,328 | 32.0% |
| *Joined through an email invitation within 7 days* | *3,016* | *29.0%* |

**Volume behind the cohort.** The 10,400 recipients belonged to 1,840 workspaces. They generated 11,700 invitation records (10,400 first invitations plus 1,300 new invitations created after one expired) and 15,600 invitation emails (11,700 first sends plus 3,900 resends of a still-live invitation). Emails to 312 recipients (3.0%) bounced.

**Where people were lost**

| Loss point | Unique recipients | % of invited |
|------------|------------------:|-------------:|
| Never opened the invitation page | 4,160 | 40.0% |
| Opened the page but never reached an account step | 1,260 | 12.1% |
| Reached an account step but didn't join within 14 days | 1,652 | 15.9% |

**Breakdowns**

*By recipient email domain:*

| Domain type | Invited | Opened the page | Open rate |
|-------------|--------:|----------------:|----------:|
| Company domains | 6,200 | 3,410 | 55.0% |
| Consumer webmail | 4,200 | 2,830 | 67.4% |
| **Total** | **10,400** | **6,240** | **60.0%** |

*Expired invitations:* 1,060 recipients (17.0% of the 6,240 who opened the page) first opened it **after** their 72-hour token had expired, and saw the expired message. Owners later created a new invitation for 610 of them, and 380 of those 610 joined within 14 days. The remaining 450 never received a new invitation in the window.

*"Account already exists":* 640 recipients (12.9% of the 4,980 who reached an account step) submitted the sign-up form and got this error. 290 of them (45.3%) joined within 14 days.

---

## What this stage doesn't tell you

You'll need to name these gaps in Unit 1 rather than paper over them:

- Whether invitation emails that didn't bounce reached the inbox, landed in spam or quarantine, or arrived and were ignored. Teamloft can't see that.
- How many invitations were ever likely to turn into a join. S5 suggests some weren't.
- What happened to the 1,260 recipients who opened a valid page and left without reaching an account step.
