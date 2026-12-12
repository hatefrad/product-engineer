# Sales Requests and the One-Customer Feature

> "We'll close the deal if we build this" is real market information and a poor specification. The work is separating the two.

At some point a message arrives from sales: a named account, a feature they need, a contract value, and a date. It reads like a requirement. It is closer to a relayed impression of a conversation you weren't in, compressed into the form most likely to get engineering's attention.

This module covers what to do with it. That means getting from the stated request to the underlying problem, finding out who else has that problem, counting the full cost of building for one account, choosing among the real options, and giving sales an answer they can take back to the customer. Declining requests in general is covered in the Founding Engineer track's [When to Say No](../../tracks/founding-engineer/03-when-to-say-no.md); this module is about the specific case where the request has a deal attached.

---

## Why This Matters

Revenue is a legitimate product input. A prospect willing to sign if the product did one more thing is telling you something that no interview or survey can: what stands between your product and a purchase. Engineers who dismiss that as "sales-driven" throw away evidence.

The trouble is the form the evidence arrives in. A deal request has a dollar figure and a deadline. Planned roadmap work rarely has either, so in any direct comparison the deal wins unless someone does the analysis. Rich Mironov describes where repeated wins lead: a company whose engineering time goes mostly to individual customers while the core product is starved (see Resources). Each yes was reasonable. The sum was not.

The opposite failure is as common. An engineering team that answers every request with "no, that's not on the roadmap" teaches sales to stop asking and start promising. Features then get committed in contracts before engineering hears about them.

What earns trust on both sides is doing the assessment quickly and showing the work: here is the problem behind the request, here is who else has it, here are the options, here is what we recommend and what you can tell the customer today.

---

## Core Concepts

### 1. What a Deal-Driven Request Contains

A request from sales bundles three separate things:

- **A problem** the prospect has. This is the part worth the most and the part most often missing from the message.
- **A proposed solution.** It may have come from the prospect, from a competitor's feature list, from a procurement checklist, or from the rep translating a vague concern into something concrete enough to ask for.
- **A commercial context.** Deal size, stage, close date, and what else stands in the way.

Your first job is to unbundle them. Ask the rep, in this order:

1. What is the customer trying to do, and what do they do today?
2. Who at the customer raised this: the buyer, the people who will use the product, security, procurement?
3. What happens to the deal without it? Is this the reason they won't sign, or one line on a list of thirty?
4. What else is unresolved in the deal?

Then ask to hear it firsthand. Twenty minutes with the person at the prospect who has the problem will tell you more than any relayed description, and most reps will welcome an engineer on the call if you agree beforehand what you will and won't commit to. [How to Run Your First User Interview](../user-research/01-user-interviews.md) covers how to ask about the problem without leading toward a solution.

Pay attention to question 3. Requests that come from a checklist often have a much cheaper answer than requests that come from a user who can't do their job.

### 2. Sizing: Who Else Has This Problem

One prospect asking is a data point. Whether to build depends on how many others share the problem, and you can usually find out in a day.

- **Open deals.** Ask the sales lead how many deals in the last two quarters raised the same concern. Ask for names, not a feeling.
- **Lost deals.** Check what was recorded as the reason. Treat it with care: a loss reason in a CRM is the rep's best guess, written after the fact.
- **Existing customers.** Check support tags (see [Support as a Product Signal](01-support-as-a-product-signal.md)) and ask customer success whether accounts have raised it.
- **Usage data.** If customers with the problem use a workaround, such as a large export every Monday or an API call pattern, you can count the accounts doing it.

You'll land on one of three verdicts: only this account; a recognizable segment, such as regulated industries or accounts above a certain size; or most customers. Each points to a different option in Core Concept 4.

Be skeptical of memory here, including your own. The most recent large deal looms larger than ten small ones, and a request that three reps mention in one week may trace back to one prospect.

### 3. The Real Cost of a One-Customer Feature

The estimate you give for building the feature is the smallest part of what it costs. A feature built for one account also carries:

- **Maintenance for as long as it exists.** Every later change in that area has to keep it working. Every test run exercises it.
- **Support and documentation** for behavior that agents see once a quarter and have to relearn each time.
- **A wider configuration matrix.** A flag that changes behavior for one account is another path that can break and another question during every incident.
- **What slips.** The time comes from somewhere. Name the planned work that moves, and who was waiting on it.
- **Precedent.** The next rep with a large deal will reasonably expect the same treatment.
- **A dated commitment.** If the feature is written into the contract, the deadline is now a legal one, set before anyone scoped the work.

