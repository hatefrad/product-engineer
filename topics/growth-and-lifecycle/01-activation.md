# How to Get New Users to First Value

> A signup is a user who was willing to try. Activation is the point where trying turned into getting something. Most products lose more people between those two points than anywhere else.

A new user arrives with a problem and a small amount of patience. Between creating an account and getting the first useful result, they have to do some amount of work: verify an email, connect something, import something, invite someone, learn where things are. Every one of those steps is a place to stop. Onboarding is the name for that stretch, and activation is the name for getting through it.

Engineers own most of what sits in that stretch: the signup form, the email that has to arrive, the import that has to finish, the empty screen that greets a new account. This module covers how to define the activation moment for your product, how to find where new users stop before reaching it, and how to decide whether the fix is fewer steps, better guidance, or a different conclusion about who is signing up.

---

## Why This Matters

Activation is the earliest point in the lifecycle where product work shows up in a number, and it limits everything after it. A user who never reaches first value cannot be retained, cannot invite anyone, and will not pay. Improvements further down the lifecycle only apply to the people who got this far.

It is also the stage where the cause is most often something an engineer can see and fix. A verification email that lands in spam, an import that fails on real files, a permissions prompt that appears before the user knows why they'd grant it: none of these shows up in a roadmap discussion, and each one can remove a visible share of new users. The team usually sees the result as "low engagement" and reaches for a new feature. The engineer who has walked the path as a new user knows the feature is not the problem.

The hard part is telling apart two situations that produce the same number. In one, people want what the product does and something in the setup stops them. In the other, people sign up, look around, and correctly conclude the product is not for them. The first is fixed by engineering. The second is not, and treating it as friction wastes a quarter on polish. Most of the judgment in this module is about telling these apart.

---

## Core Concepts

### 1. The Activation Moment Is a Behavior That Predicts Retention

The activation moment is the first time a user gets the value the product exists to deliver. You define it by a behavior, and you choose the behavior by evidence: among the things new users do in their first days, which ones separate the users who are still around later from the ones who are not?

[How to Define Success Before You Build](../metrics/01-defining-success.md) covers this from the metrics side, under input metrics: compare what retained and churned users did in their first week. This module takes that as the starting point. A usable activation definition has four properties:

- **It is a specific action with a count and a window.** "Creates a project and adds three tasks within seven days of signup," not "engages with the product."
- **It happens early.** If the behavior typically occurs in week six, it describes a retained user, not an activated one.
- **It is the user getting value, not the user doing setup.** Connecting a data source is setup. Seeing the first report built from that data is value.
- **Most well-suited users can reach it.** If only a small expert minority ever does the thing, it is a power-user signal, not an activation moment.

One caution carries through the whole topic. The comparison between retained and churned users gives you a correlation. Users who do the behavior may retain because they were already more motivated, and pushing less motivated users through the same action may not make them stay. Treat the definition as a hypothesis. The test is a comparison: make the behavior easier to reach for some new users and not others, and see whether the first group retains better. A rise from one cohort to the next is a reason to look closer, not a confirmation, because the mix of people signing up can move retention on its own. [Experimentation](../experimentation/) covers what to do when you can't run the comparison.

### 2. Setup, First Value, and Habit Are Three Different Points

It helps to split the early lifecycle into three points rather than one:

- **Setup complete.** The prerequisites are in place: the account exists, the integration is connected, the data is in, the teammate has joined.
- **First value.** The user has seen the product do the thing they came for, once.
- **Habit.** The user has come back and done it again at the product's normal rhythm.

Teams often measure the first and call it activation, because setup steps are the easiest events to count. That hides the failure this module is about. A user can finish every setup step and never see a result worth returning for. Put the activation metric at first value, track setup completion as a leading indicator for it, and leave habit to the retention analysis in the next module.

### 3. Map the Path and Count What Each Step Costs

Write down every step between "decides to try it" and the activation moment, in the order a new user meets them. Include the steps that happen outside your product, because those are the ones nobody owns: waiting for a verification email, finding an API key in another tool, asking an admin for access, waiting for a teammate to accept an invitation.

For each step, get two numbers: the share of users who start it and complete it, and how long it takes them. [How to Instrument Your Product](../metrics/02-instrumentation.md) covers the funnel events you need for this, including why steps must share an identifier. If a step has no event, that gap is your first finding.

