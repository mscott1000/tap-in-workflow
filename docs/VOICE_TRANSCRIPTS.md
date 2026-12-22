> **Newer complete source:** [VOICE_SOURCE_LINKS.md](VOICE_SOURCE_LINKS.md) adds per-match row links for newly imported Communications and includes this transcript extension. Use that single-file replacement and its prepared match-table prerequisite. The transcript field/display instructions below still apply.

# Google Voice transcripts in Communications

The user authorized extending the working Voice call log to retain qualifying Google Voice transcriptions and distinguish Voicemail from Missed Call in Intake. This is the legacy call-log capability: `google-call-log-auto-add` uses `VOICEMAIL_MIN_WORDS: 11` and writes qualifying text to Prep Notes. The legacy script is unchanged. The AppSheet extension uses a separate physical VOICEMAILTRANSCRIPT field, preserving STAFFNOTES and its matching advice.

## Completed preparation

- Added **Communications!P1 = VoicemailTranscript** in **Tap In Center — AppSheet System Backend**, sheetId 29001001. Exact A1:P1 readback matched; the existing fifteen headers were preserved. The new column uses text formatting and wrapping. No existing record values were edited and no transcripts were imported by tools.
- Prepared the complete replacement **integrations/voice-communications.gs** for the existing **AppSheet Intake → voice-communications** file. Tests cover the 10/11-word boundary, plain and HTML notification bodies, literal text storage, no transcript in matching notes or progress properties, duplicate prevention and missing-header failure before writes/checkpoints.
- Preserved the running importer's mailbox binding, `TIC_VOICE_SYNC_V2` progress, receipt-time boundaries, message-ID deduplication, batch limits and one-minute timer. The previously installed source tolerates the additional header and leaves it blank. No live script, trigger or AppSheet configuration was changed by Codex.

Prepared code is not installed code. The original call log remains user-confirmed live; this transcript extension has no live verification yet. Saving the replacement activates it for subsequent scheduled executions immediately.

## Result after installation

| Notification | CONTACTTYPE | VOICEMAILTRANSCRIPT |
| --- | --- | --- |
| Voicemail with at least 11 extracted words | Voicemail | Extracted transcription text |
| Voicemail with fewer than 11 extracted words or no extractable text | Missed Call | Blank |
| Missed call | Missed Call | Blank |

This retains the existing classifier; it does not identify every short recorded voicemail as Voicemail. Extraction keeps the current Google Voice notification boundaries and whitespace normalization. The script uses the transcription Google Voice already provided; it does not transcribe audio.

Only notifications newly imported by the updated code receive this field. An unprocessed notification already in the incremental queue can qualify. Previously imported Communications rows remain unchanged; there is no historical replay or backfill. STAFFNOTES, CONTACTLOG and CLIENTROWID retain their existing behavior. Communications remain independent from Clients.

## User step 1 — confirm the current source before replacement

Application: **Google Apps Script in a web browser**. Open the existing project directly:

https://script.google.com/home/projects/12e-XiMzRPQvbJEZ9Xr24wwnvOPoKcqgO8hyRPCi45iiCoZyfnRvmJYkz/edit

1. Use the account that owns the existing Voice timer and receives the notifications. Confirm the project title is **AppSheet Intake**.
2. Select **Editor** in the left navigation, then **voice-communications** under **Files**. The expected screen is that file's source code. Do not select another file or create another project.
3. Establish whether this file has newer edits than the previously confirmed PR #30 version, commit `10258ea42e994ca5d63f1073a7c1703aa55a74f7`. Codex has not inspected the currently saved source. If newer edits exist, reconcile this exact file before replacement; the preserved original uploads need not be supplied again.

These controls and locations have official-source evidence in [VOICE_INSTALLATION.md](VOICE_INSTALLATION.md). They are not a claim that Codex observed the user's current authenticated screen.

## User step 2 — save the one complete replacement

Remain in the same **Google Apps Script → AppSheet Intake → Editor → voice-communications** screen.

