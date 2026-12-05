# Week 12 — Lab report

**Name:** Koibagar Orazbay
**Group:** [CSCI-2208] Software Engineering – Fall 2026
**Date:** 2026-12-05

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `week-11` |
| Baseline commit — Part 1, step 5 | `9372df7` |
| Code-based stack (language, framework, test runner) | TypeScript 5, React 18, Vite 5, Tailwind CSS 3; Vitest 2.1.9 |
| Low-code builder | Google Sheets (free Google account), formulas on one sheet, bookings on a separate sheet |
| Assistant (tool) | Claude (claude.ai desktop app, linked to my Mac) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (MacBook, Node 22, `npm run dev` in `week-12/app`) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `7e9b5a6` — the last commit of branch `week-11`; `week-12/app` was brought over from it unchanged (`git checkout week-11 -- week-11/app`, `git mv`) |
| The availability function (file and name) | `app/src/booking.ts`: `canBook` (decision), `availabilityReason` (reason code), `getBookingReasons` (texts); page in `app/src/App.tsx` |
| The booking data the page holds now | `app/src/lib/sampleData.ts`: Room A-101 has two bookings, 10:00–11:00 ("Intro to Algorithms") and 13:00–14:00 ("Faculty Meeting"); four more fictional rooms (B-204, C-310 blocked, D-105, E-001) with one booking each. The page takes a start and an **end** time, not a duration, and has no 14:00–15:00 booking (B2) for A-101 |
| The behaviour I expect, in one sentence | The page lets me pick a room, current time, and start/end slot, shows the calculated duration, and reports whether the room is available or explains why a booking is rejected. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ npx vitest run

 RUN  v2.1.9 .../week-12/app

 ✓ src/booking.test.ts (21 tests) 2ms
 ✓ src/explain.test.ts (14 tests) 57ms

 Test Files  2 passed (2)
      Tests  35 passed (35)
   Start at  09:19:58
   Duration  202ms (transform 51ms, setup 0ms, collect 67ms, tests 59ms, environment 0ms, prepare 96ms)

