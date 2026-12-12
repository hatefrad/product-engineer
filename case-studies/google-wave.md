# Google Wave's One-Model-for-Everything Bet

| Field | Detail |
|-------|--------|
| **Company** | Google |
| **Decision** | Build one new communication model, "equal parts conversation and document" (Rasmussen, 2009), to span email, chat, and collaborative documents, and pursue it as a product, a platform, and an open protocol at the same time — rather than a narrower tool for one group, or real-time editing as a feature of products people already used. |
| **Decision window** | The project, codenamed "Walkabout," ran for "more than two years" (Rasmussen, 2009) before the developer preview on 2009-05-28; Wave opened to everyone on 2010-05-18 (Hannon, 2010); Google stopped developing it as a standalone product on 2010-08-04 (Hölzle, 2010) and later announced it would be turned off on 2012-04-30 (Hölzle, 2011). |
| **Sources** | 1. Lars Rasmussen, ["Went Walkabout. Brought back Google Wave."](https://googleblog.blogspot.com/2009/05/went-walkabout-brought-back-google-wave.html), Official Google Blog — 2009-05-28 <br> 2. Dan Peterson, ["Hello World, Meet Google Wave"](https://developers.googleblog.com/en/hello-world-meet-google-wave/), Google Developers Blog — 2009-05-28 <br> 3. Matthew Glotzbach and Stephanie Hannon, ["Waving hello to Google Apps"](https://cloud.googleblog.com/2009/09/waving-hello-to-google-apps.html), Official Google Cloud Blog — 2009-09-01 <br> 4. Stephanie Hannon, ["Google Wave Available for Everyone"](https://googlewave.blogspot.com/2010/05/google-wave-available-for-everyone.html), Google Wave Blog — 2010-05-18 <br> 5. Urs Hölzle, ["Update on Google Wave"](https://googleblog.blogspot.com/2010/08/update-on-google-wave.html), Official Google Blog — 2010-08-04 <br> 6. Urs Hölzle, ["More spring cleaning out of season"](https://googleblog.blogspot.com/2011/11/more-spring-cleaning-out-of-season.html), Official Google Blog — 2011-11-22 |

This is a retrospective read of a real decision through the [7-step product sense framework](../topics/product-sense/). It is the one case in this folder where the bet did not pay off, and all six sources are Google's own posts, so they record what the company chose to say at launch and at the end, not what the team debated in between. The goal isn't to claim we know why Wave failed. It's to run the framework against what the sources document, and to mark clearly where we're inferring. Read it as a worked example, not a history.

## 1. Clarify

The launch post is unusually open about where the project started, and it did not start with a user. It started with an observation about technology: email and instant messaging "were originally designed in the '60s to imitate analog formats — email mimicked snail mail, and IM mimicked phone calls" (Rasmussen, 2009). From there the team "started with a set of tough questions":

- "Why do we have to live with divides between different types of communication — email versus chat, or conversations versus documents?"
- "Could a single communications model span all or most of the systems in use on the web today, in one smooth continuum? How simple could we make it?"
- "What if we tried designing a communications system that took advantage of computers' current abilities, rather than imitating non-electronic forms?" (Rasmussen, 2009)

All three questions are about the model. None names a person, a task, or a moment where the divide between email and chat costs someone something. So the thing to clarify is what kind of question this was: **is "one model for all communication" a problem people have, or a capability looking for one?**

The launch post answers that itself. Near its end, in its pitch to developers, it asks: "So, this leaves one big question we need your help answering: What else can we do with this?" (Rasmussen, 2009). The post was announcing a developer preview, so the question is an invitation to build on the platform. It is also the only place the post asks what Wave is for. A good outcome of the Clarify step would have been a named user and a named job before that question went out.

*Inferred: reading the three questions as capability-first rather than user-first is our interpretation. The three questions and the question to developers are quoted from the source; the team's internal reasoning about users is not recorded there.*

## 2. Segment

The sources name audiences in this order:

- **Developers.** The first release was for them: "Today we're giving developers an early preview of Google Wave," with an invitation to "add all kinds of cool stuff before our public launch" (Rasmussen, 2009).
- **Businesses and schools.** Three months later Google opened the preview to "some schools and businesses" and described the use it had in mind: "it's easy to imagine its utility for groups within a business or academic environment. Whether there's a report to write, an event to plan, research to do or communications to conduct" (Glotzbach & Hannon, 2009).
- **Teams on shared projects.** After a year of preview Google reported what it had learned: "Wave is a great place to get work done, in particular for teams working together on projects that involve lots of discussion and close coordination" (Hannon, 2010).

The launch post itself names only developers. Its questions describe a model meant to "span all or most of the systems in use on the web today" (Rasmussen, 2009), which implies everyone who uses email, chat, or shared documents, and that is no segment at all. The audience narrows as the sources go on: groups in organizations by September 2009, as a use that is "easy to imagine," and teams on discussion-heavy projects by May 2010, as a finding from feedback.

*Inferred: reading the model's scope as an implied audience of everyone is ours; the launch post names only developers. That the team segment was arrived at rather than chosen up front is our reading of the order in which the sources mention it. The sources don't say which users the team designed for before the preview, or whether it considered a narrower first audience.*

## 3. Empathize

**Job-to-be-done:** *The launch post states no job.* Working backward from the segment Google later identified, a plausible one is: when my team is working through a project that needs both discussion and a shared write-up, I want the conversation and the document to stay in one place, so decisions don't get lost between an email thread and a file.

**Current journey (2009, for that team):**

1. Someone drafts a document and emails it around.
2. Comments come back as replies, as edits in separate copies, and in chat.
3. One person merges the copies by hand.
4. The decision that settled an argument stays in chat or email, apart from the document it changed.

**Where the friction is:** the discussion and the artifact live in different tools, so someone has to reconcile them.

**What the product asked of that team:** learn a new unit, the wave, which was neither a message nor a document. Google's own account concedes the uncertainty: "we weren't quite sure how users would respond to this radically different kind of communication" (Hölzle, 2010). And when Wave opened to everyone, the changes Google highlighted were basics of a communication tool: "you can now get email notifications when waves change, easily navigate to unread parts of a wave, and remove participants added by mistake" (Hannon, 2010).

*Inferred: the job, the journey, and the friction are our reconstruction from the segment named in Hannon (2010); none of them is stated in the sources. That the 2010 additions point to earlier gaps is also an inference, though the same post addresses people who "found it not quite ready for real use."*

## 4. Define the Problem

The problem as the launch post frames it: there are "divides between different types of communication" (Rasmussen, 2009).

That is a statement about systems. Compare it with the problem statement the framework asks for, written for the segment Google found a year later:

Teams working on projects with a lot of discussion can't keep the conversation and the shared document together, because email, chat, and documents are separate tools, which leaves someone to reconcile them by hand and loses the reasoning behind decisions.

The two statements lead to different products. The first is solved by a universal model that replaces all three tools. The second can be solved by something much smaller: comments attached to a document, or a document attached to a thread.

**Evidence:** for the system framing, the three launch questions (Rasmussen, 2009). For the team framing, the feedback summary and the examples Google listed: co-workers writing software and coordinating campaigns, students and professors writing papers, conference organizers tracking sessions (Hannon, 2010).

*Inferred: the user-framed problem statement is ours. The sources contain the system framing and the later usage evidence, but no statement of a user problem.*

## 5. Brainstorm

| Option | Description | Trade-off |
|--------|-------------|-----------|
| One new model as a standalone product, platform, and protocol (**chosen**) | A wave replaces the message and the document; developers extend it; other providers are meant to federate with it | The largest possible idea, and a technical showcase. Every user has to learn a new unit, and nobody has a first reason to open it. |
| A project workspace for teams | The same technology, positioned and designed for "teams working together on projects" (Hannon, 2010) | A clear first use and a group that adopts together. Much smaller than "the future of communication." |
| Live editing inside existing products | Put concurrent editing and playback into tools people already use | No new model to learn and no empty network. Gives up the unified vision. |
| Protocol and platform only | Publish the federation protocol and APIs and let others build products | Lets the ecosystem find the use. With no product of its own, there is nothing to prove the model works. |
| Don't build it | Keep improving email, chat, and documents separately | No risk and no breakthrough. |

Two of these appear in the sources as what Google said it would do when development stopped. The plan was to "extend the technology for use in other Google projects" (Hölzle, 2010), which is closest to the third row. And the code and protocols were "already available as open source, so customers and partners can continue the innovation we began" (Hölzle, 2010), which is the fourth.

*Inferred: presenting these as a menu is our reconstruction, and so is matching Google's two stated plans to rows of it. The chosen option and the plans are documented; whether the technology was in fact reused is not. The team workspace and "don't build" are alternatives the framework would have surfaced.*

## 6. Prioritize

Google chose the broadest option and presented all three layers together: "Google Wave has three layers: the product, the platform, and the protocol" (Rasmussen, 2009). Not all of it existed yet. On the same day, the developer blog described an open-source reference implementation and "an open federation endpoint" as "our plan," to arrive "by the time users start getting access" (Peterson, 2009). Three months later, "the product, platform and protocols are still being developed" (Glotzbach & Hannon, 2009).

**Why (as the sources give it):** the ambition was the point. The idea began as Jens Rasmussen's proposal for "a new communications model that presumed all these advances as a starting point" (Rasmussen, 2009). The end-of-development post places Wave among the "innovative projects" Google pursues "because we want to drive breakthroughs in computer science that dramatically improve our users' lives," and says the preview "set a high bar for what was possible in a web browser": "Developers in the audience stood and cheered" (Hölzle, 2010).

**What the choice cost:** the framework prioritizes by weighing impact against confidence. Here the impact was very large if the model was adopted, and Google's own account says the team did not know whether it would be: "we weren't quite sure how users would respond to this radically different kind of communication" (Hölzle, 2010). A narrower first version would have tested adoption with one group before the product, the platform, and the protocol were all under way.

**The rollout.** Access during the preview was by invitation: when Wave opened up, "You no longer need an invitation to wave" (Hannon, 2010). For a tool whose value depends on the other people in the conversation also being there, a gate on who can join works against the thing being tested.

*Inferred: both cost arguments are ours. The sources document the three-layer launch, the stated uncertainty, and the invitation requirement; they don't say that Google weighed a narrower launch, or that invitations held back adoption.*

## 7. Define Success

**Primary success metric:** *The sources state no target.* What they do state is the measure Wave was judged by at the end: "Wave has not seen the user adoption we would have liked" (Hölzle, 2010). Inferred: for a communication tool, the adoption that matters is groups, not accounts. A metric that fits the bet would be the number of waves with several participants returning in the same week, among teams that had started one.

**Input metrics (leading indicators):**
- Share of new users who take part in a wave with at least one other person in their first week. *Inferred: the sources report no activation measure.*
- Share of people returning after a first try. *Inferred, though the sources hint at the gap: the 2010 post asks people who "tried Google Wave out a while ago, and found it not quite ready for real use" to "come back for a second try" (Hannon, 2010).*

**Failed outcome signal:** the one that occurred. Strong interest at launch, "numerous loyal fans" (Hölzle, 2010), and too little adoption to justify a standalone product.

**Tradeoffs (what gets worse):** a model that replaces email, chat, and documents has to be at least as good as each of them at its own job, and the product has to explain itself before it can be useful. Building the platform and protocol alongside the product spreads the team across three audiences before any one of them is proven. *Inferred: these tradeoffs are ours; the sources don't discuss them.*

## What Actually Happened

The developer preview was announced at Google I/O on 2009-05-28 (Rasmussen, 2009; Hölzle, 2010). On 2010-05-18 Wave opened to everyone "as part of Google Labs," with Google Apps administrators able to enable it for their organizations (Hannon, 2010). Seventy-eight days later, on 2010-08-04, Google announced: "We don't plan to continue developing Wave as a standalone product, but we will maintain the site at least through the end of the year and extend the technology for use in other Google projects" (Hölzle, 2010).

The ending was handled with care. The same post committed to "work on tools so that users can easily 'liberate' their content from Wave" and pointed to the open-source code (Hölzle, 2010). Fifteen months later Google gave the final dates: "as of January 31, 2012, Wave will become read-only" and "On April 30 we will turn it off completely," with PDF export of individual waves available until then and two open-source projects, Apache Wave and Walkaround, named for people who wanted to keep using the technology (Hölzle, 2011). That schedule kept the site up more than a year past the "end of the year" minimum promised in 2010.

*Not in these sources: which Google products later used Wave's technology, and confirmation that the shutdown happened on the announced dates. This case makes no claim about either.*

## What This Teaches

**A capability is not a problem.** Wave's founding questions were about what a communication system could be (Rasmussen, 2009), and the product they produced was technically remarkable. The framework's first four steps exist to turn "what could this do?" into "who is stuck, doing what?" before anything is built. Wave's launch post put that question to developers instead.

**"Everyone" is the absence of a segment.** The launch post names no user group beyond developers. Groups in businesses and schools appear three months later (Glotzbach & Hannon, 2009), and teams on discussion-heavy projects, the group Google found Wave served well, a year after the preview (Hannon, 2010). Had that group been chosen first, the product could have been designed, explained, and measured for it.

**A new unit of work is the most expensive thing you can ask users to learn.** A wave was "equal parts conversation and document" (Rasmussen, 2009). People already knew what to do with a message and with a document. A product that replaces both has to give them a first reason to open it, and Google "weren't quite sure how users would respond" (Hölzle, 2010).

**Applause is not adoption.** The developers who cheered the demo (Hölzle, 2010) were responding to what the technology could do. Whether groups of people would move their work into it was a separate question, and it was the one that decided the outcome. Define the adoption measure before the launch, and choose it to match how the product creates value: for a communication tool, that means groups using it together.

**End it properly.** Google gave notice, kept the site running well past the date it first promised, provided export, and left the code open (Hölzle, 2010; Hölzle, 2011). A bet that fails still leaves users who relied on it, and how they are treated is part of the product. [Ending Things](../topics/ending-things/) covers how to do this deliberately.
