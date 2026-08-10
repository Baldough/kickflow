KICK COMMENT MANAGER - STEP 7

NEW FEATURES
------------
1. Account labels
   - Give each connected Kick account a local label.
   - Example: Main Bot, Mod Account, Test Account.
   - The real Kick username remains visible.

2. Per-account presets
   - When you save a preset, the currently selected account is stored with it.
   - Loading that preset automatically selects that account if it still exists.

3. Persistent run history
   - Every commenter run is stored in SQLite.
   - Saves account, channel, mode, delay range, start/end time, sent count and errors.

4. Persistent message history
   - Sent messages are recorded.
   - Failed attempts are recorded with their error details.

5. History page
   - View recent runs.
   - Open the exact messages from each run.
   - Clear history when the commenter is stopped.

INSTALL
-------
Keep your existing:
- .env
- data/accounts.db

Replace:
- server.js
- kick.js
- database.js
- public/index.html
- public/app.js
- public/style.css

Then:
1. Ctrl+C to stop the old server.
2. Run:
   node server.js
3. Open:
   http://localhost:3000

The existing database upgrades automatically.

IMPORTANT
---------
This version still operates one selected authorized Kick account at a time.
It does not rotate or coordinate multiple accounts.
