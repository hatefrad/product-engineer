# Continuous Discovery: Making User Research a Recurring Practice

> One round of user interviews is a snapshot. Continuous discovery is a live feed.

The previous two modules taught you how to run interviews and synthesize what you heard. This one addresses the harder question: how do you make this a habit, not a project?

Most teams do user research in bursts — before a major feature, when something breaks, when a stakeholder asks for evidence. In between, the team builds on assumptions that slowly drift from reality. By the time the next research project happens, months of decisions have accumulated without user contact.

Continuous discovery is the practice of maintaining a regular, lightweight connection to users so that product decisions are grounded in current reality, not stale snapshots.

---

## Why This Matters

Product intuition decays. The user you understood six months ago has changed workflows, adopted new tools, and moved on from the problems you solved. The market you mapped at the start of the year looks different now. The assumptions that were valid when you shipped the last major feature may not hold for the next one.

The teams that build the best products don't just do more research — they maintain a continuous connection to users that keeps their intuitions calibrated. They don't need to launch a research project every time a product question arises because they already have a live understanding of what users are dealing with.

For product engineers specifically, continuous discovery changes the nature of product conversations. When you've spoken to users in the last two weeks, you bring current evidence into planning meetings rather than historical inference. That changes how confidently you can push back on a roadmap item, propose a new direction, or defend a decision.

There's also a compounding effect. Each week of continuous discovery builds on the last. Patterns emerge over months that wouldn't be visible in a single research sprint. You start to see not just what users struggle with today but how their problems evolve — which is where the best product opportunities hide.

---

## Core Concepts

### 1. The Cadence Principle

Continuous discovery works on cadence, not volume. The goal isn't to talk to more users — it's to talk to users *regularly*. One conversation per week, every week, is more valuable than ten conversations once a quarter.

Why cadence matters:
- **Patterns emerge over time.** A problem that appears in three conversations spread across six weeks is more reliable than three conversations in a single sprint, because you've seen it persist across different contexts and timelines.
- **It stays lightweight.** A weekly 30-minute conversation is sustainable. A two-week research sprint isn't something most teams can run every month.
- **It keeps the team connected.** When research is a recurring practice, user context becomes part of the team's ambient knowledge — not something retrieved from a report.

The minimum effective cadence for most teams: **one user conversation per week**. Not a formal interview every time — a check-in, a quick feedback call, a session recording review all count. The discipline is the regularity.

### 2. The Opportunity Solution Tree

Teresa Torres's opportunity solution tree is the best framework for organizing continuous discovery over time. It prevents the most common failure mode of ongoing research: collecting interesting information without connecting it to product decisions.

The tree has three levels:

**Opportunities** — the user needs, pain points, and desires you're discovering. These come from your research. Each opportunity is a potential problem worth solving.

**Solutions** — the product ideas that could address an opportunity. For each opportunity, there are usually multiple possible solutions.

**Experiments** — the small tests you run to evaluate whether a solution actually addresses the opportunity before building it fully.

The tree structure forces you to stay connected between research and decisions. When you hear something interesting in a user conversation, you don't just log it — you place it on the tree: is this a new opportunity? Does it strengthen an existing one? Does it suggest a new solution to an opportunity you already knew about?

Over weeks and months, the tree becomes a living map of what you know about your users and what you're doing about it.

### 3. Lightweight vs. Deep Research

Not every user touchpoint needs to be a formal interview. Continuous discovery uses a mix:

**Lightweight touchpoints (weekly)**
- 20-minute customer check-in calls
- Review of 5–10 support tickets or user feedback entries
- Watching 2–3 session recordings
- Reading responses to in-product surveys

**Moderate depth (monthly)**
- 30-minute structured interviews with 3–5 users on a specific topic
- Analysis of usage data around a particular feature or workflow
- Review of NPS or CSAT responses with follow-up calls to respondents

**Deep research (quarterly or as needed)**
- Full discovery sprint: 8–10 interviews, synthesis, formal findings
- Usability studies on a new workflow
- Jobs-to-be-done research on a new user segment

Most teams under-invest in lightweight touchpoints and over-invest in deep research. Flipping that ratio — more frequent lightweight contact, less frequent but more focused deep research — produces better-calibrated product intuitions with less total time.

