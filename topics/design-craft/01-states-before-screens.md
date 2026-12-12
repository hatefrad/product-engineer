# States Before Screens

> A mockup shows one moment: the data has loaded, there's a sensible amount of it, and the user is allowed to see it. Your code will render every other moment too.

When an engineer builds from a mockup, or from no mockup at all, the first version of a surface is the screen with good data in it. That's the version in the design file, the version in the demo, and the version in the developer's seeded database. Everything else gets whatever the code happens to do: a blank area while the request is in flight, an empty table with column headers and nothing under them, a red line of text from the API when something fails.

Those moments aren't rare. A new user's first visit is an empty state. A slow connection is a loading state. A teammate with the wrong role is a permission state. This module gives you a way to list every state a surface can be in before you build it, and a way to decide what each one should say and offer.

---

## Why This Matters

Users don't experience your product as a set of screens. They experience it as whatever is in front of them right now, and for a meaningful share of sessions that is not the ideal screen. The first impression of most features is the empty state, because nobody has data on day one. If that state is a blank panel, the feature's first message to every new user is "nothing here."

States are also where an engineer has an advantage. A designer working from a static file has to imagine what can go wrong. You can read it off the code: every request that can be pending or fail, every list that can be empty or enormous, every field that can be null. The states are already in your types. The work is to treat each one as something a person will look at.

[How to Evaluate a Flow Before Release](../execution/04-evaluating-a-flow-before-release.md) covers walking a finished flow and rating what you find. This module is the earlier step. If you design the states up front, the walk before release finds less, and what it finds is cheaper to fix.

---

## Core Concepts

### 1. A Surface Has More States Than the Mockup Shows

Scott Hurff's "UI stack" (see Resources) names five states for any screen: ideal, empty, error, partial, and loading. For product work it helps to split a few of those further. A working list:

| State | When it happens | What it has to do |
|-------|-----------------|-------------------|
| **First use** | The user has never created anything here | Explain what this surface is for and offer the first action |
| **Empty** | There was data, or a filter or search returned none | Say why it's empty and how to get something back |
| **Loading** | A request is in flight | Show that something is happening and roughly what will appear |
| **Partial** | Some data arrived and some didn't, or the record is incomplete | Show what you have and mark what's missing |
| **Ideal** | Everything loaded, in a reasonable quantity | The screen in the mockup |
| **Too much** | Thousands of rows, a 200-character name, 40 tags | Stay usable: paginate, truncate, search |
| **Error** | The request failed or the input was rejected | Say what happened and what to do next |
| **Permission denied** | The user isn't allowed to see or do this | Say that it exists, why they can't use it, and who can change that |

Not every surface has all eight. The point of the list is that you decide which apply, instead of discovering them in production.

### 2. Enumerate States From the Data and the Code

You don't have to brainstorm states. You can derive them. Go through what the surface depends on and ask a fixed set of questions about each thing.

**For every piece of remote data:** it can be not yet requested, loading, loaded, failed, or stale. Each `await` in the component is at least a loading state and a failure state.

**For every collection:** zero items, one item, a typical number, and far too many. A list that looks fine with eight rows may be unusable with eight thousand, and odd with exactly one.

**For every field:** null or missing, the shortest plausible value, and the longest. A nullable column in the schema is a state on the screen, whether or not anyone drew it.

**For the user:** signed out, signed in without permission, on a plan that doesn't include this, and seeing it for the first time.

**For every action:** not started, in progress, succeeded, failed, and succeeded on the server while the client never heard back. The last one is covered in detail in the flow-evaluation module.

Write the answers down as a list. Ten minutes with the types and the API contract usually produces more states than an hour of staring at the mockup.

### 3. Each State Answers Three Things

Whatever the state, the person looking at it wants to know three things:

1. **What is going on?** In the user's words, not the system's. "No reports yet" is better than an empty table. "We couldn't load your reports" is better than `500`.
2. **What does it mean for what I was trying to do?** Is my work safe? Is this temporary? Did the thing I just did succeed?
3. **What can I do now?** One clear next action, placed in the state itself: create the first item, clear the filter, retry, request access.

A state that answers none of these is a dead end. A state that answers the first but not the third is an apology. Aim for all three in one or two short lines and a button.

### 4. Empty Is Three Different States

"Empty" hides three situations that need different treatment:

- **Nothing yet.** The user has never added anything. This is an onboarding moment. Say what will appear here, why it's useful, and give the action that creates the first item. If you can, show an example or offer sample data.
- **Nothing left.** The user cleared the list: every task done, every notification read. This is a success. Say so, briefly, and don't nag them to create more.
- **Nothing matching.** A search or filter returned no results. Repeat back what was searched or which filters are on, and offer to clear them. The most common failure here is showing the "nothing yet" message to someone who has plenty of data and one filter too many.

In code these three often share one branch: `if (items.length === 0)`. Split it. The condition is the same and the user's situation is not.

### 5. Loading Is a Promise About Time

What you show while waiting should match how long the wait will be. Jakob Nielsen's response-time limits (see Resources) are the standard reference: about a tenth of a second feels instant, about one second keeps the user's train of thought, and about ten seconds is the limit for holding attention on the task.

In practice that gives you four cases:

- **Faster than you can notice.** Show nothing extra. A spinner that flashes for 80 milliseconds makes a fast interface feel jittery.
- **Around a second or a few.** Show the shape of what's coming. A skeleton that matches the final layout tells the user where to look and keeps the page from jumping when content arrives.
- **Several seconds or more.** Say what's happening and, if you can, how far along it is. "Importing 2,400 rows" with progress is better than an indeterminate spinner.
- **Longer than someone will sit and watch.** Make it a background job. Let the user leave, and tell them when it's done.

