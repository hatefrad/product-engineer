# Transition Timeline: Software Engineer → Product Engineer

> Foundations teaches the loop once, on a supplied case. This timeline is what comes after: making that loop the way you work, in the seat you already have.

You don't need a new title, a new team, or anyone's permission to start. You need one feature you're about to build and the willingness to ask, before you build it, who it's for and how you'll know it worked. Everything in this timeline is that question applied to more of your work, for longer.

It's written for software engineers at any level on a product team, junior to senior. If your work already spans several teams, the [Staff Engineer track](../tracks/staff-engineer/) picks up where this leaves off. If you're at an early-stage startup with no product manager, see the [Founding Engineer track](../tracks/founding-engineer/). If you manage the team, see the [Engineering Manager track](../tracks/engineering-manager/).

---

<a id="phase-1"></a>

## Phase 1: Run the Loop Once (Month 1)

**The shift:** From "I build what's on the ticket" → "I can say why this ticket exists and how we'll know it worked"

Do the six [Foundations units](./) on the Teamloft case, then start a second pass on one real feature. This month, write its problem brief and define success. The remaining units follow the feature through design, release, and its post-launch review in Phase 2. The second pass is the one that counts. It will be messier than the case, because nobody has collected the evidence for you.

### Key Activities

- **Finish Foundations on the case.** Score yourself with the [rubric](rubric.md). Note which unit was hardest. That's usually the habit you're missing.
- **Pick one real feature you're about to build.** Before writing code, write its problem brief and its success metric, using each unit's *Applying this at work* section. Share both with your product manager and ask what you got wrong.
- **Look at the evidence yourself.** Read twenty support tickets for your area, or watch three session recordings, or sit in on one user call. Write down three things you didn't know.
- **Find one baseline.** For the flow you work on, find out how many people start it and how many finish. If nobody knows, that's your first finding.
- **Ask the question once in public.** In planning or refinement, ask of one item: "What would we expect to see change if this works?"

### Success Signals (observable by others)
- "They asked what the metric was before they asked about the API."
- "She sent me a one-page brief on the feature and it changed the scope."
- "He knew the drop-off number for that flow. I didn't."

### Danger Signs
- You finished the case and haven't tried the loop on real work
- Your brief restates the ticket instead of the user's problem
- You're waiting to be given access to data or users instead of asking for it
- You treat this as extra work to do after the "real" work

### Self-Assessment: Phase 1

- [ ] I completed the six units on the case and scored myself against the rubric
- [ ] I wrote a problem brief and a success metric for one real feature before building it
- [ ] I've read support tickets, watched recordings, or joined a user call for my area
- [ ] I know the baseline for one flow I work on, with its denominator
- [ ] My product manager has seen a brief from me and responded to it

---

<a id="phase-2"></a>

## Phase 2: Make It the Default (Months 2–4)

**The shift:** From running the loop once → working this way on everything significant you build

One careful feature proves you can do it. This phase is about doing it without deciding to each time, and about the parts that are uncomfortable: cutting scope, naming a stop condition, and going back after launch.

### Key Activities

