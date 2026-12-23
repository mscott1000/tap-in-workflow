# Source-row links for new Communications matches

The user authorized adding the existing intake-style source-row link behavior to the Phase 1 Communication phone checker, then explicitly selected **newly imported rows only**. Each actual match gets its own row and URL. The link opens the matched row in Google Sheets; it does not attach the Communication to a Client.

## Completed preparation

| Item | Location | Evidence |
| --- | --- | --- |
| New empty match store | Working backend, **CommunicationMatches!A1:H1**, sheetId **29004001** | Eight headers written and exact native-cell readback matched; text/number/wrap formatting checked through the API. Native visual fit was not independently rendered. |
| Complete replacement source | **integrations/voice-communications.gs** → **AppSheet Intake → voice-communications** | Synthetic verification covers multiple sources, row 1 of Completed Call Log, real metadata-based URL construction, retries, missing destinations, no-match/name-only cases and no existing-row backfill. |
| Installation/display instructions | This document | Prepared for user completion; no authenticated AppSheet or saved-script inspection claimed. |

Only the empty sheet and headers were created by Codex. No existing Communication, Client, identity, Case, notes or historical values were changed. No real matches, caller identifiers or transcripts were imported by tools. No live function, timer, mailbox write, source save or AppSheet configuration was performed.

## Behavior

- The existing matcher checks current **Clients**, **TIC Graveyard** and **Completed Call Log**. Its phone comparison and uncertain name-only fallback are retained.
- STAFFNOTES, STAFFNOTESPREVIEW and MATCHDETAILS keep their existing text behavior. Separate **CommunicationMatches** rows store the source, row number, match reason/name and SOURCELINK.
- Each SOURCELINK uses the actual workbook ID, tab ID and physical source row, for example `edit#gid=...&range=266:266`. Multiple matches retain independent links. This is a row-location link, like the existing intake feature; sorting/inserting/deleting source rows later can change what occupies that location.
- COMMUNICATIONID connects each match to its Communication. CLIENTROWID remains blank. No identity confirmation, merge, eligibility decision or Client attachment is automated.
- No matches means no match rows. There is no synthetic “Check summary” or “None found” candidate.
- A previously imported Communication is skipped without being reread from Gmail or backfilled. Existing plain-text notes remain plain text. New imports can include an unprocessed notification already in the incremental queue.
- Match rows are written/flushed before parent Communications and before the cursor advances. Their deterministic keys prevent duplicate match rows on retries. A failed parent append can temporarily leave pending match rows without a parent; the existing retry completes the parent. No automatic cleanup/deletion is added.
- The previously approved at-least-11-word voicemail transcription is included in this complete source. The working mailbox baseline, `TIC_VOICE_SYNC_V2`, batching, duplicate prevention and one-minute timer are preserved.

## User step 1 — register the prepared sheet in AppSheet

Application: **AppSheet app editor in a web browser**. Open the existing **Tap In Center** app directly:

https://www.appsheet.com/template/appdef?appId=4f5da70c-4818-4b2d-82cf-3a668bd8276e

1. Open **Data** in the left navigation. The expected screen is the app's tables and column settings.
2. Click **+** in the **Data** pane's top header. This is the table-addition control documented in [Tables: The Essentials](https://support.google.com/appsheet/answer/10105821?hl=en#add-table), not the Views plus button.
3. Select the existing Google Sheets data source and **Tap In Center — AppSheet System Backend**. Its verified URL is:
   https://docs.google.com/spreadsheets/d/1Yhol_3USiPmUNNhz6Mmyou2ArJ93WAlCdEKzNfi5TD8/edit
4. Select only **CommunicationMatches** from that workbook. The sheet already exists; do not create a replacement sheet or select other unused worksheets.
5. Allow no app-side adds, updates or deletes for this generated match table, then click **Add to app**. In **Data → CommunicationMatches → Table settings**, verify **Are updates allowed?** is **Read-only**. Apps Script writes directly to the Sheet; this setting prevents staff editing generated matches through AppSheet.
6. Confirm the table is named exactly **CommunicationMatches** and contains the eight physical fields below. Open each column's settings as needed and apply this configuration:

   | Physical field | AppSheet type | Configuration |
   | --- | --- | --- |
   | MATCHID | Text | **Key** on; not LABEL. Do not use _ROWNUMBER or generate a different initial key. |
   | COMMUNICATIONID | Ref | **Source table = Communications**; **Is a part of?** off. |
   | MATCHLABEL | Text | **Label** on; display name `Match`. |
   | SOURCETAB | Text | Display name `Source`. |
   | SOURCEROW | Number | Display name `Source Row`. |
   | MATCHREASONS | LongText | Display name `Match Info`. |
   | MATCHEDNAME | Text | Display name `Matched Name`. |
   | SOURCELINK | Url | Display name `Open Source Row`; preserve the imported URL without an App formula. |

7. Click **Done** after a column's settings and **Save** the app. The Ref must point to **Communications**, whose existing key remains COMMUNICATIONID. It must not point to Clients or ClientIdentities.

