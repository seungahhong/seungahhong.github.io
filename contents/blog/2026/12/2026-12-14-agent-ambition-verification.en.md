---
layout: post
title: 'How Big a Job Can You Give an Agent? As Big as You Can Verify'
date: 2026-12-14
published: 2026-12-14
category: AI Engineering
tags: ['agents', 'ai-adoption', 'code-quality']
comments: true
thumbnail: './assets/14/thumbnail.en.png'
github: ''
---

# How Big a Job Can You Give an Agent? As Big as You Can Verify

Plenty of teams use coding agents and still hand them only small bug fixes and extra tests. This post is for developers and team leads who want to delegate something larger but aren't sure they could trust the result.

It starts from Addy Osmani's [Your Ambition is your Agent's Bottleneck](https://x.com/addyosmani/status/2128026328871952420), posted on X on December 2, 2026. Osmani works on Claude Code at Anthropic, and he argues that today's models can already reach goals 10 to 100 times larger than the ones we set. Most of the essay, though, is about what gets stuck once you raise the goal. When building gets cheap, the work piles up at checking the result, deciding whether to ship it, and killing what isn't worth keeping.

The essay ranges into product strategy. I've regrouped it into an order a development team can act on, and at the end I check the examples it cites.

## Small tasks only ever prove small abilities

Osmani describes a pattern he sees often. Someone gives an agent a small, safe task. It goes well, so they give it another of the same size. Six months later their verdict is that agents are fine for small stuff, which is unsurprising, because small stuff is all they ever asked for.

The model's own estimates need the same suspicion. Models learned from human writing, so when one says a task takes two weeks, it may be repeating how long the work took when people typed every line. Osmani's advice is to doubt both estimates, yours and the model's. Give the agent a bigger goal, the limits it must respect, and a definition of done, then let a real check decide.

His analogy is the American factory of the early 1900s. Many factories swapped steam engines for electric motors but kept the building and the machine layout, and productivity barely moved. The gains came after factories were rebuilt with a motor on each machine and a floor plan that followed the work. A team that adopts agents, keeps the same three-feature plan, and only shortens the schedule is in the first group.

## Each multiplier gets stuck somewhere new

Osmani asks people to pick a multiplier. If building cost half as much, what would you do? That is the 2x level. At a tenth of the cost, it's 10x. Each level breaks at a different point, so knowing yours tells you what to prepare next. This table merges two from the essay. A performance budget is a limit on load time or size that a change may not exceed, and a feature flag is a setting that turns shipped code on or off.

| Multiplier | How you work | What gets stuck | What to have first |
| --- | --- | --- | --- |
| 2x | The same work, faster | Review | Well-defined tasks, local tests, diff review |
| 5x | Several streams in parallel | Coordination | CI and a preview environment per branch, small pull requests (PRs), reviews based on test output and screenshots |
| 10x | The next ten features instead of three | Verification | Automated evals, visual regression tests, performance budgets, feature flags, staged rollouts, written quality criteria |
| 100x | Experiments where you used to hold meetings | Judgment and taste | Thresholds and end dates set in advance, weekly decisions, a habit of removing features |

Most people Osmani talks to are at 2x and believe they are at 10x. That mistake is costly. They add volume without building the checks that 10x needs, the output turns to mush, and they conclude that AI only produces slop. Skipping a rung is fine. Skipping that rung's checks isn't.

## Divide the estimate by 30

This exercise shows what is really taking the time in your plan. Divide an estimate by 30, so three months becomes three days and three weeks becomes tomorrow. Nobody is promising that date. You ask what would have to be true to hit it, then sort the answers.

| Kind | What it sounds like | What to do |
| --- | --- | --- |
| Real constraint | "Legal has to review it," "the migration runs for 40 hours" | Start it today, before any building |
| Inherited constraint | "We always start with a design review," "QA takes a week" | Ask of each one whether it still applies |
| Missing verification | "We couldn't tell if it worked," "nobody can review that much in a day" | Invest here |

Osmani's example is single sign-on for enterprise customers, scoped at a quarter. Divided by 30, that is three days. An agent can connect to a test identity provider in about a day, so the coding isn't the obstacle. Security review and scheduling with customers' IT admins are, and both can start today.

The two rounds of design documents date from when you couldn't prototype the feature, so they deserve a second look. What you do need to build is an automated test suite that runs against real identity provider sandboxes. He thinks the whole thing might then take two weeks. That misses three days, but it's far from a quarter.

Even if the schedule doesn't shrink, you will know why it takes as long as it does.

## Build the checks before you raise the goal

When building gets cheaper, so does building the wrong thing. If an agent hands you fifty plausible features and you would put your name behind five of them this Friday, your velocity is five.

Verification in the essay covers more than passing tests.

- **Automatic rejection**: tests, evals, type checks, visual diffs, performance budgets
- **Safe exposure**: preview environments, feature flags, staged rollouts, a kill switch
- **Real signal**: metrics you trust and a short path to user feedback
- **A spec written first**: what "good" means, agreed before anything is built

Osmani says teams usually skip the last one. Without it there is nothing to check against, and the model fills the gaps by guessing.

Watch the share of changes that get reverted first. If it climbs as you delegate more, drop back a level and build the checks you skipped. Osmani suggests two more numbers to track: the time from evidence to decision, and the share of failed experiments you removed by their deadline.

## What happened to review when PRs tripled

Does review really get stuck? One study looked at this with data from a single company. [AI Writes Faster Than Humans Can Review](https://arxiv.org/abs/2607.01904) follows a mid-sized software company whose CTO set a goal in June 2025 of doubling merged PRs per engineer with AI. It covers 802 developers and 196,212 PRs.

Company-wide PR volume grew 3.1x while the pool of reviewers grew 1.5x, so the load per reviewer doubled. That fits Osmani's argument. But the company did reach its target of 2x per engineer, in the tenth month, and the share of PRs that were reverts went down slightly. Automated review absorbed much of the extra load, and work kept moving.

That isn't a clean bill of health. The median reviewer still left comments on about three reviews a month while their approvals without a comment roughly doubled, and the share of PRs that any human reviewed fell from 89% to 68%. The authors note that this is one company, that revert shares get diluted as PR volume grows, and that reverts miss defects, incidents, and maintainability. They found no sudden drop in quality, and they can't rule out a slower one. So read the revert rate I recommended above next to your incident count.

## Applying it to the backlog and to experiments

### Sort the backlog by risk and by ease of checking

A backlog is full of work you agreed to do and never had the capacity for. Next to priority, note two more things: how bad it would be to get wrong, and how easy the result is to check.

| | Easy to check | Hard to check |
| --- | --- | --- |
| **Low risk** | Batch it to agents, gate with automated checks, ship behind flags | Release to a few users and watch |
| **High risk** | Agents build it, a person reviews the tests and metrics | Pricing, core screens, anything that rests on trust. Spend human time here |

Typos, accessibility issues, and small performance fixes sit in the top left. They rarely make it onto a meeting agenda and can linger for years. With checks in place, agents can work through them every night, which frees your time for the bottom right.

### Compare prototypes instead of holding meetings

Picture three design options and four meetings spread over three weeks. If building an option takes less time than the meetings, build it. Most products don't have the traffic to A/B test everything they build, so narrow the field with cheaper tests first.

1. Build ten prototypes that really work.
2. Have the team use all of them for a day and drop about half.
3. Show each survivor to five users.
4. Open the last two or three to a small group and watch early metrics.
5. Pick one and A/B test it against the current version.

### Set the end date before you build

Cheap to build doesn't mean cheap to keep. Every feature adds support tickets, documentation, edge cases, and security work. So separate what you build to learn something from what you intend to maintain.

For the first kind, write down the bar and the end date before launch. One example is to keep it if 15% of the customers who asked for it still use it weekly after 30 days. If it misses, removal is the default. Labeling it as experimental and opening it to a small group makes removal easier.

The essay has a fourth application, which asks what a brand-new team in your market would build today. It sits further from day-to-day engineering, so I've left it out.

## What agents won't solve for you

Some limits remain even with good verification. Users can absorb only so much change, so ship coherent releases rather than a constant stream. If your organization decides quarterly, building faster only grows the queue for approval. If engineering speeds up while support, docs, sales, and legal stay where they are, the bottleneck moves to them. Twenty parallel changes to the same screen will collide, so settle ownership and interfaces early and run integration checks continuously.

You also have to choose what not to build. High costs used to make many of those choices for us. Now a person has to make them.

## Keep failed attempts in IMPOSSIBLE.md

This is the easiest suggestion to copy. Record what your agent failed at in an `IMPOSSIBLE.md` file in the repository, and run the list again when the model, your checks, or your instructions improve. Osmani suggests logging the task, the prompt, the context, and the check that failed. I've added a date and a suspected cause.

```markdown
## Move the payment module to the new SDK in one pass

- Tried on / model: 2026-12-14 / (model name)
- Prompt: prompts/payment-migration.md
- Context given: current module, new SDK docs, contract tests
- Failed check: contract test for the refund scenario
- Suspected cause: partial refund rules weren't written down anywhere
- Retry when: the partial refund rules are documented
```

Over time the list separates what the model couldn't do from what you forgot to explain. Osmani makes the same point: many things that look impossible are underspecified.

## Checking the essay's examples

The essay cites most of its examples without linking a source, so I looked for the originals. The Kohavi and Booking.com examples come from its argument for running experiments instead of debating in meetings.

| What the essay says | What I found |
| --- | --- |
| Factories saw the benefit of electric motors only in the 1920s | Correct. [Paul David's 1990 paper](https://www.gwern.net/doc/economics/automation/1990-david.pdf) finds no effect on manufacturing productivity before the early 1920s and explains that replacing plants that still worked didn't pay. [Later work](https://www.nuffield.ox.ac.uk/economics/history/paper31/davidwright.html) argues that technology alone doesn't explain the 1920s surge. |
| Ronny Kohavi, an expert in online experiments, ran personalization at Amazon and Microsoft | Half right. [His own bio](https://ai.stanford.edu/~ronnyk/) lists personalization at Amazon. At Microsoft he founded the experimentation platform team. |
| More than half of the changes Amazon tested didn't move their metrics | Broadly right. [A 2009 paper](https://ai.stanford.edu/~ronnyk/ExPThinkWeek2009Public.pdf) by Kohavi and colleagues puts Amazon's success rate below 50%. The underlying data isn't public. |
| Booking.com runs over a thousand tests at once | True as of 2017, according to a [paper](https://arxiv.org/abs/1710.08217) by its employees. I couldn't confirm a recent figure. |
| Five users find most usability problems | True on average. [Nielsen](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/) puts it at about 85%, but in [Faulkner's 2003 study](https://doi.org/10.3758/BF03195514) groups of five ranged from 55% to 99%. Fix what you find and test again. |

One wrong job title doesn't sink the argument. I would still read 10x and 100x as prompts for thinking, since nobody measured them. Osmani himself notes at the end that he works at an AI lab and that most people have a token budget to consider.

## Something to try this week

Pick one task you've been putting off because it looks too big. Divide the estimate by 30 and sort what stands in the way into the three kinds. Start the real constraints today and build the missing checks first. Then give the agent the goal, the limits, a definition of done, and a way to check its own work, and see how far it gets.

If it works, choose something a little bigger. If it doesn't, log it in `IMPOSSIBLE.md` with your best guess at the cause. A vague goal or a missing check you can fix and retry right away. If the model isn't there yet, try again when the next one comes out.

## References

- Addy Osmani, [Your Ambition is your Agent's Bottleneck](https://x.com/addyosmani/status/2128026328871952420), X, 2026-12-02
- Felix Rieseberg, [How to be more ambitious: A tutorial for humans with models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/), 2026-10-13. Osmani recommends it alongside his essay. It splits ambition into speed, altitude, depth, and range.
- Hao He et al., [AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate](https://arxiv.org/abs/2607.01904), arXiv, 2026

Sources for the fact check are linked in the table above. All web sources were checked on December 13, 2026.
