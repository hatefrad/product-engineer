# Product Engineering

<p style="display: flex; gap: 10px;">
  <a href="https://github.com/hatefrad/product-engineer/actions/workflows/link-check.yml"><img src="https://github.com/hatefrad/product-engineer/actions/workflows/link-check.yml/badge.svg" alt="Link Check"></a>
  <a href="https://github.com/hatefrad/product-engineer/actions/workflows/deploy.yml"><img src="https://github.com/hatefrad/product-engineer/actions/workflows/deploy.yml/badge.svg" alt="Deploy"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg" alt="License: CC BY 4.0"></a>
</p>

A collection of learning paths for self-directed engineers, technical PMs, and engineering managers who want to develop product engineering skills — owning outcomes, not just outputs, and shaping what gets built, not just how.

Each track is a transition journey. Pick the one that matches where you're coming from.

---

## Not Sure Which Track?

```
Are you an IC or a manager?
├── Manager → Engineering Manager track
└── IC → Are you at an early-stage startup without a dedicated PM?
    ├── Yes → Founding Engineer track
    └── No → Is your background primarily engineering, product, or design?
        ├── Engineering → Staff Engineer track
        ├── Product management → Technical PM track
        └── Design → Designer track
```

If you're between two tracks, read both READMEs and pick the one whose "Where you are" column matches most closely.

---

## Tracks

| Track | You are... | The transition |
|-------|-----------|----------------|
| [Staff Engineer](tracks/staff-engineer/) | A staff eng with strong technical depth | Technical depth → product ownership |
| [Founding Engineer](tracks/founding-engineer/) | An early-stage startup engineer | Reactive execution → deliberate product co-ownership |
| [Technical PM](tracks/technical-pm/) | A PM with an engineering background | Product frameworks → technical agency |
| [Designer](tracks/designer/) | A designer with strong craft | Design handoff → shipped product ownership |
| [Engineering Manager](tracks/engineering-manager/) | An EM accountable for delivery | Delivery accountability → outcome accountability |

---

## Topics

Cross-track deep dives. Read these alongside a track or on their own.

- [Product Sense](topics/product-sense/) — the 7-step framework, template, and worked examples
- [User Research](topics/user-research/) — how to run user interviews and turn observations into product decisions
- [Product Strategy](topics/product-strategy/) — understanding strategy, shaping it as an IC, and thinking in bets
- [Pricing & Monetization](topics/pricing-and-monetization/) — value metrics, packaging into tiers, and engineering the entitlement and billing layer
- [System Design](topics/system-design/) — connecting architecture, technical debt, and build-vs-buy decisions to product outcomes
- [Execution](topics/execution/) — scoping, iterative shipping, and making decisions under pressure
- [Metrics](topics/metrics/) — defining success, instrumentation, and acting on data
- [Experimentation](topics/experimentation/) — when to test, designing valid experiments, and deciding under inconclusive results
- [Leadership](topics/leadership/) — influence, organizational navigation, and growing your scope without formal authority
- [Writing for Product](topics/writing-for-product/) — one-pagers and briefs, PRFAQs and decision docs, and writing to be read
- [Prototyping with AI](topics/prototyping-with-ai/) — prototyping before the spec, the prototype-to-production gap, and the judgment cheap building doesn't replace
- [Interview Prep](topics/interview-prep/) — running the product sense round as an engineer, and turning your story bank into interview narratives

---

## Case Studies

Real, public product decisions analyzed through the [7-step product sense framework](topics/product-sense/) — the framework applied to bets that already played out.

- [Figma's Multiplayer Bet](case-studies/figma-multiplayer.md) — building real-time collaboration into the foundation of a design tool, against users who said they didn't want it
- [Stripe's No-Breaking-Changes Bet](case-studies/stripe-api-versioning.md) — treating the API as infrastructure with rolling, per-account-pinned versions so existing integrations never break
- [Slack's Off-to-the-Side Threads Bet](case-studies/slack-threads.md) — adding threaded conversations without breaking the channel-first model, by moving replies into a sidebar rather than nesting them inline

See [case-studies/README.md](case-studies/README.md) for how these are built, read, and sourced.

---

## Resources

Curated lists with annotations — books, talks, and papers worth your time.

- [Books](resources/books.md)
- [Talks](resources/talks.md)
- [Papers](resources/papers.md)

---

## Templates

Ready-to-copy templates pulled from the tracks and topics — for when you want the fill-in document without reading the module first.

- [Success Brief](templates/success-brief.md)
- [Decision Log](templates/decision-log.md)
- [Story Bank](templates/story-bank.md)
- [Product Sense](templates/product-sense.md)
- [One-Pager](templates/one-pager.md)

See [templates/README.md](templates/README.md) for what each one is for and where it comes from.

---

## How to Use This

Each track has a syllabus (`README.md`) that explains who it's for, what the transition looks like, and the phases of the journey. Every track includes:

- **Transition timeline** — phase-by-phase roadmap with observable milestones and danger signs
- **Track modules** — role-specific lessons that turn the transition into concrete behaviors
- **Story bank** — a template and worked examples for telling your transition story in interviews and promotion packets
- **Product sense** — the role-specific lens for developing and applying product judgment

Recommended path: start with the track `README.md`, use the transition timeline and self-assessments to locate your phase, work through the track modules in order, then use the story bank to capture evidence of the transition. Each track also has a capstone — one end-to-end project that applies all three modules and produces artifacts that fill the story bank.

The `topics/` layer is shared across tracks — deep dives that multiple tracks link into rather than duplicate.

If you're reading by topic rather than by track, a good sequence is:

1. [User Research](topics/user-research/)
2. [Product Sense](topics/product-sense/)
3. [Metrics](topics/metrics/)
4. [Experimentation](topics/experimentation/)
5. [Execution](topics/execution/)
6. [Product Strategy](topics/product-strategy/)
7. [Pricing & Monetization](topics/pricing-and-monetization/)
8. [System Design](topics/system-design/)
9. [Leadership](topics/leadership/)
10. [Writing for Product](topics/writing-for-product/)

Working through a track with other people? See [study-groups.md](study-groups.md) — how to run any track as a 6–8 week reading group, with a weekly schedule and per-track reading orders.

---

## Contributing

Contributions are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md) for the kinds of changes that fit this project. See [ROADMAP.md](ROADMAP.md) for what's planned. Questions and study-group threads belong in [Discussions](https://github.com/hatefrad/product-engineer/discussions).

## License

This project is available under the [CC BY 4.0 License](LICENSE).
