KICK COMMENT MANAGER - MULTI-ACCOUNT COMMENTING
================================================

The Commenting page can now use multiple connected, enabled Kick accounts.

HOW TO USE
----------
1. Add and connect each account on the Accounts page.
2. Open Commenting.
3. Select one or more Kick accounts. Hold Ctrl (Windows/Linux) or Command
   (macOS) while clicking to change individual selections, or click Select all.
4. Choose a streamer, add comments, and set the delay range.
5. Click START.

STREAMER ACTIVE SENDERS
-----------------------
On the Streamers page, open View accounts for a streamer. Associate the
accounts you want, check every account that should be an active sender, and
click Save accounts. Auto-detect automation rotates through all of those
active senders. Newly added streamers show this account manager even before
any account is assigned. Use Select all to associate and activate every
connected, enabled account for that streamer.

MULTI-STREAMER AUTO-DETECT
--------------------------
Auto-detect can be enabled for multiple saved streamers at the same time.
Each streamer has an independent live monitor, delay timer, account rotation,
and comment preset. Disable auto-detect on one streamer to stop only that job,
or use Emergency stop to disarm every streamer job at once.

When a monitored streamer becomes live, the first comment is queued promptly.
The streamer button then shows the next-send countdown. If a live check or send
fails, the button shows an error state and its tooltip contains the reason.

PER-STREAMER HISTORY
--------------------
Every streamer auto-detect job creates its own persistent run. Successful and
failed comment attempts record the exact sender account and message. Use the
streamer filter on the History tab to inspect one streamer's runs, or choose
All streamers to see both automatic and manual commenter history.

COMMENT DISTRIBUTION MODES
--------------------------
The Commenting tab is now the preset configuration workspace; its manual
START/STOP controls remain removed from the interface.

- Rotate accounts: one shared comment list, rotating sender accounts.
- Split comments: assigns stable per-account subsets and previews each queue.
- Controlled burst: sends 1-10 comments per cycle, rotating senders, with a
  configurable 3-30 second gap inside the burst. The normal delay range still
  applies between burst cycles.

OAUTH ACCOUNT RELINKING
-----------------------
If a Kick user is already connected to an older account slot, connecting that
same Kick user from a new slot now moves the connection instead of failing.
Streamer associations, active-sender settings, and distributed comment queues
move to the new slot. The old slot remains available but becomes disconnected.

SENDING MODEL
-------------
Selected accounts are used in round-robin order. One comment is sent after
each delay interval, then the next account is selected. The global minimum
delay remains 30 seconds; the app does not blast all accounts simultaneously.

Only connected and enabled accounts can start a run. Duplicate account IDs
are removed and the server validates every selected account.
