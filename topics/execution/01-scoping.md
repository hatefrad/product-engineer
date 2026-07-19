# How to Scope a Project

> Scope is not a constraint handed to you by the requirements. It's a decision you make — and one of the most consequential product decisions you'll make all sprint.

The standard framing of project scope is: requirements come in, engineers estimate how long it will take, and the team ships what was asked for. This treats scope as fixed and effort as the variable.

Product engineers invert this. The time available — the "appetite," in Shape Up's language — is fixed. Scope is the variable. The question isn't "how long will this take?" but "what's the most valuable thing we can ship in the time we have?"

This reframing changes everything about how a project gets designed, negotiated, and delivered.

---

## Why This Matters

Most project overruns are scope problems, not estimation problems. Teams underestimate not because they're bad at estimating, but because scope expands between the estimate and the delivery. New requirements appear. Edge cases get discovered. Nice-to-haves become assumed. The original estimate was right for the original scope — which no longer exists.

Scoping well — deciding clearly what's in, what's out, and what's explicitly deferred — is the most reliable way to ship predictably. It's also a product skill: the decisions about what to include and what to cut are fundamentally about what delivers value, not just what's technically feasible.

For product engineers, scoping is where product judgment and execution intersect most directly. The engineer who scopes a project down from 6 weeks to 2 weeks by eliminating scope that doesn't move the metric — while protecting the scope that does — is practicing product engineering. The engineer who builds exactly what was spec'd, exactly as long as it takes, is practicing execution.

---

## Core Concepts

### 1. Appetite vs. Estimate

The distinction between appetite and estimate is the most useful reframe in project planning.

**An estimate** answers: "how long will it take to build what's described?"

**An appetite** answers: "how much time is this problem worth solving?"

Estimates start from requirements and derive a timeline. Appetites start from a business or product priority and derive a scope.

When you estimate, the requirements are fixed and time is the output. When you set an appetite, the time is fixed and requirements are the variable.

In practice: "we have two weeks for this" is an appetite. Everything that follows — what to build, what to skip, what to defer — is a scoping conversation shaped by that appetite. The appetite creates useful pressure to cut what doesn't matter. Estimates without appetites tend to expand.

This doesn't mean every project should be time-boxed to whatever's convenient. Appetites should be set based on genuine business and product judgment: how important is this problem? How much user value does solving it unlock? What else could this team be doing instead?

### 2. The "Not This" List

Every project spec should have two sections: what's included, and what's explicitly not included.

The "not this" list does two things. First, it makes scope decisions visible rather than implicit — when someone assumes a feature is included, you can point to where it was explicitly excluded and why. Second, it forces the team to make active decisions about what to defer rather than passively letting scope accumulate.

Good "not this" list items:
- Features that are natural extensions but aren't needed for the core use case ("user can share the report; not this version: user can set permissions on the shared report")
- Edge cases that affect a small percentage of users ("handles bulk uploads of 10,000+ rows: not this version")
- Polish that doesn't affect the core outcome ("custom branding on export: not this version")
- Integrations that were requested but aren't blocking adoption ("Salesforce sync: not this version")

The "not this" list is not a rejection — it's a deferral. "Not this version" signals that the decision was made deliberately and can be revisited, not that the request was ignored.

### 3. Scope Hammering

Scope hammering is the practice of reducing scope after an estimate to fit within an appetite — not by cutting randomly, but by identifying what's essential to the core value and what's additive.

The three questions for scope hammering:

**"What's the core use case?"**
Strip the feature down to the single most important thing it needs to do. Everything else is additive. Build the core first.

**"What can be manual or rough in v1?"**
Not every edge case needs to be handled in code. Some can be handled in documentation, support, or manual process for the first version. "The edge case where users have more than 1,000 items: v1 will show a message; we'll automate it in v2."

**"What can be deferred without breaking the core?"**
Features that enhance but don't enable the core use case. If the core is a shareable report, custom branding enhances it but doesn't enable it. Defer it.

The outcome of scope hammering is a project that's smaller than the original spec but still delivers the core value — and can be shipped faster.

### 4. The Minimum Valuable Slice

A minimum valuable slice is the smallest version of a feature that delivers real value to real users. Not a proof of concept. Not a prototype. Something production-quality, narrow in scope, genuinely useful.

It's different from an MVP in a specific way: an MVP is about learning whether a hypothesis is true. A minimum valuable slice is about shipping the most important part of a known-valuable feature, with the rest following in subsequent iterations.

The discipline is in the word "valuable." The minimum version has to actually solve the user problem — not a toy version of it that requires users to adapt their workflow around its limitations.

**How to find the minimum valuable slice:**

1. Write down the full feature as originally spec'd
2. Identify the primary user problem it solves
3. Ask: what's the smallest version that solves that problem for the most common case?
4. Explicitly list what that version doesn't handle
5. Validate: would a user with this problem find value in the small version, or does the small version not actually help them?

If the small version helps users, it's a valid minimum valuable slice. If it requires users to work around its limitations, you may have cut too much.

### 5. Scope Creep and How It Happens

Scope creep is the gradual expansion of a project's scope beyond its original definition. It's the primary cause of project overruns and the most reliable way to turn a two-week feature into a six-week one.

**How scope creep actually happens (not how people describe it):**

