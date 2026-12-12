# Accessibility and Internationalization as Product Quality

> A feature that can't be operated from a keyboard, read by a screen reader, or displayed in the user's language is broken for those users. It just doesn't show up in your own testing.

Most interfaces are built with a set of unstated assumptions: the user sees the screen, uses a mouse or a finger, reads English, reads left to right, and writes dates and numbers the way the developer does. Each assumption is true for the person who built the feature and false for some share of the people it's for.

Accessibility is the work of dropping the assumptions about how a person perceives and operates the interface. Internationalization is the work of dropping the assumptions about language, format, and direction. They're usually treated as separate specialities, but for an engineer they're the same habit: don't hard-code what varies. This module covers the basics of both, a short check to run before release, and how to argue for the work in product terms.

---

## Why This Matters

Both kinds of failure are invisible from the inside. Your own testing uses your own eyes, your own pointer, and your own locale, so everything passes. The users who are blocked rarely file a ticket. They leave, and in the funnel they look like ordinary drop-off.

Both are also much cheaper early than late. A button built as a native `<button>` is keyboard-accessible and announced correctly at no extra cost. The same button built as a clickable `<div>` needs a role, a tab stop, key handlers, and focus styling added afterwards, on every instance. A string passed through a translation function from the start can be translated. A sentence assembled from three concatenated fragments has to be rewritten, and so does every sentence like it.

That is why this belongs to the product engineer and not to an audit at the end. The decisions that make a surface accessible and translatable are made in markup, component choice, and string handling. Those are yours.

[How to Evaluate a Flow Before Release](../execution/04-evaluating-a-flow-before-release.md) includes a keyboard-only walk and a check of focus after validation errors. This module is what to build so those walks pass.

---

## Core Concepts

### 1. Keyboard First

If a surface works fully from the keyboard, it works for people who can't use a pointer, and it's a prerequisite for screen readers, voice control, and switch devices, which all drive the same underlying mechanics. Three requirements cover it:

- **Everything is operable.** Every task can be completed from the keyboard, using the keys each kind of control normally takes: Tab to move between controls, Enter or Space to activate a button, arrow keys to move within a group such as radio buttons or tabs ([WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html); the [ARIA Authoring Practices keyboard guide](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) lists the expected keys for each widget). Nothing traps focus ([WCAG 2.1.2 No Keyboard Trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)).
- **Focus is visible.** The focused element has a clear indicator. Removing the outline in CSS without replacing it fails this ([WCAG 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)).
- **Focus goes where the user's attention should go.** Tab order follows reading order. Opening a dialog moves focus into it, closing it returns focus to the control that opened it, and after a client-side route change focus lands somewhere sensible, not at the bottom of the old page.

The cheapest way to meet all three is to use native interactive elements. Links, buttons, inputs, and selects are focusable and keyboard-operable by default. Custom widgets are where keyboard support breaks.

### 2. Semantic Markup Does Most of the Screen-Reader Work

A screen reader announces what the markup says a thing is. Get the element right and most of the announcement is right:

- **Controls have a name, a role, and a state** that assistive technology can read ([WCAG 4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)). A `<button>` with text has all three. An icon-only button needs an accessible name.
- **Inputs have visible labels** ([WCAG 3.3.2 Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)), associated with the input in the markup ([WCAG 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)) so the label is announced when the input gets focus. Placeholder text is not a label.
- **Structure is in the markup.** Headings are heading elements in a sensible order, lists are lists, and data tables have header cells, so users can navigate by structure ([WCAG 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)).
- **Images that carry meaning have text alternatives,** and decorative ones are marked so they're skipped ([WCAG 1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)).
- **Changes that happen without a page load are announced.** "Saved," "3 results," and inline errors need a live region or equivalent, or a screen-reader user never learns they happened ([WCAG 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)).

Reach for ARIA only when no native element does the job. The W3C's ARIA Authoring Practices Guide opens with the warning that ["No ARIA is better than Bad ARIA"](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/): an incorrect role or state actively misleads, where a missing one merely leaves a gap.

### 3. Contrast, Color, and Target Size

Three visual requirements account for a large share of real-world problems, and each has a number you can check:

