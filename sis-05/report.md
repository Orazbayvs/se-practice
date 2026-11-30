# SIS #05 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability: a one-page app that says whether a fictional campus room is free for a requested time, with reasons and an optional explanation |
| Language and stack | TypeScript 5, React 18, Vite 5, Tailwind CSS 3; tests with Vitest 2; ESLint 9 |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus: my own app from the course (generated in Bolt.new, then changed by me in Weeks 10–11), copied from `week-11/app` as it is now. Nothing from the Week 10/11 worksheets is reused in this report. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `b072291` (`sis-05: baseline project, unchanged`) |
| Assistant (tool) | Claude (claude.ai, desktop app linked to my Mac) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer (MacBook): a Linux shell opened by the Claude desktop app on my Mac, Node v22.23.5, npm 10.9.9 |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `project/src/main.tsx`, which renders `App` from `project/src/App.tsx` |
| Modules | `src/App.tsx` (425 lines): the whole page — form state, the check handler, the explain handler, results and sidebar; `src/booking.ts`: the booking rule — `availabilityReason` (reason code), `canBook` (decision), `getBookingReasons` (texts, via a separate `getUnavailabilityReasons`); `src/explain.ts`: the explanation feature — input/output validation, mock and failing adapters, timeout and fallback; `src/lib/availability.ts`: `timeToMinutes`, `minutesToTime`, `formatDuration`; `src/lib/types.ts`: `Room`, `Booking`, `CheckResult`; `src/lib/sampleData.ts`: 5 fictional rooms, 5 fictional bookings |
| Dependencies (and where they are declared) | `project/package.json`: runtime `react`, `react-dom`, `lucide-react`; dev `vite`, `vitest`, `typescript`, `eslint` + plugins, `tailwindcss`, `postcss`, `autoprefixer` (caret ranges); exact versions locked in `project/package-lock.json` |
| Tests | `src/booking.test.ts` (21 tests, the booking rule), `src/explain.test.ts` (14 tests, the explanation feature); run by Vitest. No test for `App.tsx` or `src/lib/availability.ts` |
| Build / run scripts | `package.json` scripts: `dev` (vite), `build` (vite build), `lint` (eslint .), `test` (vitest run), `typecheck` (tsc --noEmit -p tsconfig.app.json), `preview`. No CI configuration (no `.github/`) |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm ci` | build | yes | pass | installs from the lockfile; prints "24 vulnerabilities" summary |
| `npm test` | test | yes | pass | 2 files, 35 tests passed (`evidence/baseline_npm_test.txt`) |
| `npm run lint` | lint | yes | pass | no output, exit 0 (`evidence/baseline_npm_run_lint.txt`) |
| `npm run typecheck` | type | yes | pass | no output, exit 0 (`evidence/baseline_npm_run_typecheck.txt`) |
| `npm run build` | build | yes | pass | 1572 modules, 162 kB JS; warning "caniuse-lite is outdated" (`evidence/baseline_npm_run_build.txt`) |
| `npm audit` | build | yes | fail | 24 vulnerabilities (2 low, 7 moderate, 13 high, 2 critical), exit 1; `npm audit --omit=dev`: 0 vulnerabilities (`evidence/baseline_npm_audit*.txt`) |
| `npm run dev` | run | yes | not run | interactive server, no browser in the shell I used; the build above shows the app compiles |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ npm test

> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v2.1.9 .../project

 ✓ src/booking.test.ts (21 tests) 3ms
 ✓ src/explain.test.ts (14 tests) 57ms

 Test Files  2 passed (2)
      Tests  35 passed (35)
   Start at  12:31:13
   Duration  223ms (transform 54ms, setup 0ms, collect 71ms, tests 59ms, environment 0ms, prepare 108ms)

exit=0
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | | |
| AC2 | | |
| AC3 | | |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Improved: the baseline file had no architecture, setup, conventions, lint/typecheck commands, destructive-command or dependency rules, and it allowed "Edit any file" and "Add packages when a task needs them" (baseline `project/AGENTS.md` lines 30–33) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it: Claude in the chat does not load project files by itself; it read `project/AGENTS.md` with `cat` in the shell at my request before the review and the mitigations |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (lines 7–13) |
| Architecture | `## Architecture` (table of files and responsibilities, lines 15–31) |
| Setup | `## Setup` (Node version, `npm ci`, `npm run dev`) |
| Safe commands | `## Safe commands` (table: `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run dev`, `npm audit`, read-only git) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` (test, lint, typecheck, build must pass; no invented results) |
| Forbidden actions | `## Forbidden actions` (secrets, production deploys, destructive commands, unreviewed dependency changes, plus no merge to `main`) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

### 4.3 My decision, before and after

**Decision:** applied / not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
(paste here)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