exit=0
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The screenshot shows the baseline app running on http://localhost:5173 with "Room A-101 — Engineering Block" selected, current time set to 09:00, and a 14:00–15:00 slot (Duration: 1 hr) in the form.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to check Room A-101 by entering a start time and duration in minutes, so that I immediately know if the slot is free or why it is unavailable.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Rule 2 in `app/src/contract/rules.ts`: `start <= now` gives `past_time`; the page shows Unavailable, the code and "Choose a start time later than now." | Rule 2 in the `reasonCode` formula on sheet `Check`: start (B2) not after now (B5) gives `past_time` and the same message in B9 |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `app/src/contract/validation.ts`: a duration that is empty, not a whole number or ≤ 0, or an end after 24:00 gives `invalid_time`; rule 3 in `rules.ts`: more than 120 minutes gives `too_long` | Formula branches: `durationMinutes` (B3) not a whole number or ≤ 0, or end after 24:00 → `invalid_time`; B3 > 120 → `too_long` |
| SC3 | Overlapping bookings are unavailable. | Rule 5 in `rules.ts`: `start < booking.end && end > booking.start` against B1 and B2 gives `overlap` and "Overlaps the booking 10:00-11:00"; touching ends do not overlap | `COUNTIFS` over sheet `Bookings` with the same two comparisons → `overlap`; the message names the booking |
| SC4 | Blocked room is unavailable. | A "Room blocked" checkbox (`roomBlocked`); rule 4 gives `room_blocked` and "Room A-101 is blocked." | A checkbox in B4 (`roomBlocked`); branch 4 of the formula → `room_blocked` |
| SC5 | Display a clear decision without changing existing bookings. | A result box shows Available / Unavailable (`isAvailable`), the `reasonCode` and the `message`; B1 and B2 are a read-only constant listed under "Existing bookings", never changed by a check | Output cells B7 (`isAvailable`), B8 (`reasonCode`), B9 (`message`); B1 and B2 sit on a separate sheet `Bookings` that the formulas only read, so a check never adds or changes a row |
| SC6 | Invalid input receives understandable feedback. | Invalid or empty duration/start shows `invalid_time` and "Enter a duration from 1 to 120 minutes." (or "Enter a start time HH:MM.") as plain text, never `innerHTML` | Invalid or empty input in B2/B3 gives `invalid_time` and the same message text in B9; cells show plain text |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time `HH:MM`, the same day | time input `<input type="time" id="start">` | cell `Check!B2`, text `HH:MM` (data validation: time) |
| `durationMinutes` | whole number of minutes; valid 1–120 (0, >120, non-numbers are tested) | number input `<input type="number" id="durationMinutes" step="1">` | cell `Check!B3`, number |
| `roomBlocked` | yes / no | checkbox `roomBlocked`, unchecked by default | checkbox in `Check!B4`, FALSE by default |
| `now` | time `HH:MM`; 09:00 in the tests | `<input type="time" id="now">`, default 09:00 | cell `Check!B5`, 09:00 |
| `bookings` | fixed list: B1 10:00-11:00, B2 14:00-15:00; never changed by a check | read-only constant `BOOKINGS` in `app/src/contract/data.ts`, listed on the page | sheet `Bookings`, rows B1 and B2 (id, start, end); formulas only read it |
| `isAvailable` | true / false | result box: "Available" (green) or "Unavailable" (red), from `result.isAvailable` | cell `Check!B7`, TRUE / FALSE formula |
| `reasonCode` | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | shown as text under the status, from `result.reasonCode` | cell `Check!B8`, `IFS` formula in the order of README §3.3 |
| `message` | a clear sentence for the student | paragraph under the code, plain text, from `result.message` | cell `Check!B9`, text formula per code |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/contract/validation.ts` (`validateRequest`, `parseTime`, `parseDuration`) | rule 1: turns the raw start, durationMinutes and now into minutes, or rejects them (bad time, duration not a whole number or ≤ 0, end after 24:00) with a message; `checkRequest` maps a rejection to `invalid_time` |
| Availability calculation | `app/src/contract/rules.ts` (`checkAvailability`, `checkRequest`), data in `app/src/contract/data.ts` | rules 2–6 in the contract order: `past_time`, `too_long`, `room_blocked`, `overlap`, `available`; pure, never changes the frozen `BOOKINGS` (B1, B2) |
| UI display | `app/src/contract/AvailabilityChecker.tsx`, rendered by `app/src/App.tsx` | the four inputs, the result box with Available / Unavailable, the `reasonCode` and the `message` as plain React text, and the list of B1 and B2 |

### 4.2 How to run it

```text
cd week-12/app
npm ci              # install the locked dependencies
npm run dev         # the page on http://localhost:5173
npx vitest run      # all tests (58: 35 existing + 23 for the contract)
npm run lint && npm run typecheck && npm run build
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Contract: week-12/README.md §3 (fixed data, inputs and outputs, the six rules and reason codes, SC1–SC6, T1–T8). Project: week-12/app.

Act as a software engineering assistant. Implement the Smart Campus availability contract in my React + TypeScript project (Vite, Vitest) in week-12/app on my computer. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented the Week 12 contract (README §3) in week-12/app (React + TypeScript, Vite, Vitest).
Validation, the availability rules and the display are in separate files under src/contract/.

Changed files:
1. src/contract/data.ts (new) — the fixed, fictional data: ROOM_LABEL "Room A-101", BOOKINGS
   B1 10:00-11:00 and B2 14:00-15:00 as frozen objects (Object.freeze), the six reason codes
   spelled as in the contract, MAX_DURATION_MINUTES = 120, DEFAULT_NOW = "09:00".
2. src/contract/validation.ts (new) — rule 1 only: parseTime ("HH:MM" → minutes),
   parseDuration (whole numbers only; "", "abc", "1.5", "<img …>" are rejected), validateRequest:
   a bad start or now, a duration that is not a whole number or ≤ 0, or an end after 24:00
   → not ok with a message. No availability rule here.
3. src/contract/rules.ts (new) — rules 2–6 in the contract's order: start ≤ now → past_time;
   duration > 120 → too_long; roomBlocked → room_blocked; start < b.end && end > b.start →
   overlap (touching is allowed); otherwise available. checkRequest = validation, then the rules;
   it returns { isAvailable, reasonCode, message } and never changes the bookings.
