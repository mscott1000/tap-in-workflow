# Approved naming migration — scripts prepared, not installed

The user approved readable display names as column names, confirmed **Voicemail Text**, and requested current script comparison before replacement. All four supplied copies are compared and reconciled. The user confirms eligible-cases-install is in AppSheet Intake and proceeded after the recommendation to follow the spreadsheet timezone. Complete source is prepared for user installation in that existing project. Sheet/AppSheet renames are a later coordinated stage and remain unapplied.

## Evidence and access

- The uploaded December 28 AppSheet documentation identifies saved version **1.000716**. The curated map contains 252 column definitions in 12 owning tables; the raw app export is not committed.
- Live header inspection found 83 approved physical header changes. Cases.ResearchStatus and Cases.ResearchNotes are absent from the Sheet but remain in the app documentation. The user chose to retire both app definitions and revise generator notes handling.
- Google Drive metadata reaches **AppSheet Intake** and reports modification time **2026-12-21T22:30:46.974Z**. This timestamp does not identify which files changed or establish equality with GitHub.
- The connected Drive fetch cannot retrieve current script source: downloading the project returns HTTP 403. The user subsequently supplied all four current copies for comparison; no live source was retrieved through the connector, installed or executed by Codex. No automated Google login or deployment was attempted.
- The four original uploads remain immutable under integrations/source-snapshots/2026-10-30. They are historical evidence, not substitutes for the current saved copies.

## Exact approved field map

- [Approved app columns](naming/approved-columns.csv): old name, approved column name, display name, physical/virtual classification and retirement action.
- [Physical header changes](naming/physical-headers.csv): the 83 worksheet/header changes.
- [Machine-readable metadata](../config/column-renames.json): the complete header map and deliberate display exception.

Clients.CaseNumbersDisplay becomes **Summary of Cases for this TIC Week** while continuing to display **Cases for this TIC Week**. Clients.Related Cases becomes **Cases for this TIC Week** and displays the same name. The distinct internal names preserve the summary and child-list functions.

The approved collision resolutions are **Client Identity**, **Identity DOB**, **Identity Address**, **Legacy Contact Log** and **Staff Notes Preview**. Blank inherited display names do not authorize redesigning all remaining names. Table names, record IDs, relationships, historical source headers and generated engine columns are outside this migration.

## Prepared source changes

The new pure column-name-map helper accepts original headers, approved readable headers and mixed transitions. It binds header positions to existing internal field names without modifying cell values. Ambiguous old/new duplicate headers fail before an adapter writes data. The helper makes no Google service calls.

The four changed adapters use that helper for working-table headers. History-source matching, timers, mailbox progress, record IDs, transcript rules and independent Communications retain their existing behavior. The history core is unchanged.

The generator no longer requires or writes ResearchNotes. Existing parse/review warnings remain in each returned created item's warnings array. It does not place warnings in a different notes field or overwrite staff notes. ResearchStatus is not required by the generator.

| Prepared source | Existing editor file to replace after helper installation | Confirmed project |
| --- | --- | --- |
| integrations/gmail-phase-two-importer.gs | appsheet-intake-forms | AppSheet Intake |
| integrations/identity-review-adapter.gs | history-match-adapter | AppSheet Intake |
| integrations/voice-communications.gs | voice-communications | AppSheet Intake |
| integrations/eligible-cases-install.gs | eligible-cases-install | AppSheet Intake; user-confirmed |

### Intake comparison completed

The current user-supplied appsheet-intake-forms text (upload file_00000000b3a091f5bf06c3bf3f5a2370) has raw SHA-256 f7e5fa260923e3bab0f471572be71a20a2c998a2fbacf0093116c480e31238e4. GitHub main currently returns blob d327b145d739d8dc54a5986afbe3cc97b81e5dc3 for integrations/gmail-phase-two-importer.gs, also matching the local baseline. After CRLF normalization, the supplied copy differs only by one omitted trailing blank line. There are no code differences to reconcile. The naming candidate adds only the Clients and ClientIdentities header bindings through TICColumnNames. The supplied copy already includes the durable intake ledger implementation. This comparison establishes the supplied copy's contents; it is not an independent inspection of the live editor or a runtime test.

### History-adapter comparison completed and reconciled

The current history-match-adapter upload file_0000000052dc91f5bc1ae4da8f26d2a2 has raw SHA-256 720cbf36357d8fe0af20f72f8e9fde5dd7a9d77a864d61041fb1c97bf7b44397. GitHub main returns blob bbc9556d5a8d35992719d1736d8f91fdf75888a4, matching the local baseline. The upload uses CRLF line endings and has these substantive differences:

- Customized result/error wording, including None found, No match found, First + Last + DOB required, Unexpected case number, check manually, Graveyard connection issue, check permissions, Missing history tab, Link to TIC Graveyard failed, TIC Graveyard columns have been edited and Missing Graveyard column. Preserve the supplied exact strings rather than replacing them with the maintained longer wording.
- The supplied Clients/Cases reads and fresh identifying-input reread use GMT; GitHub uses target.getSpreadsheetTimeZone(). The user proceeded after the recommendation to follow the spreadsheet timezone. The prepared source retains that behavior. Connected metadata verifies the working Sheet is Etc/GMT, so the two alternatives currently agree; following the setting also adapts to later timezone changes. No actual timezone settings were edited.

