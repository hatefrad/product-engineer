# How to Ship Iteratively

> The biggest risk in any project isn't that the code is wrong — it's that you find out it's wrong too late to change course.

Iterative shipping is the practice of delivering value in small, frequent increments rather than one large release. This isn't just an agile platitude — it's a specific risk management strategy. Every day a feature is unshipped is a day you're not learning from real users in a real environment. The sooner something ships, the sooner you know whether it works.

This module covers how to break projects into shippable slices, what to do when reality diverges from plan mid-sprint, and how to make the "cut vs. extend" call when something takes longer than expected.

---

## Why This Matters

The failure mode of big-bang releases is well-documented: months of work, a single launch moment, and the discovery that some core assumption was wrong. The fix is iterative delivery — but most teams understand "iterative" as "doing agile ceremonies" rather than as "shipping working software to users regularly."

The difference matters. Shipping to production — even a small thing, even behind a feature flag — generates real signal. Internal demos, staging environments, and design reviews generate simulated signal. Real users in real contexts behave differently from how you imagined them, and you won't know how until they're actually using what you built.

For product engineers, iterative shipping is what closes the build-measure-learn loop quickly. A team that ships small slices and checks the metric after each one learns faster than a team that ships once and waits. That learning rate is a compounding advantage — over a year, it tends to produce a significantly more calibrated product team.

---

## Core Concepts

### 1. The Shippable Slice

A shippable slice is a unit of work that can be deployed to production and provide value — even if it's much smaller than the full feature.

It's different from a task or a subtask. Tasks are internal engineering units. A shippable slice is something a user could encounter and benefit from.

**Properties of a good shippable slice:**
- **Production-ready.** Not a prototype or a rough draft — something that meets your quality standards for real users.
- **Independently valuable.** It delivers something useful on its own, not just as a dependency for something later.
- **Smaller than you think.** The instinct is to group things together because they "go together." Resist it. What's the smallest piece that stands alone?

**How to find the shippable slices in a project:**

Start with the full feature. Then ask, for each component: "if this is the only thing that ships, does a user get value?" If yes, it's a candidate slice. If it only has value in combination with other things, it's not independently shippable.

Example — a data export feature:
- Full feature: export any date range, any filters, multiple formats (CSV, Excel, PDF), scheduled exports
- Shippable slice 1: export current view to CSV, no date range selection, no scheduling
- Shippable slice 2: add date range selection
- Shippable slice 3: add Excel format
- Shippable slice 4: scheduled exports

Slice 1 ships in two days. The full feature ships in six weeks. But users who need to share their data externally get value from slice 1 immediately — and their behavior on slice 1 informs whether slices 2, 3, and 4 are worth building at all.

### 2. Feature Flags

Feature flags are the infrastructure that makes iterative shipping practical. They let you deploy code to production without exposing it to all users — decoupling deployment from release.

**The basic mechanics:** a conditional check in the code that determines whether a feature is visible to a given user. The flag is controlled by configuration, not by a deployment.

```python
if feature_flag("new_export_ui", user_id=current_user.id):
    render_new_export_ui()
else:
    render_old_export_ui()
```

**What feature flags enable:**

- **Deploy without releasing.** Merge to main and deploy to production without users seeing the change. This keeps the branch short-lived and avoids integration risk.
- **Gradual rollout.** Enable for 1% of users, then 10%, then 100%. Watch the metrics at each stage. Roll back immediately if something breaks.
- **Targeted access.** Enable for internal users, beta testers, or a specific customer segment before general availability.
- **Kill switch.** If a shipped feature causes problems, disable it without a deployment.

Feature flags have a cost: the code is more complex while the flag exists, and flag cleanup is easy to defer until the codebase is full of stale conditionals. The rule: set a removal date when you add a flag. After full rollout, delete the old path and the flag.

### 3. When Reality Diverges from Plan

