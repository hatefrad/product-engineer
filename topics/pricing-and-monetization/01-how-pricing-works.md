# How Pricing Works

> Price is not the number at the end of the process. It is a product decision that should shape what you build — which is why the best time to think about it is before the product exists, not after.

Most companies set price the way they'd set a thermostat: pick a number that feels comfortable, adjust it if someone complains. The number usually comes from one of two places — what it costs to build plus a margin, or whatever the nearest competitor charges. Both of those anchor on the wrong thing. Neither one starts from the only question that determines whether a price works: how much is this worth to the person paying for it?

This module is about how pricing actually works when it's done deliberately — the value metric you charge for, the willingness to pay that sets the ceiling, and the reasons price is a product decision that belongs in the room with everything else you decide about the product. You don't need to become the person who sets the price. You need to understand it well enough to recognize when the price is fighting the product, and to say so before the model is locked in.

---

## Why This Matters

Pricing is the single highest-leverage number in the business, and it's the one most companies spend the least time on. A team will run a six-week experiment to lift signup conversion two percent, then set the price that determines the value of every one of those signups in a forty-five-minute meeting with no data in the room.

For engineers, this matters for a reason that's easy to miss until you're living it: the pricing model dictates the architecture. If you charge per seat, you need to know who a seat is and enforce a count. If you charge per unit of usage, you need to meter that usage accurately enough to put it on an invoice — which is a much higher bar than tracking it for analytics. If you charge by tier, you need an entitlement system that knows which tier a customer is on and gates behavior accordingly. The pricing decision made in that forty-five-minute meeting becomes months of your work and years of your maintenance.

That's the trap and the opportunity. The trap: you inherit a model you had no say in, and discover its edge cases in production. The opportunity: because pricing lands on systems you own, you have standing to be in the conversation. An engineer who can say "charging per API call means we have to meter every call to billing-grade accuracy, and here's what that costs us to build" is contributing product judgment, not just implementation estimates. That's the transition this whole path is about.

---

## Core Concepts

### 1. The Value Metric

The value metric is the unit you charge for. It's the answer to "one unit of what?" — one seat, one thousand API calls, one gigabyte stored, one contact in the CRM, one invoice sent.

The value metric is the most important pricing decision you make, because it determines whether the customer's bill grows in step with the value they get. A good value metric has three properties:

- **It tracks value.** As the customer gets more out of the product, the metric goes up, so the bill goes up. The customer feels the price scaling with their success, not against it.
- **It's easy to understand.** The customer can predict their bill. A metric that requires a calculator or a surprise at month's end erodes trust.
- **It's hard to game and easy to meter.** You can count it reliably, and the customer can't get the value while dodging the count.

The classic example: Slack charges per active user, and only bills for users who actually use it. The metric tracks value (more people collaborating = more valuable) and it's fair (you don't pay for the account you provisioned and forgot). Contrast a tool that charges per seat provisioned regardless of use — the bill and the value diverge, and the customer starts auditing seats instead of using the product.

Picking the value metric is where product and engineering meet. Product wants the metric that best tracks value. Engineering has to be able to count it accurately enough to bill on. Those two goals are sometimes in tension, and resolving that tension is a conversation, not a handoff.

### 2. Willingness to Pay

Willingness to pay (WTP) is the maximum a given customer would pay before walking away. It's not one number — it's a distribution across your customers, and different segments sit at very different points on it. An enterprise buyer and a solo user do not have the same WTP for the same feature, which is the entire reason tiers and plans exist (covered in module 02).

You cannot deduce WTP from your costs or your competitors. You learn it from customers, before you set the price. The methods range from informal to rigorous:

- **Direct interviews.** Ask customers what they'd expect to pay, what they pay for adjacent tools, and — more revealing — what they'd cut to afford yours.
- **The Van Westendorp price-sensitivity questions.** Four questions ("at what price is this too expensive? too cheap to be credible? getting expensive? a bargain?") that map a range rather than a point.
- **Willingness-to-pay surveys against features.** Which features would you pay more for? This tells you not just the price but what to charge for — the raw material for packaging.

The point isn't the specific instrument. The point is that WTP is discoverable data, and the teams that treat it as data set better prices than the teams that guess.

### 3. Three Ways to Set a Price (Two of Them Wrong)

**Cost-plus pricing** takes what the product costs to build and deliver, adds a margin, and calls that the price. It feels safe and rational. It's almost always wrong, because your costs have nothing to do with the value the customer receives. Software especially: marginal cost is near zero, so cost-plus systematically underprices anything valuable and overprices anything cheap to run.

**Competitor-based pricing** takes the nearest competitor's price as the anchor. This is better than nothing — the market has information in it — but it outsources your pricing to a company whose costs, segment, and strategy you don't know. If they priced badly, you inherit their mistake. If your product is genuinely different, matching their price throws away the difference.

**Value-based pricing** starts from what the product is worth to the customer and works backward. If your product saves a team forty hours a month, the value is measurable, and the price should be a fraction of that value — enough that the customer keeps most of the surplus and still says yes easily. This is the only one of the three that starts from the right anchor. It's also the hardest, because it requires actually knowing your customer's world.

### 4. Price Is a Product Decision

Here's the shift that matters most. Price is not something you attach to a finished product. Price is part of the product, and deciding it early changes what you build.

Ramanujam and Tacke put it as designing the product *around* the price: figure out what customers will pay for, and how much, and let that shape the feature set — rather than building everything and hoping the price sticks. When price is a first-class product decision, you learn earlier that a feature nobody will pay for probably shouldn't be built, and that a feature people will pay a premium for should be resourced accordingly.