The table, key, column and Ref controls are documented in [Tables](https://support.google.com/appsheet/answer/10105821?hl=en), [Configure column properties](https://support.google.com/appsheet/answer/10106509?hl=en), and [References between tables](https://support.google.com/appsheet/answer/10106510?hl=en). These are official control references; Codex has not observed this task's authenticated editor.

## User step 2 — show matches inside the Phase 1 Communication

Remain in the same **AppSheet → Tap In Center** editor.

1. Open **Data → Communications**. Creating the COMMUNICATIONID Ref automatically creates a reverse-reference virtual column, normally named **Related CommunicationMatches**. Identify it by this exact formula:

   ```appsheet
   REF_ROWS("CommunicationMatches", "CommunicationID")
   ```

   The formula identifies the field if the generated name differs; do not create a duplicate relation. This is a new expected generated field, not a claim it existed in the uploaded app snapshot.
2. Open that column. Set its display name to `Previous Contact Matches`. Under **Show?**, use the following complete expression if the generated name is **Related CommunicationMatches**:

   ```appsheet
   COUNT([Related CommunicationMatches]) > 0
   ```

   If AppSheet generated a different name, use that actual column name in the brackets. This keeps the section hidden for zero matches and for existing rows that will not be backfilled.
3. Open **Data → Phase1_Communications**. Under **Slice Columns**, add the same related-match field. Preserve its existing filter and update mode.
4. Open **Views**. The uploaded documentation contains the existing system-generated **Communications_Detail** under **System generated → Communications**. Open it and add the related-match field to **Column order**. Existing notes, transcript and contact-history fields stay in place.
5. The export also contains **OpenCommunications_Detail**. If Intake currently opens that view instead, the related-match field must be added to its column order. The export alone does not establish which detail view currently wins automatic navigation; report that precise view-name gap if it is unclear, rather than creating or editing a guessed detail view. No navigation action needs replacement for this feature.
6. Under **Views → System generated**, expand the newly registered **CommunicationMatches** table. Open its inline **table** view and set **Column order** to MATCHLABEL, SOURCETAB, SOURCEROW, SOURCELINK. Its generated title is not known before the user adds the table, so this handoff does not invent one or require renaming it. Keep this as a reference/inline view rather than adding a new main-navigation page.
7. SOURCELINK is a **Url** column. AppSheet normally creates an **Open Url (SourceLink)** action, matching the existing IdentityCandidates implementation documented in the uploaded app export. Verify that it targets `[SourceLink]`, is displayed inline on SOURCELINK, and is visible only when that value is nonblank. This is expected generated behavior, not a verified new action in the current app. If it is absent, identify the actual action list before substituting a menu label.
8. **Save** the app. After a new matched Communication is imported, sync the running app, open its detail and expect one match row per source record with an **Open Source Row** link/icon. Clicking it opens that row in Google Sheets, subject to the staff member's existing access. No sharing permissions are changed.

## User step 3 — save the one complete script replacement

Application: **Google Apps Script in a web browser**. Open the existing **AppSheet Intake** project directly:

https://script.google.com/home/projects/12e-XiMzRPQvbJEZ9Xr24wwnvOPoKcqgO8hyRPCi45iiCoZyfnRvmJYkz/edit

1. Use the existing receiving-mailbox/timer owner account. Select **Editor** in the left navigation and **voice-communications** under **Files**.
2. Establish whether the saved file has newer live edits than the last reviewed source. The original call log is user-confirmed live; saving the transcript extension has not been confirmed. This complete replacement includes that extension. Reconcile any other newer edits before replacing this one file; no original archive uploads need to be supplied again.
3. Open the commit-specific raw **integrations/voice-communications.gs** link supplied in the task handoff in another browser tab. Confirm it contains **TIC_VOICE_MATCH_HEADERS**, **ticVoiceRowLink_** and **VoicemailTranscript**.
4. Select and copy the entire raw source page: **Ctrl+A, Ctrl+C** on Windows/Linux, or **Command+A, Command+C** on macOS.
5. Return to **AppSheet Intake → Editor → voice-communications**. Click inside its code pane, select all code there, and paste the complete replacement. Do not append a snippet or change another file.
6. Click **Save project** at the top. The existing timer will use this source on later executions. The prepared CommunicationMatches tab and VoicemailTranscript header must remain present.
7. Do not initialize/reset sync, create a trigger, deploy the project, run the importer manually or alter services/Script Properties. Keep `TIC_VOICE_SYNC_V2` and the working timer. Existing editor controls and their official evidence are recorded in [VOICE_INSTALLATION.md](VOICE_INSTALLATION.md).

If the transcript's AppSheet column setup is unfinished, follow only its field/display steps in [VOICE_TRANSCRIPTS.md](VOICE_TRANSCRIPTS.md); use this newer complete script, not a second older replacement.

## Verification and remaining limits

All source checks are synthetic. Source saving, AppSheet table registration, relationship/display configuration and live behavior remain user steps. No deliberate live test is authorized by repository tests. A staff-controlled matched notification can be agreed for verification through the existing timer; confirm each matched source opens the expected row and repeated polling adds no duplicates. Do not publish the real message, caller, source-row data or transcript in GitHub.

There is no backfill function in this update. Previously imported Communications remain untouched even when an overlapping Gmail cursor page repeats their message IDs. Clicking source links requires the user's own Google access; no account credentials or new permissions are handled by Codex.
