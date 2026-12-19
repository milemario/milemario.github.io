# Sec-Quest · Instructor notes

[Open the guild](https://milemario.github.io/security-conversations/) · [Open The last pay run](https://milemario.github.io/security-conversations/?mode=payday)

## A 15-minute activity for non-technical students

**Opening question.** If the organisation discovers a data leak 45 minutes before payday, which services should it stop?

Give each team of three or four one browser. Choose a reader, a decision maker and a challenger. A fourth member can record the reasons. Ask the challenger to name someone who could be harmed by the chosen action. Rotate roles after two decisions.

| Minutes | Activity |
| --- | --- |
| 0–2 | Open The last pay run, enter a team alias and read the remit. |
| 2–10 | Make six decisions. The clock charges simulated minutes for actions. Discussion costs nothing. |
| 10–12 | Review the outcome and write a handoff. Save the team report as a text file. |
| 12–15 | Compare teams. Ask which decision protected employees and which moved risk to somebody else. |

### Debrief

A team can release the verified payroll while keeping the affected document view closed. The separate services make this possible. Ask what changes if both functions depend on a single compromised system. A second question is whether the bank’s acceptance of a file proves every employee authorised their bank account change.

The fastest run is not necessarily the best result. The exercise tracks the cutoff, a disputed payment and unresolved risks. The main outcome headline prioritises missed deadlines, so have teams read all the remaining issues. The clock, service separation, approval requirements and processing times belong to this fictional scenario.

### Optional discussion rubric

Award up to two points each for the following. Give one for recognising the issue and two for explaining it with a specific decision or consequence.

- Separate the affected service from business operations that can continue.
- Preserve relevant evidence with appropriate access limits.
- Verify payment changes through a trusted channel.
- Explain the business impact of the deadline and any delayed wages.
- Name a residual risk, a responsible owner and a next step.

## Campaign and arena

The campaign starts with Bence. After the first three decisions, choose a specialty and use the guild map to select more contacts. Each contact covers three questions. The three audits cover five, five and ten. Further review turns are possible. **Settings** switches guided answers and the final hearing timer on or off. The field guide is always available.

Use **Journal** to revisit weak choices, practise the latest missed questions or export the campaign record. Practice leaves the original record unchanged. Old saves retain campaign progress. Prior decisions cannot be reconstructed if the old version never logged them.

For a short competition, generate a code in **Arena duel**. Teams using that code receive the same shuffled deck and answer order. Compare after the same number of answers. Arena rewards go to the character but do not finish campaign contacts.

Progress is local to the current browser and device. Reports are editable and are intended for learning and discussion. There is no central gradebook. For a shared computer, collect the report first. **Play again** clears the classroom round, while **New campaign** resets the campaign and arena separately.

## Maintenance

Run `node tests/sec-quest.test.cjs` from the repository root. The game uses local WebP copies of the original character artwork. Keep the originals in `assets/characters`.

For the two revised questions on sender authentication and early warning, see [DMARC scope](https://www.rfc-editor.org/rfc/rfc7489.html#section-2.4) and [Directive (EU) 2022/2555, Article 23](https://eur-lex.europa.eu/eli/dir/2022/2555/oj).