### 4. The Assumption Backlog

One of the most practical tools in continuous discovery is an explicit list of the assumptions your product decisions rest on.

Every product decision is built on assumptions: about what users want, about what they'll do, about how they work. Most of these assumptions are never written down — they live in people's heads, get treated as facts, and cause expensive surprises when they turn out to be wrong.

An assumption backlog is simply a list of the most important beliefs your team is building on, ordered by:
- **Impact if wrong** — how much does it matter if this assumption doesn't hold?
- **Confidence level** — how much evidence do you have that it's true?

The highest-priority items for research are high-impact, low-confidence assumptions. These are the ones where being wrong is expensive and where you don't yet have good evidence.

Continuous discovery becomes most efficient when it's directed at your highest-priority assumptions rather than at whatever users happen to bring up. Each week of research is a chance to reduce uncertainty on the assumptions that matter most.

### 5. Making It a Team Practice

Continuous discovery is most valuable when it's a team practice, not an individual habit. When everyone on the team is in regular contact with users — engineers, designers, PMs, EMs — the team's collective intuition stays calibrated. Product conversations are grounded in shared observations rather than one person's interpretation of a research report.

**How to spread the practice:**

- **Rotate who runs the weekly call.** Don't let one person own all user contact. When engineers run interviews, they bring what they heard directly into technical decisions.
- **Share raw notes, not just summaries.** Weekly user notes shared in Slack or a team doc give everyone access to direct quotes, not filtered interpretations.
- **Debrief as a team.** A 15-minute team debrief after each round of interviews — "here's what stood out, here's what surprised me" — builds shared user understanding without requiring everyone to read every note.
- **Connect research to sprint work explicitly.** In sprint planning, reference the user evidence behind each item: "we're building this because three users in the past month described this specific friction." This normalizes evidence-based decisions and makes the research feel purposeful rather than academic.

---

## In Practice

### Setting Up a Sustainable Cadence

**Step 1: Identify your recurring user touchpoints.**
What existing moments in your workflow involve user contact? Customer success calls, support tickets, in-product feedback, NPS responses. You probably have more user signal than you think — it's just not being used systematically.

**Step 2: Add one new weekly touchpoint.**
Pick the lightest possible addition to your current routine: one 20-minute customer call per week, or 30 minutes reading support tickets, or watching two session recordings. Start with what's easiest to sustain, not what seems most rigorous.

**Step 3: Create a simple log.**
A shared document or Notion page where weekly observations go. Not a formal report — bullet points of what you heard, direct quotes, anything that surprised you. The goal is a searchable record of observations over time, not a polished deliverable.

**Step 4: Review the log monthly.**
Once a month, read back through the log. Look for patterns across weeks. What themes keep appearing? What has changed? What surprised you this month that wasn't on your radar last month? This monthly review is where the compounding value of continuous discovery shows up.

**Step 5: Connect findings to decisions explicitly.**
In every planning meeting, make it normal to reference the research: "based on what we've heard over the past month, here's what I think this means for prioritization." Research that doesn't connect to decisions is just a journal. Connect it.

---

### A Weekly Discovery Rhythm (Minimal Viable Version)

This is the lightest version of continuous discovery that still provides meaningful signal. Total time: ~2 hours per week.

| Activity | Time | Frequency |
|----------|------|-----------|
| One user conversation (20–30 min interview or check-in) | 30 min | Weekly |
| Review 5–10 support tickets or feedback entries | 20 min | Weekly |
| Write 3–5 bullet observations in the shared log | 10 min | Weekly |
| Monthly log review and pattern synthesis | 60 min | Monthly |

This is a floor, not a ceiling. As the practice matures, you'll naturally do more. But starting here is better than not starting because the "full" version feels too heavy.

---

### Keeping It Going When Things Get Busy

The most common failure mode: the discovery practice stops the moment the team enters crunch. Sprints get busy, the weekly call gets cancelled, and three months later you realize you haven't spoken to a user since the last planning cycle.

A few practices that help:

**Never miss twice.** Missing one week happens. Missing two in a row means the habit is breaking. If you skip a week, make the following week non-negotiable.