Then walk the path yourself with a new account, on a clean browser, using the kind of real data a new user would have. Analytics shows where people stop. The walk shows why: the form that rejects a valid phone number, the import that silently drops rows, the screen with eleven options and no indication of which one matters.

The [Teamloft case](../../foundations/case/) in Foundations is a worked version of this for one flow. Its discovery evidence follows an invitation from the sender's dialog through the email to the recipient's invitation page, with a funnel and interviews from both sides, and leaves you to work out which step is losing people.

### 4. Time to Value

Completion rates tell you who made it. Time to value tells you how much patience it cost. Measure the elapsed time from signup to the activation moment and look at the median and the slow tail separately. A path where the median user activates in four minutes and one user in ten takes three days is two problems, and the average describes neither.

Long times usually come from one of three sources:

- **Waiting on someone else.** A teammate has to accept, an admin has to approve, sales has to enable the account.
- **Waiting on data.** An import, a sync, or enough history for the product to say something useful.
- **Leaving and not coming back.** The user had to go find something and the session ended.

Each has a known family of fixes. Sample data or a template lets a user see first value before their own data arrives. Sensible defaults replace decisions the user is not yet equipped to make. Deferring a step moves it after first value, when the user has a reason to finish it. A well-timed email or notification brings back a user whose import finished while they were away.

### 5. Remove Steps Before You Add Guidance

There is a reliable order for onboarding fixes, from cheapest for the user to most expensive:

1. **Delete the step.** Does the product need this information at all? Fields added for a report nobody reads are common.
2. **Defer it.** Ask for it after first value, at the moment it becomes necessary.
3. **Default it.** Choose for the user and let them change it later.
4. **Do it for them.** Detect the timezone, prefill from the invitation, infer the column mapping.
5. **Guide them through it.** Inline hints, a checklist, an empty state that says what to do first.

Teams tend to start at the bottom of this list, because a tour or a checklist can be added without touching the flow underneath. Guidance has a cost: it is more to read at the moment the user has the least context, and it leaves the long path exactly as long. Use it for complexity that is real and unavoidable, and prefer guidance that sits where the action is, such as a useful empty state, over a tour that plays before the user has seen anything.

### 6. Setup Friction or Lack of Interest?

A low activation rate has two very different explanations, and the fix for one does nothing for the other. Several kinds of evidence help separate them:

- **Where people stop.** Users who start a step and fail it (errors, retries, long dwell, repeated attempts) are trying. Users who never start the first step, or leave from a screen with nothing difficult on it, are more likely not interested.
- **Who they are.** Split activation by acquisition source and by stated intent if you collect it. If users from one channel activate at a fraction of the rate of others on the same path, the path is not the main problem. The audience is.
- **What they say.** Talk to a handful of recent signups who did not activate. [How to Run Your First User Interview](../user-research/01-user-interviews.md) covers how to ask about what they did rather than what they think. "I couldn't get the import to work" and "I was just looking" are different findings.
- **What happens when you remove the friction entirely.** For a small group of new users, do the setup for them by hand: import their data, configure the account, get on a call. If hand-held users retain well, friction was the problem and the path is worth engineering. If they still drift away, the product is not delivering enough value to them, and no onboarding work will change that.

The last test is the strongest and the least used, because it does not scale. It does not need to. It needs to answer one question before you spend a cycle on the flow.

---

## In Practice

### The Activation Brief

Before changing onboarding, write down what you believe about it. This fits on a page and keeps the work pointed at first value.

```
## Activation Brief: [Product or Surface]

**Activation moment (the behavior):**
[Specific action, count, and window. e.g., "Shares a first report with
one other person within 7 days of signup."]

**Evidence it predicts retention:**
[What you compared, over which cohorts, and how big the gap is.
State plainly that this is a correlation until a change confirms it.]

**Current activation rate and time to value:**
[Share of signups reaching the moment. Median time, and the slow tail.]

**The path (every step, in order, including steps outside the product):**
| Step | Started | Completed | Median time | Who owns it |
|------|---------|-----------|-------------|-------------|
|      |         |           |             |             |

**Largest loss:**
[The step where the most users stop, and what the walk-through showed.]

**Friction or interest?**
[Evidence for each: where users stop, differences by source,
what non-activated users said, result of doing setup by hand.]

**Proposed change, in fix order:**
[Delete / defer / default / do it for them / guide. Say which, and why
the cheaper options above it don't apply.]

**What we expect to move, and what we won't break:**
[Activation rate and time to value. Guardrail: later retention of the
cohorts that activate under the new path.]
```

