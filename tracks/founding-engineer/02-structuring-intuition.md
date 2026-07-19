# Structuring Intuition

> Your instincts about users are probably right more often than you think. The problem is you can't tell which ones are right — until you've shipped the feature and looked at what happened. Structure isn't about replacing instinct. It's about checking it before you commit.

Founding engineers typically have better product intuition than they're given credit for. You've been close to the product from day one. You've watched users struggle in real time. You've felt the difference between features that landed and ones that didn't. That experience builds a kind of pattern recognition that formal product training doesn't automatically produce.

The gap isn't instinct — it's validation. Most founding engineers move from "I think users need X" directly to "building X" without the step that would catch when they're wrong. That step doesn't have to be long. It has to be there.

This module is about adding just enough structure to your product thinking to make it reliable — without creating a process that kills the speed advantage that makes early-stage companies work.

---

## Why Unstructured Intuition Fails

Intuition fails in specific, predictable ways. Understanding the failure modes is what tells you where structure is worth adding.

**The availability bias.** The last user conversation you had is more influential than it should be. One passionate user who describes a problem vividly shapes your product thinking more than three users who mentioned it briefly. Structure catches this: when you write down observations across all your conversations, patterns emerge that aren't available in memory.

**The solution anchor.** Once you have a solution in mind, you filter user conversations for evidence that supports it. The Mom Test principle — ask about their life, not your product — exists precisely because product thinking anchored to a solution stops being discovery and becomes confirmation. Structure makes the solution anchor visible.

**The proxy user.** At early startups, the users you talk to most are your early adopters — enthusiastic, forgiving, power users who've shaped their workflow around your product's current capabilities. They're not representative of the broader market you need to reach for the company to grow. Structure forces you to ask: "is this person representative, or are they an extreme case?"

**The survivorship sample.** You talk to users who are using the product. You don't talk to users who tried it and left, or who never got past the signup page. Your intuition is systematically biased toward the experience of people who didn't churn. Structure — specifically, talking to churned users and non-users — corrects this.

**The speed trap.** At a startup, "move fast" becomes a reason to skip the step where you check whether you're moving in the right direction. Speed is valuable. But building the wrong thing fast is slower than building the right thing with a week of upfront validation. Structure is how you know which situation you're in.

---

## The Minimum Viable Structure

The goal isn't a full product discovery process. It's the lightest possible set of checks that catch the most common failure modes.

For most founding engineers, this is a five-question checklist before any significant feature goes into development.

**1. What user problem does this solve — in one sentence?**

Not a feature description. Not a solution description. The problem: "users struggle to share their work with external stakeholders without giving them full account access." If you can't write this sentence, you don't understand the problem yet.

The discipline: if the one-sentence problem statement could be satisfied by multiple very different solutions, you've found the right level of abstraction. If it reads like a solution description ("users can't download their data as CSV"), you've described a solution, not a problem.

**2. What evidence do I have that this problem is real?**

Acceptable evidence: specific user conversations where users described this problem in their own words, support tickets that cluster around this friction, usage data showing where users drop off.

Not acceptable evidence: "users have been asking for this," "I think they'd want it," "the competitor has it."

The discipline: if your evidence is thin, you don't have to abandon the feature — but you should either gather more evidence first or build the smallest version that will tell you whether the problem is real before committing to the full build.

**3. Who specifically has this problem?**

Not "our users." A named user type, with specific characteristics. "Enterprise users who have external stakeholders who need to see their reports but shouldn't have admin access." The specificity matters because it tells you which users to watch after you ship and whether the feature is working.

**4. What changes in user behavior if this works?**

Not "users will be happier." A specific behavioral change: "users will share reports externally at least once in their first week," "support tickets about data access will drop by 30%," "users who previously churned at the permissions step will complete setup."

This is the success metric, defined before building. If you can't name the behavioral change, you don't have a falsifiable hypothesis — and you'll rationalize whatever happens after you ship.

**5. What would tell me I got this wrong?**

What signal would you need to see to conclude this was the wrong bet? "If fewer than 20% of users who could use this feature do within 30 days, that would tell me either the problem wasn't real enough or we solved it wrong."

Defining failure in advance prevents the most common outcome: a feature ships, the metric doesn't move, and everybody moves on without drawing the obvious conclusion.

---

## Building the Habit

The five questions don't take long. Twenty minutes for a small feature, an hour for a significant one. The challenge isn't the time — it's making this a default, not an exception.

**The forcing function:** don't start a feature without having written answers to the five questions. Treat them as a definition of "ready to build" — the same way you have a definition of "done" for shipping. If the answers aren't there, the feature isn't ready.

**Where to write them:** a shared doc that the founder can see, indexed by feature. Over time, this becomes your product decision history — evidence of your product judgment that you can point to in promotion conversations, investor discussions, and hiring conversations with future PMs.

**Who should see them:** at minimum, the founder. If your answers reveal a weak product case, that conversation is worth having before you spend three weeks building. If your answers reveal a strong case, sharing them builds the founder's confidence in your product judgment.

---

