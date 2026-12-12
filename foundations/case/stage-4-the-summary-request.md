# Stage 4: The Summary Request

> **Simulated evidence.** Everything on this page is invented for teaching. See the [case overview](./) for how the stages work.

**Used in:** [Unit 7: Decide whether a model belongs](../07-decide-whether-a-model-belongs.md) (sections 1–7) and [Unit 8: Build it and set the bar](../08-build-it-and-set-the-bar.md) (sections 8–9).

This stage belongs to the optional AI module of Foundations (Units 7–9). It starts after the invitation work is finished. You don't need your Unit 1–6 outputs to use it.

---

## 1. The request

On Monday 22 June 2026 the head of product writes to you:

> "More people are joining workspaces now, and they land in projects with months of discussion. Let's add AI summaries to threads so new members can catch up. Our main competitor shipped this in the spring. One of the engineers built a demo at hack day that summarized the Northside rebrand thread perfectly."

The hack-day demo pasted a thread into a model with the instruction "Summarize this thread." Its author tried it on three threads he picked himself.

**Appetite:** you, for one three-week cycle, Monday 13 July to Friday 31 July 2026 (15 working days), plus a designer for three days.

## 2. Product facts

- Work in Teamloft happens in **projects**. A project contains **threads**, and a thread is a list of messages shown oldest first. There is no search inside a thread and no way to reach the newest message except scrolling.
- The author of a message, or a project admin, can **pin** one message per thread. A pinned message shows at the top of its thread.
- By default, a member added to a project sees its whole history. A project can be set to **history hidden**, which owners use for client and HR work. A member added to such a project sees only messages posted after they were added, under a line that reads "Earlier messages are hidden."
- A **long thread** on this page means a thread with 31 or more messages at the time it was viewed. On 1 June 2026, 24,600 of Teamloft's 410,000 threads (6.0%) were long. The median long thread has 52 messages, and 492 of the 24,600 (2.0%) have more than 400.
- A **first view** is the first time a given member opens a given thread. A **new member** is a member in their first 7 days after joining a workspace.

## 3. Who opens long threads

**New members.** Cohort: the **2,550** members who joined a workspace between Monday 25 May and Sunday 14 June 2026, each followed for 7 days.

| First views in a member's first 7 days, by thread length | First views | % |
|-----------------------------------------------------------|------------:|--:|
| 1–10 messages | 21,726 | 71.0% |
| 11–30 messages | 6,120 | 20.0% |
| 31 or more messages (long) | 2,754 | 9.0% |
| **Total** | **30,600** | **100.0%** |

893 of the 2,550 new members (35.0%) had at least one first view of a long thread in their first 7 days.

**Everyone.** In the four weeks from Monday 25 May to Sunday 21 June 2026, there were **41,300** first views of long threads by members who had never posted in the thread, made by 17,900 unique members.

| Who made the first view | First views | % |
|-------------------------|------------:|--:|
| Members in their first 7 days | 3,300 | 8.0% |
| Members who joined earlier | 38,000 | 92.0% |
| — of those, within 3 days of returning from 5 or more days without activity | 14,820 | 39.0% of 38,000 |

## 4. What people say

Six 20-minute interviews with members who joined an existing workspace in May or June, and two with long-standing members, held 15–19 June 2026.

> **N1** (joined a design agency, 12 members): "First day, I opened the client project and there was a thread with about eighty messages on the rebrand. I read the last ten and guessed the rest."

> **N2** (joined an operations team): "I asked my manager what I needed to know. She told me in two minutes."

> **N3** (joined a software consultancy): "I didn't need a recap of who said what. I needed two things: what did we decide, and is anything waiting on me."

> **N4** (joined a nonprofit): "Most threads were short. I read them. It was fine."

> **N5** (joined a finance team): "I replied to a thread with an idea that had been ruled out the week before. Somebody pointed it out. Bit embarrassing."

> **N6** (joined an agency): "The decision in one thread changed three times. If you'd told me the first one I'd have built the wrong thing."

> **E1** (member for two years): "New people? I'd use it myself. I was off for a week and came back to four threads I couldn't face."

> **E2** (owner, 26 members): "When someone joins I write them a 'start here' message. It takes ten minutes and I forget half of it."

## 5. What a long thread contains

You and Mara Okafor, the customer success lead, each read a random sample of **150** of the 2,754 long-thread first views by new members, and sorted each thread by what a newcomer would need from it. You agreed on 129 of 150 before discussion. Most disagreements were about whether a message was a decision or a suggestion. The table shows the agreed result.

| What the newcomer needs | Threads | % |
|-------------------------|--------:|--:|
| A clear decision, stated in one or two messages | 63 | 42.0% |
| A decision that is spread across many messages, or that changed along the way | 36 | 24.0% |
| No decision yet: the question is still open | 30 | 20.0% |
| Nothing to catch up on: logistics, social, status updates | 21 | 14.0% |
| **Total** | **150** | **100.0%** |

In the same sample:

- **14** threads had a pinned message. In 11 of the 14, the pinned message was the decision.
- **18** threads were in history-hidden projects, so the newcomer could not see the earlier messages.
- **132** threads were in English. **18** were in another language or mixed languages.
- None of the 150 threads had more than 400 messages.

## 6. How people cope today

- **Reading.** Of the 2,754 long-thread first views by new members, 1,074 (39.0%) reached the newest message. The median time spent in the thread was 2 minutes 40 seconds.
- **Mistakes.** Mara read the first reply a new member posted in a long thread, for 60 such replies. **9** of the 60 (15.0%) re-raised or contradicted something the thread had already settled.
- **Writing it by hand.** Mara wrote "what a newcomer needs to know" for 30 threads from the sample. It took her a median of 6 minutes per thread.

