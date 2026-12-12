# How to Instrument Your Product

> Instrumentation is the engineering work that makes outcome ownership possible. Without it, you're measuring what's easy to capture, not what matters.

You've defined the right metrics. Now you need to actually capture them. Instrumentation — the practice of deliberately tracking user behavior in your product — is where the gap between "we care about outcomes" and "we can actually measure outcomes" either closes or doesn't.

Most products are under-instrumented in the places that matter and over-instrumented everywhere else. Events get added reactively — whenever someone asks a question that the current data can't answer — without a coherent system underneath. The result is a tracking layer that's inconsistent, hard to query, and full of events nobody remembers adding.

This module covers how to instrument deliberately: designing your tracking schema before you ship, naming events consistently, capturing the context that makes data useful, and building the habit of instrumenting alongside feature development rather than after the fact.

---

## Why This Matters

Instrumentation is an engineering discipline that most engineers treat as an afterthought. The consequence: product decisions get made on bad data, and nobody realizes until months later when someone tries to answer a question the data can't support.

For product engineers, instrumentation is a first-class concern for two reasons:

**You can't own outcomes you can't measure.** The staff engineer who says "I'm accountable for this metric" needs reliable data to back that up. The EM who defines success before building needs the tracking in place to check whether success happened. The founding engineer who wants to know if their bet was right needs the instrumentation to find out.

**You're closest to the code.** Engineers instrumenting their own features know what's actually happening in the product — what state the user is in, what path they took, what the system did. That context is almost impossible to reconstruct after the fact from the outside. Instrumenting as you build means capturing that context while it's still obvious.

---

## Core Concepts

### 1. Events vs. State

There are two fundamental things you can track: **events** (things that happened) and **state** (conditions that exist at a point in time).

**Events** are actions: a user clicked a button, completed a flow, sent a message, encountered an error. Events are timestamped and tied to a specific moment.

**State** is a property: a user is on a paid plan, has connected two integrations, has logged in 5 times in the past 30 days. State is derived from events or stored in your database.

Most product tracking is event-based. You fire an event when something happens, with properties that describe the context. Later, you query those events to understand behavior patterns.

The key insight: **events are most useful when they capture the context around the action, not just the action itself.**

A bare event — `user_clicked_export` — tells you someone clicked export. An enriched event — `user_clicked_export` with properties `{ plan: "enterprise", file_format: "csv", record_count: 4200, source_page: "dashboard" }` — tells you who clicked it, what they chose, what they were working with, and where they were. The second version can answer ten times as many questions.

### 2. The Event Taxonomy

A consistent event naming convention is the difference between a tracking system you can actually use and one that requires archaeology to interpret.

The most common and durable convention: **`object_action`** in snake_case.

```
user_signed_up
user_logged_in
report_created
report_shared
report_exported
integration_connected
integration_disconnected
onboarding_step_completed
onboarding_completed
subscription_upgraded
subscription_cancelled
```

**Rules that prevent chaos:**

- **Past tense for completed actions.** `report_created` not `create_report`. Events describe things that happened.
- **Consistent object names.** If it's `report_created` in one place, it's not `new_report` or `document_created` elsewhere. Pick the canonical name and use it everywhere.
- **One event per semantic action.** Don't fire three different events for the same user action depending on where in the app it happens. Fire one event with a `source` property.
- **No implementation details.** `export_button_clicked` describes your UI. `report_exported` describes the user's action. The second version survives a UI redesign; the first one doesn't.

### 3. Properties — What Context to Capture

Every event should carry the properties that answer the questions you're likely to ask. The right properties vary by product, but a strong baseline for most events:

**User context:**
- `user_id` — who did this
- `plan` — what tier they're on
- `account_age_days` — how long they've been a user
- `company_id` (for B2B) — which account they belong to

**Session context:**
- `session_id` — which session this happened in
- `source` — what page or flow they were in
- `referrer` — what brought them to this page (for acquisition-adjacent events)

**Action context:**
- Properties specific to what happened: `file_format` for an export event, `template_used` for a creation event, `error_code` for a failure event, `duration_ms` for a completion event

**The rule for what to include:** ask "what questions might I want to answer about this event in 6 months?" Capture those properties. It's much cheaper to add properties at tracking time than to backfill them later — or to realize you can't answer a question because the context was never captured.

### 4. Funnel Instrumentation

Many of the most important product metrics are funnel metrics: what percentage of users who start a flow complete it, and where do they drop off?

To instrument a funnel, you need events at every step — not just the start and end. Knowing that 60% of users who start onboarding complete it is useful. Knowing they drop off at step 3 (connecting their first integration) at a 40% rate is actionable.

**Funnel instrumentation checklist:**
- Event for entering the funnel (first step reached)
- Event for each meaningful step in the flow
- Event for completing the funnel (last step completed)
- Events for any exit points (user abandoned, error occurred, user skipped)
- A shared session or flow identifier that lets you join the steps together

The shared identifier is the part most teams miss. Without it, you can see how many users fired each event but not which users moved through the funnel and which dropped off. A `funnel_session_id` property on every step event solves this.

### 5. Instrumentation Debt

Instrumentation debt accumulates when tracking is added reactively, inconsistently, and without a plan. Signs you have it:

- Multiple events that mean the same thing (`button_clicked`, `cta_tapped`, `action_triggered`)
- Events missing key properties because they were added before you knew you'd need them
- Events that don't fire reliably because they're in error-prone code paths
- Nobody knows which events are actively used and which are orphaned

