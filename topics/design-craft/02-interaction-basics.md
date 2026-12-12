# Interaction Basics

> You don't need a designer's eye to make most interaction decisions well. You need about five rules and the habit of applying them before the pull request, not after the complaint.

Design as a discipline is deep. The part of it that decides whether an ordinary product surface is easy to use is small. When a form, a settings page, or a dialog is frustrating, the cause is nearly always one of the same few things: the user can't tell what to do first, the default was wrong, nothing confirmed that the click worked, a mistake couldn't be taken back, or the words didn't say what would happen.

This module covers those five, plus one rule about when not to be original. Each comes with checks you can apply to your own work in a few minutes. They won't produce a beautiful interface. They'll produce one that people can operate without thinking about it, which is what most product surfaces need.

---

## Why This Matters

Engineers make these calls constantly, whether or not a designer is on the team. The mockup shows a button; you decide what it does while the request is pending. The spec says "user can delete a project"; you decide whether that's a confirmation dialog, an undo, or neither. The ticket says "show an error"; you write the sentence. Each of these is small, and together they are most of how the product feels.

They're also cheap at the moment you make them and expensive later. Choosing undo over a confirmation dialog is a data-model decision as much as an interface one, and it's far easier before the delete is a hard delete everywhere. A product engineer who knows the handful of rules makes these choices deliberately in the first version, and can explain them in product terms when someone asks.

---

## Core Concepts

### 1. One Primary Action per Surface

At any moment a surface should make one action more prominent than the rest: the thing most users came here to do. Visual hierarchy is how you say so. Size, weight, color, position, and the space around an element all tell the user what matters, and when everything is emphasized, nothing is.

Checks you can run on your own work:

- **Name the primary action** in a sentence before you lay anything out. If you can't, the surface is trying to do too much.
- **Give it the only high-emphasis style.** One filled button. Secondary actions get an outline or plain text. Two filled buttons side by side is a decision you've handed to the user.
- **Squint at the screen,** or blur a screenshot. What still stands out should be the primary action and the most important piece of information. If it's a logo, a banner, or a destructive button, fix the emphasis.
- **Don't style destructive actions as primary.** A red filled *Delete* next to a grey *Cancel* invites the click you least want made by accident.
- **Put things in the order people need them.** Group what belongs together, and separate groups with space before you reach for lines and boxes.

### 2. Defaults Are Decisions

Whatever a control is set to when the user arrives is what most of them will end up with. Jakob Nielsen's summary of the research is that people tend to stick to the defaults (see Resources). That makes each default a product decision with more reach than almost any feature you'll ship, since it applies to everyone who never opens the menu.

Rules for choosing one:

- **Default to what most users in this situation would pick,** based on evidence if you have it. Check what existing users actually choose before you guess.
- **Prefer the safe option when choices differ in risk.** The reversible choice, the private one, the one that doesn't notify forty people.
- **Use what you already know.** The user's time zone, their last choice, the workspace's existing convention. A default derived from context beats a fixed one.
- **Leave it unset when no choice is safe to assume.** If picking wrong has real consequences and you can't predict the answer, require an explicit choice instead of pre-selecting one.
- **Don't set defaults against the user's interest.** A pre-ticked marketing opt-in or a default to the most expensive plan gets a short-term number and costs trust. If you'd be uncomfortable explaining the default to the user, change it.

### 3. Feedback Within the Moment

Every action needs a visible response, quickly enough that the user connects the two. Without one, people click again, and now you have duplicate submissions and a user who doesn't know which click counted.

Three moments need feedback:

- **On press.** The control visibly reacts: a pressed state, a focus ring, a toggle that moves.
- **While it's working.** Ignore repeat activations so it can't fire twice, and change its label to say what's happening ("Saving…"). The loading rules from [States Before Screens](01-states-before-screens.md) apply to actions as much as to pages.
- **When it's done.** Success is confirmed near where the action happened: the row updates, a "Saved" indicator appears, the dialog closes and the new item is visible. Failure says what failed and leaves the user's input intact.

Two details matter more than they look. Don't signal a result with color alone; pair it with text or an icon, because some users can't distinguish the colors and a red border by itself explains nothing. And put the feedback where the user is looking. A toast in the far corner of a wide screen is easy to miss when the user's eyes are on the form.

### 4. Forgiveness: Undo Over Confirm

