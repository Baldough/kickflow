# Deploy KickFlow on Render

This app needs a paid Render Web Service because it must stay online to run
scheduled automation and it stores its SQLite databases on a persistent disk.
The included `render.yaml` creates a Starter service and a 1 GB disk mounted at
the app's existing `data/` directory.

## Before deploying

1. Commit and push this project to a private GitHub repository. Do not commit
   `.env` or `data/`; they contain secrets, account tokens, and customer data.
2. Make a secure backup of the current `.env` and complete `data/` directory.
3. Stop the current production server before enabling the Render service. Two
   copies running at once can send duplicate automated comments.

## Create the service

1. In Render, choose **New +** > **Blueprint** and connect the GitHub repo.
2. Render reads `render.yaml`; leave the service on the Starter plan and keep
   the persistent disk enabled.
3. In the environment-variable screen, add the values from your existing
   `.env` file:
   - `SESSION_SECRET`
   - `WEBSITE_PASSWORD_SALT`
   - `WEBSITE_PASSWORD_HASH`
   - `KICK_REDIRECT_URI`
4. Deploy. The health check should become healthy at `/healthz`.

## Move the existing data safely

The new disk starts empty. Using Render's Shell or SFTP/SSH access, copy the
contents of your backed-up `data/` directory into:

`/opt/render/project/src/data/`

Include both SQLite databases and, if present, their `-wal` and `-shm` files.
Restart the service after the copy. Do not upload the databases to GitHub.

## Cut over the domain

1. Add `kickflow.lenaide.com` under the service's Custom Domains page and make
   the DNS change Render shows.
2. Set `KICK_REDIRECT_URI` to
   `https://kickflow.lenaide.com/auth/kick/callback`.
3. Update the matching redirect URL in every Kick application configuration.
4. After DNS and TLS are active, verify `/healthz`, the admin login, a customer
   login, saved accounts, and one non-production automation check.

Keep the former host turned off after cutover; never operate both hosts at the
same time.
