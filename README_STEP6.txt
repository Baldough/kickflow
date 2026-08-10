KICK COMMENT MANAGER - STEP 6

NEW:
- Presets tab
- Save current commenter settings as a preset
- Load/delete presets
- Import comments from a .txt file
- Export current comments to a .txt file
- Existing accounts and OAuth remain unchanged
- Existing SQLite accounts.db is upgraded automatically with a presets table

INSTALL:
1. Keep your existing .env file.
2. Keep your existing data/accounts.db file.
3. Replace:
   server.js
   kick.js
   database.js
   public/index.html
   public/app.js
   public/style.css
4. Stop the old server with Ctrl+C.
5. Run:
   node server.js
6. Open:
   http://localhost:3000

The commenter still runs one selected authorized Kick account at a time.