- **The "while we're in there" addition.** "Since we're touching this part of the codebase, we should also fix X." Sometimes true. Often a scope expansion disguised as efficiency.
- **The undiscussed assumption.** A stakeholder assumes a feature includes Y. The engineer assumes it doesn't. Neither says anything. Y gets added when the stakeholder sees the demo.
- **The discovered edge case that becomes a requirement.** "We need to handle the case where users have sub-accounts." True, but is it in scope for this version?
- **The polish escalation.** What started as functional becomes increasingly polished through design feedback cycles. The core is done; the team is now three days into refinements that don't move the metric.

**The defenses:**
- A clear "not this" list, communicated to everyone who might add scope
- A decision-making protocol: any scope addition above a certain size (say, half a day of work) requires an explicit conversation about what gets deferred to fit it in
- A single person who owns the scope — not by authority but by explicit assignment. When scope questions arise, they go to one person who weighs them against the appetite and decides

---

## In Practice

### Writing a Scoping Brief

Before a project starts, write a one-page scoping brief. It creates a shared understanding of what's in, what's out, and why.

```
## Scoping Brief: [Project Name]

**Appetite:** [How much time is this worth? e.g., "2 weeks, one engineer"]

**The problem we're solving:**
[One or two sentences. User problem, not feature description.]

**What success looks like:**
[The primary metric from the success brief. What changes for users?]

**In scope:**
- [Core feature / behavior 1]
- [Core feature / behavior 2]
- [Core feature / behavior 3]

**Not this version (explicitly deferred):**
- [Feature / behavior that was considered and deliberately excluded]
- [Edge case being deferred]
- [Enhancement for a later version]

**Open questions:**
[What do we still need to decide before starting?]

**Who owns scope decisions:**
[Name — the person who makes the call when scope questions arise mid-project]
```

The "what success looks like" field pulls from the success brief covered in [How to Define Success Before You Build](../metrics/01-defining-success.md) — if there's no success brief yet, writing one is the first scoping step. Copy-ready version: [templates/success-brief.md](../../templates/success-brief.md).

### Negotiating Scope with Stakeholders

Scope conversations with PMs, founders, or leadership often feel like negotiations about what the team will and won't build. They don't have to be adversarial.

**Lead with the appetite, not the cut list.** "We have two weeks for this" reframes the conversation from "here's what we're not building" to "here's the constraint we're working within." The constraint is shared — it's not the engineer refusing to build something, it's the team deciding together what fits.

**Show the minimum valuable slice first.** Present the small version and ask: "does this solve the core problem for most users?" If yes, the deferred items become explicit add-ons for future iterations, not rejections.

**Use the metric as the arbiter.** When there's disagreement about what to include, bring it back to the success metric: "does adding this move the metric we defined, or is it additive?" This separates essential from nice-to-have in a way that feels principled rather than arbitrary.

**Name the tradeoff explicitly.** "We can add X, but it adds three days, which means we either extend the timeline or drop Y. Which would you prefer?" Stakeholders who understand the tradeoff make better decisions than stakeholders who are told no.

---

## Common Mistakes

**Scoping by committee.** The more people involved in scope decisions, the more scope expands. Assign one person to own the scope and make the calls.

**Treating the spec as sacred.** The spec was written before the engineers started building. It will be wrong in some ways. When reality diverges from spec, the question is: does the divergence change what we should build? If yes, update the scope; don't build the wrong thing because it's in the spec.

**Cutting what's easy instead of what's inessential.** When scope needs to shrink, the instinct is to cut the hardest or most complex parts. But complexity isn't the same as value. Cut based on what users need, not on what's technically challenging.

**Not communicating the "not this" list.** Scope decisions made silently are scope decisions that will be relitigated. Write them down, share them, and get explicit acknowledgment.

**Expanding scope mid-project without adjusting the timeline.** Every scope addition has a cost. Either something else comes out, or the timeline extends. Never add scope silently — always name the tradeoff.

---

## Practice

1. Write a scoping brief for your current project using the template in this module. What ends up on the "not this version" list that you'd previously assumed was in scope? Share it with your PM or team — what do they push back on, and what does that reveal about unspoken assumptions?

2. Think of a project your team overran in the past year. Reconstruct the scoping failure: what should the appetite have been, what should the "not this" list have contained, and where did scope creep in? What specific conversation should have happened before the project started?

3. Pick one item on your current roadmap that hasn't been scoped yet. Run the scope hammering exercise: what's the core use case? What can be manual or rough in v1? What can be deferred without breaking the core? What's the minimum valuable slice?

---

## Resources

- [Shape Up](https://basecamp.com/shapeup) — Ryan Singer. The source of the appetite concept and scope hammering. The most influential framework for product-engineer-style project scoping. Free online.
- [The Mythical Man-Month](https://en.wikipedia.org/wiki/The_Mythical_Man-Month) — Frederick Brooks. Why scope and timeline interact the way they do — and why adding people to a late project makes it later.
- [Thinking in Bets](https://www.amazon.com/Thinking-Bets-Making-Smarter-Decisions/dp/0735216371) — Annie Duke. The decision-making framework behind good scope calls under uncertainty. Relevant to the "how much time is this worth?" judgment.

---

## What's Next

Good scoping gets a project started right. The other half of execution is what you do when reality diverges from plan mid-sprint — when something takes longer than expected, a technical constraint surfaces, or a stakeholder changes their mind. That's covered in the next module: [How to Ship Iteratively](02-iterative-shipping.md).
