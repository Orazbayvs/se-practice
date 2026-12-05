# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai desktop app, linked to my Mac) | Claude Opus 5.5 (`claude-opus-5-5`) | read-only risk review (Task 4) | none — "do not modify files"; `git status` empty before and after |
| Claude (same) | Claude Opus 5.5 (`claude-opus-5-5`) | Tasks 1–2 and 6: copying the project, running the checks, repository map, `AGENTS.md`, readiness audit rows, a draft of AC1–AC5 and of the register's component/evidence/mitigation/owner/verification columns, §9.1 safeguards draft, putting my Russian decisions into English tables; it also ran the `git` commits on my machine under my git identity | `project/AGENTS.md`, `report.md`, `evidence/` |
| Claude (same) | Claude Opus 5.5 (`claude-opus-5-5`) | Task 7: R1 and R4 patches, the R1 tests, the before/after runs | `project/src/booking.ts`, `project/src/booking.rules.test.ts`, `project/package-lock.json`, `evidence/R1_*`, `evidence/R4_*`, `evidence/final_checks.txt` |
| Codex | not displayed | drafts of my weaknesses, finding labels, risk scores and decisions, which I reviewed and then sent to Claude | initial drafts reached `report.md` through my messages to Claude; later Codex directly corrected report authorship, historical references and verification notes, and repeated available checks |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes — according to the assistant's log (git status empty before and after, HEAD unchanged); I did not re-check it personally

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes, in two steps — Codex checked the files first and proposed the labels; before submitting I opened every cited file and the audit log myself in VS Code and kept the labels

**Every change to `project/` was reviewed by me as a diff before I accepted it:** partly — I read the R1 diff in full; for R4 I checked that package.json did not change but did not read the whole package-lock.json
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
<!-- Say which. The brief asks you to disclose a pasted file. -->
Neither: Claude did not load it by itself; it read `project/AGENTS.md` from disk with `cat` when asked (the same as pasting it).

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** partly — the finding labels in §5.2 were first proposed with Codex and then checked and kept by me; the final texts of the weaknesses (§2.4), the risk register and top two (§6.1, §6.2), the safeguards (§9.1), the pattern decision (§4.3), the release decision (§9.2) and the reflection (§10) are written by me without AI, replacing the earlier AI drafts

**Every output in report.md was pasted from a real run, unedited:** yes — from the assistants' real runs saved in evidence/; I also re-ran npm ci, test, lint, typecheck and build myself and they passed

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes — no credentials or confidential data; my name and student ID appear only in the fields the assignment requires

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The full `project/package-lock.json` change (R4, 997 lines) and the details of the R1 refactoring in `project/src/booking.ts`: I accepted them on the assistants' checks without reading every line.

Signed: Koibagar Orazbay
Date: 2026-12-01
