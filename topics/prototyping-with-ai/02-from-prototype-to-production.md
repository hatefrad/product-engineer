# From Prototype to Production

> A prototype proves the idea can work. Production proves it can be trusted. Those are different proofs, and the second one is where nearly all the cost lives.

The prototype runs. Someone uses it, it does the thing, the room is convinced. This is the most dangerous moment in the whole workflow — not because the prototype is bad, but because it's good enough to make the hard part look done. It isn't. The distance between "this works when I use it" and "this can be trusted when strangers, adversaries, scale, and time use it" is the widest gap in software, and generated code makes it look narrower than it is.

---

## Why This Matters

Cheap prototyping created a new hazard that expensive prototyping never had. When building a prototype took real effort, nobody confused it with production — the roughness was visible, the corners obviously cut. Now a prototype can arrive looking polished, uniform, and finished. It has the surface texture of production code without any of the properties that make code productiony: it survives bad input, hostile input, concurrent access, partial failure, and the slow accumulation of change over years.

A product engineer is the person who knows the difference and can say so. Anyone can be seduced by a working demo. The judgment that matters here is being able to look at a convincing prototype and articulate precisely what still doesn't exist — the error handling, the authorization, the observability, the tests — and to resist the organizational pressure to "just ship what we have." That pressure is strongest exactly when the prototype is most convincing. Holding the line is a product engineering behavior, and it's one that protects users, not just code quality.

---

## Core Concepts

### 1. The prototype-to-production gap

A prototype is built to answer one question on the happy path: *can this work at all?* Production has to answer a different, much larger question: *does this keep working when everything that can go wrong, does?*

That second question contains a hundred sub-questions the prototype never touched. What happens when the input is malformed, empty, enormous, or malicious? When two users act at once? When the dependency is down? When the data that was clean in the demo is dirty in reality? When this runs ten thousand times a minute instead of once? The prototype's silence on all of these isn't a gap you can patch at the end — it's most of the actual work, and it was invisible precisely because the prototype was built to avoid it.

### 2. Separate the learning from the artifact

The most important move in this transition is to distinguish what the prototype *taught you* from the *code it's made of*. These are two different assets, and they have very different value.

The learning is almost always worth keeping: the validated assumption, the interaction that turned out to be right, the data model insight, the realization about what users actually do. This is the real yield of prototyping, and it transfers regardless of what happens to the code.

The code is a different question. Sometimes a little of it is worth harvesting. Often none of it is. Conflating the two — believing that because the *learning* is valuable the *code* must be kept — is how prototypes drift into production without anyone deciding they should.

### 3. What must be rebuilt

Certain properties are, by definition, absent from a prototype, because a prototype is what you build when you're allowed to ignore them:

- **Error handling** — the prototype assumes the happy path; production is mostly the unhappy paths.
- **Input validation and edge cases** — the empty state, the huge input, the unexpected type, the concurrent write.
- **Security and authorization** — who is allowed to do this, verified on every request, not assumed.
- **Observability** — logging, metrics, and tracing, so you can tell what's happening when it breaks at 3am.
- **Tests** — the safety net that lets the code change over years without silently rotting.
- **Performance and scale** — behavior under real load, not single-user demo conditions.

None of these are polish. They're the substance of production software. A prototype that lacks them isn't 90% done with 10% cleanup remaining — it's a proof of concept with the majority of the engineering still ahead.

### 4. The specific debts of generated code

Generated code carries risks beyond the ordinary prototype-to-production gap, and knowing them is part of the judgment:

**It looks more finished than it is.** Generated code is uniform, confident, and well-formatted, which reads to the human eye as "reviewed and correct." That uniformity is a texture, not a guarantee. Plausible-looking code that is subtly wrong is harder to catch than obviously rough code, because the surface invites less scrutiny.

**It optimizes for "runs," not for "correct, secure, and maintainable."** Code that produces the right output on the demo input can still be insecure, inefficient, or unmaintainable. The prototype passing the demo tells you nothing about the properties that don't show up in a demo.

**It reproduces common security mistakes.** Injection-prone patterns, missing authorization checks, unsafe handling of untrusted input, and credentials written directly into the source are exactly the kinds of things that appear in generated code, because they appear all over the material such systems learned from. Assume security is absent until verified, never present by default. Any credential that lived in the prototype must never travel to production — production secrets belong in an approved secrets manager, never in source.

**Nobody holds the mental model.** When you write code, you build an understanding of why it's shaped the way it is. When code is generated, that understanding doesn't come free — and code that no human on the team can fully explain is code that can't be safely maintained, debugged under pressure, or changed with confidence. Every line still needs an owner who understands it.

### 5. Throwaway or harvest — decide on purpose

There are two legitimate paths out of a successful prototype, and the failure mode is taking neither on purpose.

**Throw it away and rebuild** with the learning in hand. This is the right call more often than teams admit. The prototype did its job — it made you smart enough to build the real thing well. Rebuilding from that understanding is frequently faster and always cleaner than trying to production-harden a throwaway.

**Harvest selectively** — keep specific pieces that genuinely meet the bar, rebuild the rest. This is legitimate when parts of the prototype are simple, well-understood, and actually reviewed to production standard.