1. Open the commit-specific raw **voice-communications.gs** link supplied with the completed pull request in a second browser tab. It is a complete source file; do not copy the PR diff or this document. Confirm its first comment mentions qualifying transcripts and its header list includes `VoicemailTranscript`.
2. Copy the entire plain-text source page: **Ctrl+A, Ctrl+C** on Windows/Linux, or **Command+A, Command+C** on macOS.
3. Return to the existing **voice-communications** file. Click inside the code pane, select all code there, and paste the complete replacement.
4. Use **Save project** at the top. The existing timer uses the new code on later runs; no deployment is needed.
5. Preserve all other files, existing services, triggers and Script Properties. Do not run initialization, the importer or the timer helper for this update. Do not clear `TIC_VOICE_SYNC_V2`.

The required Sheet header is already present. No new service or authorization scope was added. The existing scheduled importer will populate the new field for later imports.

## User step 3 — expose the field in AppSheet

Application: **AppSheet app editor in a web browser**. Open the existing **Tap In Center** app directly:

https://www.appsheet.com/template/appdef?appId=4f5da70c-4818-4b2d-82cf-3a668bd8276e

The user owns these configuration changes. The uploaded Application Documentation establishes **Communications**, **Phase1_Communications**, **Intake** and system-generated **Communications_Detail**. It shows CONTACTTYPE in the slice and detail, but absent from Intake's explicit table column order. This export is a configuration snapshot, not a live editor inspection; if the current screen uses a different detail view, identify that exact view before editing it.

1. Open **Data**, select **Communications**, and use **Regenerate schema** for that table to bring in the already-added physical VOICEMAILTRANSCRIPT column. This control has prior user-confirmed use in this project's handoff. Review the regeneration result; the intended addition is only VOICEMAILTRANSCRIPT. Preserve existing keys, refs, formulas and types.
2. Open VOICEMAILTRANSCRIPT's column settings. Set **Type** to **LongText**. Under **Display**, set its display name to `Voicemail Transcript`. Set **Editable?** off so staff do not overwrite imported transcription. These are column properties evidenced by the supplied editor screenshots and exported column metadata.
3. For its **Show?** expression, enter the complete expression below. This displays the field only for a qualifying, populated voicemail:

   ```appsheet
   AND(
     [ContactType] = "Voicemail",
     ISNOTBLANK([VoicemailTranscript])
   )
   ```

4. In **Data → Phase1_Communications**, add VOICEMAILTRANSCRIPT to **Slice Columns**. Retain CONTACTTYPE and the existing row filter and update mode. No Clients slice is involved.
5. Open **Views → Intake**. Under **Column order**, add CONTACTTYPE. Preserve all existing columns and grouping. This displays Voicemail or Missed Call directly in the Intake list. No replacement view or virtual column is needed.
6. Under **Views → System generated → Communications → Communications_Detail**, add VOICEMAILTRANSCRIPT to **Column order**. Preserve the other entries. This is the detail view named in the uploaded documentation; do not create a guessed slice-detail view. If opening an Intake row currently routes elsewhere, that current destination must be identified before changing its column order.
7. Save the app using the editor's **Save** control. Open the running app, sync, and inspect an appropriate newly imported Communication. CONTACTTYPE should appear in Intake and the qualifying transcript in its detail. Blank old rows are expected.

Column order, Show?, type, and manual Add controls are evidenced by user-supplied screens; the named tables, slice and detail view come from the uploaded application documentation. AppSheet schema regeneration is a user step and has not been performed by Codex. A changed or absent control is a specific screen-evidence gap, not permission to invent a replacement path.

## Live verification scope

No assistant-run live test is authorized. To test deliberately, first agree two staff-controlled notifications: a voicemail with at least 11 clear words and a missed call or shorter voicemail. Let the existing timer process them; do not reset the baseline. Confirm the two classifications, transcript presence/absence, unchanged matching notes and one row per source notification after another polling cycle. Do not use operational client records as fixtures or publish any real transcript, caller identifier or source message ID to GitHub. Repository tests establish synthetic correctness only.
