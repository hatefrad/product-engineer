# Reading and Shaping a Strategy

> You can't contribute to a strategy you haven't actually read. And most people haven't actually read it — they've skimmed it for the parts that affect their immediate work.

Understanding what strategy is (the previous module) is the conceptual foundation. This module is about the practice: how to read a strategy carefully enough to use it, how to connect your daily work to the strategic direction, and how to push back or contribute when something doesn't fit.

These aren't passive skills. Reading a strategy well is an active, critical process. Shaping a strategy as an IC requires both the confidence to surface observations and the discipline to surface them constructively.

---

## Why This Matters

Most strategy failures aren't failures of the strategy itself — they're failures of translation. The strategy exists at one level of abstraction; the work happens at another. The gap between them is where good strategies go to die:

- A team builds a technically excellent feature that doesn't serve the strategic direction because no one connected the dots
- A PM defends a roadmap item long past the point where the evidence has turned against it, because they've conflated "we planned this" with "this is still the right thing to do"
- An engineer sees a major strategic gap — something the product is missing that competitors are moving on — and never says anything because it feels like "above my level"

Product engineers close these gaps. They read the strategy clearly enough to translate it into local decisions. They surface the gaps and misalignments they see. They contribute the technical and user signal that makes the strategy better.

---

## Core Concepts

### 1. The Strategy Cascade

Strategy flows from company to product to team priorities. Understanding where something came from in this cascade helps you understand what kind of response is appropriate.

```
Company strategy
    ↓
Product strategy
    ↓
Team priorities / OKRs
    ↓
Roadmap
    ↓
Sprint / feature decisions
```

**Company strategy** sets the market, the business model, and the theory of winning. You probably can't change it as an IC, but you can understand it and use it as a reference point.

**Product strategy** translates company strategy into product direction: which user problems to focus on, in what sequence. This is where PMs and senior engineers have the most leverage to contribute.

**Team priorities and OKRs** operationalize the product strategy: what the team is committing to achieve in a given period. Misalignment here — OKRs that don't connect to product strategy — is common and worth naming.

**Roadmap items** are the delivery expression of priorities. They should be traceable back to the strategy. When they're not, that's a red flag.

**Sprint and feature decisions** are where most ICs work. The skill is making these decisions in a way that's consistent with the cascade above — even when the cascade hasn't been explicitly explained.

### 2. Reading a Strategy for Real

Skimming a strategy document for the list of things your team is working on is not reading strategy. Reading strategy means extracting the choices, the assumptions, and the theory of winning.

**The five questions to answer when reading a strategy:**

**1. What problem is this strategy solving?** Every strategy is a response to a situation — a competitive threat, a user need, a market opportunity. If you can't name the problem the strategy is responding to, you don't understand the strategy yet.

**2. What are the explicit trade-offs?** What is this strategy *not* doing? A strategy with no trade-offs is either incomplete or dishonest. Name the things being deprioritized.

**3. What assumptions are load-bearing?** Every strategy rests on assumptions about users, the market, or the product. Which ones, if wrong, would cause the strategy to fail? These are the hypotheses to test.

**4. What's the theory of winning?** Why will these choices make the product better for the target users than the alternatives? This should be specific — not "we'll execute better" but something that names a real advantage.

**5. What are the decision rules?** Can you use this strategy to make a decision you haven't thought about yet? "If a new B2B partnership comes up, does our strategy tell us how to evaluate it?" If the answer is no, the strategy isn't specific enough to be useful.

### 3. Connecting Your Work to the Strategy

Once you've read the strategy clearly, the next skill is connecting your day-to-day work to it — explicitly, not just intuitively.

This matters for two reasons. First, it makes your work legible: when you can articulate why your feature serves the strategy, it's easier to defend scope decisions, prioritization calls, and technical choices. Second, it surfaces the cases where the connection isn't there — which is the most useful kind of feedback for the people setting strategy.

**The two-sentence test:** For any significant piece of work, you should be able to complete these two sentences:

*"This work serves our strategy by [specific mechanism]."*
*"If I'm wrong about that, the signal would be [observable indicator]."*

If you can't complete the first sentence, either the work is off-strategy or you haven't understood the strategy well enough. If you can't complete the second, you don't have a falsifiable connection — which means you can't learn from it.

### 4. Identifying Misalignments

Reading the strategy carefully often surfaces misalignments: things on the roadmap that don't connect to the strategy, or strategic direction that isn't reflected in what the team is actually building.

Common misalignments to look for:

**Roadmap items without strategic rationale.** The feature exists on the roadmap because someone asked for it or because it made sense locally — but it doesn't connect to the strategic direction. These are the easiest misalignments to name: "I'm trying to understand how this connects to our focus on [strategic priority]. Can you help me see it?"

**OKRs that don't trace to strategy.** Teams set OKRs for operational reasons — metrics that are easy to move, visible to leadership, or safe to commit to — that don't actually measure progress on the strategy. This is Goodhart's Law operating at the planning level.

**Strategy that isn't reflected in resourcing.** If the strategy says "win with power users" but 80% of engineering effort goes to features that serve casual users, the strategy and the execution are misaligned. Follow the actual work, not the stated priority.

**Capability gaps the strategy requires but doesn't address.** The strategy might require a level of personalization, reliability, or integrations that the current product doesn't have — and no one has named the gap. This is where engineering signal is especially valuable.

### 5. Shaping Strategy as an IC

"Shaping strategy" sounds like something that requires authority. It doesn't. It requires signal and the discipline to surface it constructively.

The three forms of IC strategic input:

**User and technical signal.** You're closer to users and technical constraints than most strategy authors. When you observe something that changes the strategic picture — users describing a different problem than the one the strategy assumes, a technical constraint that makes the strategy more expensive than planned — surfacing that signal is legitimate and valuable strategic input.

