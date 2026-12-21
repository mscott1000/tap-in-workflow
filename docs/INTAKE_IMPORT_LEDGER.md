# Intake importer: preserve deliberate Client deletion

## Requested result

Deleting a Client in AppSheet must not make the same intake email create that Client again. Fresh intake messages must continue importing. No mailbox processing-state changes, wider Gmail window, trigger changes, or unrelated workflow replacements are introduced.

## Implementation

Complete maintained source: [gmail-phase-two-importer.gs](../integrations/gmail-phase-two-importer.gs). This is the full replacement for **appsheet-intake-forms** in the existing **AppSheet Intake** project, subject to live-source reconciliation.

The importer validates the separate **IntakeImportLedger** before scanning Gmail. Columns are CLIENTROWID, SOURCEMESSAGEID, STATE and RECORDEDAT (physical headers preserve exact case below). A successfully imported message stays recorded when its Client is deleted. Every run also registers existing gmail_-keyed Clients, covering imports created by the previous source before installation.

| State | Behavior |
| --- | --- |
| Pending | No Client append has yet been attempted. Identity-stage failures may retry and reuse an existing identity. |
| WritingClient | Durable marker is flushed before attempting the Client append. If a matching Client exists next run, reconcile to Imported. If missing, hold for review. |
| Imported | A missing Client is skipped. Do not recreate it or recreate its identity. |
| ReviewRequired | Missing ambiguous append or possible deletion; skip and count in reviewRequired. Other fresh messages may continue. |

The importer cannot distinguish a deliberately deleted row from an uncertain failed append after a server interruption. It therefore never automatically recreates a missing WritingClient/ReviewRequired row. Only explicitly approved review of the exact message may reset its State to Pending for a retry. Do not reset Imported entries merely because a Client is absent. Historical messages outside the existing three-day query are not replayed by resetting a State.

The existing script lock serializes this Apps Script project's importer runs; it does not coordinate another Apps Script project running a second importer. Install this change in the established project only.

## Completed Sheet preparation

Working Google Sheet: **Tap In Center — AppSheet System Backend**:
https://docs.google.com/spreadsheets/d/1Yhol_3USiPmUNNhz6Mmyou2ArJ93WAlCdEKzNfi5TD8/edit

New tab **IntakeImportLedger**, sheetId **29003001**, exact headers A1:D1:

```text
ClientRowID | SourceMessageID | State | RecordedAt
```

Connected tools inspected the current Clients headers and B2:B1639 (ClientRowID only), selected the 49 unique currently present gmail_-prefixed keys, and wrote those keys plus their message-ID suffixes as Imported in A2:D50. RECORDEDAT is the time of ledger registration, not an invented original import timestamp. Exact A1:D50 readback matched; IDs are formatted as text. Formatting metadata matched the existing workbook header style; no rendered-browser verification is claimed. No names, contact values, notes, message bodies or record keys were retained in GitHub.

No existing Client, ClientIdentity, Case, Communication, historical workbook, mailbox, or trigger was edited. No Client was deleted or created by this task. The new bookkeeping records are live Sheet data changes. Do not clear, delete, or add this ledger as a staff-editable AppSheet table.

Only Clients currently present could be baselined. A Client deleted before the baseline, and absent from it, cannot be inferred to have completed importing from an identity alone; that could also represent a legacy interrupted import. Those cases require explicit per-message reconciliation. No retrospective deletion history is fabricated.

## Remaining user steps

### 1. Reconcile current saved source

Application: **Google Apps Script in a web browser**. Project: **AppSheet Intake**.

Verified project URL:
https://script.google.com/home/projects/12e-XiMzRPQvbJEZ9Xr24wwnvOPoKcqgO8hyRPCi45iiCoZyfnRvmJYkz/edit

Open the existing **appsheet-intake-forms** file and compare it against the maintained baseline before replacement. If it has newer edits, supply the current source for reconciliation; do not overwrite it. Archived October source is available in the repository and need not be uploaded again as a substitute for current-source evidence. No independent installed-source equality has been established by this task.

The latest bounded connected header read confirms Clients now has **Staff Notes** and retains **Notes**. This importer does not require Clients.Log. Its existing Log assignment writes ClientIdentities.Log, which still exists. No unrelated header migration is part of this fix.

### 2. Save the complete approved replacement

After reconciliation, copy the full commit-specific **integrations/gmail-phase-two-importer.gs** into only **appsheet-intake-forms**. The task handoff supplies the exact immutable link. Preserve the rest of the project and the existing runIngest trigger. Do not paste a second importer file with duplicate CONFIG/runIngest definitions. Save using the Apps Script editor's **Save** control, as previously used in this project.

Saving affects the existing scheduled importer immediately; it is not a staging barrier. The ledger is already present and seeded. Do not perform a broad manual run as a setup step. No new initializer, trigger, or Gmail service configuration is required.

### 3. Verify only an agreed fictional test

First select an explicitly fictional recent intake and agree whether it may be deleted. Test after the approved source is installed:

1. A fresh controlled intake creates exactly one Client and its ledger reaches Imported.
2. Delete only that agreed fictional Client through AppSheet; leave its ledger and identity intact.
3. A subsequent normal scheduled run does not recreate the deleted Client.
4. A different fresh controlled intake still imports normally.
5. Confirm there are no unexpected importer errors; reviewRequired greater than zero indicates held ambiguous writes, not permission to reset entries in bulk.

No such live test was run by Codex. Existing operational rows are not test fixtures. Existing timer interval was not independently reverified here.

## Validation and status

Synthetic tests cover fresh imports, repeat runs, 50-new-Client pagination, existing parser/mappings, completed deletion suppression, baseline registration, identity-stage retries, interrupted persisted Client writes, deletion before checkpoint recovery, explicit reviewed retry, missing/malformed/duplicate ledger records, write-ahead marker failure, preserved mailbox read state and lock release. Tests use only fictional data.

Validation completed: npm run setup passed all eight synthetic suites and source/configuration checks; git diff --check passed. The normal sandbox stalled in the pre-existing auto-merge bash syntax-check subprocess; the full suite passed outside that sandbox with approval, without changing the test. Repository tests do not establish installed or live behavior. Sheet preparation is complete; source installation and scoped live verification remain pending.