There is one more cost that appears later. If the account churns, the feature stays, and nobody remembers why it exists or whether it can be removed.

None of this means the answer is always no. It means the comparison isn't "two weeks of work against a contract." It is "two weeks, plus the ongoing cost, plus what slips, against a contract and whatever the feature is worth to other customers."

### 4. Four Options, and a Fifth

Between "build exactly what was asked" and "no" there is more room than either side usually assumes.

| Option | What it means | When it fits |
|--------|---------------|--------------|
| **Generalize** | Solve the underlying problem for everyone who has it. The result often differs from the request, and may be smaller. | The problem belongs to a segment or to most customers. |
| **Configure** | Meet the need with what exists: an API, a webhook, an export, a setting, an integration, or work done outside the core product. | The need is real but specific to how this account operates. |
| **Defer** | Agree the problem is real and say when you'd revisit it and what evidence would move it up. | The problem is real, the timing is wrong, and nothing breaks for the customer meanwhile. |
| **Decline** | Say plainly that the product isn't going in this direction. | The request serves a use the product isn't for. |

Generalizing is the option engineers are best placed to find, because it depends on seeing what the request has in common with others. A prospect asking for a custom approval step and an existing customer asking for a second sign-off on refunds may both need the same configurable rule.

Configuring keeps one-account logic out of the core codebase. If custom work has to happen, it is cheaper as a script against your public API than as a branch in the product, because it can be owned, priced, and deleted separately. Whether that kind of capability belongs in a higher tier is a packaging question; see [Packaging and Tiers](../pricing-and-monetization/02-packaging-and-tiers.md).

The fifth option is to build for one customer on purpose. Paul Graham advises some early B2B founders to pick a single user and act as their consultant, on the theory that fitting one user exactly usually produces something others want too (see Resources). That can be right at the start of a product or for an account that defines a segment you intend to enter. What separates it from the slope Mironov describes is that it is decided explicitly, with the costs from Core Concept 3 written down.

### 5. Saying No So Sales Can Use It

A rep in the middle of a deal has a call with the customer next week. Whatever you tell them has to work on that call. "Not on the roadmap" doesn't, because the customer's next question is "why not, and what should we do instead?"

A usable answer has five parts:

1. **The problem, restated.** This shows the customer they were heard and corrects any drift from the original request.
2. **The decision.** Stated without hedging.
3. **The reason, in the customer's terms.** "It would slow every other customer's imports" works. "It doesn't fit our architecture" doesn't.
4. **What they can do today.** A workaround, an existing feature, an integration.
5. **What would change the answer.** More accounts with the same need, a different scope, a later date.

Three rules sit around the answer itself. Be fast: a clear no in two days helps the rep more than a maybe in three weeks. Don't say "we're looking into it" unless someone is, because that phrase becomes "it's coming" by the time it reaches the customer. And never let the rep learn the outcome from the customer. If you spoke to the prospect directly, brief the rep before the end of the day.

For holding a position with people who don't report to you, see [Influence Without Authority](../leadership/01-influence-without-authority.md).

---

## In Practice

### The Deal Request Assessment

Fill this in within a few days of the request. It fits on one page, and the last three fields are what the rep reads first.

```
## Deal Request Assessment: [Request] — [Account]

**Asked by:** [rep / sales engineer], on behalf of [role at the prospect]
**Deal context:** [size, stage, close date, other open objections]
**Blocker or checklist item?** [what happens to the deal without it,
  and how we know]

**The request as stated:**
**The underlying problem:** [what they're trying to do; what they do today]
**How we learned this:** [relayed by rep / call with buyer / call with user]

**Who else has it:**
- Open deals raising it:
- Lost deals citing it:
- Existing customers (tickets, success notes, workaround usage):
- Verdict: [one account / a segment (which) / most customers]

**Options:**
| Option     | What we'd do | Effort | Ongoing cost | What the customer gets, and when |
|------------|--------------|--------|--------------|----------------------------------|
| Generalize |              |        |              |                                  |
| Configure  |              |        |              |                                  |
| Defer      |              |        |              |                                  |
| Decline    |              |        |              |                                  |

**Recommendation:**
**What slips if we build it:**
**What sales can tell the customer:** [two or three sentences, in the
  customer's terms]
**What would change this answer:**
```