**Named gaps.** "Our strategy focuses on acquisition but we have no retention mechanism — are we planning to address this?" Naming what the strategy is silent about is a contribution. It's not a criticism; it's a question that helps the strategy become more complete.

**Proposed bets.** An IC who can articulate a strategic bet — "here's a problem I'm seeing that isn't on our roadmap, here's why I think it matters, here's how I'd test whether it's real" — is doing more than executing. This is what product engineering looks like at the strategic layer.

**The key discipline:** separate "here's what I'm observing" from "here's what we should do." Observations are hard to argue with. Prescriptions can create defensiveness. Lead with signal, follow with implication.

---

## In Practice

### The Strategic Rationale Template

When proposing or defending a piece of work, use this structure to make the strategic connection explicit:

```
## Strategic Rationale: [Feature / Project Name]

**Strategic priority this serves:**
[Which part of the product strategy does this connect to?]

**The mechanism:**
[Specifically how does this work advance that priority?]

**The assumption:**
[What has to be true about users or the market for this to be the right bet?]

**How we'd know if we're wrong:**
[What signal would tell us this isn't serving the strategy?]

**What we're not doing as a result:**
[What's being deprioritized to make room for this?]
```

This takes ten minutes. It forces clarity before building and creates a reference point for post-launch evaluation.

### Raising a Misalignment

When you notice a misalignment — between the roadmap and the strategy, or between what the team is building and what the strategy requires — here's a constructive framing:

**Don't:** "This feature doesn't fit the strategy."

**Do:** "I want to make sure I understand how this fits. Our strategy says [X]. This feature seems like it's more oriented toward [Y]. Can you help me see the connection — or is this one of those cases where we're making an exception?"

This framing:
- Assumes good intent and the possibility that you're missing something
- Surfaces the specific tension rather than a vague concern
- Invites explanation without being accusatory
- Opens the door to a genuine strategic conversation

If the answer reveals that there isn't a connection — that the item is on the roadmap for political or legacy reasons — that's information worth having explicitly, even if the item stays.

### Contributing Signal

When you have user or technical signal that affects the strategy, write it up briefly before the conversation:

```
## Signal: [One-line description]

**What I observed:**
[Specific observation — a user interview, a metric anomaly, a technical constraint]

**Why it matters strategically:**
[How does this affect the assumptions or choices in our current strategy?]

**The question it raises:**
[What would you want to know or decide differently if this signal is real?]

**Confidence:**
[How strong is this signal — anecdote, pattern, or data?]
```

This makes it easy for the strategy owner to act on the signal without having to reconstruct your reasoning.

---

## Common Mistakes

**Raising misalignments as accusations.** "Why is this on the roadmap if it doesn't fit the strategy?" puts people on the defensive. The same concern framed as a genuine question — "I'm trying to understand the connection" — gets a much better response.

**Waiting for perfect information.** Strategic observations are rarely certain. "I've been talking to users and it seems like they care more about X than Y" is still useful signal even without a 50-person study behind it. Surface it with appropriate confidence framing.

**Confusing strategic input with approval.** Contributing signal and named gaps is not the same as having veto power. You may raise a concern, have it acknowledged, and still see the plan proceed unchanged. That's okay — surfacing the signal was still the right thing to do.

**Disconnecting execution from strategy once the sprint starts.** The strategic rationale doesn't expire when the work begins. Mid-sprint decisions — about scope, edge cases, and polish — are still strategic decisions. Keep the rationale visible.

**Over-rotating to strategy theater.** The goal isn't to perform strategic thinking — it's to make better decisions. If the strategy rationale template becomes a compliance exercise, it's lost its purpose. Use it when it helps, not as a ritual.

---

## Practice

1. Apply the two-sentence test to every item in your team's current sprint: "This work serves our strategy by [specific mechanism]" and "If I'm wrong about that, the signal would be [observable indicator]." How many items pass both sentences? What do the gaps reveal about strategic clarity on your team?

2. Identify one misalignment you've noticed between what your team is building and the stated strategic direction — or between stated priorities and where engineering time actually goes. Write the constructive framing you'd use to raise it, using the language pattern from this module.

3. Write a signal brief for an observation you've made recently that has strategic implications. Use the template. Then answer honestly: did you share it? If not, what stopped you — and is that a good enough reason?

---

## Resources

- [Good Strategy Bad Strategy](https://www.amazon.com/Good-Strategy-Bad-Difference-Matters/dp/0307886239) — Richard Rumelt. The clearest articulation of what distinguishes real strategy from "fluff" — vague goals dressed up as strategic direction. The diagnostic for strategy quality.
- [Playing to Win](https://www.amazon.com/Playing-Win-Strategy-Really-Works/dp/142218739X) — Roger Martin & A.G. Lafley. The five strategic choices framework (winning aspiration, where to play, how to win, capabilities, management systems) is the most practical structure for reading and evaluating a strategy.
- [Competing Against Luck](https://www.amazon.com/Competing-Against-Luck-Innovation-Customer/dp/0062435612) — Clayton Christensen. The Jobs-to-be-Done framing at the strategic level — which "jobs" deserve the company's strategic focus. A different angle on the "where to play" question.
- [Shreyas Doshi on Strategy](https://www.linkedin.com/in/shreyasdoshi/) — Shreyas's writing on strategy for product managers is among the clearest available. His framing of "what not to do" as the essence of strategy is directly relevant.

---

## What's Next

Reading and shaping a strategy is about understanding the choices that have already been made and contributing to them. The complementary skill is thinking about choices that haven't been made yet — identifying the bets worth taking, and sequencing them intelligently. That's the subject of the next module: [Thinking in Bets](03-thinking-in-bets.md).
