KICK COMMENT MANAGER - STEP 8

NEW: MULTI-STREAMER MONITORING

This version adds a Stream Monitor page.

What it does:
- Add multiple Kick streamers.
- Assign one connected authorized account to each streamer.
- Each account can only be assigned to one monitored streamer.
- A streamer can only appear once.
- Refresh live/offline status.
- Show stream title and viewer count when available.
- Automatic status refresh roughly once per minute while the Stream Monitor page is open.
- "Open Commenting" loads that streamer's assigned account and channel into the existing Commenting page.

Important design:
- It does NOT rotate all accounts into the same streamer.
- It does NOT make multiple accounts pile into one chat.
- The existing Commenting page still runs one selected account at a time.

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
1. Stop the old server with Ctrl+C.
2. Run:
   node server.js
3. Open:
   http://localhost:3000
4. Open Stream Monitor.
5. Add streamers and assign accounts.

The database upgrades itself automatically.