The guardrail in the last field matters. A change that pushes more users over the activation line without giving them more value will raise the activation rate and leave retention flat. That result means the definition was wrong, not that the change worked.

### Running the First Pass

**Start with one segment.** Pick the largest group of new users with a common starting point, such as self-serve signups who arrive alone. Inviters and invitees, or admins and members, have different paths and usually need different activation definitions.

**Build the step table from events, then check it by hand.** Pull twenty individual new accounts and follow each one through the path. The aggregate table and the individual stories should agree. Where they disagree, the instrumentation is usually wrong.

**Fix the largest loss with the cheapest option in the fix order.** One change, shipped to everyone or behind a flag depending on your traffic. [When to Experiment](../experimentation/01-when-to-experiment.md) covers how to choose between a controlled test and a cohort comparison.

**Read the result on the later cohort, not just the same week.** Activation moves within days. Whether those users stay takes a few weeks to see. Schedule both reads before you ship.

---

## Common Mistakes

**Choosing the activation event because it is easy to count.** "Completed onboarding" and "finished setup" are events the team controls, so they get picked. Neither says the user received anything. Define activation at first value even if it needs a new event. Completing onboarding can still be a useful input metric, as in [How to Define Success Before You Build](../metrics/01-defining-success.md); it is a step toward activation, not activation itself.

**Treating the correlation as a lever.** Finding that retained users did something three times in week one does not mean prompting everyone to do it three times will retain them. Check that later retention moves when the behavior does.

**Adding a tour to a path that is too long.** Guidance explains the steps. It does not remove them. If the path has nine steps before first value, the fix is fewer steps.

**Forcing the action.** Making the activation behavior mandatory, or completing it on the user's behalf with placeholder content, moves the metric without moving the user. The counter-metric idea in [How to Define Success Before You Build](../metrics/01-defining-success.md) exists for this case.

**Polishing the path for people who were never going to stay.** If one acquisition source activates poorly on a path that works for everyone else, the answer is upstream, in who is being brought in and what they were promised.

---

## Practice

1. Write down the activation moment for your product as a specific behavior with a count and a window. Then check it: of the users who did it in their first week during some past month, what share were still active eight weeks later, compared with users who did not? If you can't get that comparison, list what instrumentation is missing.

2. Create a new account on your own product in a clean browser and go from signup to first value using realistic data. Record every step, how long each took, and every moment you had to leave the product. Compare your list with what your team believes the onboarding flow is. Which steps does nobody own?

3. Find the step with the largest loss on your path. Apply the fix order to it: can the step be deleted, deferred, defaulted, or done for the user? Write one sentence on why each cheaper option does or does not apply before you consider adding guidance.

---

## Resources

- [How to Determine Your Activation Metric](https://www.lennysnewsletter.com/p/how-to-determine-your-activation) — Lenny Rachitsky. A step-by-step method for choosing the behavior that defines activation, with examples across product types. The closest thing to a standard reference on the question.
- [Why Onboarding Is the Most Crucial Part of Your Growth Strategy](https://www.caseyaccidental.com/p/why-onboarding-is-the-most-crucial-part-of-your-growth-strategy) — Casey Winters. Makes the case for sustained onboarding investment and gives working principles, drawing on his growth work at Pinterest.
- [UserOnboard](https://www.useronboard.com/) — Samuel Hulick. Annotated teardowns of real first-run experiences. Useful for seeing where well-known products spend a new user's patience, screen by screen.
- [Designing Empty States in Complex Applications](https://www.nngroup.com/articles/empty-state-interface-design/) — Nielsen Norman Group. Guidelines for the screen a new account sees first, which is where in-context guidance belongs.

---

## What's Next

Activation gets a user to value once. Whether they come back is a separate question with its own evidence, and the answer determines whether activation work was worth doing. The next module covers how to read that evidence: [How to Read Retention and Decide What to Fix](02-retention.md).
