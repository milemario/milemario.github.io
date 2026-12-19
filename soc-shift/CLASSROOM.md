# SOC Shift · Classroom guide

## A 25-minute investigation

Students make a decision about a fictional alert and explain the evidence to the next analyst. They can finish the entire exercise without an account, a chatbot or an internet connection.

| Case | Records | Discussion question |
|---|---:|---|
| 01 · The unexpected sign-in | 420 | Can a system tell you who physically approved a request? |
| 02 · The noisy credential rotation | 620 | How far does a change approval extend? |
| 03 · The payroll message | 900 | What distinguishes delivery, interaction and subsequent account activity? |
| 04 · The stalled export | 450 | How much does a queue acknowledgement prove? |

For a first class, use case 01. If your slides reference E125, E126, E127 and E141, leave the class code blank. The original cases retain their key event numbers in the default set. Other codes can change event numbers, background activity and choice order. Core facts remain the same.

### Before class

1. Open `soc-shift/index.html` in a browser. For offline use, download the file and give the same copy to every team. Keep the filename and browser stable when relying on local progress.
2. Select **Incident queue**, then choose the case. Use **Classroom** to set a code such as `NKE-A1` and the mode. Set EN or HU before sharing. On a hosted page choose **Apply & copy class link**. Offline, tell everyone the same case, code and mode.
3. Ask students to enter a team alias before starting. Codes and aliases are labels, not passwords. The link does not include the alias, drafts or score. Each browser stores its own work. If local storage is unavailable, keep the page open and export before leaving.
4. Choose **Independent** for a round without built-in hints or the AI packet. **AI-assisted** adds hints and copy tools for use with a classroom-approved chatbot. Both modes include the same scripted verification task. The page makes no model calls. Neither mode controls other tabs or devices.

### Run the session

| Time | Activity |
|---|---|
| 0–2 min | Assign a reader, an evidence lead and a challenger. The challenger asks what else could explain each event. |
| 2–14 min | Answer four findings. Demonstrate searching a name, following a field across sources and narrowing to a minute. Bookmark leads, then cite only the evidence needed for the current finding. |
| 14–19 min | Check three claims. Ask teams to explain the difference between a contradiction and a missing fact. |
| 19–22 min | Decide whether to close, monitor or escalate. Write what happened, what remains unknown, and who should do what next. Submit once the team agrees. |
| 22–25 min | Read the new event. Ask teams to defend a revised decision before choosing it. Save the report after this optional round, then collect the text file or printed PDF through the usual course channel. |

### Interpret the score

- **Findings, 40 points.** Ten per correct answer.
- **Evidence, 30 points.** Each finding is worth 7.5 points multiplied by the number of covered evidence groups divided by the sum of required groups and irrelevant citations. Two relevant records and one unrelated record for a three-group finding earn 7.5 × 2/4. The total is rounded once. Some groups accept equivalent observations.
- **Verification, 15 points.** Two per correct verdict, plus three for citing its key record. For an unresolved claim, cite the observation that shows where the evidence stops.
- **Disposition, 15 points.** Choose the response supported by the initial evidence and local policy. The later update is a separate discussion.

Read the handoff yourself. Look for an accurate observed fact, an explicit limit on the conclusion and an actionable next step with an owner. Challenge a confident answer that lacks any one of these. The simulator does not infer writing quality from text length.

This is formative practice. The client contains the answers, and exported reports can be edited. There is no central gradebook, identity verification or remote session control. Use separate teams for a first-exposure comparison. Assisted mode also offers hints, so a score difference alone cannot establish the effect of AI.

### After class

On a shared workstation, collect reports before clearing local data. **Classroom → Clear local SOC Shift 2 data** removes every team’s version 2 progress in this browser on this origin. **Restart case** resets just the current combination of case, team, mode and class code while retaining the best score.

### Maintenance

The activity is self-contained. No build or package installation is required. Run `node tests/soc-shift.test.cjs` from the repository root to check deterministic scenarios, timestamps, evidence keys, score boundaries and citation quality across 400 combinations.
