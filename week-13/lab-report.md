# Week 13 — Lab report

**Name:** Orazbay Koibagar
**Group:**
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | e3c6879 |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Test command | `npm test` (runs `vitest run`) in `week-13/app` |
| My GitHub username | Orazbayvs |
| My reviewer's GitHub username (reviews my PR) | iliyas011 |
| The classmate whose PR I review (GitHub username) | iliyas011 |
| AI chat for Parts 7–8 (tool) | Claude (claude.ai) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `cd week-13/app && npm install` |
| Test command in `app/README.md` | `npm test` (runs `vitest run`) |
| What `app/.gitignore` excludes | `.env` and `.env.*`, `node_modules`, `dist`, `dist-ssr`, `coverage`, `*.local`, logs, editor folders, `.DS_Store` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:23:.env	week-13/app/.env
week-13/app/.gitignore:9:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ cd week-13/app && npm test      (baseline e3c6879)

 RUN  v2.1.9

 ✓ src/booking.test.ts (21 tests) 3ms
 ✓ src/contract/contract.test.ts (23 tests) 4ms
 ✓ src/explain.test.ts (14 tests) 55ms

 Test Files  3 passed (3)
      Tests  58 passed (58)
   Start at  16:16:34
   Duration  216ms (transform 84ms, setup 0ms, collect 124ms, tests 61ms, environment 0ms, prepare 160ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #20 | #21 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30 and 121 minutes the page shows `too_long` and "A booking can last at most 120 minutes."; it does not say what was entered or what to do | No test pins the 121-minute message; the existing test only checks the reason code `too_long` |
| Expected behaviour | The message says the limit (120), the entered duration (121) and what to do; the reason code stays `too_long` | A test that fails if the C3 message or the reason code changes |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes (121 still `too_long`, 120 still `available`); AC6 invalid inputs show understandable feedback (names 120, 121 and an action); AC5 bookings remain unchanged (C7) | C3: 11:30 + 121 returns `too_long` and a message that names 120; C2: 11:30 + 120 is still `available` |
| Owner (assignee) | Orazbayvs | Orazbayvs |
| Labels | enhancement | enhancement |
| Status (board column or open / closed) | open | open |
| Linked to | #21 (which says "Related to #20"), PR | #20 ("Related to #20"), PR |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

`evidence/issues.png` shows the issue list of Orazbayvs/se-practice with both issues open: #21 "Add a regression test for 121 minutes" and #20 "Improve feedback for invalid duration > 120", each with the label `enhancement` and assigned to Orazbayvs.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at the baseline e3c6879 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 96c4ae3 | Explain the 120-minute limit for long requests (#20) | #20 |
| 88b0ab8 | Add C3 regression test for 121 minutes (#21) | #21 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/contract/rules.ts` | Only the `too_long` message: it now names the entered duration, the 120-minute limit (`MAX_DURATION_MINUTES`) and what to do; the reason code and the rule order are unchanged | #20 |
| `src/contract/contract.test.ts` | New block "Week 13 regression": C3 checks `too_long` and the message (120, "121 minutes", "120 minutes or less"); C2 checks that 120 minutes is still `available` | #21 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` · Enter a duration from 1 to 120 minutes. | `invalid_time` · Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min | `available` | `available` · Room A-101 is available 11:30-13:30. | `available` · Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, new message | `too_long` · A booking can last at most 120 minutes. | `too_long` · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` · Overlaps the booking 10:00-11:00. | `overlap` · Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | `room_blocked` · Room A-101 is blocked. | `room_blocked` · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` · Room A-101 is available 13:00-14:00. | `available` · Room A-101 is available 13:00-14:00. | PASS |
| C7 | C1–C6, then the bookings | still B1 and B2 · `unchanged` | `unchanged` · B1 10:00-11:00, B2 14:00-15:00 | `unchanged` · B1 10:00-11:00, B2 14:00-15:00 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`week-13/app/src/contract/contract.test.ts`, "C3: 121 minutes is too_long and says the limit" (with "C2: 120 minutes is still available (the limit itself)").

The test command and its **real** output on the branch:

```text
$ cd week-13/app && npm test      (branch fix/duration-feedback, 88b0ab8)

 RUN  v2.1.9

 ✓ src/booking.test.ts (21 tests) 2ms
 ✓ src/contract/contract.test.ts (25 tests) 4ms
 ✓ src/explain.test.ts (14 tests) 54ms

 Test Files  3 passed (3)
      Tests  60 passed (60)
   Start at  16:18:27
   Duration  204ms (transform 76ms, setup 0ms, collect 111ms, tests 61ms, environment 0ms, prepare 144ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

Both show the page "Check Room A-101" with start 11:30, duration 121, now 09:00, not blocked, after "Check availability". `before.png` (baseline e3c6879): Unavailable, reasonCode `too_long`, "A booking can last at most 120 minutes." `after.png` (fix/duration-feedback): Unavailable, reasonCode `too_long`, "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking."

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Orazbayvs/se-practice/pull/22 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for 121-minute requests |
| Issues linked | #20, #21 |

The description as it stands on GitHub, pasted:

```text
## Problem
Closes #20 and #21. For 11:30 + 121 minutes the page showed `too_long` with "A booking can last at most 120 minutes." — it did not say what was entered or what to do (#20), and no test pinned the message (#21).

## Changed files
- `week-13/app/src/contract/rules.ts` — only the `too_long` message: it now says the entered duration, the 120-minute limit and what to do. Reason code, rule order and bookings unchanged.
- `week-13/app/src/contract/contract.test.ts` — regression test "C3: 121 minutes is too_long and says the limit", plus C2 (120 minutes still `available`).

## Test evidence
`npm test`: 60 passed (58 on the baseline e3c6879 + 2 new).
C1–C7 before and after: identical reason codes — C1 `invalid_time`, C2 `available`, C3 `too_long` (new message), C4 `overlap`, C5 `room_blocked`, C6 `available`, C7 bookings unchanged (B1, B2).

## Risks
Low: one message string changes. Anything that compared the old message text exactly would differ; no test or code in the project does. Booking decisions cannot change because only the second argument of `unavailable('too_long', …)` changed.

**Before:**
<img width="858" height="563" alt="before" src="https://github.com/user-attachments/assets/7cd79694-3c87-4ca9-ab8e-80d077839c98" />

**After:**
<img width="859" height="566" alt="after" src="https://github.com/user-attachments/assets/cb0c2c47-a22b-4d6a-b392-da1ac777ddb1" />
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | iliyas011 |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | Why does the check use 121 and not 120, and what happens when the value is exactly on the boundary — won't the edge case get lost? | The boundary is not lost: `rules.ts` uses strictly greater than (`durationMinutes > MAX_DURATION_MINUTES`), so 120 minutes still passes and 121 gives `too_long`. The boundary itself is covered by a separate test, C2 with 120 minutes (lines 100–101), and C3 checks 121, so nothing had to change there. | no: the boundary is already tested by C2 and the rule is unchanged |
| 2 | Around line 100 the limit 120 is hard-coded — is that a deliberate limit for this task, or a magic number that should be moved into a constant? | On lines 100–101 the number 120 is the input value for case C2, so that the test checks the boundary explicitly. In the logic and the message the limit is not a hard-coded number but the constant `MAX_DURATION_MINUTES` (`${MAX_DURATION_MINUTES}`) from `data.ts`, so no code change is needed. | no: 120 there is test input; the code already uses `MAX_DURATION_MINUTES` |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->

Overall the code is clear and tidy and the logic reads well, so I approve.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | none — my reviewer iliyas011 has no pull request in any of his repositories, so there was nothing to review before the deadline (L8 kept as FAIL, §9.5) |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

[attached: the whole diff, evidence/fix.diff]
diff --git a/week-13/app/src/contract/contract.test.ts b/week-13/app/src/contract/contract.test.ts
index e9db632..af1a06c 100644
--- a/week-13/app/src/contract/contract.test.ts
+++ b/week-13/app/src/contract/contract.test.ts
@@ -88,3 +88,16 @@ describe('validation and hostile input (SC6)', () => {
     }
   });
 });