- **Define success before every significant feature.** A short [success brief](../templates/success-brief.md), agreed with your product manager, before the first commit.
- **Walk the failure states before release.** For each flow you ship, fill in the [flow walk table](../topics/execution/04-evaluating-a-flow-before-release.md). Fix or mitigate the worst row.
- **Own the rollout.** Decide how the change reaches users, what you'll watch, and what would make you pull it back. Write the stop condition down before launch.
- **Go back after launch.** Six weeks after something ships, bring the numbers and a one-page [decision note](06-make-the-post-launch-call.md#output-decision-note) to the team: keep, revise, roll back, or investigate.
- **Cut scope once, with a reason.** Find something in a spec that the evidence doesn't support and make the case to drop or defer it.
- **Keep one user touchpoint a week.** Tickets, a call, recordings. Twenty minutes is enough if it's every week.
- **Start your story bank.** Use the [template](story-bank.md). Each Foundations output you produce on real work is a story in waiting.

### Success Signals (observable by others)
- Your pull requests link to a success brief.
- A post-launch review happened because you scheduled it.
- A feature shipped smaller than specced, and you can say what was cut and why.
- Your product manager brings you a problem before it's a spec.

### Danger Signs
- You write the success metric after the feature ships
- Your stop condition has never been specific enough to trigger
- You report "it shipped" as the result
- You've stopped looking at user evidence because the sprint is busy
- You argue for scope cuts on effort alone, with no user evidence

### Self-Assessment: Phase 2

- [ ] The last three significant features I built had success defined before the build
- [ ] I've walked the failure states of a flow before release and changed something because of it
- [ ] I've written a rollout plan with a stop condition
- [ ] I've run a post-launch review and written the decision down
- [ ] I've cut or deferred scope using evidence, and it was accepted
- [ ] I have at least three entries in my story bank

---

<a id="phase-3"></a>

## Phase 3: Own a Surface (Months 4–9+)

**The shift:** From owning how a feature is built → owning whether a part of the product works

At this point you answer for an area: a flow, a page, a capability. You know its numbers, you propose work for it, and people come to you with questions about it before they've decided anything.

### Key Activities

- **Own one metric for one surface.** Know what moves it, review it on a schedule, and be the person who notices when it changes.
- **Originate a proposal.** Write a [one-pager](../templates/one-pager.md) for work that came from evidence you gathered, and take it to planning.
- **Make a post-launch call that sticks.** Recommend keeping, revising, or rolling back a change, with the uncertainty stated, and have the team act on it.
- **Remove or simplify something.** Find a part of your surface that costs more than it returns and make the case. [Ending Things](../topics/ending-things/) covers how.
- **Help another engineer run the loop.** Review their brief, or pair on a rollout plan. Teaching it is how you find out what you actually understand.
- **If your surface uses a model, do the [AI module](07-decide-whether-a-model-belongs.md).** Units 7–9 apply the same loop to a feature whose output can be wrong.

### Success Signals (observable by others)
- An item on the roadmap exists because you proposed it.
- When the metric for your surface moves, people ask you why.
- Something was removed from the product on your recommendation.
- Another engineer on the team writes success briefs because you do.

### Danger Signs
- You own the code for a surface and can't say how it's doing
- Every proposal you make is a technical improvement with no user outcome
- You've started deciding product questions alone, without your product manager or designer
- You defend features you built against the evidence

### Self-Assessment: Phase 3

- [ ] I own a metric for a surface and review it on a schedule
- [ ] A proposal I originated from user evidence reached the roadmap
- [ ] I've made a keep, revise, or roll-back call that the team acted on
- [ ] I've removed or simplified something on the strength of evidence
- [ ] Another engineer has picked up part of this practice from working with me

---

## Where This Leads

There's no fourth phase, because the next step depends on where you want to go.

- **Stay and deepen.** Owning a surface well is a complete job. Pick topics from the [topic map](../topics/) as situations call for them.
- **Widen your scope across teams.** The [Staff Engineer track](../tracks/staff-engineer/) starts roughly where Phase 3 ends.
- **Join something early.** The [Founding Engineer track](../tracks/founding-engineer/) covers product ownership with no product manager.
- **Lead a team.** The [Engineering Manager track](../tracks/engineering-manager/) covers building this practice into a team.
- **Prove it to someone else.** Your [story bank](story-bank.md) and [Interview Prep](../topics/interview-prep/) are for promotion cases and interviews.

---

## The Mindset Shift in Plain Terms

Nobody will ask you to do this. Tickets will keep arriving with a description and an estimate, and you can close them for years without ever asking what they were for.

The engineers who make this shift don't wait for a different role. They start asking one more question about the work already in front of them, and they go back afterward to see what happened. The rest follows from those two habits.

---

## What to Read

- [The Product-Minded Software Engineer](https://blog.pragmaticengineer.com/the-product-minded-engineer/) — Gergely Orosz. The clearest description of the engineer this timeline is trying to produce.
- [Shape Up](https://basecamp.com/shapeup) — Ryan Singer. How product-minded engineers think about scoping and building.
- [Continuous Discovery Habits](https://www.producttalk.org/2021/05/continuous-discovery-habits/) — Teresa Torres. How to make contact with users a weekly habit.
