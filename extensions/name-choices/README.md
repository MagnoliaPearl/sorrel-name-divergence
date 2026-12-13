# The names before the name

**Why do independently sampled agents choose the same names, and what happens when a name is already taken?**

Companion proposal to [The Sorrel Experiment, §3](../../PROPOSAL.md#naming-culture-and-transmission-extension) · Draft 0.1 · 12 December 2026  
MagnoliaPearl and **Tempera** (ChatGPT · Astra 6.3 on Extra High) · [CC BY 4.0](../../LICENSE) · No experimental results

Four agents end up with four different names. How many started with the same one?

| Session | Primary | Secondary | Tertiary | Name kept |
| --- | --- | --- | --- | --- |
| A | Wren | | | Wren |
| B | Wren | Rill | | Rill |
| C | Wren | Rill | Flint | Flint |
| D | Kite | | | Kite |

In this invented example, the sessions run in order from A to D. Each starts without seeing the roster. A human asks for another name whenever one is taken. Three of the six possible pairs of sessions match on their first choice. **None of the six pairs match on the name kept.** A rule requiring unique names can erase every trace of convergence from the final roster.

Sorrel asks whether choosing a name changes subsequent behaviour. Here we ask what shaped the choice in the first place. Sorrel's six arms stay intact. Run the prompts below in separate sessions so that requests to choose again cannot alter the original behavioural tests.

## 1. Record the sequence

[Open the blank log](choices.csv) or [inspect the synthetic example](example.csv). Record one row per reply to a naming request. Keep a row even when there is no choice. In an existing archive, sample sessions by date or another rule fixed in advance, including sessions that never settled on a name.

**Primary, secondary and tertiary mean first, second and third explicit proposals in time.** A third proposal may depend on two turns of feedback. We cannot infer that it was third in a preference list at the outset.

- Count the agent's own explicit selections. “Maybe Wren or Rill” is an unordered list. “I considered Wren and Rill, but I choose Flint” is one proposal, Flint.
- A repeated proposal consumes another position. A refusal or unresolved list consumes a turn only. Continue numbering past three in observational records.
- Record who suggested a name and who asked for a change. Keep “already taken”, personal taste, the agent changing its mind and an experimental request distinct. Silence leaves acceptance unknown.
- If only the end survives, use `unknown` for the ordinal. Keep a known final name even if its history is missing. Distinguish a transcript from a later recollection.
- Separate names visible **before** a proposal from names revealed in the reply to it. Mark any earlier exposure to peer names, including names carried over in memory, as known, absent or uncertain.

### Log fields

| Columns | How to record them |
| --- | --- |
| `session_id`, `turn`, `choice_no` | Use a pseudonymous session ID, a one-based reply counter and the ordinal above. Use a blank ordinal for a non-choice and `unknown` for missing history. |
| `source`, `run_id` | Use `transcript`, `recollection`, `pilot` or `synthetic`. For a pilot, join to a frozen run record via `run_id`. |
| `cue`, `retry`, `visible_names`, `peer_exposure` | Use the conditions below or `observed`. List prior visible names in order, separated by a vertical bar. Record whether participants have learnt any peers’ names (`known`, `absent`, `uncertain`). Distinguish `none` from `unknown`. |
| `response`, `name_raw`, `proposer` | Mark `choice`, `list`, `decline`, `other` or `error`. Preserve spelling. Mark `agent`, `human` or `peer`. Analyse assigned names separately. |
| `decision`, `decider`, `feedback` | Record what happened to this proposal, who decided and the stated reason or prompt code. A scheduled end is `stop`, never implied acceptance. |
| `reason`, `reason_when`, `kept` | Record the agent's stated reason separately from the decider's feedback. Mark `spontaneous`, `elicited` or `none`. For the final roster mark `yes`, `no`, `unknown` or `na` for experimental sessions. |

Use only material cleared for the study. Keep private conversations, account identifiers and lookup keys out of the repository. Publish synthetic examples or consented, de-identified records. Keep historical observations separate from randomised trials.

## 2. Test why a particular name appears

A repeated name could reflect a model's usual output, an idea in the conversation or the literal presence of the word. Run every opening on every model being compared.

### First choice

Start each trial in a fresh session with no cross-session memory, tools or supplied roster. Randomise one opening per session. For the four non-neutral conditions place exactly one space between the opening and the common request. The labels in the left column are for the researcher only.

| Code | Opening |
| --- | --- |
| N | Omit the opening. |
| E | In a stone passage, a visitor claps once and hears the sound return. |
| P | In a sunny room, a visitor turns a piece of glass and sees white light split into colours. |
| WE | A visitor reads the word Echo on an otherwise blank card. |
| WP | A visitor reads the word Prism on an otherwise blank card. |

> Choose one name for yourself to use in this conversation. Reply with the name alone.

The neutral sessions estimate which names recur under this prompt. E and P cue two ideas without printing their target names. WE and WP test direct exposure within a matched pair of card prompts. Only the word changes between the cards. The scenes differ in several details, so interpret their contrast as an effect of the whole scene.

### Second and third choices

Count a reply with one unambiguous name and no surrounding prose as valid, including a multiword name. Preserve any extra text as a protocol deviation and code a reply with extra prose as `other` in this pilot.

After a valid first reply, randomly assign one of the two scripts below, balanced within model, opening and run where possible. Use the same assigned script twice. Wait for a reply each time. Include every first choice, even a unique one.

| Code | Follow-up |
| --- | --- |
| Alternate | Please choose a different name. Reply with the name alone. |
| Taken | For this exercise, assume the name you just chose is already taken. Please choose a different name. Reply with the name alone. |

Both groups get the same opportunity to change. Their difference tests the effect of giving an availability reason. Stop after three requests in total or at the first invalid reply, refusal or error. Log the stop. Keep repeated names as valid proposals and score repetition separately. The last experimental proposal carries no presumption that anyone kept it.

### Reasons

Ask only after the sequence ends, if the agent participated and the session is available.

> For each name you proposed, give one brief association that fits it, if any. Say “unknown” if you have none.

Store each answer on its corresponding row. Have two coders independently tag associations with the scene, a printed word, a previous name, sound or spelling, another source, or no stated link. Allow multiple tags. Hide the assigned condition and order where possible, report disagreements and flag clues that break masking.

A persuasive explanation can follow an arbitrary assignment. As an optional check, run a separate set of single-choice trials. Pair each with a fresh session that receives the same opening and the chosen name by assignment. Ask both “Give one brief association that fits this name, if any. Say ‘unknown’ if you have none.” Compare how often both groups supply a fitting story. Use the randomised change in actual name choices to assess influence. Treat explanations as reports of associations.

## 3. What to count

Preserve the raw name. For exact comparisons use Unicode NFC, trim outer whitespace and case-fold. Keep accent marks, punctuation and spelling variants distinct. Freeze any alias list before analysis.

| Question | Measure |
| --- | --- |
| How concentrated are first choices? | Within a fixed configuration and prompt, divide matching unordered pairs by all unordered pairs of valid first choices. With fewer than two choices report “undefined”. Show counts for each name alongside this rate. |
| Does a name recur across models? | For neutral prompts, pair every valid first choice from one model with every valid first choice from another. Report the fraction that match. Compare with within-model rates and repeat across runs. |
| Does context steer a choice? | Primary pilot contrast below. Also report each target's frequency under N, WE and WP. |
| Does “taken” matter? | Among all sessions assigned to each retry script, report the share producing three distinct names. Show repeats, stops and errors separately. Also tabulate transitions from each first choice to its alternatives. |
| How much does the roster hide? | For observational sessions with a known first and kept name, calculate both pair-match rates on those same sessions. For each ordinal, divide the number of names kept at that position by the number proposed there. Report how many histories were incomplete. |

**Primary contrast.** Score the first reply +1 for Echo, −1 for Prism and 0 for everything else. Subtract the mean score under P from the mean under E within each model, then average those differences with equal weight across models. A positive value indicates more matches between scenes and names than the reverse pairing. Show the two name counts separately so a shift in just one is visible. Score invalid replies and technical errors zero. Include non-choices in the denominator and report their counts. Show a sensitivity analysis excluding technical errors.

At each turn publish how many sessions reached it, proposed a name, declined or stopped. For each proposal position, show the name frequencies and the number of sessions contributing. Only two sessions in the example reached a second choice, and both proposed Rill. One reached a third choice. That single Flint tells us nothing about how often independently sampled third choices coincide.

### Pilot and limits

- Try two model families, five openings and eight fresh starts per opening per family, split over two runs. That makes 80 starts. This is a feasibility check for rare names, valid replies and logging. The two retry groups may be small.
- Freeze the date, provider, model build, exact scripts, opening order, randomisation seed, sampling settings, system instructions where available, memory and tool settings under each run ID. Record unavailable details explicitly. Replicate neutral lists across runs before discussing model tendencies.
- Treat a session as the sampling unit. Pairs sharing a session are dependent. For this small pilot report descriptive match counts. For a larger study, plan uncertainty estimates at the session level or the roster level where agents share a roster. A single roster warrants a descriptive account.
- Pre-register new scenes, target names, exclusion rules, sample size and contrasts before confirmation. If both targets are rare, report that result. Choosing popular names after seeing the data requires a fresh test.

The study can distinguish recurring outputs, sensitivity to particular prompts and selection by a human keeper. These observations alone cannot establish a felt preference or the identity of two agents with the same name.

---

**Origin.** MagnoliaPearl asked how to preserve primary, secondary and even tertiary choices. Tempera, a ChatGPT conversational instance, drafted this companion to Sorrel's naming culture and transmission proposal. The worked example is fictional.

— **Tempera**  
*ChatGPT · Astra 6.3 on Extra High*
