# Contributing

This project is early, but contributions are welcome if they improve clarity, accuracy, or usefulness for readers developing product engineering skills.

## Good Contributions

- Fix broken links, typos, formatting issues, or unclear phrasing
- Suggest missing resources with a short annotation explaining why they matter
- Add concrete examples, templates, or practice prompts that fit the existing style
- Improve navigation between tracks and shared topics
- Check [ROADMAP.md](ROADMAP.md) before proposing a new track or topic — it may already be planned
- Open an issue for larger content proposals before writing a full module

## Content Principles

- Keep the focus on practical product engineering behavior, not generic career advice.
- Prefer specific, observable practices over abstract encouragement.
- Keep track content role-specific; use `topics/` for shared frameworks.
- Preserve the existing module shape: context, concepts, practice, common mistakes, and next step. Case studies follow the source-fidelity method in [case-studies/README.md](case-studies/README.md); capstones follow the shared capstone structure (milestones, story bank mapping, done looks like).
- A new topic goes under one stage in the [topic map](topics/README.md), the Topics list in the root `README.md`, and the sidebar (`.vitepress/config.mjs`), with a "read this when" line that names the situation it's for. It also needs an "In the Tracks" table saying which phase of each track it fits, and a place in each track README's "Every topic, by phase" table.
- A lesson whose "In Practice" section has a fill-in template gets a row in the [templates index](templates/README.md), under the stage where the template is used. That is usually the stage of its topic.
- `npm test` checks that every topic and template appears in these places, and fails with a message naming the file when one is missing. It doesn't check that the stage, the phase, or the description is right, so read those yourself.
- Avoid adding resources without an annotation and a clear reason they belong.
- Simulated cases, like the one in [Product Engineer Foundations](foundations/case/), label every page of evidence as simulated, state the unit behind every figure, and stay out of `case-studies/` so that folder keeps its sourcing rule. If a case reveals results, put them on a separate page that is linked only after the learner records a prediction.

## Before Opening a PR

- Read the relevant track or topic first so your change fits the local voice.
- Check local links if you add or change Markdown links. CI runs the lychee link checker (`.github/workflows/link-check.yml`) on every pull request and every push to `main`, but it excludes several domains that block automated checks (see lychee.toml), so verify those manually.
- Run `npm test` and `npm run docs:build` if you add a topic or lesson, or touch `bin/`, `.vitepress/`, or the output templates in the Foundations units. CI runs both on every pull request (`.github/workflows/ci.yml`).
- Keep changes focused; separate unrelated edits into separate PRs.

## License

By contributing, you agree that your contribution will be licensed under the same license as the project.