All supplied custom wording is retained in the prepared replacement. Source reconciliation is complete; no live replacement has been installed by Codex.

### Voice comparison completed; previously approved extensions absent

The current voice-communications upload file_00000000ccdc91f5aaa79182c97aaaa9 has raw SHA-256 1b955cf03743105cf02225432a49cf15ff556071ac2e6af7c8d7fca37ba23718. After CRLF normalization, it exactly matches the working PR #30 source at commit 10258ea42e994ca5d63f1073a7c1703aa55a74f7. No custom code edits were found.

GitHub main currently returns blob c614a0459fa5f39b4882f3b9f4e4cf48b23ea45e. Compared with the supplied copy, maintained main includes qualifying transcript storage and CommunicationMatches child rows with original source-row links. The supplied copy classifies voicemails using the existing at-least-11-word rule but does not store transcript text or create linked match records. Thus those extensions remain prepared in GitHub, not present in this user-supplied saved source. Its original incremental mailbox state machine, TIC_VOICE_SYNC_V2 key, timer logic, H:mm time formatting and independent Communications are preserved by main and the naming candidate. No live cursor or timer was read or altered by this comparison.

### Generator comparison completed

The current eligible-cases-install upload file_000000008fdc91f590d3cb09de7efad8 has raw SHA-256 bd8416b76b5be12aa63d847bb89ee0df389779d048b6bdb3ea6b6c67040d2f46. After CRLF normalization, it exactly matches GitHub main blob 08c3080487928dbb079186f2b514d4f8d74fc8a0. No custom code differences were found. The candidate changes only Clients/Cases header bindings and the approved ResearchNotes retirement, retaining warnings in the existing returned result. The user confirms its current project is AppSheet Intake; use its existing file rather than adding, moving or duplicating it.

All four comparisons are complete. The concise cross-file audit is [source-comparison.md](naming/source-comparison.md).

The new column-name-map file is a dependency of the four prepared adapters. Install it first. Preserve all other files, manifests and triggers. The combined generator includes its core and adapter; installing those components separately duplicates definitions. Existing history-match-core is unchanged and requires no replacement.

## First user step: install the helper

Use **Google Apps Script in a web browser**, in the existing **AppSheet Intake** project. Its direct editor is https://script.google.com/home/projects/12e-XiMzRPQvbJEZ9Xr24wwnvOPoKcqgO8hyRPCi45iiCoZyfnRvmJYkz/edit.

1. Open the commit-specific complete column-name-map source supplied in the chat. Copy its entire contents. The maintained source is [column-name-map.gs](../integrations/column-name-map.gs); use the same commit as the other installation files.
2. Open the AppSheet Intake editor at the direct URL above. The destination is Google's script editor with this project's file list, not the AppSheet app builder.
3. In that file list, click **+ → Script**. Name the new script **column-name-map**.
4. In the new file's code area, replace the default sample code with the complete helper source.
5. Click **Save project** in the top toolbar. Expected result: the new helper file contains the supplied code and saves without a syntax error. This file defines a pure header-name helper; no function needs to be run.

Installing only this helper does not rename Sheet headers, change AppSheet settings, or invoke Google services. Report completion of this one step before moving to the existing-file replacements. No live run, trigger change or initialization is part of this step.

The URLs/file titles are established by repository evidence and the user's current project confirmation. The user's authenticated editor screen was not independently inspected by Codex.

## Source steps after the helper is saved

Replace the four existing files in the table above, one at a time, using their complete source from the same approved commit, then click Save project for each. The existing history-match-core, appsscript.json, original archive importer, timers and mailbox progress remain in place. Do not add a second generator or paste its component files separately. Saving adapters can affect existing timers immediately; their header bindings accept the current original headers as well as the approved readable names.

The Voice replacement includes the previously approved transcript/link extensions that are absent from the supplied working PR30 copy. The prepared Communications transcript header and CommunicationMatches tab are prerequisites; recheck their exact headers before issuing that replacement step. User source saves are separate from repository publication and do not establish live success.

## Later migration stages

1. Codex finishes the exact dependent AppSheet expression/view/slice/action edits from the uploaded documentation before issuing app-migration steps. The curated map does not claim those settings are already migrated.
2. Coordinate user AppSheet edits and connected Sheet-header writes after the source-installation stage. Current source installation alone does not authorize an uncoordinated live header change.
3. Codex renames only the approved physical headers at that coordinated stage, preserves data/formulas/validations, and verifies exact readback.
4. Retire only the two absent Case definitions in the app, retain the summary/list display exception, and verify saved configuration. Any live functional test requires a separately agreed scope; synthetic tests do not establish live behavior.

Six-answer intake notes, removing Check summary candidate creation, Voice deletion suppression and additional summary columns are separate unfinished tasks, excluded from this naming candidate.