Every non-trivial project will encounter a moment where something takes longer than expected, a technical constraint surfaces that wasn't visible in the scoping phase, or a stakeholder changes their mind. This is not a planning failure — it's the nature of building software.

The question is how to respond.

**The three options:**

**Cut scope.** Remove something from the current version to preserve the timeline. The preferred option in most cases — it keeps the shipping cadence intact and forces a judgment call about what's essential.

**Extend the timeline.** Take more time and ship the full original scope. Sometimes right, but often a trap — timelines that slip once tend to slip again, and the cost of delay (user signal, opportunity cost, team morale) is often underweighted.

**Reframe the problem.** Sometimes the constraint reveals that the original approach was wrong, and the right response is neither cutting scope nor extending time — it's taking a step back and finding a different path.

**How to decide:**

- How much of the delay is recoverable? A one-day surprise is different from a week-long one.
- What's the cost of delay? If the feature is blocking another team or a customer commitment, extending is expensive. If it's one of several features in a cycle, the cost is lower.
- What's the cost of the cut? If the thing being cut is essential to the core use case, cutting it means the slice isn't independently valuable. If it's additive, the cut is clean.
- What does the metric say? Go back to the success brief. What's the minimum you need to ship to move the metric? Cut everything else.

### 4. The "Cut, Don't Extend" Default

As a default — not a rule, but a default — prefer cutting scope over extending timelines.

The reasons are asymmetric:

**Extending has hidden costs.** Every extra day is a day the team isn't learning from real users. Every extra week is compounding uncertainty about whether what you're building is right. Extended timelines also tend to fill with additional scope ("since we're taking longer, we might as well add Y").

**Cutting has visible costs.** When you cut scope, everyone can see what's not in the release. This is uncomfortable — but it's honest. The cut item is explicitly deferred, not silently dropped.

**The discipline of cutting improves scoping.** Teams that consistently cut rather than extend get better at scoping over time, because they feel the consequence of over-scoping immediately. Teams that extend tend to scope the same way forever.

The exception: when the thing being cut makes the slice not independently valuable. If you've already cut to the minimum valuable slice, further cuts produce something that doesn't help users. At that point, extension is the right call — or a more fundamental rethinking of what you're building.

### 5. Always Be Shippable

"Always be shippable" is the practice of keeping the main branch in a state where it could be deployed to production at any time.

This is not the same as deploying continuously. It means the code on main is always production-quality — no broken tests, no half-finished features exposed to users, no merge conflicts that have been deferred.

**Why it matters:**

- **It keeps options open.** If something urgent comes up, you can ship immediately without first resolving a tangled main branch.
- **It surfaces integration problems early.** Code that's never been integrated with main is code that will cause surprises. Short-lived branches and frequent merges find those surprises when they're small.
- **It makes shipping feel routine.** Teams that ship infrequently treat each release as an event — with all the anxiety and ceremony that implies. Teams that ship daily or weekly treat it as routine. Routine ships are lower-risk.

Feature flags are the tool that makes this practical for features that aren't ready for users — you can merge and deploy without exposing the work in progress.

---

## In Practice

### Breaking a Project into Slices — A Workshop

When a project is scoped, spend 30 minutes with the engineer(s) who will build it to map the shippable slices:

1. **Write the full feature on a whiteboard or doc.** Everything that was scoped.

2. **Find the core.** "If we could only ship one thing, what would move the metric?" Circle it.

3. **Find what's independent.** For each remaining item, ask: "can this ship alone, or does it depend on something else?" Group the dependencies.

4. **Order by value.** Put the slices in order of user value, not technical dependency. The most valuable thing first — unless there's a genuine technical sequencing requirement.

5. **Set a ship date for slice 1.** Not the full feature — just slice 1. This is the target that keeps the team honest about progress.

The output is a sequence of slices, each with a rough target date and a clear definition of "done" that includes deployment to production.

### Mid-Sprint Surprise — The Decision Protocol

