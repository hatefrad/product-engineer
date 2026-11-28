# How to Evaluate a Flow Before Release

> Most users never see your happy path fail. The ones who do judge the whole product by it, and they're often the people you most needed to reach.

Engineers test flows the way they built them: correct input, a mouse, a fast connection, a fresh account. That path usually works, because it's the one everyone involved has walked a hundred times. What reaches production broken is everything else. The person on a keyboard. The password that's one character short. The link opened a day too late. The request that times out halfway through.

This module gives you a short, repeatable way to walk a flow before it ships, without a design team or a usability lab. Take each path a real user might take, ask three questions about it, rate how bad the answer is, and let that rating shape your scope. A Markdown table is enough. So is a staging environment, or even a written description of the flow.

---

## Why This Matters

A flow is a sequence of states, and the user experiences every state you didn't design as much as the ones you did. A blank error, a cleared form, or a dead end with no button are all product decisions. They were just made by default instead of on purpose.

These failures are invisible in the usual places. Happy-path demos don't show them. Funnels show them only as drop-off with no reason attached, and the browser-side error events that might explain them often never arrive, because the failure was the connection itself. Then the users who hit them mostly leave without filing a ticket.

For a product engineer, walking the failure states is where product judgment and engineering knowledge meet. You know where requests can half-succeed, which state survives a reload, and what the server does on a retry. A designer reviewing mockups can't see those things. You can, and they're often what decides whether a user recovers or leaves.

---

## Core Concepts

### 1. A Flow Is a Set of States, Not a Screen Sequence

Draw the flow as the states a user can be in, not the screens in the design file. *Invitation valid, signed out* and *invitation expired* may use the same URL and template, but for the user they're entirely different situations. The useful unit is "the user is here, in this condition, and does this." For each state, list what can happen next, including the transitions nobody designed: back button, refresh, a second tab, a timeout.

### 2. The Three Questions

For every path through the flow, answer three questions from the user's side of the screen:

1. **What does the user see?** The literal words and controls, not the intent. "An error message" isn't an answer. "A red banner at the top of the page reading 'Please fix the errors below', with focus left at the top of the page" is.
2. **Does their work survive?** What they typed, chose, or uploaded, and any state the system created on their behalf. Work can be lost in two ways. The visible way is a cleared form. The invisible way is a half-finished server action that leaves the system in a state the user can't see.
3. **How do they recover?** The specific next action, and whether a typical user would find it unaided. "Contact support" is a recovery path, but an expensive one. "Nothing obvious" is the answer you're looking for, because that's where users leave.

### 3. Paths Worth Walking Every Time

Five paths catch most of what matters in a form-driven flow:

- **The normal path**, walked fresh, as a new user. It establishes the baseline and often catches copy and ordering problems you've stopped noticing.
- **Keyboard only.** Unplug the mouse. Can you reach and operate every control with Tab, Shift+Tab, Enter, and Space? Is the focus indicator visible? This is the minimum for users who can't use a pointer, and a fast check for anyone using assistive technology ([WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)).
- **Focus after a validation error.** Submit something invalid. Where does focus land? Is the error next to the field it describes, and is it announced to a screen reader? An error the user can't find is the same as no error ([WCAG 3.3.1 Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)).
- **Expired or invalid state.** The link that's too old, the item that was deleted, the permission that was revoked. These are dead ends by default. Is there a way forward that doesn't depend on someone else?
- **Connection failure during submission.** Throttle the network, or kill the request after the server has acted but before the response arrives. What does the user see, and what state did the server keep? This is the path where engineering knowledge matters most.

### 4. Rate Severity by Consequence, Not Annoyance

Rate what each failure does to the user, not how much it irritates you:

| Severity | Definition |
|----------|------------|
| **Blocker** | The user can't complete the flow and can't recover without outside help, **or** the failure does lasting damage: data lost, the wrong account or permissions, or a state that breaks future attempts. |
| **Major** | The user can complete the flow, but loses work or needs a workaround most people wouldn't find. |
| **Minor** | Friction a typical user gets past unaided. |

Severity says how bad a failure is when it happens. **Reach** says how often it happens. Prioritize on both. A blocker that hits one user in a thousand can still outrank a minor annoyance that hits everyone, especially when the damage is lasting.

### 5. Severity Comes From Tracing the State, Not Reading the Screen

The most common rating error is judging a failure by what the screen shows. A friendly "Something went wrong. Try again." looks minor. Whether it is depends on what the server did before the connection dropped. If it did nothing, a retry works and the failure is minor. If it did half the work, the retry may fail in a new way, and the user is now stuck in a state the screen never mentions. Before you rate a failure, trace it through the backend.

---

## In Practice

### The Flow Walk Table

Walk the flow once per path and fill in one row each. Thirty to sixty minutes covers most flows.

```
## Flow Walk: [Flow Name]

| Path | What the user sees | Does their work survive? | How they recover | Severity | Reach (evidence) |
|------|--------------------|--------------------------|------------------|----------|------------------|
| Normal path | | | | | |
| Keyboard only | | | | | |
| Validation error: focus | | | | | |
| Expired / invalid state | | | | | |
| Connection failure on submit | | | | | |
| [Flow-specific path] | | | | | |
```

Then sort by severity, then reach, and decide each row's fate: **fix in this version**, **mitigate** (a cheaper change that removes the lasting damage, such as copy, a link, or a retry-safe server path), or **not this version** (on the "not this" list from [How to Scope a Project](01-scoping.md), with a reason).

### A Walk-Through: The Teamloft Invitation Flow

The [Product Engineer Foundations case](../../foundations/case/) has a full invitation flow with its failure states described in [Stage 2](../../foundations/case/stage-2-design-and-delivery.md). Here are three of its paths, walked with the three questions:

