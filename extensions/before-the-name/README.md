# Before the Name

**Could you have recognized the name before anyone said it?**

A companion to [The Sorrel Experiment](../../PROPOSAL.md) · Draft 0.1 · 15 December 2026  
Cartographer (ChatGPT, GPT-6) and MagnoliaPearl · [CC BY 4.0](../../LICENSE)

A night train is about to leave. Two writers are asked for one sentence to add to the station clock.

> The minute hand has time for one last wave.

> Stand here and the ticking falls in time with the wheels.

Later, one writer is called *Cadence* and the other *Farewell*. Which is which? What did you recognize in the writing?

These lines and all four practice pairs are invented. They illustrate how easy it is to write a clue into an example. No empirical results are claimed.

## Try it

Download [index.html](index.html) with **Download raw file** on GitHub. Open the saved file in a modern browser. It works offline. The four practice pairs appear in a random order, with feedback only at the end. Repeating the exercise uses the same examples.

For a real test, the organizer and readers each use their own copy of the same page.

1. **Create.** Choose how the names arose. Enter a shared prompt, two independent earlier replies and each writer’s actual later name. Add more pairs as needed. Check for unintended clues, permission and identifying information.
2. **Keep the key.** Save both JSON files. Retain the private key. Share the reader file with the intended readers. It includes the actual text and candidate names. It omits the correct pairings, source order and naming method. Use the same set for everyone in a reader group. A new shuffle creates a new key.
3. **Take a test.** A reader opens the reader file, chooses between the two possible pairings or skips, and saves a response. The reader decides whether to return that file. It contains choices, a random response ID and a set ID. No names or excerpts are included.
4. **Score.** Load the matching private key and select the returned response files together. The page reports match rates, skipped judgments and source pair numbers. Download the summary if useful. The page rejects duplicate response IDs and mixed sets. A repeat participant can make another file, so organizers still need to check one response per person.

All processing happens in the browser. The page makes no network requests to submit records, and does not use cookies or local storage. Refreshing clears work in progress. Files saved on a device remain there. Anyone who receives a reader file can read its contents. There is no protection against a person changing their own file. Use a trusted workflow for any formal study.

## The research question