When something surfaces mid-sprint that threatens the timeline or scope:

**1. Name it immediately.** Don't absorb a delay silently hoping to make it up. As soon as you know something is off, surface it. The earlier a surprise is named, the more options you have.

**2. Quantify the impact.** "This is bigger than expected" isn't actionable. "This will add two days" is. Size the deviation before deciding what to do about it.

**3. Apply the decision framework.** Cut, extend, or reframe? Go back to the appetite and the metric. What's the minimum that moves the metric? Is that still deliverable in the original timeline?

**4. Communicate the decision with the tradeoff.** "We're cutting the filter functionality from this release — it adds two days and we don't have evidence it's needed for the core use case. It'll be in the next cycle." State what you decided and why.

**5. Update the scoping brief.** Whatever the decision, document it. The change to scope or timeline should be written down, not just communicated verbally.

### The Iteration Log

For every project, keep a lightweight log of what shipped when and what you learned. Not a formal document — a few bullets per slice.

```
## [Project Name] — Iteration Log

**Slice 1 — [date shipped]**
What shipped: [one sentence]
Metric at baseline: [number]
What we learned: [one or two sentences from the first week of data]

**Slice 2 — [date shipped]**
What changed from the original plan: [if anything]
What shipped: [one sentence]
Metric now: [number]
What we learned: [one or two sentences]
```

Over a quarter, the iteration log becomes a record of how the team ships — how accurately it scopes, how often it cuts vs. extends, how the metric moves across slices. This is the data that improves execution over time.

---

## Common Mistakes

**Treating "iterative" as "in sprints."** Running two-week sprints and delivering the full feature at the end of the second sprint is not iterative shipping. Iterative means slices get to production and in front of users regularly, not that you plan in two-week chunks.

**Shipping slices that aren't independently valuable.** A slice that only works when combined with the next three slices isn't a slice — it's a phase. Only ship things users can actually use.

**Hiding mid-sprint surprises.** The instinct is to try to absorb a delay rather than surface it. This is how two-day surprises become two-week overruns. Surface immediately.

**Feature flag debt.** Flags that aren't cleaned up after full rollout accumulate into a codebase full of dead code paths. Set a cleanup date when you add the flag.

**Extending instead of cutting, repeatedly.** A team that never cuts scope never improves its scoping. The short-term pain of cutting is how you learn to scope better.

---

## Practice

1. Take your current project and break it into shippable slices. For each slice, answer: if this were the only thing that ships, does a user get independent value? Set a ship date for slice 1 — not the full feature. If you can't identify a slice 1, that's the scoping problem to solve first.

2. Recall the last mid-sprint surprise your team encountered. Apply the decision protocol: was it surfaced immediately or absorbed? Was the impact quantified? Was the cut/extend/reframe decision made explicitly and communicated with the trade-off named? What would you do differently?

3. Write an iteration log entry for the most recent feature you shipped. What shipped, what was the metric at baseline, and what did you learn from the first weeks of data? If you can't fill it in, that's the post-launch review that didn't happen.

---

## Resources

- [Shape Up](https://basecamp.com/shapeup) — Ryan Singer. The "circuit breaker" concept — what to do when a project isn't done at the end of the cycle — is directly relevant to this module. Free online.
- [Accelerate](https://itrevolution.com/accelerate-book/) — Forsgren, Humble, Kim. The research case for why deployment frequency predicts organizational performance. The empirical foundation for iterative shipping.
- [Continuous Delivery](https://continuousdelivery.com/) — Jez Humble & David Farley. The technical practices (feature flags, trunk-based development, automated testing) that make "always be shippable" practical.

---

## What's Next

Good scoping and iterative shipping handle the mechanics of execution. The harder part is the human side — making decisions when you don't have all the information, communicating uncertainty to stakeholders, and staying calibrated when everything is moving at once. That's covered in the next module: [How to Make Decisions Under Pressure](03-decisions-under-pressure.md).
