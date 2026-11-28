# Unit 1: Find the Problem

> **The decision:** Which user is struggling, at which step, and what evidence supports that interpretation?

**Time:** about 90 minutes · **Evidence:** [Stage 1: Discovery](case/stage-1-discovery.md) · **Output:** a problem brief

"Too few invited teammates finish joining" describes a symptom, not a problem. Before anyone can choose a fix, someone has to say who is stuck, where, and why, and be honest about which parts of that are observed and which are guessed. In this unit, that someone is you.

---

## Core reading

**[How to Synthesize User Research into Product Decisions](../topics/user-research/02-synthesizing-research.md)**, *Core Concepts* 2, 3, and 5 (about 15 minutes).

**Read it with this question:** *For each piece of evidence, is this something someone said, did, or counted, or is it my interpretation of it?*

**How it helps:** concept 2 (observations, insights, and recommendations) gives you the two-column discipline the brief requires. Concept 3 gives you the problem-statement format. Concept 5 gives you the confidence labels for each explanation.

*Optional:* if you want to judge how much weight an interview excerpt can bear (S3's CSV request, for example), skim *Core Concepts* 1–2 of [How to Run Your First User Interview](../topics/user-research/01-user-interviews.md).

---

## Assignment

1. **Pull out observations.** Go through Stage 1 and list 10–15 observations. Each one should be something said, done, or counted, with its source (S1–S5, R1–R7, the ticket table, or a funnel row) and, for numbers, its unit. "40.0% of unique recipients never opened the invitation page" is an observation. "Invitation emails are going to spam" is not.
2. **Write at least two competing explanations** for the drop-off. For each one, list the observations that support it, the observations that cut against it or are missing, and what would have to be true for it to be the main problem.
3. **Pick the problem to frame.** Choose one user type and one step. Write a problem statement in the reading's format. You may decide two problems matter. If so, frame both, but say which one you'd investigate first and why.
4. **Separate your assumptions.** List what your problem statement treats as true but the evidence doesn't show, and how you'd check each one.
5. **Label your confidence** in each explanation: strong, moderate, or weak, with one line of justification.

Keep the brief to about one page. The work is in deciding what the evidence does and doesn't support, not in writing a lot.

---

## Output: problem brief

```
## Problem Brief: [short name]

**Who is struggling, at which step:**
[One user type, one step in the flow.]

**Problem statement:**
[User type] struggle to [do X] when [context], because [root cause],
which means [consequence].

### Observations
| # | Observation (said, done, or counted) | Source | Unit (for numbers) |
|---|--------------------------------------|--------|--------------------|
| 1 | | | |

### Explanations considered
| Explanation | Supporting observations | Against / missing | Confidence |
|-------------|-------------------------|-------------------|------------|
| | | | |

### Assumptions
| We're assuming... | Why it matters | How we'd check |
|-------------------|----------------|----------------|
| | | |

### What we don't know
[The questions the evidence can't answer yet.]
```

This combines the synthesis template and problem-statement format from the core reading.

---

## Check your work

Before moving on, check your brief against the **Use of evidence** row of the [rubric](rubric.md):

- Every observation cites a source, and none of them contains an interpretation ("because...", "users don't trust...").
- Every number says what it counts. *Recipients*, *invitations*, and *emails* are different units in this case.
- Each explanation has at least one piece of evidence against it, or a note that the evidence is missing.
- Your chosen problem is one of the explanations you tested, not a new one that appeared at the end.

**Common traps in this case:** treating the 40% who never opened the page as all one cause (S5 suggests some never intended to join); treating S3's CSV request as the problem; and reading the "account already exists" step as rare because it's 640 recipients, without noting that more than half of them didn't join.

---

## Applying this at work

Swap Stage 1 for your own evidence: 5–10 recent support tickets about one flow, notes from two or three user conversations, and the funnel for that flow. You need at least two independent kinds of evidence. If you only have the funnel, you have a where but no why, and the brief should say so.

**Next:** [Unit 2: Define success](02-define-success.md)
