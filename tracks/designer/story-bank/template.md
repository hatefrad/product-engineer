# Story Bank Template — Designer → Product Engineering

Your transition story runs a specific direction: you already have the craft, so you're proving you can carry it past the handoff — that you can build what you design and own whether it worked.

The stories that matter most for this transition are the ones where you reduced the distance between design intent and shipped reality — where you built the working version, owned an outcome, or shaped a technical decision instead of protecting the visual layer from the sidelines.

Preparing for interviews? See [Interview Prep](../../../topics/interview-prep/).

---

## The STAR-L Format

**S — Situation (15%)**
What was the product context? What problem existed? What was the handoff gap that made you act differently than a designer normally would?

**T — Task (10%)**
What were *you* specifically responsible for? Be precise about what was yours versus the engineering team's — the listener needs to see where you stepped across the line from designing the surface to owning it.

**A — Action (60%)**
What did *you* do — technically? This is where most designer stories are underbuilt. "I worked with engineering to..." is not a product engineering story. "I built the working version in two days, and they shipped it with minor changes" is.

Go into specifics: what did you build? What technical trade-off did you weigh, and how did you reason through it? What data did you pull yourself? What would you previously have handed off that you handled directly?

**R — Result (15%)**
What happened to the product? The best results have two layers: the immediate outcome (shipped, unblocked, behavior changed) and the broader implication (the prototype became the spec, the fix moved the metric, the constraint you caught saved a week of rework).

**L — Learning**
What did this teach you about the gap between design intent and shipped reality? What do you do differently now?

---

## Competency Grid

| Competency | Story title | Notes |
|-----------|-------------|-------|
| Build fidelity — built the working version so the design intent survived to production | | |
| Unassisted build or fix — shipped a change or fix yourself, no engineering handoff | | |
| Outcome accountability — owned a metric for a design decision and iterated without a new handoff | | |
| Engineering co-discovery — shaped a build decision as a peer and changed the technical approach | | |
| Feasibility read — caught a build constraint that reshaped the design in time | | |
| Metric self-sufficiency — instrumented and read the data for your own design decision | | |
| Execution resilience — adapted the design mid-build when an assumption broke against real content or data | | |
| Scope discipline — defended a "not building this" decision in craft, product, and technical terms | | |

---

## Tips for Designer Transition Stories

**Build is the signal.** The clearest marker of a product engineering story from this side is: did you build something, or did you hand off a design for someone to build? "I designed it and we shipped it" is a design story. "I built the working version and we shipped it with minor changes" is a product engineering story.

**Technical specificity earns credibility.** Vague references ("I worked with the team on the implementation") don't prove technical agency. Specific ones do: "I built the empty and loading states myself because they were where the design kept getting lost in translation — and reading the component code was how I found that the loading state was never wired up."

**The outcome is the outcome.** Don't end with "it shipped and looked great." End with "task completion went up X% because we shipped it" or "we learned users never hit that surface, which killed a redesign we'd have spent a month on." Owning the outcome is the through-line of the transition.

**Name the gap you closed.** The most compelling transition stories explicitly name what you would have done before versus what you did now. "Previously I'd have filed a bug and waited a sprint. Instead I fixed the spacing and the broken state myself and had it merged that afternoon." That contrast is what proves the transition.

---

## Story Template (blank)

```
## Story: [Title]

**Competencies:** [list from grid above]
**Context:** [company stage, team size, product area, timeframe]

### Situation
[What product problem existed? What was the handoff gap?
What made you act differently than a designer normally would?]

### Task
[What were you specifically responsible for?
Where did your role end and the engineering team's begin?]

### Action
[What did you build, fix, or decide — technically?
Be specific: what artifact, change, trade-off, or call?
What would you previously have handed off?]

### Result
[Product or user outcome.
What became possible because you closed the handoff gap?]

### Learning
[What does this teach you about the space between
design intent and shipped reality?
What do you do differently now?]
```
