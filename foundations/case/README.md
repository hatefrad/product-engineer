# The Teamloft Invitation Case

> **Simulated case.** Teamloft, its users, and every number, quote, ticket, and date on these pages are invented for teaching. They are internally consistent, so you can recompute every figure, but they describe no real company or person. The repo's [public case studies](../../case-studies/) follow a different rule: every claim there is sourced. This case is separate so that rule stays intact.

This case runs through all six units of [Product Engineer Foundations](../), and continues with a second request in its optional AI module (Units 7–9). It gives you what you would have at work: a product, a problem nobody has framed well yet, partial evidence, real constraints, and, eventually, results you didn't choose.

## The situation

**Teamloft** is a shared workspace where small teams (typically 3 to 30 people) plan projects, keep documents, and discuss work. A workspace is only useful once the team is in it, so the moment a workspace owner invites teammates matters a great deal.

**You** are a product engineer on the Activation team. You own the invitation flow: the "Invite people" dialog, the content of the invitation email (sending happens on a shared email platform you don't own), the invitation page a recipient lands on, and the step that adds them to the workspace. You have limited engineering time: yourself, for one two-week cycle.

**The concern** that reached you: owners send invitations, but too few invited teammates finish joining. Nobody has established where they drop off or why.

**Ready to start?** That is all you need to begin [Unit 1: Find the problem](../01-find-the-problem.md). The rest of this page explains how the evidence is released, and you can come back to it.

## How the evidence is staged

You receive evidence in the order you would at work. Each stage tells you which units it feeds.

| Stage | What it contains | Used in |
|-------|------------------|---------|
| [1. Discovery](stage-1-discovery.md) | Product facts, interview and support excerpts from senders and recipients, the baseline funnel | Unit 1 |
| [2. Design and delivery](stage-2-design-and-delivery.md) | Event definitions and the current dashboard, delivery constraints, the current flow with its failure states, release tooling | Units 2–5 |
| 3. Rollout results | Counts, denominators, the observation window, and guardrails from the release | Unit 6, **only after you write your prediction** |
| [4. The summary request](stage-4-the-summary-request.md) | A request to add AI summaries: who has the task, a sample of threads, options and estimates, model costs, and a graded prototype evaluation | Units 7–8 (optional AI module) |
| 5. Summary results | Use, reported problems, cost, and the outcome against control | Unit 9, **only after you write your prediction** |

The two results pages are deliberately not linked from this table or from the site sidebar. [Unit 6](../06-make-the-post-launch-call.md) and [Unit 9](../09-run-it-and-make-the-call.md) each link to theirs right after the step where you write your prediction. If you see the results first, your prediction stops being a test of your judgment.

## Ground rules for using the evidence

- **Use only what's here.** If a unit asks for something the evidence doesn't contain, the honest answer is "we don't know this, and here's how we'd find out." That is part of the exercise, not a gap in it.
- **Check units before you compute.** Every figure says whether it counts *invitations*, *unique recipients*, *events*, or *workspaces*. Mixing them up is the most common error in this case, and in real work.
- **Quotes are observations, not conclusions.** Each excerpt is what one person said or did. Deciding what it means is your job.

**Next:** [Unit 1: Find the problem](../01-find-the-problem.md), which uses [Stage 1: Discovery](stage-1-discovery.md).
