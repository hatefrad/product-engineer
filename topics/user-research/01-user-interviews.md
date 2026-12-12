# How to Run Your First User Interview

> A user interview is not a conversation about your product. It's a conversation about your user's life, work, and problems — in which your product may or may not appear.

That distinction is everything. Most first-time interviewers go in to validate. They describe a feature, ask if the user would use it, and come away with enthusiastic responses that turn out to predict nothing. Users are polite. They tell you what you want to hear. A well-run interview is specifically designed to prevent this.

---

## Why This Matters

Product engineers who interview users regularly build a different kind of intuition than those who don't. It's not just that they have more information — it's that the information is different in kind. When you read a research summary, you receive someone else's interpretation of what users said. When you're in the room, you hear the hesitations, the workarounds people have built, the problems they don't have words for yet. That raw material changes how you think.

There's also a credibility effect. Engineers who have spoken to users directly carry that context into product conversations differently. "Three users I talked to last month all described the same friction" lands differently than "the PM told me users are frustrated." It's not that the second source is wrong — it's that the first one is yours. You own it in a way that changes how confidently you act on it.

For founding engineers, this isn't optional: if there's no dedicated research function, you are the research function. For staff engineers, it's the fastest path to the product intuition that earns you a seat in early roadmap conversations. For EMs, it's the direct intervention that closes the user insulation gap. For technical PMs, it's the practice that separates structured product sense from intuition dressed up as method.

Running a good user interview is a learnable skill. This module teaches the fundamentals.

---

## Core Concepts

### 1. The Mom Test Principle

The foundational insight from Rob Fitzpatrick's *The Mom Test*: you cannot ask users if your idea is good. They will say yes — because they're polite, because they want to be helpful, because they don't want to discourage you.

The workaround is to never ask about your idea. Ask about their life.

**The three rules:**
- Ask about the past, not the future ("Tell me about the last time you..." not "Would you ever...")
- Ask about behavior, not opinions ("How often do you actually do X?" not "How important is X to you?")
- Ask about their problem, not your solution (understand the need before revealing the product)

These rules sound simple. Violating them is the default. You'll need to actively resist the pull toward pitching and validating.

### 2. The Difference Between Requests and Problems

Users ask for features. What they're describing is a problem. Your job is to hear past the feature request to the underlying need.

A user says: "I want a dashboard that shows me all my team's activity in one place."
What they might mean: "I can't tell whether my team is making progress without interrupting them to ask."
Or: "I feel out of the loop and anxious about a project."
Or: "My manager asks me for status updates I don't have."

The feature request is the same in all three cases. The underlying problem is completely different — and the right product response is completely different too.

To get from request to problem, ask: "What would that let you do?" and "What does it cost you today not to have that?"

### 3. The Importance of Specificity

Generic answers are noise. "I use it a lot" tells you nothing. "I use it every Monday morning when I'm prepping for the team standup" tells you the context, the trigger, and the workflow — all of which matter for design.

Push for specificity at every turn:
- "Can you walk me through the last time you did that?"
- "What specifically happened when X broke down?"
- "How did you work around it?"

Specificity also exposes when a user is speculating vs. reporting. "I probably would do X" is speculation. "Last Tuesday I did X because Y" is evidence. Only the second one is useful.

### 4. Workarounds Are Gold

If a user has built a workaround — a spreadsheet, a custom script, a manual process — the underlying problem is definitely real. Workarounds are the most reliable signal in user research.

When you hear a workaround, slow down. Ask:
- How long have you been doing it this way?
- How often do you use this workaround?
- What would break if it stopped working?

The answers reveal not just that a problem exists, but how painful and frequent it is.

### 5. You Are Not Presenting

The most common error first-time interviewers make is describing the product, explaining features, or defending decisions. The moment you start explaining, you've stopped learning.

Your product should not exist in the interview unless the user brings it up. You're researching a problem space, not testing a solution.

If the user asks about your product, it's okay to briefly acknowledge it and redirect: "I'll definitely tell you more about what we're building — I'd love to first understand your current workflow a bit better."

---

## In Practice

### Before the Interview

**Who to talk to.** Start with existing users if you have them. If not, recruit through your network, relevant communities, or cold outreach to people who fit your target profile. Aim for users who have the problem you're researching — not power users who have already adapted around it.

Five to eight interviews will surface most of the patterns you need. After that, you'll start hearing the same themes repeatedly. That repetition is the signal to stop recruiting and start synthesizing.

**What to prepare.** Write a discussion guide — not a script. It should have:
- A one-sentence context-setter you'll read at the start ("I'm trying to understand how people manage X — I'm not demoing anything today, just listening")
- 4–6 open-ended questions about their workflow and problems
- 2–3 follow-up probes for each question ("Can you tell me more about that?" / "What happened next?" / "How did you handle it?")

The guide is a fallback, not a script. Follow the conversation. The best insights usually come from threads you didn't anticipate.

**Ask for 30 minutes.** Not an hour. Shorter sessions get more acceptances, and 30 minutes is enough to go deep on one or two problem areas.

### During the Interview

**Open with context and permission.** Tell them what you're doing and what you're not doing: "I'm not pitching anything today — I'm trying to understand your experience with X. There are no right or wrong answers. The most helpful thing you can do is tell me what's actually true for you, even if it seems critical."