**Protect the slot, not the activity.** Block time on your calendar for "user research" and treat it as fixed. What you do in that slot can vary — sometimes an interview, sometimes reading tickets, sometimes watching recordings. The slot is the commitment; the activity can flex.

**Make the output visible.** When your team sees weekly research notes showing up in a shared channel, there's social accountability. Invisible research is easy to skip. Visible research builds a practice.

**Tie it to a decision.** When research is abstract ("we should understand our users better"), it gets deprioritized. When it's tied to a specific upcoming decision ("we need to understand the export workflow before we commit to building this"), it feels urgent. Always frame discovery work in terms of the decision it's informing.

### The Discovery Log

One entry a week, and one review a month. Keep both in a place the whole team can read.

```
## Discovery Log — week of [date]

**Touchpoint:** [call / tickets read / recordings watched], [who or how many]
**Observations** (3–5, their words where possible):
- [ ]
- [ ]
- [ ]
**What surprised me:**
**Where it goes on the tree:** [new opportunity / strengthens an existing one / suggests a solution / nowhere yet]
**Assumption it bears on:** [which one, and whether confidence went up or down]

## Monthly Review — [month]

**Themes that appeared in more than one week:**
**What changed since last month:**

**Assumption backlog:**
| Assumption | Impact if wrong | Confidence | Evidence so far | Next test |
|------------|-----------------|------------|-----------------|-----------|
|            |                 |            |                 |           |

**Decision this informs:** [the planning item, and what the evidence says about it]
**Weeks missed this month:** [n]
```


---

## Common Mistakes

**Treating discovery as pre-work for a feature, not an ongoing practice.** "We'll do research before we build X" — and then nothing until the next big feature. The value of continuous discovery is in the accumulation, not the one-time project.

**Only talking to happy users.** Easy to recruit, misleading to rely on. Happy users have already adapted to your product's limitations. The users who struggled and left, or who found workarounds, or who almost churned — these users tell you what's actually wrong. Make a deliberate effort to include unhappy or churned users in your rotation.

**Letting one person own all user contact.** When research is centralized in one role (PM, researcher, CS), everyone else is building on secondhand signal. The goal is for engineers and EMs to have direct user contact, not to read about it.

**Collecting observations without connecting them to decisions.** A growing log of user quotes is not discovery — it's documentation. Discovery means the observations change something: a priority, a design decision, a feature scope. If nothing is changing, the research isn't being used.

**Optimizing for quantity over regularity.** Ten interviews in one week is less valuable than one interview per week for ten weeks. The distribution matters as much as the total.

---

## Practice

1. Audit your team's current user contact cadence. How many user conversations happened in the past month? Who was in them? What changed in the product as a result? Write an honest answer — then write what the minimal viable weekly rhythm from this module would look like for your team.

2. Build a rough opportunity solution tree for your current product area. Don't overthink it — map the opportunities you know about, the solutions you're currently pursuing, and the assumptions underneath each. What important opportunities are you not addressing at all?

3. List your team's five most important product assumptions — the beliefs your current roadmap depends on being true. For each: what's your confidence level (strong / moderate / weak) and what's the cheapest test that would raise or lower that confidence?

---

## Resources

- [Continuous Discovery Habits](https://www.producttalk.org/2021/05/continuous-discovery-habits/) — Teresa Torres. The foundational book on this practice. The opportunity solution tree and the weekly interview cadence come from here. Read it after this module to go deeper on every concept covered above.
- [Inspired](https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/) — Marty Cagan. Chapters on continuous discovery and the product trio (PM, designer, engineer) doing discovery together are directly relevant.
- [The Mom Test](https://www.momtestbook.com/) — Rob Fitzpatrick. The lightweight interview techniques in Module 01 become more powerful when practiced weekly rather than quarterly.
- [Teresa Torres's blog](https://www.producttalk.org/blog/) — Free. The most practical ongoing writing about continuous discovery in practice, including how to handle common obstacles and objections.

---

## What's Next

You now have the full user research loop: run interviews → synthesize findings → maintain a discovery practice. The next step is learning how to turn what you've discovered into prioritized decisions — choosing which problems to solve, in what order, with what tradeoffs. That's the [Product Sense](../product-sense/README.md) topic, where a 7-step framework takes you from clarifying the question through prioritizing options to defining success.
