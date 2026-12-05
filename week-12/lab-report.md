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
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
