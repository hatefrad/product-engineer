# Product Sense for Engineering Managers in Transition

> Your product sense gap isn't about frameworks — you understand prioritization, you have business context, and you know the technical constraints better than most PMs. The gap is more specific: you've been structurally insulated from users, you've habituated to deferring prioritization judgment to the PM, and you've treated features as done when they ship rather than when they matter.

Closing these three gaps is the product sense work for this transition.

---

## What You Already Have

Engineering managers arrive at this transition with a product sense foundation that most individual contributors lack:

- **Technical constraint awareness** — you know which product ideas are two weeks and which are six months; you know where the architecture creates ceilings
- **Business context** — you're in leadership meetings; you understand the revenue model, the key customers, the competitive pressures
- **Delivery intuition** — you understand how scope, timeline, and team capacity interact in ways PMs often don't
- **Team behavior data** — you see what engineers engage with vs. what they drag their feet on, which is often a signal about product conviction

This is real and valuable. The question is whether it's being aimed at product outcomes or just at delivery optimization.

---

## Gap 1: User Insulation

As organizations scale, engineers and EMs lose direct customer contact. Customer empathy gets proxied through PM summaries, support ticket reports, and NPS scores. These are useful but filtered — they reflect what PMs chose to surface, not what users actually said.

**The consequence:** Your product intuitions are built on second-hand signal. You have opinions about what users want, but those opinions are mediated. When you push back on a product decision, you're often pushing back based on inference, not observation.

**The fix — deliberate re-insertion:**

- **One customer call per week.** Not to present or sell — to listen. Ask your PM or CS team to include you. Your goal is to form observations about user problems before the PM interprets them for you.
- **Read support tickets directly.** Not summaries — tickets. Thirty minutes per week. Look for patterns, recurring language, the problems users describe in their own words.
- **Use your product as a skeptical user.** Try to accomplish tasks a real user would attempt. Note where you get confused, where the experience breaks, where the product doesn't do what you expected. Your team almost never does this. You should do it monthly.

The goal isn't to match a UX researcher's depth. It's to have at least some first-hand user contact so your product judgments are grounded in observation, not just inference.

---

## Gap 2: Prioritization Deference

Most EMs have strong opinions about what should be built and what shouldn't. Most of those opinions stay inside their head. The habit of deferring prioritization to the PM — "that's product's call" — is deeply ingrained, and for good reason: it maintains a functional working relationship and a clear division of labor.

The problem is that deference without voice produces a delivery machine rather than a product engine. The best-built features can be the wrong features. Shipping them perfectly doesn't make them right.

**What getting your voice into prioritization looks like:**

- **Push back with evidence, not instinct.** "I don't think this is the right thing to build" lands differently when it's followed by "here's what three customers told me when I asked about this workflow" vs. "I just have a feeling." Build the evidence habit first.

- **Name what you're not seeing in the roadmap.** Your technical vantage point gives you visibility into things PMs don't see: which features nobody uses, which API endpoints are hammered in ways that suggest unmet needs, which support tickets reveal a systematic gap. Bring these to roadmap conversations.

- **Ask the question out loud.** In sprint planning, in roadmap reviews, make it normal to ask: "what user problem does this solve, and what evidence do we have?" Not as a challenge — as a standard. If you ask it every time, the team asks it every time.

---

## Gap 3: Post-Launch Blindness

Delivery-first EMs consider a feature complete when it ships. Product engineers consider it complete when they've learned what it did.

This is the easiest gap to close and often has the most immediate impact. The data is already there. You just have to look.

**Build post-launch accountability into your practice:**

- **Set a metric before you build.** For every significant feature, write down: what user behavior changes if this works? What's the baseline? What metric moves? This takes 20 minutes and changes how the sprint is framed — from "build the feature" to "move the metric."

- **Run a 30-day post-launch review.** Thirty days after every significant ship, pull the adoption data. Did users do what you expected? What's the drop-off? What would you do differently? This meeting doesn't need to be long — 30 minutes is enough to close the loop.

- **Make the results visible to the team.** Share post-launch data in the team's regular communication channel. Not just the wins — the misses too. Engineers who see adoption data on what they build start to care about adoption. That's how product thinking spreads.

---

## The EM-PM Product Sense Partnership

Your product sense doesn't operate in isolation — it operates in a relationship with your PM. The most effective way to develop it isn't solo study; it's changing what you bring to your EM-PM conversations.

**In roadmap planning:** Bring user observations, not just technical constraints. "Here's what I heard from two customers last week" alongside "here's what will be technically hard about this."

**In discovery:** Offer to co-run it. Not all of it — one customer interview segment, one data analysis pass. The PM will usually welcome it; most PMs are discovery-constrained.

**In post-launch reviews:** Co-own them with the PM. You bring the technical metrics (performance, reliability, instrumentation); the PM brings the product metrics (adoption, retention, satisfaction). Together you get a complete picture.

The goal isn't to become a PM. It's to become a product engineering co-owner who brings the engineering half of the partnership with the same product depth the PM brings from their side.

---

## The Full Framework

The 7-step product sense framework lives in [topics/product-sense](../../topics/product-sense/README.md). Use it as a structure for the product pushback you're developing — user segmentation, problem definition, prioritization, and success metrics give you a shared language with your PM that makes co-ownership easier to practice.