4. src/contract/AvailabilityChecker.tsx (new) — the UI: inputs start (time), durationMinutes
   (number), now (time, default 09:00), roomBlocked (checkbox); shows Available / Unavailable,
   the reasonCode and the message as React text (no innerHTML); lists B1 and B2. Responsive grid
   (one column on phones, two on large screens).
5. src/App.tsx (modified) — now renders only the header and AvailabilityChecker. The old
   start/end form, the room selector and the Week 11 "Explain availability" box are no longer
   shown on the page.
6. src/contract/contract.test.ts (new) — 23 tests: T1–T8 exactly as in README §3.5, the rule
   order (past before blocked, too_long before overlap), boundaries (120 min, touching B1's end,
   start = now, end after 24:00), hostile durations ("", "abc", "-5", "1.5",
   "<img src=x onerror=alert(1)>"), and that every result uses one of the six codes.

Not changed: src/booking.ts, src/explain.ts, src/lib/*, and their tests (booking.test.ts,
explain.test.ts); package.json and package-lock.json (no new dependency).

Test results — real run in a copy of week-12/app after npm ci (Vitest 2.1.9):
Test Files 3 passed (3), Tests 58 passed (58) — 35 existing + 23 new. npm run lint, npm run
typecheck and npm run build also exited 0 (build warning: "caniuse-lite is outdated").

Limitations:
- The page has not been opened in a browser by me: desktop and phone-width layout, and T1–T8 on
  the page, must be checked by hand.
- One fixed room and one day only, as the contract says; no persistence, no real clock.
- The old Week 10/11 code (booking.ts, explain.ts, lib/sampleData.ts) stays in the repository
  and its tests still run, but the page no longer uses it: dead code to remove later, or keep
  for the earlier weeks.
- An <input type="time"> lets the browser restrict what can be typed, so some hostile start
  values can only be tested through the unit tests, not on the page.
- The duration field is type="number": a browser may block letters, so "abc" may reach the
  check as an empty value; both give invalid_time.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/contract/data.ts` | new: Room A-101, frozen B1 10:00-11:00 and B2 14:00-15:00, the six reason codes, limits | accept | keeps the fixed Room A-101 data, frozen B1/B2 bookings, and exact six reason codes from the contract. |
| `app/src/contract/validation.ts` | new: `parseTime`, `parseDuration`, `validateRequest` (rule 1) | accept | isolates input parsing and rule 1 (`invalid_time`) while rejecting non-integer, out-of-range, and hostile duration inputs. |
| `app/src/contract/rules.ts` | new: `checkAvailability` (rules 2–6), `checkRequest` | accept | applies rules 2–6 in contract order without mutating `BOOKINGS` or mixing display logic into rule evaluation. |
| `app/src/contract/AvailabilityChecker.tsx` | new: the form, the result box and the bookings list | accept | renders the required inputs, reason code, message as plain text without `innerHTML`, and a responsive layout. |
| `app/src/App.tsx` | modified: renders only the header and `AvailabilityChecker`; the Week 11 form and Explain box are gone from the page | accept | keeps the page focused on the Week 12 contract checker (`AvailabilityChecker`) and drops the legacy Week 11 controls that are not required here. |
| `app/src/contract/contract.test.ts` | new: 23 tests (T1–T8, rule order, boundaries, hostile durations) | accept | adds automated tests covering T1–T8, rule order, boundary values, and hostile inputs. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
`evidence/code-desktop.png`: the Week 12 page on http://localhost:5173 at desktop width, with the start (11:30), duration
(60), current time (09:00) and "Room blocked" inputs side by side and the Check availability button.
`evidence/code-narrow.png`: the same page in the browser's device mode at 390 × 844: one column, full-width inputs and
button, and the Existing bookings list (B1 10:00-11:00, B2 14:00-15:00) below the form. Nothing had to be changed for
phone width: the layout uses Tailwind's responsive grid (`sm:grid-cols-2`, `lg:grid-cols-5`) from the start.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (a spreadsheet with formulas as the low-code build; README §11 FAQ allows it) |
| Plan (must be a free one: say so) | free personal Google account, no paid plan, no Workspace subscription |
| Built-in AI used (`no`, or `yes` and for what) | no — Gemini was not used to build the sheet. The formulas were proposed by an external assistant, Claude (Claude Opus 5.5), and typed and tested by me. Separately, outside the build, Gemini drafted one claim label in §9.3, which I then checked myself (all disclosed in `AI_USAGE.md`) |
| Export (what is in `lowcode/`) | `lowcode/formulas.md`: both sheets cell by cell with every formula; `lowcode/Week12 Smart Campus.xlsx`: the File → Download → .xlsx export, taken with the T7 inputs (13:00, 60 min) in the sheet; formulas and bookings are the same as in the final sheet. In the .xlsx the `message` formula (B9) is wrapped by Google as `__xludf.DUMMYFUNCTION(...)` with only its last value, so it does not recalculate in Excel |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | cell `Check!B2`, a time typed as HH:MM; `C2` turns it into minutes, -1 if it is not a time |
| Duration control | cell `Check!B3`, a number; `C3` gives the end in minutes, or -1 if B3 is not a whole number above 0 |
| Room-status control | checkbox in `Check!B4` (Insert → Checkbox), FALSE = not blocked |
| Current-time control | cell `Check!B5`, 09:00 for every case; `C5` in minutes |
| Bookings data (where B1 and B2 live) | separate sheet `Bookings`: B1 10:00–11:00 and B2 14:00–15:00 with start/end minutes (D, E) and a label (F); the formulas only read it, nothing writes to it |
| Availability workflow (the rules, in order) | one `IFS` in `Check!B8` in the order of README §3.3: invalid_time → past_time → too_long → room_blocked → overlap (`SUMPRODUCT` with start < booking end and end > booking start) → available; `B7` = (B8 = "available"); `B9` = message per code (`SWITCH`) |
| Expressions or scripts (paste each one) | all formulas are in `lowcode/formulas.md`. B8: `=IFS(OR(C2<0,C5<0,C3<0,C3>1440),"invalid_time",C2<=C5,"past_time",B3>120,"too_long",B4=TRUE,"room_blocked",SUMPRODUCT((Bookings!D2:D3<C3)*(Bookings!E2:E3>C2))>0,"overlap",TRUE,"available")`; C2: `=IF(ISNUMBER(B2),ROUND(MOD(B2,1)*1440),-1)`; C3: `=IFERROR(IF(AND(ISNUMBER(B3),B3=INT(B3),B3>0),C2+B3,-1),-1)`; C5: `=IF(ISNUMBER(B5),ROUND(MOD(B5,1)*1440),-1)`; B7: `=B8="available"`; B9: the `SWITCH` in `lowcode/formulas.md` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Automated tests (README Part 5, the code build has a Vitest suite) | Sheets has no test runner: T1–T8 were run by hand by changing B2–B5 and reading B7–B9 |
| SC6 for a bad start time: one clear message per code | B9 has one message per reason code, so an invalid start shows the duration message "Enter a duration from 1 to 120 minutes."; I kept it and note it here |
| SC5 "without changing existing bookings" as a guarantee | the formulas never write to `Bookings`, but anyone with edit access can type over a booking or a formula; the file is private (Restricted) and I did not add sheet protection |
| A separate form with a Check button | the user edits the input cells directly and the result recalculates at once; there is no submit step |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
No result is mocked or typed in by hand: every value in B7–B9 is a live formula result. The room, B1, B2 and the 09:00 "now" are fixed fictional data by design of the contract, not a simulation of a real system. The only stand-in is the "form": the input cells B2–B5 play its role.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` · "Room A-101 is available 11:30-12:30." | PASS | TRUE · `available` · "Room A-101 is available 11:30-12:30." | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap` · "Overlaps the booking 10:00-11:00." | PASS | FALSE · `overlap` · "Overlaps the booking 10:00-11:00." | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` · "Room A-101 is blocked." | PASS | FALSE · `room_blocked` · "Room A-101 is blocked." | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `invalid_time` · "Enter a duration from 1 to 120 minutes." | PASS | FALSE · `invalid_time` · "Enter a duration from 1 to 120 minutes." | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `too_long` · "A booking can last at most 120 minutes." | PASS | FALSE · `too_long` · "A booking can last at most 120 minutes." (`evidence/lowcode-too-long.png`) | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `past_time` · "Choose a start time later than now." | PASS | FALSE · `past_time` · "Choose a start time later than now." | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `available` · "Room A-101 is available 13:00-14:00." | PASS | TRUE · `available` · "Room A-101 is available 13:00-14:00." (`evidence/lowcode-form.png`) | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1–T7 the Existing bookings list still shows only B1 10:00-11:00 and B2 14:00-15:00 · `unchanged` | PASS | after T1–T7 the `Bookings` sheet still holds only B1 10:00-11:00 and B2 14:00-15:00 · `unchanged` (`evidence/lowcode-bookings.png`) | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 8 | 15 |
| Implementation | 7 | 9 |
| Debugging | 0 | 2 |
| Testing | 21 | 7 |

How the minutes were obtained: code-based — not timed with a clock, but read from timestamps: setup 14:15 (Part 0 started) → 14:22:47 (baseline commit); implementation 14:26:36 (contract commit, prompt sent) → before 14:33:06 (first screenshot of the new page); testing 14:38:37 (code-build commit) → 14:59 (my T1–T8 results sent); no fixes were needed, so debugging 0. Low-code — setup timed with the clock, 15:02–15:17; implementation, debugging (a `#ERROR!` after I typed into B9 over the old formula) and testing are my estimates, together 18 minutes of the 21 between 15:17 and the last screenshot at 15:38. My own estimate of the active time on the code build is lower than the timestamps: about 8 minutes of waiting and checking after the prompt, and about 8 minutes of testing; the timestamps also include reading the answer and deciding the files.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a `git diff` on the `week-12` branch, the pull request on GitHub, and `npx vitest run` + lint + typecheck + build before accepting | no diff or pull request: I can only look at the cells and at File → Version history, which shows who edited when but no reviewable line-by-line diff of formulas |
| How it is exported | it is already plain source files in `week-12/app/`; `npm run build` produces a static `dist/` | File → Download → .xlsx / .csv / .pdf; the formulas copied by hand into `lowcode/formulas.md` |
| How it is version-controlled | git: every change is a commit on `week-12` (baseline `9372df7`, code build `2a3f9fd`) | Google's own version history inside the file; the export in `lowcode/` is a snapshot that git keeps, but edits in Sheets do not reach git by themselves |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Setup took 15 minutes for Google Sheets (timed 15:02–15:17) against 8 minutes for the code build (14:15 → baseline commit 14:22:47). | measured |
| Both builds passed 8/8 of T1–T8 with 0 unresolved defects (§6, §7.2). | measured |
| The Sheets export does not keep the `message` formula working: in the .xlsx it is `__xludf.DUMMYFUNCTION(...)` with a frozen value. | measured |
| At first glance it felt quicker to click together formulas in a spreadsheet, yet once I had to keep all the rule branches and edge cases straight, the code setup felt cleaner to reason about. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration on both builds; searched `app/src` for `innerHTML`, `dangerouslySetInnerHTML`, `eval` | ok | ok | code: `abc` and the payload are not accepted by `type=number`, the browser blocks the submit with "Enter a number" and no result is shown; `-5` → Unavailable · `invalid_time` · "Enter a duration from 1 to 120 minutes."; the message is React text, `grep` finds no `innerHTML`/`eval` in `app/src`; unit tests cover "abc", "-5", "1.5" and the payload (`contract.test.ts`). Sheets: all three give `C3 = -1`, `invalid_time` and the same message; the payload is shown as plain text |
| Permissions and public sharing | who can open the builds: Share → General access in Sheets; where the code build runs | ok | ok | code: runs only on my machine with `npm run dev` (localhost), not deployed or published. Sheets: General access is "Restricted" (owner only); I did not change it |
| Secrets | searched `app/src` for key/token/password strings; looked at both sheets and the screenshots | ok | ok | no key-like string in `app/src` (`grep -rniE "api[_-]?key|secret|token|password"` finds nothing); no `.env`; the sheets hold only fictional room and booking data; no secret in any screenshot |
| Connector access | which data sources each build connects to, and with whose rights | n/a | ok | code: n/a — no backend, no API, no data source; the bookings are a constant in `app/src/contract/data.ts`. Sheets: no connected data source or add-on; the file lives in my own Drive and only my account can open it |
| Dependency and platform updates (SCA) | `npm audit --omit=dev` and `npm audit` on the code build; who patches Google Sheets | issue | n/a | code: runtime 0 vulnerabilities, but the dev tooling has 24 (2 low, 7 moderate, 12 high, 3 critical; `evidence/code_npm_audit.txt`), the same lockfile as Week 11. Sheets: n/a — there are no dependencies I control; Google patches the platform, and I cannot audit it |
| Safe manual runtime checks (DAST) | the hostile inputs above typed into my own running builds in my own browser and my own sheet | ok | ok | no `alert` appeared on either build; nothing outside my own builds was scanned or tested |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6: every T1–T8 observed on the page and in the sheet, all PASS; the code build also has 23 automated contract tests, 58/58 in Vitest |
| Build and repair time | 7 min | 11 min | §7.1: implementation + debugging = 7 + 0 (code, from timestamps) and 9 + 2 (Sheets, my estimates); setup was 8 vs 15 min |
| Customization | any UI, rule and message: source in `app/src/contract/`; layout tested at desktop and 390 px width | limited to cells, checkboxes and formulas; one message per code, no form or button, no responsive layout of its own | §4.1, §4.5, `evidence/code-*.png`; §5.3 rows 2 and 4, `evidence/lowcode-*.png` |
| Security controls | input checked in `validation.ts` and by `type=number`, text output, local only; dev dependencies 24 vulns (3 critical) | invalid input → `invalid_time`, plain-text cells, Restricted sharing; anyone with edit rights could overwrite formulas or bookings; platform not auditable by me | §8: code 4 ok, 1 issue, 1 n/a; Sheets 5 ok, 1 n/a; `evidence/code_npm_audit.txt` |
| Versioning / portability | git commits on `week-12` (`9372df7` → `2a3f9fd`), reviewable diffs; plain TypeScript runs anywhere with Node | Google's version history only, no diff review; the .xlsx export loses the `message` formula (`__xludf.DUMMYFUNCTION`) | §7.3; `lowcode/Week12 Smart Campus.xlsx`, `lowcode/formulas.md` |
| Ongoing cost | 0: open-source stack, runs locally; hosting would be a new cost | 0: free Google account; tied to Google's free plan and its terms | §1, §5.1: no paid plan on either side |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Attached: week-12/README.md §3 (the contract) and week-12/lab-report.md §6 (T1–T8 on both builds), §7 (minutes, results, versioning) and §8 (the security checklist).

Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
Comparison of the two builds against README §3 and the evidence in lab-report.md §6–§8.

1. Correctness
Both builds report 8/8 PASS on T1–T8 with identical reason codes and messages (§6). That shows
both implement the six rules for these eight inputs; it does not show they agree everywhere.
The code build has 23 automated contract tests (rule order, 120-minute boundary, touching B1's
end, start = now, end after 24:00, hostile durations); the Sheets build was checked only on the
eight manual cases. Untested on the Sheets side: start = now (09:00), exactly 120 minutes, an
end after 24:00 (e.g. 23:30 + 60), a fractional duration such as 1.5, and an empty start cell.
Evidence needed: run those inputs in the sheet and compare B8 with the code build's result for
the same input.

2. Maintainability
Code: rules, validation and display are in separate files (validation.ts, rules.ts,
AvailabilityChecker.tsx), every change is a git diff, and a regression would fail the Vitest
suite. Sheets: the whole workflow is one IFS formula plus helper cells; a change is an edit to a
cell with no test run and no line-by-line diff (§7.3). Risk: an edit to B8 or a helper cell
silently breaks a rule. Evidence needed: change one rule on purpose (e.g. 120 → 90) and see
whether anything in the sheet flags it — in the code build the contract tests would fail.

3. Portability
Code: plain TypeScript/React, runs anywhere with Node; `npm run build` gives static files.
Sheets: the .xlsx export loses the message formula (B9 becomes __xludf.DUMMYFUNCTION with a
frozen value, §7.4), so the export is not a working copy outside Google. Unverified: whether
IFS, SUMPRODUCT and the checkbox in B4 behave the same in Excel or LibreOffice. Evidence needed:
open the .xlsx in Excel, change B2/B3, and check whether B8 and B9 recalculate.

4. Cost
Both are 0 today (§1, §5.1). Assumption to verify: the code build stays free only while it runs
locally — hosting it for students would add a cost; the Sheets build stays free only within the
free Google plan's terms. Evidence needed: the hosting price for a static site, and Google's
current free-plan limits.

5. Security
Neither build is secure merely because of how it was built. Code: output is React text (no
innerHTML found), input is validated, but the dev toolchain has 24 known advisories, 3 critical
(§8, SCA = issue). Runtime dependencies report 0. Sheets: plain-text cells and Restricted
sharing (§8), but the security of the platform cannot be audited, and anyone later given edit
rights could change formulas or the Bookings sheet — there is no sheet protection.
Evidence needed: Share → General access stays "Restricted"; Data → Protect sheets and ranges
shows whether Bookings and the formulas are locked; `npm audit --audit-level=high` for the code.

Unsupported assumptions in the evidence
- "Low-code was slower/faster": the low-code minutes after setup are estimates (§7.1), and the
  code minutes come from timestamps that include waiting for and reading the assistant's answer.
  The setup difference (15 vs 8 min) is the only clock-timed comparison.
- "Bookings are never changed" (T8) was shown after T1–T7 once; on the Sheets side it holds
  only while nobody else can edit the file.
- The code build's phone-width check is one screenshot at 390 px; other widths are not shown.
- The SCA row for Sheets is n/a because nobody outside Google can see its dependencies; that is
  not evidence that there are none.
- The code build's dev advisories are reported by npm audit; whether any is exploitable in this
  project was not tested.

Overall: on this evidence both are equally correct for T1–T8; the code build has stronger
verification (automated tests), review (git diffs) and portability, the Sheets build had a
small, contained setup but weaker change control and an export that does not keep working.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| The Sheets build was not tested on start = now, exactly 120 minutes, an end after 24:00, 1.5 or an empty start | the finished T1–T8 run: it has no start = now, no duration of exactly 120, no end after 24:00, no `1.5` and no empty `start`. This confirms that these tests are missing, not how the formula behaves on such inputs | confirmed |
| The .xlsx export loses the `message` formula | inside the exported .xlsx, B9 holds a formula wrapped in `__xludf.DUMMYFUNCTION` with the cached T7 text. I did not check in Excel or Numbers whether it recalculates after changing B2 | plausible |
| There is no sheet protection | Data → Protect sheets and ranges: the panel has no entries. This is a separate setting from general access, which showed Restricted earlier | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
I chose to cite the measurements of §7.1 rather than replace them with estimates. I recommend code-based: both builds
passed the real T1–T8 runs, 8/8, but the code felt clearer for maintaining the rule branches and the boundary rules.
For the code build §7.1 gives 8/7/0/21 minutes; in the matrix build and repair is 7 against 11. For Sheets: setup
15 minutes by the clock, implementation 9, debugging 2 and testing 7 — estimates. In Sheets there was no alert and
general access is Restricted, but there is no sheet protection, and the recalculation of the formula in the .xlsx is
not yet confirmed.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | no FAIL remains in T1–T8. I do not count the untested boundary cases as PASS. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
<!-- Written by me in Russian and translated into English by Claude without changing the content. -->
AI suggested the formulas for Sheets and helped match the results to the availability rules. I ran T1–T8 myself on
both builds: T2 gave `overlap`, T7 gave `available`, and T8 confirmed that only B1 and B2 remained. I checked the
hostile values: in Sheets they gave `invalid_time`, the HTML payload stayed text and no alert appeared; in the code
build the `type=number` field blocked text. One AI weakness: Gemini first labelled the claim that the sheet has no
protection `unsupported` without checking the menu; after a hint I opened the panel myself, saw that the list is empty,
so the right label is `confirmed`. The `#ERROR!` came from my own accidental typing in B9 and was
fixed. The boundary cases and the .xlsx recalculation in Excel are not checked yet. My impression: the spreadsheet seemed
faster at first, but the code is clearer with many branches.