| Path | What the user sees | Does their work survive? | How they recover | Severity |
|------|--------------------|--------------------------|------------------|----------|
| Keyboard only | Focus jumps from *Password* to the footer. *Create account* can't be focused. | — | Press Enter in the password field, if they guess it works | Major: completable, but only through a workaround most users wouldn't find |
| Validation error: focus | Page reloads, a banner at the top, nothing at the field, focus at page top, nothing announced | Name kept, password cleared | Find the problem field unaided | Major for screen-reader users, who may not learn there was an error at all; Minor for others |
| Expired invitation | "This invitation has expired. Ask the person who invited you to send a new one." No buttons. | — | Contact the inviter outside the product, then wait | Blocker: can't complete without outside help, and recipients avoid asking (R5) |

### Worked Example: When Severity Changes the Scope

The appetite is ten working days. The first scoping pass, using the estimates in Stage 2, looked like this:

- **In:** A real button (0.5), inline errors and error summary (1), sign-in in place for existing accounts (2), "Send a new link" on the expired page (1.5), joining with a different existing address (1.5), instrumentation (1), visual refresh (2). **Total: 9.5 days.**
- **Not this version:** retry-safe submit (2). The reasoning: the screen says "Try again," the name survives, and retrying works. Rated **Major**, with low reach because `signup_error_shown` with `error = network` is rare.

Then the connection-failure path was traced through the backend instead of read off the screen:

1. The submit request creates the account, then adds the membership. If the connection drops after the account is stored, the browser shows "Something went wrong. Try again."
2. The user retries. The account now exists, so the server rejects the sign-up with "account already exists" and the form is cleared.
3. The user follows *Sign in*, lands in a workspace list with nothing in it, and has no visible path back to the invitation.

The work didn't survive, and it was worse than a cleared form. The system created an account with no membership, and every later attempt through the obvious path fails. That's lasting damage, so the rating moves from **Major** to **Blocker**.

The reach estimate changed too. The browser event undercounts network failures by design, because the connection is what failed. Server-side records are a better source. Support logs show 23 accounts in four weeks that were created through invitations and still had no membership a day later. That's not huge, but every one is a user who wanted to join and was locked out. Some of them likely show up in the "account already exists" tickets as well.

**Revised scope:** retry-safe submit moves in. To pay for it, the visual refresh (2 days, a Minor issue at most) moves to *not this version*. The total stays 9.5 days. The scoping brief records the reason: "Retry-safe submit replaces the visual refresh. A failed submit can leave an account with no membership and no recovery path, and server-side counts show this happens about six times a week."

The lesson isn't that connection failures always matter. It's that the first rating came from reading the screen, and the second came from tracing the state. Only the second was right.

---

## Common Mistakes

**Walking only the happy path, carefully.** A meticulous review of the normal path is still a review of the path least likely to be broken. Budget most of the time for the failure paths.

**Rating severity from the screen.** A friendly message can sit on top of a destructive state. Trace what the server kept before you decide how bad a failure is.

**Estimating reach from browser-side error events.** Client events about failures are least reliable when the failure is the client's connection. Look for server-side traces of the same failure: orphaned records, duplicate attempts, support tickets.

**Treating keyboard access as a later polish item.** A control you can't reach by keyboard is a blocker for some users, not polish. It's often the cheapest fix on the list.

**Leaving dead ends because "it's an edge case."** Expired, revoked, and deleted states feel rare to the people who built the flow. For a user who arrives late, it's the only state they ever see.

**Fixing everything.** The table is a prioritization tool, not a punch list. A walk that ends with every row marked "fix now" hasn't made a decision.

---

## Practice

1. **Walk the case.** Using the current flow in [Stage 2](../../foundations/case/stage-2-design-and-delivery.md) of the Foundations case, fill in the flow walk table for all six situations listed there: normal path, keyboard only, validation error, email already has an account, expired invitation, and connection failure. Assign each a severity, and cite the evidence for its reach from Stages 1 and 2.

2. **Prioritize under the constraint.** With the ten-day appetite and the estimates in Stage 2, choose what's in, what's mitigated, and what's *not this version*. Write one sentence of reasoning for each cut. Then check: is there any Blocker you left out? If so, is there a cheaper mitigation that removes the lasting damage, even if it doesn't fix the experience?

3. **Walk a real flow.** Pick a form-driven flow in your own product: sign-up, checkout, settings, an invitation. Walk the five standard paths. You only need a keyboard, your browser's network throttling, and a way to make a request fail after the server has acted. How many Blockers did you find that nobody had filed?

---

## Resources

- [10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/) — Jakob Nielsen, Nielsen Norman Group. Free. Heuristic 9, "Help users recognize, diagnose, and recover from errors," is the three questions in compressed form.
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) — W3C. Free. Read *2.1.1 Keyboard*, *2.4.3 Focus Order*, and *3.3.1 Error Identification* for the minimums behind the keyboard and validation paths, with the reasoning for each.
- [User Notifications (Forms Tutorial)](https://www.w3.org/WAI/tutorials/forms/notifications/) — W3C Web Accessibility Initiative. Free. Practical patterns for announcing errors and success so screen-reader users learn what happened.
- [Error Summary Component](https://design-system.service.gov.uk/components/error-summary/) — GOV.UK Design System. Free. A well-tested pattern for showing validation errors, moving focus, and linking each message to its field, with the research behind it.

---

## What's Next

A flow you've walked is ready to ship, but how you release it decides how quickly you learn whether it worked. Go back to the feature-flags section of [How to Ship Iteratively](02-iterative-shipping.md) for staged rollouts behind a flag, then to [How to Design a Valid Experiment](../experimentation/02-designing-valid-tests.md) if the release is also a test. The next topic in the reading sequence is [Product Strategy](../product-strategy/).