**Start with their life, not your topic.** Ask about their role, their day, their workflow. Warm up before you get specific. You'll get better answers once they're comfortable.

**Listen more than you talk.** A good interview has 20% interviewer, 80% interviewee. If you're talking more than that, you've shifted into presentation mode.

**Follow the energy.** If they light up or get frustrated talking about something, go there. The emotional signal tells you what matters. Ask more.

**Probe every interesting answer.** "That's interesting — can you tell me more?" / "Why does that happen?" / "What do you do when that occurs?" Don't accept the first answer. The first answer is often the polished, surface-level version. The second or third answer is often where the real insight is.

**Take notes on quotes, not summaries.** Write their actual words, not your interpretation. "I just gave up after the third time it crashed" is more useful later than "user experienced frustration with stability." The words matter.

### After the Interview

**Debrief immediately.** Spend 10 minutes right after writing down the three most interesting things you heard, any surprising moments, and any patterns you noticed relative to previous interviews. Memory decays fast.

**Synthesize across interviews before drawing conclusions.** One user saying something is anecdote. Three saying the same thing is a pattern. Five is signal. Don't change your product direction based on a single interview.

**Look for the pattern in the problems, not the solutions.** Five users might request five different features. If all five are describing the same underlying workflow breakdown, that's the finding — not the five different features.

### The Interview Debrief

Fill this in within ten minutes of the interview ending. The [discussion guide](#your-first-interview-a-starter-guide) below covers what to ask; this covers what to keep.

```
## Interview Debrief: [participant or code] — [date]

**Who they are:** [role, context, how they were recruited]
**What I was trying to learn:**

**The three most interesting things I heard** (their words):
1. "..."
2.
3.

**The last time they did it:** [what happened, step by step]
**Workarounds:** [what they built or do by hand, how often, for how long]
**Requests, and the problem behind each:** [request → what it would let them do]
**Surprises:**
**Speculation, not evidence:** ["I probably would..."]

**Heard in earlier interviews too:** [theme, and the count so far]
**My share of the talking:** [roughly %]. Did I pitch or explain the product? [yes / no]
**Follow up:** [the person they suggested, a question for the next interview]
```


---

## Your First Interview: A Starter Guide

If you've never done this before, here's a complete discussion guide you can use immediately. Adapt it to your product area.

```
Opening (2 min)
"Thanks for making time. I'm doing research into how people 
[work in your domain]. I'm not demoing anything today — I'm 
just trying to understand your experience. There are no right 
or wrong answers, and nothing you say will hurt my feelings.
Does that sound okay?"

Context questions (5 min)
- "Can you tell me a bit about your role and what you're 
  responsible for?"
- "How does [the area you're researching] fit into your work?"

Workflow questions (15 min)
- "Walk me through the last time you had to [do the thing 
  you're researching]. What happened?"
- "What parts of that process work well for you?"
- "Where does it break down or slow you down?"
- "What do you do when that happens?"
- "Is there anything you've built or set up to work around it?"

Closing (5 min)
- "Is there anything about this topic we haven't covered that 
  you think would be useful for me to understand?"
- "Is there anyone else you think I should talk to?"
"Thank you — this was genuinely helpful."
```

---

## Common Mistakes

**Asking leading questions.** "Don't you find it frustrating when X happens?" The user will agree. Ask: "What happens when X occurs?"

**Filling silence.** Silence is uncomfortable. Resist the urge to fill it. Users will often add the most useful thing after a pause — they're processing, not finished.

**Accepting vague answers.** "I use it pretty regularly" means nothing. Ask: "When you say regularly — what does that look like in a typical week?"

**Pivoting to solutions too early.** Once you've understood the problem clearly, the temptation is to jump to "here's what we're building." Don't. You'll get more honest problem exploration if they don't know your solution yet.

**Talking to the wrong people.** Users who are enthusiastic about your product are easier to recruit but less useful. You want users who have the problem — whether or not they're currently using your solution.

---

## Practice

1. Write a discussion guide for a problem your team is currently investigating — using the starter guide in this module as a base. Run it with at least one user this week. Debrief immediately after: what surprised you?

2. Review the last three user conversations you had (or support tickets you read). Identify one place where a leading question was asked. Write the Mom Test version of the same question.

3. Read back through your notes from a recent user interview. Write down three observations — their actual words or behaviors, no interpretation. Then write what each observation *might* mean. Notice how different the observation and the interpretation are.

---

## Resources

- [The Mom Test](https://www.momtestbook.com/) — Rob Fitzpatrick. Read this before your first interview. It's short, practical, and will prevent the most common mistakes.
- [Continuous Discovery Habits](https://www.producttalk.org/2021/05/continuous-discovery-habits/) — Teresa Torres. How to make user interviews a recurring team practice, not a one-off project.
- [Just Enough Research](https://abookapart.com/products/just-enough-research) — Erika Hall. A pragmatic guide to research methods for people who ship products, not professional researchers.
- [Talking to Humans](https://www.talkingtohumans.com/) — Giff Constable. Free. A practical guide to customer discovery interviews specifically for early-stage product work.

---

## What's Next

Once you've run a few interviews, the challenge shifts from collecting information to making sense of it. The next step is learning how to synthesize what you heard into product decisions: [How to Synthesize User Research into Product Decisions](02-synthesizing-research.md).