- **Text contrast.** Body text needs a contrast ratio of at least 4.5:1 against its background, and large text at least 3:1 ([WCAG 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)). Light grey text on white is the usual offender, and placeholder and disabled-looking text that users still need to read is close behind.
- **Contrast of controls.** The visual boundaries and states of interface components, such as an input's border or a focus ring, need at least 3:1 against adjacent colors ([WCAG 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
- **Color is never the only signal.** An error marked only by a red border, or a chart distinguishable only by hue, fails users who can't tell those colors apart ([WCAG 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)). Add text, an icon, or a pattern.
- **Targets are big enough to hit.** Pointer targets should be at least 24 by 24 CSS pixels, or have enough spacing around them to compensate ([WCAG 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). That is the Level AA floor; on touch-first surfaces aim higher.

Check that the layout also survives the user's own settings: text enlarged to 200%, and the browser zoomed in ([WCAG 1.4.4 Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)).

### 4. Text Will Not Stay the Length You Wrote It

The moment a product is translated, every string changes length, and short strings change the most. The W3C's guidance on [text size in translation](https://www.w3.org/International/articles/article-text-size) reproduces IBM's averages for English translated into European languages: strings of up to ten characters can grow to two or three times their length, while passages over seventy characters grow by around 30%. A button that fits "Save" exactly has no room for its translation.

What that means in code:

- **Let containers grow.** No fixed widths on buttons, labels, tabs, or table headers. Let text wrap where it can.
- **Never build sentences by concatenation.** `"You have " + n + " new " + thing` assumes English word order. Use one full message with named placeholders so translators can reorder it.
- **Use real plural handling.** English has two plural forms; other languages have one, three, or as many as six. The [Unicode CLDR plural rules](https://cldr.unicode.org/index/cldr-spec/plural-rules) define the categories (zero, one, two, few, many, other), and message-format libraries implement them. An `n === 1 ? ... : ...` branch is wrong the moment you add a language with more forms.
- **Keep text out of images** and out of code. Every user-facing string goes through the translation layer, including error messages, emails, and alt text.
- **Declare the language** of the page in the markup, so browsers and screen readers pronounce and hyphenate it correctly ([WCAG 3.1.1 Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)).

### 5. Dates, Numbers, and Currency Are Data, Not Strings

`03/04/2026` is March in one country and April in another. `1.234` is a little over one in some locales and over a thousand in others. Formats like these should never be assembled by hand.

- **Store values in a neutral form** (timestamps in UTC, numbers as numbers, money as an amount plus a currency code) **and format at the edge** for the user's locale. The platform does this for you; in JavaScript it's the [`Intl`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) API.
- **Be explicit about time zones.** Decide for each timestamp whether the user needs it in their zone, the event's zone, or both, and say which one is shown.
- **Never infer currency from locale.** A user in Germany may be billed in dollars. Currency is a property of the amount.
- **Don't assume the shape of personal data.** Names aren't always a first name plus a last name, addresses don't all have a state and a ZIP code, and phone numbers vary in length. Loosen validation that encodes one country's format.
- **Sort and search with locale-aware comparison,** since alphabetical order differs between languages.

### 6. Layout Direction Is a Variable

Arabic, Hebrew, Persian, and Urdu are written right to left, and a correct interface for them mirrors: the sidebar moves to the right, text aligns right, and "back" points the other way.

- **Set direction in the markup** with the `dir` attribute, and let it cascade.
- **Use CSS logical properties** (`margin-inline-start`, `padding-inline-end`, `text-align: start`) in place of left and right. The [MDN guide to logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values) covers the mapping. Layouts written this way mirror without a second stylesheet.
- **Mirror icons that imply direction,** such as back arrows and progress chevrons. Leave alone those that don't, such as a clock or a media play button.
- **Expect mixed-direction text.** A right-to-left sentence can contain a left-to-right product name, URL, or number. Test with real strings.

Even if a right-to-left market isn't on the roadmap, logical properties cost nothing extra when you write the CSS and save a rewrite if the market arrives.

---

## In Practice

### The Pre-Release Check

Twenty minutes, no special tools beyond the browser. Run it on any new or changed surface.

```
## Accessibility and i18n check: [surface]

Keyboard (unplug the mouse)
- [ ] Every task completable by keyboard alone, with the expected keys
      (Tab between controls, Enter/Space to activate, arrows within groups)
- [ ] Focus indicator visible on every control
- [ ] Tab order matches reading order
- [ ] Dialogs: focus moves in on open, returns on close, Escape closes

Screen reader (run one for five minutes, or inspect the accessibility tree)
- [ ] Every control announces a name and role
- [ ] Every input has a real label
- [ ] Errors and status changes are announced
- [ ] Meaningful images have text alternatives

Visual
- [ ] Text contrast at least 4.5:1 (3:1 for large text)
- [ ] Nothing communicated by color alone
- [ ] Usable at 200% text size / browser zoom
- [ ] Pointer targets at least 24x24 CSS px or well spaced

Internationalization
- [ ] No user-facing string outside the translation layer
- [ ] No concatenated sentences; plurals use the message-format library
- [ ] Dates, numbers, and currency formatted by locale, not by hand
- [ ] Pseudo-localized build (longer, accented strings): nothing clipped
- [ ] Page flipped to dir="rtl": layout mirrors, nothing overlaps

Found and not fixing in this version (with reason):
- [issue, and why it waits]
```

Pseudo-localization, replacing every string with a longer, accented version of itself, is the cheapest internationalization test there is. It shows hard-coded strings (they stay plain) and layouts that can't grow (they clip) without waiting for a translation.

Automated checkers are worth running, and they catch contrast and missing-label problems quickly. They can't tell you whether focus order makes sense or whether an announcement is useful, so they don't replace the keyboard walk.

### Making the Case in Product Terms

When this work competes for time, argue it the way you'd argue any other scope:

- **Reach.** Name who is excluded and estimate how many. Keyboard and screen-reader users, users who zoom, users in each locale you serve or plan to. Break your funnel down by locale; a market that converts far below the others is often a formatting or translation problem, not a demand problem.
- **Cost now versus later.** Price the work at build time and as a retrofit. For string handling and semantic markup the difference is usually large, and it grows with every surface built the wrong way.
- **Commitments.** Many public-sector and enterprise buyers ask for a statement of accessibility conformance, and many jurisdictions regulate it. Find out what applies to your product and your customers before a deal or a launch finds out for you.
- **Shared benefit.** Keyboard support serves power users. Good contrast serves anyone on a phone in sunlight. Layouts that tolerate long strings tolerate long user-generated content too.

Then scope it like anything else: fix blockers in this version, record the rest on the "not this" list with a reason.

---

## Common Mistakes

**Treating accessibility as an audit at the end.** By then the fixes are retrofits across many components, and they lose to feature work. Build with native elements and labels from the first commit.

**Reaching for ARIA before HTML.** Adding roles to a `<div>` to imitate a button reproduces part of what the native element does and usually misses the rest. Use the element.

**Removing the focus outline.** It gets deleted because it looks untidy with a mouse, and keyboard users lose their cursor. Restyle it; don't remove it.

**Concatenating strings.** It works in English and produces nonsense in languages with different word order, gender, or plural rules. One message, named placeholders.

**Testing only in your own locale.** Everything passes because your settings match your assumptions. Switch the browser language, the system region, and the text direction before you call it done.

**Trusting the automated score.** A clean report from a checker means the machine-checkable problems are gone. Whether a person can complete the flow by keyboard is a separate question, and the one that matters.

---

## Practice

1. Pick the most important flow in your product and complete it with the mouse unplugged. Note every control you couldn't reach, every moment you lost track of focus, and every dialog that didn't hand focus back. Rate each using the severity definitions in [How to Evaluate a Flow Before Release](../execution/04-evaluating-a-flow-before-release.md).

2. Search your codebase for user-facing strings built by concatenation or by an `n === 1` branch. Pick three and rewrite each as a single message with named placeholders and proper plural handling. What would a translator have had to do with the originals?

3. Add `dir="rtl"` to the root element of one page and double the length of every visible string in the browser's inspector. List what breaks. Estimate the fix now, and the fix if the same patterns were repeated across the product for another year.

---

## Resources

- [Easy Checks: A First Review of Web Accessibility](https://www.w3.org/WAI/test-evaluate/preliminary/) — W3C Web Accessibility Initiative. Free. A short set of checks anyone can run in a browser, with the reason for each. The fastest way to find the obvious problems on a page.
- [Contrast Checker](https://webaim.org/resources/contrastchecker/) — WebAIM. Free. Enter a foreground and background color and get the ratio with pass or fail against the WCAG thresholds for normal and large text.
- [Internationalization Quick Tips for the Web](https://www.w3.org/International/quicktips/) — W3C. Free. A one-page summary of encoding, language declaration, text direction, and formatting, each linking to a fuller article.
- [The A11Y Project Checklist](https://www.a11yproject.com/checklist/) — The A11Y Project. Free. A plain-language checklist organized by content, forms, keyboard, images, and more, mapped to WCAG success criteria.

---

## What's Next

You now have the states, the interaction rules, and the checks for users who differ from you. The test of all three is a real person using the surface. Before release, walk the flow with the method in [How to Evaluate a Flow Before Release](../execution/04-evaluating-a-flow-before-release.md), and put the result in front of users with the sessions described in [User Research](../user-research/). What they stumble on is the next thing to design.
