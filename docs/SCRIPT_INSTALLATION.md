> **Current naming source is prepared:** All four supplied copies are compared/reconciled and AppSheet Intake is confirmed. History wording is retained; source follows the recommended Sheet timezone. Install only the new column-name-map helper first, then the four complete replacements as directed in [NAMING_DEPLOYMENT.md](NAMING_DEPLOYMENT.md). Existing history-match-core is unchanged. Live Sheet/AppSheet naming changes remain unapplied.

> **Current Voice update:** Use [VOICE_SOURCE_LINKS.md](VOICE_SOURCE_LINKS.md) for new-import-only source links and the complete source that also includes qualifying transcripts. The match store is ready; user source save and AppSheet configuration remain pending. Preserve the working timer/progress.

> **Approved Voice transcript update:** The original call log is working. A qualifying-transcript extension and Communications!P1 header are prepared; installation and AppSheet display configuration remain user steps. Follow [VOICE_TRANSCRIPTS.md](VOICE_TRANSCRIPTS.md), preserving the existing state/timer.

> **Voice call log — complete:** the user installed voice-communications, verified import/deduplication, enabled one-minute polling, and confirmed scheduled operation. See [live evidence](VOICE_LIVE_VERIFICATION.md). Preserve its existing state/timer; the [installation guide](VOICE_INSTALLATION.md) is reference, not a pending task. Generator installation remains separate.

> **Generator-only update:** See [GENERATOR_INSTALLATION.md](GENERATOR_INSTALLATION.md). Only eligible-cases-install is prepared for addition in AppSheet Intake. Do not replace other working files from this handoff.

# Script source and user installation

GitHub is the source of truth for maintained code. Copy only the approved changed files from the exact commit linked in the task handoff.
Creating this Codex environment requires no script installation.
The existing copies are not claimed identical to current live code; confirm newer live edits before replacing a file.

## Exact copy map

The machine-readable map is ../config/script-installation.json.

| Repository source | Apps Script project | Editor file name | Current state |
| --- | --- | --- | --- |
| integrations/column-name-map.gs | AppSheet Intake | column-name-map | New helper ready; first installation step |
| integrations/gmail-phase-two-importer.gs | AppSheet Intake | appsheet-intake-forms | Maintained copy; live equality needs confirmation |
| integrations/identity-review-core.js | AppSheet Intake | history-match-core | Unchanged; leave the existing file in place |
| integrations/identity-review-adapter.gs | AppSheet Intake | history-match-adapter | Maintained copy; live equality needs confirmation |
| integrations/voice-communications.gs | AppSheet Intake | voice-communications | Tested links/transcript replacement; follow VOICE_SOURCE_LINKS.md |
| integrations/eligible-cases-install.gs | AppSheet Intake | eligible-cases-install | Current copy/project confirmed; complete replacement ready after helper |

AppSheet Intake: https://script.google.com/home/projects/12e-XiMzRPQvbJEZ9Xr24wwnvOPoKcqgO8hyRPCi45iiCoZyfnRvmJYkz/edit

The generator's intended destination is AppSheet Intake so the history functions can be available together.
The user now confirms eligible-cases-install is already in AppSheet Intake. The older Tap In Workflow location is historical; do not move or duplicate the generator.
The generator install file combines eligible-cases-core.js and eligible-cases-adapter.gs. Do not also paste those components into the same project: that would duplicate definitions.

## Steps after a task explicitly marks a file ready

1. Open the commit-specific GitHub link supplied in the handoff. Open the named file, click **Raw**, and copy its complete contents.
2. Open **AppSheet Intake** using the link above. Sign in with the account that can edit that project if prompted.
3. Select the exact existing file named in the handoff. Confirm it has no newer edits that the task did not include.
4. Replace only that file's code with the supplied complete contents. If the handoff explicitly calls for a new file, click **+ → Script** and enter its specified name.
5. Click **Save project**. Do not change unrelated files, appsscript.json, scheduled triggers, or the original archive importer.
6. Perform only the specific test named in the handoff. Saving code is not permission to run a live importer or create records.
7. Complete any listed AppSheet steps separately and report the result.

Saving script code can affect existing triggers and bots immediately. Repository tests do not prove live execution.
If Google requires sign-in or runtime consent, complete that in your own browser. Never paste passwords or tokens into chat.
