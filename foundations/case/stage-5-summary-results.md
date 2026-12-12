# Stage 5: Summary Results

> **Stop if you haven't written your prediction.** [Unit 9](../09-run-it-and-make-the-call.md) asks you to write down what you expect before reading this page. If you haven't, go back and do that first.

> **Simulated evidence.** Everything on this page is invented for teaching. See the [case overview](./) for how the stages work.

**Used in:** [Unit 9: Run it and make the call](../09-run-it-and-make-the-call.md).

---

## 1. What shipped

Your own Unit 7 and Unit 8 choices may differ. This is what the team actually released, using the letters from [Stage 4](stage-4-the-summary-request.md):

- **P:** a *Jump to latest* link and a "since you joined" marker on every thread, for all workspaces.
- **S:** a *Catch me up* button on threads of 31 to 400 messages, behind a workspace-level flag. It uses **version 2** (structured with sources) on the **Large** model. Each line links to the messages it cites. Lines that fail the source check are dropped. If no decision is found, it says so and lists what's open.
- Messages the reader can't see are removed by code before the request is built.
- Threads that aren't in English show "Summaries aren't available for this thread yet."
- A request that takes longer than 25 seconds is cancelled and shows a notice with the *Jump to latest* link.
- Every summary has a *Something's wrong* control.
- The configuration calls the Large model by its **alias**, as the prototype did.

Not shipped: **Q** (mark as decision), **R** (start-here note), **T** (automatic summaries), **U** (ask this thread).

## 2. How it was released

| Dates (2026) | What happened |
|--------------|---------------|
| Mon 13 Jul – Fri 31 Jul | Build (15 working days) |
| Mon 3 Aug – Sun 30 Aug | Flag on for 50% of workspaces, assigned by a stable hash of `workspace_id` (28 days) |
| Mon 17 Aug | The provider moved the Large alias to a new model version. Nobody at Teamloft was told. |
| Mon 24 Aug | Mara connected three support tickets about outdated summaries and raised it. |
| Wed 26 Aug | You re-ran the 150-thread evaluation set on the new version (section 6). |
| Mon 31 Aug | Data pulled for this page. |

## 3. Use, in treatment workspaces (3–30 August)

An **eligible first view** is a first view of an English thread of 31 to 400 messages by a member who had never posted in it.

| | Count | Unit |
|---|---:|---|
| Eligible first views | 19,600 | first views |
| Members who made them | 8,900 | unique members |
| — of whom, new members (first 7 days) | 430 | unique members |
| Members who pressed *Catch me up* at least once | 3,115 (35.0% of 8,900) | unique members |
| — new members who did | 236 (54.9% of 430) | unique members |

**Requests**

| | Requests | % |
|---|---:|---:|
| Failed or cancelled at 25 seconds (notice shown) | 316 | 4.0% |
| Finished after the member had left the thread | 1,185 | 15.0% |
| Summary seen by the member | 6,399 | 81.0% |
| **Total requests** (including repeat requests on the same thread) | **7,900** | **100.0%** |

**What members did after seeing a summary** (of 6,399; a member can do more than one):

| | Summaries | % of seen |
|---|---:|---:|
| Opened at least one cited message | 2,304 | 36.0% |
| Replied in the thread within 24 hours | 1,088 | 17.0% |
| Did either of those | 2,880 | 45.0% |
| Asked for the summary again on the same thread | 512 | 8.0% |
| Pressed *Something's wrong* | 228 | 3.6% |

**Coming back.** 1,400 members first pressed *Catch me up* in week 1 (3–9 August). Of those:

| Used it again in | Members | % of 1,400 |
|---|---:|---:|
| Week 2 (10–16 Aug) | 574 | 41.0% |
| Week 3 (17–23 Aug) | 490 | 35.0% |
| Week 4 (24–30 Aug) | 476 | 34.0% |

**Checking.** 310 members saw five or more summaries. They opened a cited message on 273 of their 620 first and second summaries (44.0%), and on 171 of their 900 fifth and later summaries (19.0%).