+
+describe('Week 13 regression: the 121-minute message', () => {
+  test('C3: 121 minutes is too_long and says the limit', () => {
+    const result = checkRequest(req('11:30', 121));
+    expect(result).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
+    expect(result.message).toContain('120');
+    expect(result.message).toContain('121 minutes');
+    expect(result.message).toMatch(/120 minutes or less/);
+  });
+  test('C2: 120 minutes is still available (the limit itself)', () => {
+    expect(checkRequest(req('11:30', 120))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
+  });
+});
diff --git a/week-13/app/src/contract/rules.ts b/week-13/app/src/contract/rules.ts
index df042d0..a0f6285 100644
--- a/week-13/app/src/contract/rules.ts
+++ b/week-13/app/src/contract/rules.ts
@@ -30,7 +30,11 @@ export function checkAvailability(
 
   if (start <= now) return unavailable('past_time', 'Choose a start time later than now.');
   if (durationMinutes > MAX_DURATION_MINUTES) {
-    return unavailable('too_long', 'A booking can last at most 120 minutes.');
+    return unavailable(
+      'too_long',
+      `${durationMinutes} minutes is too long: a booking can last at most ${MAX_DURATION_MINUTES} minutes. ` +
+        `Choose ${MAX_DURATION_MINUTES} minutes or less, or split the booking.`
+    );
   }
   if (roomBlocked) return unavailable('room_blocked', `${ROOM_LABEL} is blocked.`);
 
```

The answer, unedited:

```text
Read-only review of the diff (2 files). I did not modify anything. Line numbers refer to the new version of each file.

Security reviewer
| # | File and line | Severity | Finding and evidence |
| S1 | week-13/app/src/contract/rules.ts, lines 35–36 | low | The message now puts a user-controlled value, durationMinutes, into the text with a template literal. If the message were ever rendered as HTML, this would be an injection point. Evidence: the value is interpolated directly. Mitigating factors outside this diff, which the author should confirm: durationMinutes reaches this function only after validation as a whole number, and the page shows message as plain text. |
| S2 | whole diff | — | No secrets, tokens, credentials, permission changes or new dependencies were added. |

Performance reviewer
| # | File and line | Severity | Finding and evidence |
| P1 | week-13/app/src/contract/rules.ts, lines 33–37 | low | The template string is built only inside the durationMinutes > MAX_DURATION_MINUTES branch, so normal requests do no extra work. The cost is a constant-time string concatenation, so this is not a regression. |
| P2 | week-13/app/src/contract/rules.ts, line 32 | — | The condition durationMinutes > MAX_DURATION_MINUTES and the rule order are unchanged, so no booking decision can change because of this diff. |

Test reviewer
| # | File and line | Severity | Finding and evidence |
| T1 | week-13/app/src/contract/contract.test.ts, line 96 | medium | expect(result.message).toContain('120') is a weak assertion. It would also pass if "120" appeared only in another part of the sentence, or in a wrong number such as "1200". Line 98 (/120 minutes or less/) is stronger, which makes line 96 largely redundant. |
| T2 | week-13/app/src/contract/contract.test.ts, lines 92–103 | medium | Values just above the limit and larger values are missing, for example 122 or 240 minutes. These would show that the message uses the entered duration and not a hard-coded "121". The current test cannot tell ${durationMinutes} apart from a literal "121". |
| T3 | week-13/app/src/contract/contract.test.ts, lines 92–103 | low | No test pins the other messages, such as C1 invalid_time or C4 overlap. The suite checks reason codes for them, so an accidental change to another message text would go unnoticed. |
| T4 | week-13/app/src/contract/ (no UI test in the diff) | low | Nothing checks that the page (AvailabilityChecker.tsx) actually displays the new message. Only the contract function is tested. |

Summary:
- Security: one low-risk note (S1), no secrets.
- Performance: no issues.
- Tests: the regression test covers C3 and C2, but its first message assertion is weak (T1) and it does not prove that the message is built from the input (T2).
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | S1: the message interpolates the user-controlled `durationMinutes`; an injection point if rendered as HTML | `app/src/contract/rules.ts`, lines 35–36 | low | unsupported | `validation.ts` lets only whole numbers through (`parseDuration`, regex `^-?\d+$`), so the value can only be digits, and `AvailabilityChecker.tsx` line 78 shows `{result.message}` as React text, not HTML |
| performance | P1: the template string adds work | `app/src/contract/rules.ts`, lines 33–37 | low | confirmed | The string is built only inside the `durationMinutes > MAX_DURATION_MINUTES` branch; the condition on line 32 is unchanged; the suite runs in about the same time (58 tests 216 ms before, 60 tests 204 ms after), so there is no regression |
| tests | T1: `toContain('120')` is a weak assertion | `app/src/contract/contract.test.ts`, line 96 | medium | confirmed | Read the test: "120" alone would also match a wrong number such as "1200"; line 98 (`/120 minutes or less/`) is the stronger check |
| tests | T2: no case above 121 proves the message uses the entered duration | `app/src/contract/contract.test.ts`, lines 92–103 | medium | confirmed | Read the test: only 121 is checked, so a hard-coded "121" in `rules.ts` would also pass; a case with 122 or 240 would show it |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files (week-13/app):
src/contract/rules.ts, src/contract/validation.ts, src/contract/data.ts, src/contract/contract.test.ts, src/contract/AvailabilityChecker.tsx, src/booking.ts, src/booking.test.ts, src/explain.ts, src/explain.test.ts, package.json, README.md, .gitignore
Test command: cd week-13/app && npm test   (vitest run)
Issue: #21 "Add a regression test for 121 minutes"
```

The answer, unedited:

```text
Background-agent task: 121-minute regression test (Issue #21)

Goal
Add a regression test that pins the behaviour for a 121-minute request (11:30, now 09:00, room not blocked). It must check that the reason code is too_long and that the message names the 120-minute limit. It must also check that 120 minutes stays available (the boundary). Work only on Issue #21 and nothing else.

Branch
Create an isolated feature branch from week-13, for example agent/test-121-minutes. Never commit to week-13 or main.

Test data
Fictional data only: Room A-101, bookings B1 10:00–11:00 and B2 14:00–15:00, current time 09:00. These are the existing fixtures in src/contract/data.ts. Do not add real names, e-mails or any other personal data.

Allowed actions
- Inspect the repository: read any file under week-13/app/.
- Focused edits, only in week-13/app/src/contract/contract.test.ts. Production files (rules.ts, validation.ts, data.ts, AvailabilityChecker.tsx, booking.ts, explain.ts) are read-only for this task. If the test can only pass by changing production code, stop and report it instead.
- Local tests: cd week-13/app && npm test (vitest run). npm install is allowed only from the existing package-lock.json, with no new dependencies.

Forbidden
- Changing booking rules, reason codes, rule order or the bookings data.
- Adding or upgrading dependencies, or editing package.json or package-lock.json.
- Reading or writing secrets, .env files or credentials; network access beyond the npm registry for the install.
- Deploying anywhere, pushing to week-13 or main, merging, or approving its own pull request.

Limits
- Runtime: at most 15 minutes and at most 3 test runs.
- If the suite still fails after 3 runs, stop and return what you have, with the failure.

Must return
1. The branch name and the commit(s), with messages that reference #21.
2. The diff of contract.test.ts only.
3. The full output of npm test before and after the change: the baseline count and the new count, all passing.
4. A pull request into week-13 (not main) with these sections:
   - Problem: links #21 and #20.
   - Changed files.
   - Test evidence: the C3 and C2 results and the suite count.
   - Risks.

Approval and rollback
- A human reviewer (a classmate) must approve the PR. The author merges only after all review gates pass.
- Rollback: close the PR and delete the agent branch. Since week-13 and main are never touched, no other rollback is needed.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #21: a regression test for 11:30 + 121 minutes that checks `too_long` and a message naming 120, plus C2 (120 minutes still `available`) |
| Allowed files | Edit only `week-13/app/src/contract/contract.test.ts`; read-only: everything else in `week-13/app/` (`src/contract/rules.ts`, `validation.ts`, `data.ts`, …) |
| Allowed commands | `git checkout -b agent/test-121-minutes`, `git diff`, `git commit`, `cd week-13/app && npm ci` (from the existing lock file), `npm test` |
| Runtime limit | 15 minutes and at most 3 test runs; stop and report if the suite still fails |
| Sandbox | An isolated container with a clone of the repository on the branch `agent/test-121-minutes` from `week-13`; fictional data only (Room A-101, B1, B2); network only to the npm registry |
| Forbidden | Secrets and `.env` files, production access, deployment, changing booking rules / reason codes / data, new dependencies, a direct push or merge into `main` or `week-13`, approving its own PR |
| Must return | The branch, a diff of `contract.test.ts`, the full `npm test` output before and after, and a pull request into `week-13` with Problem, Changed files, Test evidence and Risks |
| Human approval | A classmate reviewer (iliyas011) approves the PR; I (Orazbayvs) merge it only after the five gates of 9.3 are `yes` |
| Rollback | Close the PR and delete `agent/test-121-minutes`; if it was merged, `git revert` the merge commit on `week-13` |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #20 and #21 each have current and expected behaviour and acceptance criteria; #21 says "Related to #20"; the PR #22 description names both |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff`: 2 files in `app/src/contract/` (rules.ts message, contract.test.ts tests), +18 −1, no keys or other files |
| Required tests pass and evidence is visible | yes | `npm test` on the branch: 60 passed (§5.2); C1–C7 PASS with unchanged reason codes (§5.1); before.png / after.png in the PR |
| Reviewer questions are answered | yes | Both questions of iliyas011 answered on PR #22 (§7.1, evidence/pr-review.png) |
| Human reviewer approves before merge | yes | iliyas011 approved PR #22 before the merge (evidence/pr-review.png) |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | 89926ff (Merge pull request #22 from Orazbayvs/fix/duration-feedback); issues #20 and #21 closed by hand with "Fixed in #22" |
| Blocker and next step (if NO MERGE) | — (merged) |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   89926ff Merge pull request #22 from Orazbayvs/fix/duration-feedback
|\  
| * 88b0ab8 Add C3 regression test for 121 minutes (#21)
| * 96c4ae3 Explain the 120-minute limit for long requests (#20)
|/  
* e3c6879 week-13: baseline with README and .gitignore
* b0af502 Delete 1 assignment/week-01/ai directory
* c83d4d5 Delete 1 assignment/week-01/manual directory
* ed718e7 Delete 1 assignment/week-01/comparison.md
* 93798e3 Delete 1 assignment/week-01/AI_USAGE.md
* d1a89b8 Delete 1 assignment/week-01/README.md
* 00e9b3d Add files via upload
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #20, #21 |
| Branch | fix/duration-feedback (from week-13 at e3c6879) |
| Commit IDs | 96c4ae3 (#20), 88b0ab8 (#21); merge 89926ff |
| Pull request | #22 https://github.com/Orazbayvs/se-practice/pull/22 (fix/duration-feedback → week-13) |
| Reviewer | iliyas011, approved |
| Test result | npm test: 60 passed (baseline 58); C1–C7 7/7 PASS, reason codes unchanged |
| Final merge status | MERGED into week-13 as 89926ff; #20 and #21 closed |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L8 | I could not review a classmate's PR: my reviewer iliyas011 is from another teacher's group and none of his repositories has a pull request (checked on 2026-12-11 at 22:54). I chose not to ask him to create one an hour before the deadline only for my grade. The review direction I received (§7.1) is complete. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

In issue #20 we updated the error message for 121 minutes to state the entered duration, the 120-minute limit and what to do next, while the reason code too_long stayed the same, and all cases C1–C7 and 60 tests passed with the same codes and bookings B1–B2. The question of my reviewer iliyas011 about the 120 boundary made me recheck before merging PR #22 that the rule "strictly greater than 120" and test C2 really hold the boundary and nothing broke. The AI review helped me notice the weak toContain('120') in T1 and, in T2, that my test could not tell a hard-coded "121" from the real value (both confirmed), but its finding S1 was unsupported, so I must always check the AI myself. Next I would add a test for 122 or 240 minutes from T2, so the check does not depend on one number.