Users make mistakes, and the standard defence, an "Are you sure?" dialog, works worse than it seems. Aza Raskin's argument in "Never Use a Warning When You Mean Undo" (see Resources) is that people see these warnings so often that dismissing them becomes a habit, so the dialog gets clicked through by the same reflex that made the mistake. Nielsen Norman Group's [guidance on confirmation dialogs](https://www.nngroup.com/articles/confirmation-dialog/) makes a related point: they help only when they're rare and specific.

A working rule:

- **If the action can be made reversible, make it reversible and skip the dialog.** Deleting moves the item to a trash it can be restored from. Sending waits a few seconds with an *Undo*. Archiving replaces deleting. The user stays in flow, and the mistake costs one click to fix.
- **If it truly can't be undone and the consequences are serious, confirm, and make the confirmation specific.** Name the thing and the consequence ("Delete the workspace 'Acme' and its 214 projects? This can't be undone."), and label the button with the action ("Delete workspace"), never "OK" or "Yes."
- **For the most severe actions, add friction on purpose,** such as typing the name of the thing being deleted. Use this sparingly, or it too becomes a reflex.

This is an engineering decision as much as a design one. Undo needs a soft delete, a delayed commit, or a reversible operation in the data model. Price that work when you scope the feature, because retrofitting it after a hard delete has shipped is much more expensive.

### 5. Copy That Says What Will Happen

The words on the interface are part of the interaction, and the engineer usually writes the first draft, which often ships. A few rules cover most of it:

- **Label buttons with a verb and its object.** "Send invitation," "Create report," "Remove member." "Submit," "OK," and "Confirm" make the user reread the screen to find out what they're agreeing to.
- **Write errors in three parts:** what happened, why if you know, and what to do. "We couldn't save your changes because the connection dropped. Your edits are still here. Try again." Compare that with "Error: request failed."
- **Use one name for one thing.** If it's a "workspace" in the sidebar, it isn't a "team" in settings and an "organization" in the email. Pick the term users already use and hold it everywhere, including in the code if you can.
- **Use the user's vocabulary, not the system's.** Internal names, status codes, and enum values don't belong in the interface.
- **Say what happens next when it isn't obvious.** "We'll email you when the export is ready" removes a question the user would otherwise have to guess at.

Write the real copy in the pull request. Placeholder text marked "to be finalized" has a way of reaching production unchanged.

### 6. Familiar Beats Clever

Users arrive knowing how links, buttons, checkboxes, menus, and forms behave, from every other product they use. Each time your interface matches that expectation, the user spends no effort. Each time it doesn't, they have to stop and learn.

So reach for the platform's native control and your product's existing component before building something new. A custom dropdown has to reimplement keyboard handling, focus, and screen-reader behavior that the native element gives you for free, which the next module covers. Save novelty for the part of the product that is actually different, and make everything around it ordinary.

---

## In Practice

### The Interaction Review

Run this on any change that adds or alters a surface, before you ask for review. It takes about ten minutes.

```
## Interaction Review: [surface / PR]

Hierarchy
- The primary action on this surface is: ____
- [ ] It is the only high-emphasis control
- [ ] Destructive actions are not styled as primary
- [ ] Blurred screenshot: the primary action and key information still stand out

Defaults
- Controls with a default, and why each was chosen: ____
- [ ] No default works against the user's interest
- [ ] Consequential choices with no safe assumption are left unset

Feedback
- [ ] Every action responds on press
- [ ] In-progress actions are disabled and labeled
- [ ] Success is confirmed near the action; failure keeps the user's input
- [ ] No result is signaled by color alone

Forgiveness
- Destructive or hard-to-reverse actions: ____
- [ ] Each is undoable, OR has a specific confirmation naming the thing,
      the consequence, and the action on the button

Copy
- [ ] Buttons are verb + object
- [ ] Errors say what happened and what to do
- [ ] Terms match the rest of the product

Familiarity
- [ ] Native or existing components used; any new control is justified here: ____
```

Paste the filled-in version into the pull request description. It tells the reviewer which decisions you made on purpose, which is most of what a design review is for.

---

## Common Mistakes

**Emphasizing everything.** Three filled buttons, bold labels throughout, and a colored banner give the user no starting point. Emphasis only works by contrast with what isn't emphasized.

**"Are you sure?" on everything.** Confirmation dialogs on routine actions train users to dismiss them, so the one that matters gets dismissed too. Make routine actions undoable and keep confirmation for the irreversible.

**Choosing the default that suits the company.** The pre-ticked box moves a number this quarter and shows up later as complaints, unsubscribes, and distrust. Defaults should be what you'd pick for the user if they asked you.

**Shipping placeholder copy.** "Submit," "An error occurred," and "Invalid input" are what a form says when nobody decided what it should say. Writing the real sentence takes two minutes at build time.

**Feedback only for success.** The happy path gets a confirmation and the failure path gets silence or a console log. If the action can fail, the failure needs feedback at least as clear as the success.

**Rebuilding a native control.** A custom select or a clickable `div` looks right in the demo and breaks for keyboards, screen readers, and mobile browsers. Use the element that already does the job.

---

## Practice

1. Take a screenshot of a surface you built recently and blur it heavily. What stands out? Write down what the primary action should be, then list the changes that would make the blurred version point at it.

2. List every "Are you sure?" dialog in one area of your product. For each, decide whether the action could be made undoable instead, and what that would take in the data model. For those that stay as confirmations, rewrite the title and the button label to name the thing, the consequence, and the action.

3. Pick a form in your product and inventory its defaults: every pre-selected option, pre-ticked box, and pre-filled value. For each, find out what share of users change it. Which defaults are wrong for most users, and which favor the company over the user?

---

## Resources

- [Never Use a Warning When You Mean Undo](https://alistapart.com/article/neveruseawarning/) — Aza Raskin, A List Apart. Free. The short, classic argument for undo over confirmation, built on how habits make warnings invisible.
- [The Power of Defaults](https://www.nngroup.com/articles/the-power-of-defaults/) — Jakob Nielsen, Nielsen Norman Group. Free. Why users tend to stick with whatever is presented first or pre-selected, and what that obliges the designer to do.
- [Laws of UX](https://lawsofux.com/) — Jon Yablonski. Free. A browsable collection of the perceptual and behavioral principles behind hierarchy, grouping, and familiarity, each with a one-paragraph explanation.
- [Mailchimp Content Style Guide](https://styleguide.mailchimp.com/) — Mailchimp. Free. A public, widely borrowed content guide. The sections on web elements, writing for accessibility, and writing for translation are a practical reference for button labels, form copy, and error messages.

---

## What's Next

Everything in this module assumes a user who can see the screen, use a pointer, and read English that fits the layout. A real user base includes people for whom none of those hold. The next module treats that as a question of product quality and reach: [Accessibility and Internationalization as Product Quality](03-accessibility-and-internationalization.md).