Price also signals positioning. A number is a message. Charge €9/month and you've told the market you're a utility for individuals. Charge €50,000/year and you've told them you're enterprise infrastructure with a sales team behind it. The same software at those two prices is two different products, with two different support expectations, two different buyers, and two different architectures behind the buying flow. You cannot set the price without also deciding what the product *is*.

---

## In Practice

**Instrument the value metric before you need to bill on it.** The gap between "we track this event for analytics" and "we bill customers on this number and will defend it in a dispute" is large. Analytics tolerates dropped events and approximate counts; billing does not. If there's any chance a metric becomes a value metric, instrument it to billing-grade accuracy early — idempotent, auditable, reconcilable. Retrofitting that accuracy after the price is announced is far more painful. (This is where this topic meets [Metrics](../metrics/) — the instrumentation discipline is the same, the tolerance for error is not.)

**Bring the cost of a value metric into the pricing conversation.** When product proposes charging per API call, the right engineering contribution isn't "sure, we can build that." It's "we can build that; here's what billing-grade metering of every call costs us to build and run, and here's a metric that tracks value nearly as well for a tenth of the complexity." That trade-off is yours to surface. Nobody else in the room can.

**Treat the first price as a hypothesis, not a commitment.** You will not get the price right the first time, and the goal isn't to. The goal is to set a defensible starting price, instrument what happens, and build the ability to change it. A price you can't revisit is a bug in the business. Module 03 is about making price changeable safely; the mindset starts here — the first number is version one.

**Look for the WTP research that already exists.** You may not run a pricing study, but sales calls, churn interviews, and support tickets are full of WTP signal. "We'd have paid double if it did X." "We churned because it wasn't worth it at that price." Someone in your company is hearing this. Go find them.

### The Value Metric Check

Fill this in when a value metric is proposed, before anyone commits to a price built on it.

```
## Value Metric Check: [product or plan] — [date]

**Proposed value metric:** one unit of [what]
**Why this unit:** [how the customer's value grows with it]

| Test | Answer | Evidence |
|------|--------|----------|
| Does it track value? When the customer gets more, does it go up? | | |
| Can the customer predict their bill? | | |
| Can we count it to billing-grade accuracy today? | | |
| Can a customer get the value while avoiding the count? | | |

**What it costs to meter:** [build, run, what must be idempotent, auditable, and reconcilable]
**A simpler metric that tracks value nearly as well:** [metric, and what is lost]

**Willingness to pay, from what we already have:**
| Source (sales call, churn interview, ticket) | What was said | Segment |
|----------------------------------------------|---------------|---------|
|                                              |               |         |

**How the price is being set:** [cost-plus / competitor-based / value-based, and the anchor used]
**The first price is a hypothesis.** What we'll watch: [ ]. When we revisit it: [date]
```


---

## Common Mistakes

**Defaulting to cost-plus because it feels rigorous.** A margin on top of a cost is a real number derived from irrelevant inputs. It looks like analysis and isn't.

**Charging for the wrong metric.** The most common version: charging for something the customer wants *less* of. Charge per project and customers consolidate projects to save money — fighting the product. The value metric should reward the behavior you want more of.

**Setting a price nobody can change later.** Hard-coding a single price into the product, the contracts, and the billing logic so deeply that raising it means a quarter of engineering work. The price will need to move. Build for that from day one.

**Confusing price with cost internally.** "It only costs us €2 to serve, so we can't charge €200" throws away the entire premise of value pricing. What it costs you to deliver is your business. What it's worth to them is theirs. The gap is your margin, and it's supposed to be large.

**Skipping WTP research because the price "feels about right."** Feelings are anchored on your own costs and your own salary, neither of which your customer knows or cares about. WTP is discoverable. Discover it.

**Treating price as marketing's problem or finance's problem.** It's a product decision. If it's owned by a function that doesn't touch the product or the systems, it will drift away from both.

---

## Practice

1. For your product, name the current value metric in one sentence — "we charge per ___." Then test it against the three properties: does it track value, is it easy to understand, is it easy to meter accurately? If it fails any of the three, write down what a better metric would be and what it would cost you to bill on.

2. Find one place where the current pricing fights the product — a value metric that punishes the behavior you want, or a price that misrepresents the positioning. Write the one-paragraph case for changing it, framed in product terms, not technical ones.

3. Interview three people who talk to customers about money — a salesperson, a customer-success rep, a founder. Ask each: "what have customers told you they'd pay more for, and what made them balk at the price?" Write down the WTP signal you collect. Notice how much already exists that nobody wrote down.

---

## Resources

- [Monetizing Innovation](https://www.wiley.com/en-us/Monetizing+Innovation%3A+How+Smart+Companies+Design+the+Product+Around+the+Price-p-9781119240860) — Madhavan Ramanujam & Georg Tacke. The definitive argument for designing the product around the price. If you read one book on pricing, this is it; the WTP-first method is directly usable.
- [The Dangerous Seduction of the LTV Formula](https://abovethecrowd.com/2012/09/04/the-dangerous-seduction-of-the-lifetime-value-ltv-formula/) — Bill Gurley. Why the unit economics that pricing feeds into mislead so easily. Essential for understanding what your price actually has to support.
- [Pricing Strategy Guide](https://www.paddle.com/resources/pricing-strategy) — Paddle. A practical, engineer-readable overview of value-based pricing, WTP, and how the pieces fit together.
- [Lenny's Newsletter](https://www.lennysnewsletter.com/) — Search the archive for "pricing." Some of the most concrete, example-driven writing on how real companies set and change prices.

---

## What's Next

You know how a price gets set: pick the value metric, learn what customers will pay, anchor on value rather than cost or competitors, and treat the number as a product decision. The next question is how to serve customers who sit at very different points on the willingness-to-pay curve without building a different product for each one. That's packaging — tiers, plans, and feature gating — covered in the next module: [Packaging and Tiers](02-packaging-and-tiers.md).
