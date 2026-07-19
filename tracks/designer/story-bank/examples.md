# Story Bank Examples — Designer → Product Engineering

Three stories showing the Designer → Product Engineering transition in action. Each one is built around closing the handoff gap: building rather than handing off, owning the outcome rather than the comps.

*The stories below are illustrative composites, not verbatim accounts.*

---

## Story 1: The Working Version That Became the Product

**Competencies:** Build fidelity · Execution resilience · Outcome accountability
**Context:** Series A B2B SaaS, growth team, 4 engineers, 8 months in

### Situation

We were redesigning the invite flow — how a user brought a teammate into the product. It had been on the roadmap for two quarters and kept losing to higher-priority work; engineering called it "low-complexity, low-interest." Meanwhile, 38% of new accounts never added a second user, and single-user accounts churned at nearly three times the rate of multi-user ones. I'd designed a better flow twice. Both times the comps were approved and nothing shipped.

The designer instinct was to make an even more convincing prototype and advocate harder. I decided to try something different.

### Task

I owned the invite surface and, informally, the team-expansion metric I'd been watching flatline. Engineering had the capacity but not the appetite, and my Figma prototype — however polished — kept reading as "more work to schedule." I needed to change what I was handing them.

### Action

I spent two days building a working version using our existing component library and an AI coding tool to wire up the parts I couldn't yet write by hand. It wasn't production code. The validation was thin and I'd hardcoded the success state. But it ran: a user could type an email, trigger the real invite endpoint, and see the confirmation.

I brought it to planning and said: "Here's a working version. The interaction is resolved — you don't need to spec it, you need to harden it: real validation, error states, the edge cases I stubbed." Building it had also surfaced something my comps missed — the empty state for "no teammates yet" was doing more work than the invite form itself, so I'd redesigned that on the fly when I saw it in context.

The lead engineer looked at it and said two days, not the two weeks they'd been quoting. We shipped the following week.

### Result

Accounts adding a second user within the first week went from 22% to 41% over the next two months. The specific step I'd been watching — the invite actually being sent — went from 29% to 63% completion.

The more lasting result: the team stopped treating my involvement as ending at the comps. Two engineers told me that seeing a running version changed how they scoped it — the ask was concrete in a way a prototype never had been. We now build a working version of every growth change before it enters a sprint.

### Learning

A mockup asks engineers to imagine the experience. A working version asks them to harden one. The difference is enormous, and it's also where my intent stops getting lost — the empty state I fixed in context would have shipped wrong from a handoff. I used to think the comp was my deliverable. Now I think the working version is, and the handoff is just where I pass it to be made durable.

---

## Story 2: The Fix I Shipped Before the Meeting

**Competencies:** Metric self-sufficiency · Unassisted build or fix · Outcome accountability
**Context:** Growth-stage consumer app, onboarding team, 5 engineers, 6 months in

### Situation

We'd shipped a redesigned onboarding two weeks earlier — cleaner, more on-brand, well-reviewed internally. Then activation dipped. Not catastrophically, but enough that leadership wanted to know whether the redesign was the cause. The default plan was to wait for the analyst to pull a full funnel breakdown, which had a queue of about a week.

Something bothered me about waiting. I'd designed the new flow; I had a hypothesis about where it was leaking, and I now had enough technical footing to check it myself.

### Task

I owned the onboarding surface and the activation metric it fed. The funnel analysis was something I'd always sent to our analyst. This time I decided to pull it myself and, if I found something small, fix it myself.

### Action

I spent an afternoon reading our analytics events and writing a couple of basic funnel queries. I'm not a strong analyst — I leaned on our internal docs and a lot of trial and error. Within a few hours I had the step-by-step drop-off, and the leak was obvious: the new permission-priming screen I'd designed had a "Not now" option that looked identical in weight to the primary action, so a large share of users were tapping it and never enabling the notification the rest of onboarding depended on.

I read the component code to confirm what I suspected — the two buttons shared a style and the secondary one had never been de-emphasized in the build. That was a small enough change that I made it myself: reduced the secondary action to a text link, opened a pull request, and asked an engineer to review it.

I still brought the funnel to the meeting — but not as a question. "Here's the drop-off, here's the cause, and here's the fix, already in review."

### Result

The button change merged the next day. Enable-rate on that screen went from 51% to 78% within a week, and activation recovered past its pre-redesign baseline. The full analyst investigation, when it eventually ran, confirmed the same leak I'd already fixed.

The change in how the team saw me mattered as much as the number. I'd shown up with a diagnosis and a shipped fix instead of a redesign request, and after that I stopped being looped in only for the visual review.

### Learning

I'd always treated data as the analyst's job and code changes as engineering's, so a problem I could see took a week to even confirm. The queries were mediocre and the fix was three lines. But owning both closed a loop that used to stay open for a week — long enough for a bad assumption to look like a fact. Now I read the funnel for my own surfaces as a matter of course.

---

## Story 3: The Trade-Off Call on the Animation

**Competencies:** Engineering co-discovery · Feasibility read · Scope discipline
**Context:** Early-stage startup, mobile productivity app, 3 engineers, 5 months in

### Situation

We were building a new board view with a signature drag-and-drop interaction — cards that reordered with a physical, spring-based animation. It was the centerpiece of the release and the thing I'd designed most carefully. In the build, the engineers hit a wall: keeping the animation smooth while the underlying list re-synced with the server caused visible jank on mid-range Android devices, exactly the segment that was growing fastest for us.

The team was split. One engineer wanted to cut the animation to a simple snap. Another wanted to spend a sprint building a more complex client-side reconciliation to keep it smooth. It landed with me, which was unusual — interaction performance had always been "an engineering problem."

### Task

I owned the interaction design and had a stake in the timeline. The decision was genuinely mixed — part experience, part engineering cost — which is probably why it came to me. I could have insisted on my original design and let engineering figure it out, or deferred entirely. Instead I told them I'd build a version and come back the next day.

### Action

I spent an afternoon building a stripped-down prototype of the interaction, testing three variants on a real mid-range device: the full spring animation, the plain snap, and a middle option — a faster, shorter transition that didn't try to stay live during the re-sync but instead animated cleanly after it settled.

Building it made the trade-off concrete in a way the debate hadn't. The full spring did jank, and it wasn't subtle. But the plain snap lost the sense of physical direct manipulation that made the feature feel good. The middle option kept about 80% of the felt quality at a fraction of the cost, because it sidestepped the hard problem — staying smooth during the re-sync — rather than solving it.

I brought all three, running, to the team. "The reconciliation sprint buys us the last 20% of feel on a feature that already works with the middle option. I don't think that's where the sprint should go — but tell me what I'm missing about the cost of the middle path." Nobody was missing anything; seeing the three side by side settled it in ten minutes.

### Result

We shipped the middle option in the original timeline and put the reconciliation work on the "not now" list with an explicit trigger: revisit if the interaction became a top complaint or if Android growth made it a bigger share of sessions. Neither happened that year. The feature tested well and the jank complaints we'd feared never showed up.

The decision prototype also became a small habit for the team — building the trade-off instead of arguing it — for the next few interaction-heavy features.

### Learning

I used to treat interaction performance as engineering's problem and my job as protecting the design. This taught me the design *is* the performance, and the fastest way to a good call was to build the options rather than defend the ideal one. The middle path wasn't a compromise on craft — it was better craft, because it was craft that survived a real device. Now, when an interaction is expensive, I build the alternatives before I argue for the original.