## Structuring User Conversations

Intuition improves fastest when user conversations are structured consistently enough to compare across them.

This doesn't mean using a rigid script. It means:

**Using the same core questions.** Pick 3–4 questions you ask every user you talk to, every time. "Walk me through the last time you needed to share work with someone outside your company" is a question that generates comparable observations across conversations. "What features would you like?" is not.

**Writing observations, not interpretations.** Immediately after every conversation, write down what the user said and did — their words, their hesitations, their workarounds. Don't write your interpretation yet. Separate the raw observation from what it means. Interpretations get shaped by your current assumptions; observations are more durable.

**Looking for the third time.** One user mentioning something is noise. Two is suspicious. Three is a pattern worth acting on. If you're not tracking your observations across conversations, you can't see the third time.

**Dating your notes.** Product problems evolve. The friction users described six months ago may be different from what they describe today — because your product changed, or because the market changed, or because your user base changed. Dated notes let you see how user problems shift over time, not just what they are right now.

---

## Fast vs. Structured: The False Trade-off

The most common objection to adding structure at early-stage startups: "we don't have time for this, we need to move fast."

The objection assumes that structure slows you down. It doesn't, if the structure is right-sized.

The five-question checklist takes 20 minutes. What it prevents is three weeks of building something users don't need. The net effect is faster movement, not slower — because you're not undoing work or scrambling to reframe a feature that didn't land.

The things that actually slow down early startups:
- Building the wrong thing and having to reverse it
- Accumulating features without evidence, which creates maintenance burden without product value
- Making the same discovery mistakes repeatedly because there's no record of what was learned

Structure prevents all three. The cost is 20 minutes per feature. That's the right trade-off.

**What structure is not:** a process you run for six weeks before building anything. Founding-stage structure is lightweight, weekly, and embedded in how you build — not a separate research phase that competes with the development cycle.

---

## When to Trust the Instinct

Structure doesn't mean always running the full checklist. It means knowing when to shortcut and when not to.

**Safe to shortcut:**
- Small, reversible changes (a UI tweak, a copy change, a configuration option)
- Features you've shipped before in a similar context and understand well
- Obvious fixes for reported bugs or documented friction

**Not safe to shortcut:**
- New problem areas the product hasn't addressed before
- Features that require significant engineering investment
- Bets that depend on assumptions you haven't validated
- Anything where being wrong would cost more than 2 weeks of engineering time

The rule: if being wrong is cheap and reversible, trust the instinct and ship. If being wrong is expensive, add the structure. The checklist exists for the second category.

---

## In Practice

### The Pre-Build Check

Before any significant feature, write this document — even if it's half a page:

```
## Pre-Build Check: [Feature Name]

**The user problem (one sentence):**

**Evidence it's real:**
[Specific user conversations, support tickets, usage data]

**Who specifically has this problem:**
[Not "our users" — a specific user type with characteristics]

**What changes in user behavior if this works:**
[The specific behavioral change that constitutes success]

**What would tell me I got this wrong:**
[The failure signal I'll watch for]

**Smallest version that tests the hypothesis:**
[What's the minimum build that tells us whether we're right?]
```

### The Weekly Observation Log

After every user conversation, spend 5 minutes adding to a shared observation log:

```
[Date] — [User type, not name]
What they described: [Their words, not your interpretation]
What surprised me: [Anything unexpected]
How this relates to what I've heard before: [Pattern or exception?]
```

At the end of each week, spend 10 minutes reading back through the week's observations. What patterns emerged? What changed from the week before?

---

## Common Mistakes

**Writing the pre-build check after starting to build.** If the feature is already in development, the check becomes a rationalization. The value is in doing it before any code is written.

**Treating strong intuition as sufficient evidence.** "I'm sure this is right" is not evidence. The check exists precisely for the cases where you're sure and wrong.

**Only talking to users who confirm the hypothesis.** If you only call users who you know like the feature, you're not doing discovery. Explicitly seek out users who didn't use the feature, churned, or complained.

**Adding structure to everything.** The checklist is for significant bets. Applying it to every tiny change creates overhead without proportional value and trains the team to treat it as bureaucracy.

**Skipping the failure signal.** The question "what would tell me I got this wrong?" is the one most people skip because it's uncomfortable. It's also the most valuable — it's the only thing that prevents rationalization after the fact.

---

## Practice

1. Apply the pre-build check to the next feature on your roadmap before building starts. Share it with the founder. Note: did the process surface anything you hadn't thought about?

2. Review the last three features you shipped. For each: could you have written the pre-build check before building? What would the failure signal have been? Did the metric move? If you'd defined failure in advance, would you draw the same conclusion you're drawing now?

3. Pick a user conversation from last week. Write up the observations — their words, not your interpretation. Now write your interpretation separately. What's the distance between the two? That distance is where your current product assumptions live.

---

## What's Next

Structuring your intuition improves the quality of product bets. The complementary discipline is saying no to the bets that don't meet the bar — which at an early startup is harder than it sounds. That's the focus of the next module: [When to Say No](03-when-to-say-no.md).