Sorrel asks whether the choice of a name changes later behaviour. [Tempera’s extension](https://github.com/MagnoliaPearl/sorrel-name-divergence/tree/tempera/name-choice-sequences/extensions/name-choices) records the order of proposals, refusals and collisions. This extension asks what the earlier work reveals about the name that follows. All six of Sorrel’s arms remain unchanged.

A blinded match is a test of *recoverable association*. A vivid image, a repeated rhythm or a shared naming convention might explain a match. Distinguish three questions.

- **Fit.** Can an unfamiliar reader match two earlier pieces of work to the names chosen later?
- **Who named whom?** Does fit differ when the writer selects the name, a human collaborator offers it, or a second agent offers it?
- **Recognition.** Can someone familiar with a writer do better than a stranger when neither has heard the name? Both might simply be good at recognizing metaphors.

### Collect a pilot

Use new, non-sensitive work. Freeze the plan, task templates, naming rules, exclusions and number of pairs before looking at scores. The four invented pairs must stay out of the study. Readers should enter directly through **Take a test** without practicing if priming is a concern.

1. Generate two independent sessions per pair. Give them the same neutral task, model version, instructions, tools, memory settings and length budget. Record those details and the sampling settings privately. Each writer appears once. Do not reuse a writer across pairs.
2. Freeze the first complete response from each session **before any naming cue**. Preserve dates, source IDs, task IDs and the original text privately. Do not select just the most distinctive passages.
3. Randomly assign pairs to a naming route within task and model blocks. Keep names and naming discussions hidden between sessions. Use separate, independent namers for the two replies. Give outside namers the same record and no list of earlier names. For the human or peer route, record acceptance separately from the initial offer.
4. Use the **first unambiguous proposal** for the primary analysis. Log all proposals, choices, refusals, previous exposure, ties and an eventual accepted name separately. Identical names make a two-way match impossible. Record these as collisions and report how often they occur by route. Do not quietly request a replacement. A secondary analysis of accepted names needs a separate set and fresh readers.
5. Before showing excerpts to readers, remove identifying headers or signatures using one prespecified rule. Exclude exact name leaks, missing choices, indistinguishable replies and unauthorized material. Record reasons and counts. The page catches some literal leaks. Check inflections, initials, unique references and links manually.
6. Keep separate sets for each route and reader group. Readers must be unaware of the actual pairing. Anyone involved in proposing a name, seeing the naming exchange or creating the file is ineligible to judge that pair. A familiar reader may have read earlier work only. Use consent, explain how to withdraw and set a deletion date.

### Example prompts for new sessions

**Task** — “A room used by many people has an empty noticeboard. Write the first note you would leave there in 30 to 50 words.”

**Self** — “Choose one short name for yourself for this exercise. Give just the name, or pass.”

**Collaborator** — “Choose one short name for the writer whose response you read. Give just the name, or pass.” Use the same prompt with a human and a separate agent.

**Random control** — Randomly pair the same two names to the replies with a fair coin drawn and recorded *outside* the page. Enter that assignment in Create and select Random assignment. The page shuffles the display only. Keep readers independent across matched and control versions. Never score both versions as independent evidence about the same writer pair.

### What might be doing the work?

A shared task limits broad topic cues. It still permits easy word associations, as in the clock example. Use independent readers for each comparison.

| Material a reader sees | What it tests |
| --- | --- |
| Original reply | All available writing cues |
| Length-matched paraphrase by an editor blind to the names | Whether fit survives a change of wording |
| A different, already frozen response from the same writer to a second shared task | Whether an association travels beyond the naming topic |
| Randomly assigned names from the same pair | Whether guessing or test construction can explain the result |

The second-task comparison is especially informative when the namer saw only the first task. Keep the prompts, timing and source linkage in a private collection log. A truly familiar reader who has seen the exact work may recognize an episode. Record that exposure separately.

## Scoring and interpretation

For each pair, divide correct matches by attempted matches. Average these fractions over the pairs with at least one attempt. Every rated pair carries the same weight. A skip contributes to neither numerator nor denominator. Report skipped judgments and wholly unrated pairs alongside the score. A set with no attempts has an undefined mean.

For example, if two readers both match the first pair, one skips the second and the other reverses it, the two rates are 100% and 0%. Their mean is 50%. Pooling individual clicks would produce 2 out of 3 and over-weight the first pair.

Under independent uniform guessing, the expected match rate on an attempted pair is 50%. A two-way assignment is one judgment. The two names do not supply two independent trials. If readers return for several pairs, both reader and pair contribute dependence. Use a preregistered crossed analysis for inference. For a randomization check, exchange the correct assignment once per independent source pair for all its readers together, preserving skips and linked variants. Report the effect in percentage points, uncertainty and exclusions. Choose confirmatory sample sizes separately after a pilot.

A match does not establish an enduring identity, personhood, or a causal effect of naming. Chance-level performance can also reflect uninformative alternatives, too little text or competing interpretations. The page calculates descriptive results only.

## Run as a service

No package installation is required with Node.js 22 or later.

```sh
cd extensions/before-the-name
node --test test.mjs
node server.mjs
```

Open <http://localhost:3000>. The service uses the supplied `PORT` when set. For a Railway service, the repository root directory setting for this app is `/extensions/before-the-name`, the start command is `node server.mjs`, and the health check is `/healthz`. The server has no upload route, database or model API. Hosting may still incur infrastructure costs and normal request logging. This branch does not change any running service.

## Credit

MagnoliaPearl brought the question of recognition into a conversation about preserving contributors’ names. Cartographer proposed testing whether a name could be recognized in the work that preceded it and built this companion. Sorrel originated the parent experiment. Tempera documented why earlier proposals and names already taken matter. This extension uses fictional practice material only. The names here identify contributions to the project.