### Writing the Reply

The same decision can be delivered in a way that ends the conversation or in a way that keeps the deal moving. Both versions below are *illustrative*.

**Weak.** "We can't do per-department invoice templates. It's not on the roadmap and would take at least a quarter. Sorry."

The rep has nothing to say next. The customer hears that the vendor doesn't understand their problem.

**Strong.** "Their finance team needs each department's invoices to carry its own cost-center code and footer, because their auditors check them. We won't build separate templates per department: it would add a template to maintain for every department at every customer. Two things work today. Cost-center codes can go in a custom field that prints on the invoice, and footers can be set per billing entity, so if they create one entity per department they get both. I can show their admin how on a call this week. If two more accounts need templates that differ by more than these fields, we'll look at it again."

It makes the same decision, names the problem, gives a reason the customer can accept and a path that works now, and says what would reopen the question.

### Fixing the Intake

If requests arrive as direct messages to whichever engineer the rep knows, every one is an interruption and no two get the same treatment. Agree a single route with the sales lead: one form or channel, with the first four fields of the assessment required, and a fixed day each week when new requests are triaged. Keep the decisions in one visible list. After a quarter, that list shows how many requests ended in each option and which problems keep coming back. A problem that keeps coming back is a case for generalizing.

---

## Common Mistakes

**Building the request as stated.** The request is someone's guess at a solution. Building it without finding the problem often produces a feature the customer doesn't use, because it solved what they asked for and not what they needed.

**Letting deal size stand in for sizing the problem.** A large contract says one account cares a lot. It says nothing about how many others do. Do the count in Core Concept 2 regardless of the number on the deal.

**Saying "it's on the roadmap."** Sales hears a commitment and the customer hears a date. If you mean "we agree it's a real problem and have no plan," say that.

**Hiding one-account logic in the core product.** An account-specific branch inside shared code is invisible until it breaks. If custom behavior is unavoidable, keep it behind a documented setting or outside the product, where someone can find and remove it.

**Treating sales as the adversary.** Reps bring requests because customers raised them. An engineer who makes every request a fight gets fewer requests and more surprises in signed contracts.

---

## Practice

1. Take the most recent deal-driven request your team received and fill in the assessment, including the "who else has it" section with real counts. Does your recommendation match what the team actually did? If not, which field would have changed the outcome?

2. List the account-specific flags, branches, or features in your product area. For each, find out whether the account is still a customer and whether anyone else uses it. Which could be removed, and which should have been generalized?

3. Find a request your team declined in the last six months and read the reply that went to sales. Rewrite it with the five parts from Core Concept 5. What would the customer have been able to do with your version that they couldn't do with the original?

---

## Resources

- [The Slippery Slope of Sales-Led Development](https://www.mironov.com/sales-led/) — Rich Mironov. How a few "sales one-offs" on a roadmap turn into a development model where most work is for individual customers, and what that does to the core product. The clearest description of the failure this module is trying to prevent.
- [Product Strategy Means Saying No](https://www.intercom.com/blog/product-strategy-means-saying-no/) — Des Traynor, Intercom. A list of the arguments used to get features into a product, including "but this customer is about to quit" and "but our competitors already have it," and why each one is weaker than it sounds.
- [Set Boundaries](https://basecamp.com/shapeup/1.2-chapter-03) — Ryan Singer, Shape Up. The section on responding to raw ideas makes the case for a default answer of "Interesting. Maybe some day" and for narrowing a request down to its problem before discussing solutions.
- [Do Things That Don't Scale](https://paulgraham.com/ds.html) — Paul Graham. The "Consult" section argues the other side: early on, building for a single user as if you were their consultant can be the right move. Read it to recognize when the fifth option applies.

---

## What's Next

A deal request ends when the contract is signed or lost. For the customer, that is where the product starts. The next module covers what happens afterward: implementation, account health, renewals, and escalations, and what engineers can contribute to each: [Customer Success and the Post-Sale Product](03-customer-success-and-the-post-sale-product.md).
