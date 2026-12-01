# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai desktop app, linked to my Mac) | Claude Opus 5.5 (`claude-opus-5-5`) | read-only risk review (Task 4) | none — "do not modify files"; `git status` empty before and after |
| Claude (same) | Claude Opus 5.5 (`claude-opus-5-5`) | Tasks 1–2 and 6: copying the project, running the checks, repository map, `AGENTS.md`, readiness audit rows, a draft of AC1–AC5 and of the register's component/evidence/mitigation/owner/verification columns, §9.1 safeguards draft, putting my Russian decisions into English tables; it also ran the `git` commits on my machine under my git identity | `project/AGENTS.md`, `report.md`, `evidence/` |
| Claude (same) | Claude Opus 5.5 (`claude-opus-5-5`) | Task 7: R1 and R4 patches, the R1 tests, the before/after runs | `project/src/booking.ts`, `project/src/booking.rules.test.ts`, `project/package-lock.json`, `evidence/R1_*`, `evidence/R4_*`, `evidence/final_checks.txt` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes / no

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes / no

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes / no
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
<!-- Say which. The brief asks you to disclose a pasted file. -->

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes / no

**Every output in report.md was pasted from a real run, unedited:** yes / no

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
