# Current Tap In project

## Current naming deployment — source ready, first installation step pending

The user approved the readable-name migration from the December 28 app documentation, including Voicemail Text and the case summary/list naming exception. The user chose to retire absent Cases.ResearchStatus and Cases.ResearchNotes and revise generator notes handling. Local candidate source and curated field maps are prepared; they are not installed or applied. See [NAMING_DEPLOYMENT.md](NAMING_DEPLOYMENT.md).

The user is unsure whether saved scripts contain newer manual edits and explicitly requested comparison first. Drive metadata reaches AppSheet Intake, modified 2026-12-21T22:30:46.974Z; current source fetch returns HTTP 403. The supplied current appsheet-intake-forms copy matches GitHub main blob d327b145d739d8dc54a5986afbe3cc97b81e5dc3 except CRLF line endings and one fewer trailing blank line. Its naming candidate changes only two working-table header reads.

The supplied history-match-adapter has custom messages and GMT working-row reads. Custom wording is retained in the prepared replacement. After the timezone explanation/recommendation, the user proceeded; source follows the working Sheet timezone. Connected metadata verifies working Etc/GMT and historical America/Mexico_City. Both working alternatives agree today; historical reads retain their own Sheet timezone. No timezone settings were edited.

The supplied voice-communications copy exactly matches the user-confirmed PR #30 baseline at 10258ea42e994ca5d63f1073a7c1703aa55a74f7 after CRLF normalization. There are no custom code differences. GitHub main blob c614a0459fa5f39b4882f3b9f4e4cf48b23ea45e adds the previously approved transcript storage and per-match source links; both are absent from the supplied current copy. Its original incremental state-machine and timer code are retained by maintained main and the naming candidate.

The fourth supplied copy, eligible-cases-install, matches GitHub main blob 08c3080487928dbb079186f2b514d4f8d74fc8a0 after CRLF normalization. All four comparisons/reconciliation are complete; see [the comparison report](naming/source-comparison.md). The user confirms its existing project is AppSheet Intake; no move/addition/duplicate is needed. These are user-supplied source comparisons and project confirmation, not authenticated editor inspections or live executions. Next user step: add and save only the new column-name-map helper before the four existing-file replacements. See [NAMING_DEPLOYMENT.md](NAMING_DEPLOYMENT.md). No live headers, records, AppSheet settings, scripts, timers or mailbox state have been changed for this naming task.

Validation after retaining supplied history messages passed all nine synthetic suites and source/configuration checks, including existing pipelines under readable and mixed headers; git diff --check passed. The prepared source retains Sheet-timezone reads. These checks establish repository compatibility, not live installation or success. Sheet/AppSheet rename stages remain unapplied.

Updated: 2026-10-30, America/Chicago. Read [USER_SCOPE.md](USER_SCOPE.md) before status reports or edits and [INSTRUCTION_CLARITY.md](INSTRUCTION_CLARITY.md) before navigation/install instructions. They record explicit user requirements and supersede conflicting historical checklists.

## Verified repository state

