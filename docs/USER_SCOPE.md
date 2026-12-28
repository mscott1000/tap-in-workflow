# User-confirmed scope — 2026-10-30

This explicit user direction supersedes older uncertainty/checklists about these areas.

The user confirmed the following work and explicitly instructed Codex not to mention them again unless the user brings them up:

- Intake.
- Client phase updates.
- Case phase routing.
- Previous Client Check.

Treat these as user-confirmed working. Do not reopen them, request verification, include them in unsolicited status tables, propose replacements, or edit their code/settings as collateral work. User confirmation is the evidence; do not mislabel it as an independent inspection by Codex. Historical handoffs may contain obsolete pending items.

**Google Voice → Communications is complete and user-confirmed working.** The user installed the incremental importer, connected the correct receiving mailbox, verified a new call and a duplicate-free repeat, enabled one-minute polling, and confirmed scheduled operation. See [Voice live verification](VOICE_LIVE_VERIFICATION.md). Preserve its state and timer; do not repeat setup or reopen it without a new user request. No historical backfill was requested or performed.

The user ran the live functions and created a Communications row. Codex did not run live scripts or create triggers through tools. Remaining application work is listed in NEXT_STEPS.md; the current task is the Client-attached Cases model below.

## Communication requirement

The user explicitly requested durable retention of [INSTRUCTION_CLARITY.md](INSTRUCTION_CLARITY.md). Before giving any UI instruction, establish the application, format, verified starting URL, project, and expected screen. Then provide the exact evidenced control/location, action/value, and expected result. Never assume an open window, bookmark, or innate knowledge of the interface. This requirement is also enforced by AGENTS.md rule 23.

## Current authorized change — Client-attached Cases

The readable-name migration now has separate approval and a current saved-source comparison prerequisite; see the final section below. Earlier installation directions do not waive that prerequisite.

The user explicitly superseded the previous Case-phase model: all five phase views should present Client rows, and each Client detail should show all Cases attached to that CLIENTROWID for its TICWEEK regardless of Case Status. Case Status remains editable; Case Phase no longer determines placement. Keep the physical CASEPHASE column during transition; do not bulk clear existing records.

The generator button is **Create Cases**, ideally near **Eligible Cases** in Client_Detail; **Add Case** remains manual entry. Generate every supported case and skip already-linked case numbers. Existing CASESTATUS default is retained pending a separate instruction.

The user handles AppSheet column organization, sorting, grouping, and backend configuration unless explicitly delegated. The working Sheet **Tap In Center — AppSheet System** is live data/schema truth; GitHub remains maintained script truth. The user reports no changes since the prior handoff and AppSheet schema is current. See [CLIENT_ATTACHED_CASES.md](CLIENT_ATTACHED_CASES.md) for evidence and remaining configuration gaps.

## Authorized intake deletion repair

The user specifically reopened intake to stop deleted Client rows from being recreated, then explicitly authorized the importer update and creation of IntakeImportLedger. This authorization covers the scoped ledger, tests and handoff; it does not reopen unrelated confirmed-working areas or authorize assistant-run live scripts, trigger changes, Client deletion, or mailbox writes. Inspection is otherwise read-only unless the user expressly authorizes a change. See INTAKE_IMPORT_LEDGER.md.

## Authorized Voice transcript extension

The user explicitly reopened the working Voice call log and authorized retaining the legacy at-least-11-word transcription rule for AppSheet Communications. This supersedes the prior no-transcript-storage boundary only for this scoped extension: append VoicemailTranscript, save qualifying text on newly imported notifications and prepare ContactType/transcript display instructions. Keep matching notes and independent Communications intact. No historical backfill, live script execution, baseline reset, trigger change or unrelated cleanup is authorized. See [VOICE_TRANSCRIPTS.md](VOICE_TRANSCRIPTS.md).

## Authorized Communication source links — new imports only

The user explicitly authorized adding the intake-style source-row links to the Phase 1 Communication matcher, then selected **Newly imported rows only** when asked about existing records. This authorizes the empty CommunicationMatches store, one linked match record per newly imported Communication/source row, tested Voice source and user-only AppSheet setup instructions. Preserve match text, independent Communications, matching rules and the original cursor/timer. No historical backfill, existing-record rewrite, identity merge, client attachment, live script run or trigger change is authorized. See [VOICE_SOURCE_LINKS.md](VOICE_SOURCE_LINKS.md).

## Approved readable-name migration; compare saved copies first

The user approved readable display names for corresponding physical/app column names and confirmed Voicemail Text. They deliberately retained Cases for this TIC Week as the display name of two distinct Client fields: Summary of Cases for this TIC Week (summary) and Cases for this TIC Week (related list). They chose to retire absent Case definitions ResearchStatus and ResearchNotes and revise generator notes handling. Installed-file edits are uncertain; the user explicitly instructed comparison of current copies first. Scoped candidate preparation is authorized; installed-source equality is not established and reconciliation before replacement remains required. No live naming edits have been applied. See [NAMING_DEPLOYMENT.md](NAMING_DEPLOYMENT.md).

All four current copies are compared and AppSheet Intake is user-confirmed. Custom history messages are retained locally. Live metadata verifies working Etc/GMT, so fixed GMT and Sheet-timezone reads currently agree. Historical reads retain their own timezone. Do not request supplied files or the confirmed project again without evidence of changes. These comparisons/confirmation are not authenticated editor inspections or live runtime verification.

The user then said "ok whats next" after the recommendation to follow the Sheet timezone. Continue with that recommendation as stated in commentary; no further generic proceed question is needed. Source preparation/reconciliation is complete. The first user step is adding the pure column-name-map helper, followed by the four existing-file replacements. No source has been installed live by Codex and no naming headers/settings have been changed. Sheet/AppSheet reference coordination remains a separate later stage.
