# Story Bank Template — Technical PM → Product Engineering

Your transition story runs the opposite direction from the engineer tracks in this repo. Engineers are proving they can think like product owners. You're proving you can build like an engineer.

The stories that matter most for this transition are the ones where you reduced the distance between product intent and technical reality — where you built something, owned an outcome, or made a technical call without routing it back to engineering.

Preparing for interviews? See [Interview Prep](../../../topics/interview-prep/).

---

## The STAR-L Format

**S — Situation (15%)**
What was the product context? What problem existed? What was the handoff gap that motivated you to act differently?

**T — Task (10%)**
What were *you* specifically responsible for? Be precise about what was yours vs. what was the engineering team's — the listener needs to see where you stepped across the line.

**A — Action (60%)**
What did *you* do — technically? This is where most Technical PM stories are underbuilt. "I worked with the team to..." is not a product engineering story. "I built the prototype in two days, handed it to the engineers, and they shipped it with minor changes" is.

Go into specifics: what did you build? What technical trade-off did you make, and how did you reason through it? What data did you pull yourself? What would you have previously routed to an engineer that you handled directly?

**R — Result (15%)**
What happened to the product? The best results have two layers: the immediate outcome (shipped, unblocked, validated) and the broader implication (the prototype became the spec, the data changed the roadmap, the call saved three weeks of engineering time).

**L — Learning**
What did this teach you about the gap between product intent and technical execution? What do you do differently now?

---

## Competency Grid

| Competency | Story title | Notes |
|-----------|-------------|-------|
| Unassisted technical call — made an architecture, API, or trade-off decision independently | | |
| Prototype-to-ship — built a working version that engineers extended or shipped | | |
| Outcome accountability — owned a metric, dug into data yourself, iterated without a new spec cycle | | |
| Technical co-discovery — contributed to an architecture review as a peer, changed the product direction | | |
| Feasibility challenge — identified a technical constraint that changed the roadmap | | |
| Data self-sufficiency — answered a product question from raw data without analyst help | | |
| Execution resilience — adapted scope mid-sprint when an assumption broke | | |
| Scope discipline — defended a "not building this" decision in technical and product terms | | |

---

## Tips for Technical PM Transition Stories

**Build is the signal.** The clearest marker of a product engineering story from this side is: did you build something, or did you direct someone who built it? "I wrote the spec and we shipped it" is a PM story. "I built the prototype and we shipped it with minor changes" is a product engineering story.

**Technical specificity earns credibility.** Vague technical references ("I worked with the team on the architecture") don't prove technical agency. Specific ones do: "I chose a webhook over polling because our use case had low event frequency and we'd be wasting compute on empty polls — I made that call myself after reading the vendor docs."

**The outcome is the outcome.** Don't end with "we shipped it." End with "the metric moved X% because we shipped it" or "we learned that users didn't need this, which saved three months of engineering time." Outcome ownership is the through-line of the transition.

**Name the gap you closed.** The most compelling transition stories explicitly name what you would have done before vs. what you did now. "Previously I would have written a spec and waited two weeks. Instead I built a working version in three days and handed it to engineering." That contrast is what proves the transition.

---

## Story Template (blank)

```
## Story: [Title]

**Competencies:** [list from grid above]
**Context:** [company stage, team size, product area, timeframe]

### Situation
[What product problem existed? What was the handoff gap?
What motivated you to act differently than a traditional PM would?]

### Task
[What were you specifically responsible for?
Where did your role end and the engineering team's begin?]

### Action
[What did you build, write, or decide — technically?
Be specific: what tool, query, prototype, or call?
What would you previously have routed to an engineer?]

### Result
[Product or business outcome.
What became possible because you reduced the handoff gap?]

### Learning
[What does this teach you about the space between
product intent and technical execution?
What do you do differently now?]
```