## 4. Problems reported

Mara reviewed all 228 *Something's wrong* reports against their threads.

| What the report was about | 3–16 Aug | 17–30 Aug | Total |
|---------------------------|---------:|----------:|------:|
| Stale decision | 20 | 76 | 96 |
| Missed decision | 22 | 39 | 61 |
| Wrong person | 9 | 14 | 23 |
| Invented decision | 3 | 6 | 9 |
| Not an error, or something else | 15 | 24 | 39 |
| **Total reports** | **69** | **159** | **228** |
| Summaries seen in the period | 3,300 | 3,099 | 6,399 |
| **Reports per 100 summaries seen** | **2.1** | **5.1** | **3.6** |

The 228 reports came from 205 members. 131 of the 205 (63.9%) asked for no further summaries during the period.

**Hidden messages.** No report mentioned hidden content. An audit of 200 summaries from history-hidden projects found none that contained anything from a hidden message.

**Support.** 14 tickets were tagged *summary*: 6 about an outdated or wrong decision, 5 from people who couldn't get a summary (a thread not in English, or under 31 messages), and 3 others.

## 5. Cost and waiting

- **Cost:** 7,900 requests at 1.8 cents each. For comparison, generating a summary automatically on every eligible first view, a narrower version of option T, would have meant 19,600 requests.
- **Waiting:** median 9 seconds. The slowest 5% took 21 seconds or more.

## 6. The evaluation set, re-run on 26 August

The same 150 threads, with the same visible messages, instructions, and checks as version 2 in Stage 4, run once on the model version the alias pointed to after 17 August:

| Kind of error | Before (Stage 4) | After 17 Aug |
|---------------|-----------------:|-------------:|
| Stale decision | 9 | 17 |
| Invented decision | 1 | 1 |
| Missed decision | 15 | 13 |
| Wrong person | 4 | 4 |
| Too long | 5 | 4 |
| **Summaries with at least one error** | **29** | **36** |
| **Summaries with none** | **121 (80.7%)** | **114 (76.0%)** |

The earlier version can still be called by its pinned name. The provider will retire it on 30 November 2026.

## 7. The outcome, against control

**New members who posted or replied anywhere within 7 days of joining.** Cohort: members who joined between 3 and 23 August, in the arm of their workspace.

| | New members | Posted within 7 days | Rate |
|---|---:|---:|---:|
| Control | 1,280 | 512 | 40.0% |
| Treatment | 1,270 | 527 | 41.5% |

The difference is **+1.5 points**. Using the analyst's design effect of 1.4 from [Stage 2](stage-2-design-and-delivery.md), an approximate 95% interval is **−3.0 to +6.0 points**.

**Replies that re-raised something settled.** Mara reviewed the first reply by a new member in a long thread, 80 replies from each arm:

| | Replies reviewed | Re-raised or contradicted something settled | % |
|---|---:|---:|---:|
| Control | 80 | 12 | 15.0% |
| Treatment | 80 | 8 | 10.0% |
| — treatment, reply written after seeing a summary | 31 | 2 | 6.5% |
| — treatment, no summary seen | 49 | 6 | 12.2% |

## 8. What this design can and can't tell you

- Workspaces were assigned at random and both arms ran over the same dates, so the **difference in the posting rate** estimates the effect of offering S in workspaces that already had P, within the interval above. The interval includes zero.
- Both arms had P. This comparison says nothing about the effect of P itself.
- Mara's review of replies uses small counts. The comparison inside the treatment arm isn't randomized: members who ask for a summary differ from those who don't.
- *Something's wrong* reports can't give the error rate. They record only what a member noticed and chose to report, and some reports aren't about an error.
- The rise in reports after 17 August is a before-and-after comparison, with no control. The evaluation set in section 6 is the same threads run on both model versions, once each.
- Members who joined earlier were 8,470 of the 8,900 members with an eligible first view, and 2,879 of the 3,115 who tried the feature. No outcome was measured for them.
