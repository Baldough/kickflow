KICK COMMENT MANAGER - STEP 10

PER-ACCOUNT KICK CLIENT ID + CLIENT SECRET
==========================================

You no longer need one predefined Kick Client ID / Client Secret
for the entire dashboard.

Each account slot now stores its own:

- Account label
- Kick Client ID
- Kick Client Secret
- OAuth Redirect URI
- Kick-connected account/token
- Enabled state
- Sent count

HOW TO ADD AN ACCOUNT
---------------------
1. Go to Accounts.
2. Click + Add account.
3. Enter:
   - Account label
   - Kick Client ID
   - Kick Client Secret
   - Redirect URI
4. Click Save account.
5. The row will show "App saved".
6. Click Connect Kick.
7. Complete OAuth for that Kick account.
8. Repeat for every account / developer app.

CLIENT SECRET SECURITY
----------------------
Client IDs and Client Secrets are encrypted before being saved
to SQLite using AES-256-GCM.

The encryption key is derived from SESSION_SECRET in .env.

IMPORTANT:
- Keep SESSION_SECRET stable.
- If you change SESSION_SECRET after saving credentials, the
  existing encrypted credentials cannot be decrypted.
- The server never returns a saved Client Secret to the browser.
- When editing an account, Client Secret stays blank.
- Leave it blank to keep the existing saved secret.
- Enter a new secret only if you want to replace it.

CLIENT ID
---------
Client ID is shown in the dashboard because OAuth Client IDs are
identifiers rather than passwords. The Client Secret is not shown.

REDIRECT URI
------------
The Redirect URI saved for an account must exactly match the
Redirect URI configured for that account's Kick Developer App.

Default:
https://kickflow.lenaide.com/auth/kick/callback

EXISTING STEP 9 ACCOUNTS
------------------------
Existing accounts and account slots remain in the database.

They will show "Missing" under App Credentials until you click Edit
and add that slot's Kick Client ID and Client Secret.

Existing access tokens may continue working until they require a
refresh. Token refresh now uses the credentials stored on that
specific account slot.

ENV FILE
--------
You no longer need these global values:
KICK_CLIENT_ID
KICK_CLIENT_SECRET

They can remain in an old .env file but Step 10 does not use them.

You still need:
SESSION_SECRET=...
PORT=3000

Optional:
KICK_REDIRECT_URI=https://kickflow.lenaide.com/auth/kick/callback

INSTALL
-------
Keep:
- .env
- data/accounts.db

Replace/add:
- server.js
- kick.js
- database.js
- credentials.js
- public/index.html
- public/app.js
- public/style.css

Then:
1. Stop the server with Ctrl+C.
2. Run:
   node server.js
3. Open:
   http://localhost:3000
4. Go to Accounts.
5. Edit each old account and add its Client ID / Client Secret.
