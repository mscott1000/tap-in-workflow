# Current saved-copy comparison

All four requested current copies have been supplied and compared. These are user-supplied code copies, not authenticated observations of Apps Script saves or successful live runs. No live scripts, data, timers or AppSheet settings were changed.

After retaining supplied history wording, npm run setup passed all nine synthetic suites and source/configuration checks; git diff --check passed. AppSheet Intake is user-confirmed. The user proceeded after the recommendation to follow the Sheet timezone; the prepared source keeps that behavior. Complete source is ready for user installation, beginning with the helper; no live installation has occurred.

| Existing Apps Script file | Compared GitHub main blob | Result | Local naming candidate |
| --- | --- | --- | --- |
| appsheet-intake-forms | d327b145d739d8dc54a5986afbe3cc97b81e5dc3 | Same code; CRLF and one trailing blank-line difference | Binds Clients/ClientIdentities headers; retains ledger |
| history-match-adapter | bbc9556d5a8d35992719d1736d8f91fdf75888a4 | Custom messages; three GMT reads instead of Sheet timezone | Custom wording retained; header bindings added; follows recommended Sheet timezone |
| voice-communications | c614a0459fa5f39b4882f3b9f4e4cf48b23ea45e | Supplied copy matches working PR #30 source after CRLF normalization; newer transcript storage/source links absent | Includes those previously approved extensions and readable header bindings; preserves cursor/timer |
| eligible-cases-install | 08c3080487928dbb079186f2b514d4f8d74fc8a0 | Same code after CRLF normalization | Binds Clients/Cases headers; retires ResearchNotes requirement/write; warnings remain in returned result |

## History wording retained

The following exact supplied text is retained in the local naming candidate. No live replacement has occurred.

| Use | Supplied wording |
| --- | --- |
| Missing target sheet | Missing history tab |
| Historical source read failure, Client and Case checks | Graveyard connection issue, check permissions |
| Invalid Client identity | First + Last + DOB required |
| No historical Client match | None found |
| Invalid Case number | Unexpected case number, check manually |
| No historical Case match | No match found |
| Missing historical sheet | Link to TIC Graveyard failed |
| Changed historical headers | TIC Graveyard columns have been edited |
| Missing required target header | Missing Graveyard column followed by a space and the missing column name |

## Resolved installation context

The user explicitly confirmed eligible-cases-install is in AppSheet Intake. The older Tap In Workflow location is historical; no source move or duplicate is needed.

Read-only connected metadata confirms working Sheet Etc/GMT and historical Sheet America/Mexico_City. Fixed GMT and the prepared Sheet-timezone reads agree for working DOBs today. The user proceeded after the recommendation to follow Sheet settings, which adapts if that timezone changes. This affects DOB normalization for matching, with no new date writes or timezone-setting changes. Historical reads retain their own Sheet timezone. No new copies are required unless a compared file changes. Next: the first helper installation step in [NAMING_DEPLOYMENT.md](../NAMING_DEPLOYMENT.md).