## 7. Options the team has discussed

Your own estimates in working days, including tests. You may propose others.

| | Change | Estimate |
|---|--------|---------:|
| P | A *Jump to latest* link on every thread, and a marker showing where the messages posted since the member joined begin | 1 |
| Q | *Mark as decision*: any member can mark a message as a decision, and marked messages are listed at the top of the thread with their dates | 3 |
| R | A *Start here* note per project, written by the owner and shown to members when they're added | 2 |
| S | *Catch me up*, on request: a button on long threads that returns what was decided, what's still open, and what's waiting on the reader, with each line linked to the message it came from | 9, including the evaluation set, the checks, and the failure states |
| T | The same summary generated automatically and shown at the top of every long thread | 11 |
| U | *Ask this thread*: a chat box that answers questions about the thread | 14 |

---

## 8. Build facts

*Sections 8 and 9 are for Unit 8.*

- **Models.** Teamloft has an agreement with one model provider and two approved models, called **Large** and **Small** here. For a median long thread (52 messages):

  | | Cost per summary | Median time | Slowest 5% take at least |
  |---|---:|---:|---:|
  | Large | 1.8 cents | 9 seconds | 21 seconds |
  | Small | 0.3 cents | 3 seconds | 7 seconds |

- **Versions.** Each model can be called by a pinned version name, or by an alias that always points to the provider's newest version. The hack-day demo used the alias.
- **Size.** A thread of more than 400 messages doesn't fit in one request.
- **Security's conditions.** (1) A summary must never contain anything from a message the reader can't see. (2) Thread content may be sent to the provider under the existing agreement, which bars the provider from training on it. (3) Requests and outputs may be logged for 30 days for debugging.
- **Components.** The design system has a loading state with progress text, an inline notice, and a *Something's wrong* control that sends a report with an optional comment.
- **Release tooling** is as in [Stage 2](stage-2-design-and-delivery.md), section 5: workspace-level flags, with percentage rollouts by a stable hash of `workspace_id`.

## 9. The prototype evaluation

In the week of 29 June you built three versions and ran each on the 150 sampled threads, as the new member who viewed it. You and Mara graded every output independently against the thread, then settled differences together. On version 2 you agreed on 132 of 150 before discussion.

- **Version 1, free summary (Large):** the whole thread, with the instruction "Summarize this thread for someone who has just joined."
- **Version 2, structured with sources (Large):** asks for three lists (decided, still open, waiting on the reader). Every line must cite the IDs of the messages it's based on and quote the words it relies on. Code then drops any line whose cited message wasn't in the request or doesn't contain the quoted words. That check confirms the quote is real. It can't confirm that the quote supports the line, which is part of what the grading below measures. If the thread reached no decision, the output says so.
- **Version 3:** the same as version 2, on Small.

All three versions were given only the messages that reader could see. Messages hidden from them were removed by code before the request was built. The other run described under *Hidden messages* below is a separate comparison and isn't in these tables.

**Summaries with each kind of error, out of 150.** A summary can have more than one kind.

| Kind of error | V1 free, Large | V2 structured, Large | V3 structured, Small |
|---------------|---------------:|---------------------:|---------------------:|
| States a decision that was later reversed or replaced (stale) | 14 | 9 | 16 |
| States a decision nobody made (invented) | 6 | 1 | 3 |
| Misses a decision the thread did reach | 12 | 15 | 27 |
| Attributes a decision or a task to the wrong person | 9 | 4 | 8 |
| Too long, or includes chatter | 31 | 5 | 6 |
| **Summaries with at least one error** | **62** | **29** | **54** |
| **Summaries with none** | **88 (58.7%)** | **121 (80.7%)** | **96 (64.0%)** |

In version 2, the code check dropped at least one line in 23 of the 150 summaries.

**Version 2, summaries with at least one error, by kind of thread:**

| Kind of thread (section 5) | Threads | With an error | % |
|----------------------------|--------:|--------------:|--:|
| Clear decision | 63 | 4 | 6.3% |
| Decision spread out or changed | 36 | 15 | 41.7% |
| No decision yet | 30 | 6 | 20.0% |
| Nothing to catch up on | 21 | 4 | 19.0% |
| **Total** | **150** | **29** | **19.3%** |

8 of version 2's 9 stale-decision errors were in threads where the decision was spread out or changed.

**Version 2, by language:**

| | Threads | With an error | Stale | Invented | Missed | Wrong person | Too long |
|---|---:|---:|---:|---:|---:|---:|---:|
| English | 132 | 20 | 7 | 1 | 9 | 3 | 4 |
| Other or mixed | 18 | 9 | 2 | 0 | 6 | 1 | 1 |
| **Total** | **150** | **29** | **9** | **1** | **15** | **4** | **5** |

**Hidden messages.** For the 18 threads in history-hidden projects, version 2 was run two ways. With the whole thread in the request and an instruction not to use messages marked hidden, the summary contained something from a hidden message in **4 of 18**. With hidden messages removed by code before the request was built, which is the run used in the tables above, **0 of 18**.

**What Mara said while grading:**

> "Stale is the worst of the common ones. The new person acts on it, and nobody notices for days. Missed just means they ask someone. Invented would be worse than stale, but I only saw it once in your second version. Too long, nobody will care."

---

## What this stage doesn't tell you

- Whether a newcomer who reads a correct summary behaves any differently from one who reads the last ten messages.
- How many members would press a *Catch me up* button, or press it twice.
- Whether members who joined earlier (92% of the first views in section 3) want this. Only two were interviewed.
- How the versions perform on long threads that no new member opened. The sample was drawn only from new members' first views.
