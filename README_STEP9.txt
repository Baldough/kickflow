KICK COMMENT MANAGER - STEP 9

WORKFLOW UPDATE

ACCOUNTS
--------
1. Go to Accounts.
2. Click + Add account.
3. Enter a clear label, such as Account 1 or a Kick username.
4. The account appears as Not connected.
5. Click Connect Kick on that row.
6. Complete Kick OAuth.
7. Repeat for every account.

The Account readiness table now includes:
- Account label
- Kick connection state
- Enabled / Disabled
- Sent count
- Callback
- Connect / View / Enable / Edit / Delete controls
- Search, filtering, sorting

Existing connected accounts are automatically backfilled into account slots.

STREAMERS
---------
1. Go to Streamers.
2. Click + Add streamer.
3. Add all streamers you want to monitor.
4. Click Distribute accounts.

All enabled, Kick-connected account slots are spread round-robin across
the current streamer list. Each account slot belongs to one streamer at
a time in the distribution model.

COMMENTS
--------
1. Find a streamer.
2. Click Add comments.
3. Paste one comment per line.
4. Click Save comments.
5. Click Distribute comments.

The app creates a per-account comment queue for that streamer.
Use View distribution to inspect exactly which comment lines were
assigned to each account queue.

SAFETY / POSTING MODEL
----------------------
The distribution is an assignment/review queue.
The existing automatic Commenting page still posts using one selected
authorized Kick account at a time. This Step does not coordinate many
accounts to post into the same chat automatically.

INSTALL
-------
Keep:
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
1. Stop the old server with Ctrl+C.
2. Run:
   node server.js
3. Open:
   http://localhost:3000

The SQLite database upgrades automatically.