Like code debt, instrumentation debt doesn't fix itself. It compounds as more events get added on top of an inconsistent foundation.

The best prevention: treat your event schema as a shared resource with the same standards you'd apply to an API. Review new events before they ship. Keep a schema doc. Deprecate events you no longer use.

---

## In Practice

### Instrumenting a Feature — The Checklist

Before shipping any feature that involves user behavior you want to understand:

**1. Define the events.**
What user actions in this feature do you need to track? Write them out using the `object_action` naming convention before writing any tracking code.

**2. Define the properties.**
For each event, what context do you need to capture? Use the baseline properties (user context, session context, action context) and add feature-specific ones.

**3. Write the tracking spec.**
A one-page document (or a section in the feature spec) that lists every event, its trigger, and its properties. This is the contract between the engineer who builds the feature and anyone who will analyze the data.

**4. Implement tracking alongside the feature, not after.**
Tracking added after the fact often misses context that's only obvious during implementation. When you're writing the code that handles the user action, you have everything you need. A week later, you have to reconstruct it.

**5. Verify before shipping.**
Test your tracking in a development environment. Confirm events fire when they should and don't fire when they shouldn't. Check that properties are populated correctly. A feature that ships with broken tracking ships blind.

**6. Add a dashboard or query.**
Don't wait for someone to ask a question about the feature. Set up the query or dashboard that will answer "is this feature being used and is it working?" before you ship. This makes the post-launch check a 2-minute habit rather than a 2-hour investigation.

---

### A Tracking Spec Template

```
## Tracking Spec: [Feature Name]

**Feature summary:** [One sentence]
**Primary metric this supports:** [From the success brief]

### Events

**[event_name]**
- Trigger: [When does this fire?]
- Properties:
  - user_id: [always]
  - plan: [always]
  - [feature-specific property]: [description]
  - [feature-specific property]: [description]
- Notes: [anything non-obvious about this event]

**[event_name]**
- Trigger: [When does this fire?]
- Properties: ...
```

---

### Naming an Event — Decision Guide

When you're about to add a new event and aren't sure what to call it, work through these questions:

1. **What did the user accomplish?** (Not what they clicked — what they did.) Name the event after the accomplishment: `report_exported`, not `export_button_clicked`.

2. **Does an event for this already exist?** Check the schema. If `report_exported` already fires, add a `source` property rather than creating `dashboard_report_exported`.

3. **Is this the canonical name?** Would another engineer, coming to this cold, call it the same thing? If you're unsure, ask.

4. **Will this name survive a UI change?** If the answer hinges on a specific button or page, it's probably too implementation-specific.

---

## Common Mistakes

**Tracking clicks instead of actions.** `button_clicked` doesn't tell you what happened. `report_exported` does. Track the semantic action, not the UI interaction.

**Missing the properties you'll need later.** The most expensive instrumentation mistake. You'll want to know whether enterprise users behave differently from free users, whether mobile users drop off at different steps, whether users who came from a specific campaign behave differently. Add those properties now.

**Firing events on page load instead of user action.** `dashboard_viewed` fires every time the page loads, including background refreshes and bot traffic. Make sure events fire on genuine user intent, not page state.

**Not testing tracking before shipping.** Broken events are silent failures. The feature ships, the dashboard stays empty, and nobody realizes until someone tries to answer a question about the feature weeks later.

**Letting the schema grow without governance.** Every unmaintained schema eventually becomes archaeology. Assign someone ownership of the schema. Review new events before they ship. Deprecate events nobody uses.

---

## Practice

1. Audit one important user flow in your product: list every event that fires, check the naming convention against the `object_action` standard, and identify properties that are missing. What questions can't you answer today because the tracking wasn't designed to support them?

2. Write a tracking spec for the next feature you're building — before writing any tracking code. Include every event, its trigger, and its properties. Review it with someone who will analyze the data and ask: "what question would you want to answer that this spec doesn't support?"

3. Find one event in your current analytics that violates the naming conventions in this module (implementation-specific, wrong tense, inconsistent object name). Write the corrected version and note what data migration would be needed to fix it.

---

## Resources

- [Plan Your Taxonomy](https://amplitude.com/docs/data/data-planning-playbook) — Amplitude Docs. Free. A step-by-step playbook for deciding which events and properties to track and how to name them. Applies whichever analytics tool you use.
- [The Foundation for Great Analytics Is a Great Taxonomy](https://amplitude.com/blog/event-taxonomy) — Amplitude. Why event naming and property design decide whether the data is usable later, from a team that has seen many tracking setups.
- [Lean Analytics](https://leananalyticsbook.com/) — Alistair Croll & Benjamin Yoskovitz. Part III covers instrumentation and what to measure at each stage of product development.
- [Do I Need a Tracking Plan?](https://mixpanel.com/blog/do-i-need-a-tracking-plan-product-data/) — Mixpanel. A walkthrough of why tracking plans matter and how they shape product analytics implementation. Tool-agnostic.

---

## What's Next

You've defined what to measure and set up the tracking to capture it. The remaining question is: what do you do with the data once it's flowing? How do you read it without fooling yourself, run experiments with it, and use it to make decisions — rather than just to validate decisions you've already made? That's covered in the next module: [How to Act on Data](03-acting-on-data.md).