The failure is neither: letting the prototype become production by drift. It ships "temporarily," it accretes a little error handling, it gets one more feature, and one day it's load-bearing infrastructure that no one designed to be trusted and no one owns. The decision to keep prototype code should be as deliberate as the decision to write new code — because that's exactly what it is.

---

## In Practice

### Run a gap review before anyone says "ship it"

When a prototype is proposed for production, list — explicitly, in writing — what production needs that the prototype lacks. Walk the categories: error handling, edge cases, security and authorization, observability, tests, performance. For each, write what exists today (usually "nothing") and what would need to be built. The list is almost always longer than the room expects, and putting it on paper converts "it basically works" into an honest estimate of the remaining engineering.

### Review generated code as if a stranger wrote it — because one did

The reviewer's job is unchanged by how the code was produced: understand every line, or don't approve it. "The tool generated it" is not a substitute for review; it's a reason for more of it, because you didn't build the mental model as you went. The rule that protects you is simple and strict: do not ship code you cannot explain. If you can't say why a line is there and what happens when it fails, it isn't ready, no matter how confident it looks.

### Rebuild the risky, harvest the safe

Sort the prototype's code by risk. The parts that touch security, money, user data, or anything hard to reverse get rebuilt to production standard with full review — assume the prototype version is wrong until proven otherwise. The parts that are simple, isolated, and genuinely reviewable can be harvested. Make the sort explicit so that "we kept this" is always a decision someone made, never something that happened while no one was looking.

### The Gap Review

Fill this in when someone proposes shipping a prototype. Do it in writing, with the people who will own the code.

```
## Gap Review: [prototype] — [date]

**What the prototype taught us** (kept whatever happens to the code):

| Production needs | Exists in the prototype today | To build | Estimate |
|------------------|-------------------------------|----------|----------|
| Error handling | | | |
| Input validation and edge cases | | | |
| Security and authorization | | | |
| Observability | | | |
| Tests | | | |
| Performance and scale | | | |

**Credentials:** [confirm that none from the prototype carry into production, and where production secrets will live]

**The code, sorted by risk:**
| Part | Touches security, money, user data, or something hard to reverse? | Rebuild or harvest | Reviewed by, and can explain every line |
|------|---------------------------------------------------------------------|--------------------|------------------------------------------|
|      |                                                                     |                    |                                          |

**Decision:** [throw away and rebuild / harvest selectively], made by [name] on [date]
**Work to reach production:** [estimate], against [time spent] on the prototype
```


---

## Common Mistakes

**Shipping the prototype because it works.** "It works" means "it works on the happy path, for me, once." That's the beginning of production readiness, not the end of it. The demo passing is the weakest possible evidence that the code is trustworthy.

**Trusting generated code because it looks finished.** Uniform formatting and confident structure are surface properties. They correlate with neither correctness nor security. The polish is exactly what makes plausible-but-wrong code dangerous.

**Assuming security was handled.** Nothing generated the security for you. Authorization, input validation, and secret handling are absent until you verify they're present — and generated code actively tends to reproduce the common vulnerabilities.

**Keeping the prototype "temporarily."** Temporary code that works has a way of becoming permanent code that no one owns. If prototype code is going to live in production, that's a deliberate decision with a review attached, not a default you slide into.

**Approving code you can't explain.** If no one on the team understands why the code is shaped the way it is, the team can't maintain it, debug it, or safely change it. Unexplainable code is unowned code, and unowned code is a liability the moment it breaks.

---

## Practice

1. Take a prototype you or a teammate built recently and run the gap review in writing. For each production category — error handling, edge cases, security, observability, tests, performance — note what exists and what would need to be built. How much of the real engineering is still ahead? Compare that honest total to the "it basically works" instinct.

2. Take a piece of generated code and review it line by line without running it. For each line, ask: what happens if the input here is malformed or hostile? Can I explain why this line exists? Mark every line you can't fully account for. That set is your actual review backlog.

3. For a prototype your team wants to keep, force the explicit decision: throw away and rebuild, or harvest selectively. Write the one-paragraph justification either way, including which specific pieces (if any) meet the production bar and why. Notice whether the honest answer is "rebuild" more often than the team's instinct was.

---

## Resources

- [Exploring Generative AI](https://martinfowler.com/articles/exploring-gen-ai.html) — Birgitta Böckeler, on Martin Fowler's site. An ongoing, practitioner's account of what generative AI actually does to software development work — grounded in engineering reality rather than hype, and honest about where generated code helps and where it creates new risk.
- [Not All AI-Assisted Programming Is Vibe Coding](https://simonwillison.net/2025/Mar/19/vibe-coding/) — Simon Willison. The essential distinction between building throwaway artifacts without reading the code and shipping software you're accountable for — and why the second still requires understanding every line.
- [Technical Debt](https://martinfowler.com/bliki/TechnicalDebt.html) — Martin Fowler. The classic framing of how "cruft" accrues interest and slows all future work. Generated code shipped without review is a fast way to take on exactly this debt without noticing.

---

## What's Next

The prototype-to-production gap is a problem of engineering discipline. But there's a deeper limit that no amount of discipline or tooling removes: cheap production doesn't make the decisions for you. Knowing what to build, judging whether the output is any good, and having the taste to tell a good solution from a plausible one remain the real bottleneck. That's the final module: [Judgment Still Required](03-judgment-still-required.md).