If you update the screen optimistically, before the server confirms, you've created another state: the update that later fails. Decide how the screen takes it back and what it tells the user.

### 6. Errors, Limits, and Locked Doors Say What to Do Next

The remaining states are the ones where something is in the user's way. Each has its own rule.

**Errors say whose move it is.** If the user's input was wrong, put the message next to the field and say how to fix it. If the system failed, say so plainly, keep what they typed, and offer a retry. If you don't know, don't blame the user by default.

**Partial data shows what it has.** If three of four panels loaded, show the three and mark the fourth as failed with its own retry. Don't replace a mostly working page with a full-screen error.

**Too much data stays usable.** Decide what happens to the long name (truncate with the full value available), the huge list (paginate or virtualize, and add search), and the count that no longer fits the badge.

**Permission denied explains the door.** Hiding a feature the user can't access avoids clutter, but it also makes the feature impossible to discover or request. When the user has a reason to expect the thing is there, show it locked, say why, and name who can grant access.

---

## In Practice

### The State Inventory

Fill this in before you build a surface, or before you review one. It takes fifteen to thirty minutes and it doubles as a test plan.

```
## State Inventory: [Surface name]

Depends on: [data sources, permissions, user input]

| State | Trigger | What the user sees | What they can do | Decision |
|-------|---------|--------------------|------------------|----------|
| First use | | | | |
| Empty: nothing left | | | | |
| Empty: nothing matching | | | | |
| Loading | | | | |
| Partial | | | | |
| Ideal | | | | |
| Too much | | | | |
| Error: user input | | | | |
| Error: system | | | | |
| Permission denied | | | | |

Decision is one of: design it / reuse existing pattern / not applicable / not this version (with reason)
```

Delete rows that truly don't apply and add any that are specific to the surface. A row marked *not this version* belongs on the "not this" list from [How to Scope a Project](../execution/01-scoping.md), so the cut is visible.

### A Filled-In Example

An *illustrative* inventory for a "Saved reports" list in a B2B analytics product:

| State | Trigger | What the user sees | What they can do | Decision |
|-------|---------|--------------------|------------------|----------|
| First use | Workspace has no saved reports | "Saved reports show up here. Save any chart to come back to it or share it." | *Create a report* | Design it |
| Empty: nothing matching | Search or owner filter returns none | "No reports match 'churn' owned by you." | *Clear filters* | Design it |
| Loading | List request in flight | Skeleton rows matching the table | Wait; navigation still works | Reuse table skeleton |
| Partial | List loaded, usage counts failed | Reports listed, "Views" column shows "Unavailable" | *Retry* in the column header | Design it |
| Too much | 500+ reports | 50 per page, search box, sort by last viewed | Search, page | Reuse pagination |
| Error: system | List request fails | "We couldn't load your reports. Your reports are safe." | *Try again* | Reuse error panel, write the copy |
| Permission denied | Viewer role opens a private report link | "This report is private. Ask its owner, Dana, for access." | *Request access* | Not this version: link to owner's profile instead of a request flow |

Seven rows, one of them cut on purpose. Before the inventory, the plan was "a table of reports."

---

## Common Mistakes

**Designing with perfect data.** Seed data has eight tidy rows and short names. Build and review with zero rows, one row, thousands of rows, and the longest name in production.

**Treating empty as blank.** An empty container with headers and no rows tells the user nothing. Even one sentence and a button turns a dead end into a starting point.

**One generic error for everything.** "Something went wrong" is acceptable only when you truly know nothing else. Most of the time the code knows whether the input was bad, the network dropped, or the user lacks access, and the message should too.

**A spinner for every wait.** The same spinner for a 200-millisecond fetch and a two-minute import tells the user nothing about either. Match the loading treatment to the expected duration.

**Replacing the whole page when one part fails.** A failed secondary request shouldn't take down content that loaded fine. Scope the failure to the part that failed.

**Listing states after the build.** By then each new state is rework, and the easy answer is to skip it. The inventory is cheapest before the component exists.

---

## Practice

1. Pick a list or dashboard surface in your product. Without opening the app, derive its states from the API response types and the component's props, using the questions in concept 2. Then open the app and force each state. How many did the product handle on purpose, and how many by accident?

2. Find a surface with a single `length === 0` branch. Identify which of the three empty situations can actually reach it, and write the copy and the next action for each one separately.

3. Take a feature you're about to build and fill in the State Inventory before writing any code. Bring it to whoever is reviewing the design or the scope. Which rows did they not expect, and which did you agree to mark *not this version*?

---

## Resources

- [How to Fix a Bad User Interface](https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/) — Scott Hurff. Free. The original "UI stack" essay: five states for every screen, with examples of each and of the transitions between them.
- [Designing Empty States in Complex Applications](https://www.nngroup.com/articles/empty-state-interface-design/) — Nielsen Norman Group. Free. Guidelines for using empty states to communicate system status, teach the interface, and give a direct path to the first action.
- [Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/) — Jakob Nielsen, Nielsen Norman Group. Free. The 0.1, 1, and 10 second thresholds behind most loading-state decisions.
- [Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/) — Nielsen Norman Group. Free. How to make errors visible, say what happened in plain language, and help the user recover.

---

## What's Next

Listing the states tells you what has to exist. It doesn't tell you how each one should behave: which action is the obvious one, what the default should be, whether a destructive step asks first or can be undone, and what the words should say. The next module covers the handful of interaction principles that settle most of those calls: [Interaction Basics](02-interaction-basics.md).