| Item | Current evidence |
| --- | --- |
| Environment | The cloud environment is running. Environment creation is complete. |
| Required tests | Main requires `synthetic-checks`, bound to the GitHub Actions app (15368). The user restored this setting and Codex verified it through GitHub. Enforcement is `non_admins`; the automation never requests admin bypass. |
| Automatic merging | Installed through [PR #26](https://github.com/mscott1000/tap-in-workflow/pull/26), and demonstrated by [PR #28](https://github.com/mscott1000/tap-in-workflow/pull/28): `app/github-actions` enabled and performed its squash merge. [Enrollment run 41124337996](https://github.com/mscott1000/tap-in-workflow/actions/runs/41124337996) succeeded. No independent approval gate blocks this sole-owner workflow. |
| Durable project context | [PR #27](https://github.com/mscott1000/tap-in-workflow/pull/27) merged the exact uploaded source snapshots and user scope/instruction rules into main. The earlier closed PR #25 is not a current blocker. |
| Generator source | [PR #28](https://github.com/mscott1000/tap-in-workflow/pull/28) merged the generator-only mapping, dependency, warning, and retry fixes. Other working runtime files were preserved. Complete source/destination and configuration values are in [GENERATOR_INSTALLATION.md](GENERATOR_INSTALLATION.md). |
| Test evidence | Code baseline `77542212e659f79e0e50bcef448d57deb096e328` passed all seven synthetic suites and source/configuration checks locally. Its PR's [GitHub verification run 41124337950](https://github.com/mscott1000/tap-in-workflow/actions/runs/41124337950) also passed. Documentation-only commits may follow that code baseline. |

The exact four user uploads are permanently preserved under `integrations/source-snapshots/2026-10-30/`, with project/editor mappings and SHA-256 hashes. Consult these before requesting those files again. Archive provenance, maintained source, and independently verified live installation are different evidence states.

## Four-task recovery checklist

1. **Required synthetic checks — complete.** The required context is restored and verified; do not reopen the resolved setting as a pending task.
2. **Recover missing context and generator fixes — complete.** PRs #27 and #28 are merged into main.
3. **Reconcile status documentation — complete.** Status documents distinguish completed recovery from remaining application work; this follow-through records the user-confirmed working Voice call log.
4. **Google Voice implementation and activation — complete, user-confirmed live.** The user installed the source, connected the correct mailbox, verified a new call and duplicate prevention, created the one-minute timer, and confirmed scheduled operation. See [Voice live verification](VOICE_LIVE_VERIFICATION.md).

## Completed Voice call log

Google Voice → Communications is working with one-minute polling. Installed source is the PR #30 version at `10258ea42e994ca5d63f1073a7c1703aa55a74f7`. The user supplied a successful import log (`created=1, examined=1, more=false`), confirmed no duplicate on repeat, supplied the timer-creation log, and confirmed scheduled operation. This is user-reported live evidence, not an authenticated-screen inspection by Codex. Preserve the working baseline and timer. See [Voice live verification](VOICE_LIVE_VERIFICATION.md).

## Actual remaining work

- **Generator installation and app configuration:** repository source and the generator-only handoff are ready. No new evidence establishes live installation, saved generator-bot configuration, manual fallback/display configuration, or Request/Graveyard presentation. The confirmed existing form is **Case_Form**; no replacement form is needed. User-completed editor work must follow the exact source/destination and expressions in the handoff, without changing other working files or layouts.
- **Live verification:** repository checks and GitHub merges do not establish live operation. Identify an explicitly fictional fixture and agreed test scope before user-run generation and a repeated deduplication check. Operational records are not fixtures.

## Stable project rules and evidence boundaries

Preserve the existing app, Jotform, custom layouts, archives, keys, ownership, scripts, and triggers. Use Client rows and child Case rows linked by CLIENTROWID. Exact resources are in `config/project-registry.json` and physical headers in `config/live-schema.snapshot.json`. Preserve `reference/TERMINOLOGY_V1_2026-10-23.md` unchanged; latest explicit user instructions control. Advisory evidence never automatically decides eligibility, merges identities, or submits messages/requests.

The earlier narrowly scoped Sheet validation repair was completed and read back without record-value changes. This documentation reconciliation changes no live data, scripts, triggers, GitHub settings, or AppSheet configuration. GitHub merges do not install Apps Script or save AppSheet settings.

## Current task: Client-attached Cases

User authorized phase-free Cases and the **Create Cases** action. Generator source now leaves CASEPHASE blank on new rows, preserves the existing CASESTATUS default, and skips existing rows without resetting their progress. User-supplied editor recordings establish remaining legacy Case-phase dependencies, not completed removal. User owns AppSheet configuration. See [CLIENT_ATTACHED_CASES.md](CLIENT_ATTACHED_CASES.md). No live source installed, functions executed, or Sheet values changed for this task.

## Weekly Log Marker Copy

The maintained Weekly Log Marker Copy maps Weekly Call Log column J (Prep Notes) to column Y of the intake tab in the marker. Synthetic verification covers queued and manual transfers. The installed source has not been inspected or changed, and no live sheet data was changed.

## Weekly Call Log phone checker

The standalone and combined repository versions highlight duplicate phone cells in light red and report matching rows in a cell note. The checker preserves the phone value and existing note text and performs no cell-value writes or name backfill. Synthetic checks covered matches, repeat runs, existing notes, cleanup, blank cells, and a concurrent phone edit. The installed source has not been updated. No live sheet data changed.

## Intake deletion protection — ledger prepared

The user explicitly authorized a durable importer ledger after observing deleted Clients reappear. Maintained intake source now checks IntakeImportLedger independently of Clients. Completed imports stay suppressed after deletion. Pending identity-stage failures can retry; an existing Client after an interrupted append is reconciled; an ambiguous missing Client after an attempted write is held as ReviewRequired instead of recreated.

Connected tools created IntakeImportLedger (sheetId 29003001), wrote the four approved headers, and registered 49 distinct currently present gmail_-keyed Clients as Imported. Exact A1:D50 readback matched. These are bookkeeping writes in the working Sheet; no existing Client, identity, Case, or Communication values were edited. The actual keys remain only in the working Sheet, not in GitHub. The newly supplied current appsheet-intake-forms copy includes this ledger implementation and matches maintained GitHub code except whitespace. This establishes source equality for the user-supplied copy, not live deletion-test success. Codex has not installed or executed it live. Existing Gmail query, parser/mapping, history-hook boundary and schedule are retained. See [INTAKE_IMPORT_LEDGER.md](INTAKE_IMPORT_LEDGER.md) for failure handling and scoped verification.

Validation for this preparation: all eight synthetic suites and source/configuration checks passed through npm run setup; git diff --check passed.

## Voice transcript extension — prepared, not installed

The user authorized restoring the legacy meaningful-transcription capability for AppSheet Communications. Maintained voice-communications now stores extracted text of at least 11 words in the new physical VoicemailTranscript field, preserving the existing Voicemail/Missed Call classifier. StaffNotes remains matching advice. No unrelated runtime file, import cursor, mailbox binding or timer was changed. Previously imported rows are not replayed.

Connected tools appended Communications!P1 = VoicemailTranscript (sheetId 29001001), applied text/wrap formatting and verified the exact A1:P1 header readback. Existing headers and record values were preserved; no transcripts were imported by tools. The running prior importer accepts the additional header and leaves it blank. No AppSheet schema refresh or display configuration was performed.

The complete source, synthetic boundary/HTML/plain-text/literal-storage/deduplication/missing-header tests and user handoff are in [VOICE_TRANSCRIPTS.md](VOICE_TRANSCRIPTS.md). All eight synthetic suites and source/configuration checks passed through npm run setup; git diff --check passed. Current saved-source equality must be established before user replacement. Original call-log operation remains user-confirmed live; transcript storage is prepared only, with no live execution or installation claimed.

## Communication source-row links — prepared for new imports only

The user authorized per-match links and explicitly excluded existing-row backfill. Connected tools created the empty CommunicationMatches sheet (sheetId 29004001), wrote MatchID/CommunicationID/MatchLabel/SourceTab/SourceRow/MatchReasons/MatchedName/SourceLink to A1:H1 and verified native values/formatting. No operational match rows or existing record values were written. Native visual fit was not independently rendered.

Maintained voice-communications now preserves each new match as an advisory child of its Communication, with its original source workbook/tab/physical-row URL resolved from runtime metadata. Clients, TIC Graveyard and Completed Call Log matching rules and existing note text are retained. Matches do not attach Communications to Clients. Child writes precede parent writes/checkpoints; deterministic match keys absorb retries. Existing parent rows remain skipped. The same complete replacement includes the approved qualifying-transcript extension.

The script source and exact user-only table/Ref/inline-link instructions are in [VOICE_SOURCE_LINKS.md](VOICE_SOURCE_LINKS.md). Installation, AppSheet configuration and live behavior are not verified. No live source, function, trigger, baseline or mailbox was changed by Codex. The original call log remains user-confirmed working.

Validation for the source-link preparation: all eight suites and source/configuration checks passed through npm run setup; git diff --check passed. Only the Voice runtime file changed. Exact uploaded snapshots and unrelated runtime sources are preserved.
