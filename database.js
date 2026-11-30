const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

const dataDirectory = path.join(__dirname, "data");

if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(
        dataDirectory,
        {
            recursive: true
        }
    );
}

const databasePath =
    path.join(
        dataDirectory,
        "accounts.db"
    );

const db =
    new Database(
        databasePath
    );

db.pragma(
    "journal_mode = WAL"
);

db.pragma(
    "foreign_keys = ON"
);

db.exec(`
    CREATE TABLE IF NOT EXISTS accounts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kick_user_id INTEGER NOT NULL UNIQUE,
        name TEXT NOT NULL,
        profile_picture TEXT,
        access_token TEXT NOT NULL,
        refresh_token TEXT,
        token_type TEXT,
        scope TEXT,
        expires_at INTEGER,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS app_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL COLLATE NOCASE UNIQUE,
        password_hash TEXT NOT NULL,
        password_salt TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        last_login_at INTEGER
    );

    CREATE TABLE IF NOT EXISTS customer_subscriptions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL UNIQUE,
        plan_id TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        crypto_currency TEXT NOT NULL,
        amount_usd REAL NOT NULL,
        transaction_hash TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES app_users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS customer_channels (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        channel_name TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        UNIQUE(user_id, channel_name),
        FOREIGN KEY (user_id) REFERENCES app_users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS customer_comment_options (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        comments_json TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES app_users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS customer_channel_setups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        channel_id INTEGER NOT NULL,
        comment_option_id INTEGER NOT NULL,
        setup_name TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        UNIQUE(user_id, channel_id, comment_option_id),
        FOREIGN KEY (user_id) REFERENCES app_users(id) ON DELETE CASCADE,
        FOREIGN KEY (channel_id) REFERENCES customer_channels(id) ON DELETE CASCADE,
        FOREIGN KEY (comment_option_id) REFERENCES customer_comment_options(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS web_sessions (
        sid TEXT PRIMARY KEY,
        session_json TEXT NOT NULL,
        expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS customer_preferences (
        user_id INTEGER PRIMARY KEY,
        display_name TEXT NOT NULL DEFAULT '',
        accent TEXT NOT NULL DEFAULT 'green',
        density TEXT NOT NULL DEFAULT 'comfortable',
        default_tab TEXT NOT NULL DEFAULT 'channelsPanel',
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES app_users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS presets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        preset_type TEXT NOT NULL DEFAULT 'regular',
        channel TEXT NOT NULL DEFAULT '',
        category_match TEXT NOT NULL DEFAULT '',
        comments_json TEXT NOT NULL,
        mode TEXT NOT NULL DEFAULT 'random',
        distribution_mode TEXT NOT NULL DEFAULT 'rotate',
        burst_size INTEGER NOT NULL DEFAULT 3,
        burst_gap_seconds INTEGER NOT NULL DEFAULT 3,
        avoid_repeats INTEGER NOT NULL DEFAULT 1,
        min_delay INTEGER NOT NULL DEFAULT 5,
        max_delay INTEGER NOT NULL DEFAULT 5,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS comment_runs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        streamer_id INTEGER,
        account_id INTEGER,
        account_name TEXT NOT NULL,
        account_label TEXT,
        channel TEXT NOT NULL,
        mode TEXT NOT NULL,
        min_delay INTEGER NOT NULL,
        max_delay INTEGER NOT NULL,
        comment_count INTEGER NOT NULL DEFAULT 0,
        sent_count INTEGER NOT NULL DEFAULT 0,
        error_count INTEGER NOT NULL DEFAULT 0,
        started_at INTEGER NOT NULL,
        ended_at INTEGER,
        stop_reason TEXT
    );

    CREATE TABLE IF NOT EXISTS comment_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        run_id INTEGER NOT NULL,
        account_id INTEGER,
        account_name TEXT NOT NULL,
        channel TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL,
        error_text TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (run_id)
            REFERENCES comment_runs(id)
            ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS monitored_streamers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT NOT NULL UNIQUE,
        account_id INTEGER NOT NULL UNIQUE,
        enabled INTEGER NOT NULL DEFAULT 1,
        last_status TEXT NOT NULL DEFAULT 'unknown',
        last_title TEXT,
        last_viewer_count INTEGER,
        last_category_id INTEGER,
        last_category_name TEXT,
        last_tags_json TEXT,
        last_checked_at INTEGER,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS account_slots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        label TEXT NOT NULL UNIQUE,
        account_id INTEGER UNIQUE,
        enabled INTEGER NOT NULL DEFAULT 1,
        callback_name TEXT NOT NULL DEFAULT 'Default',
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS streamers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT NOT NULL UNIQUE,
        enabled INTEGER NOT NULL DEFAULT 1,
        last_status TEXT NOT NULL DEFAULT 'unknown',
        last_title TEXT,
        last_viewer_count INTEGER,
        last_checked_at INTEGER,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS streamer_accounts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        streamer_id INTEGER NOT NULL,
        slot_id INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        UNIQUE(streamer_id, slot_id),
        FOREIGN KEY (streamer_id)
            REFERENCES streamers(id)
            ON DELETE CASCADE,
        FOREIGN KEY (slot_id)
            REFERENCES account_slots(id)
            ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS streamer_comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        streamer_id INTEGER NOT NULL,
        content TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (streamer_id)
            REFERENCES streamers(id)
            ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS streamer_comment_assignments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        streamer_id INTEGER NOT NULL,
        slot_id INTEGER NOT NULL,
        comment_id INTEGER NOT NULL UNIQUE,
        position INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (streamer_id)
            REFERENCES streamers(id)
            ON DELETE CASCADE,
        FOREIGN KEY (slot_id)
            REFERENCES account_slots(id)
            ON DELETE CASCADE,
        FOREIGN KEY (comment_id)
            REFERENCES streamer_comments(id)
            ON DELETE CASCADE
    );
`);

function hasColumn(
    tableName,
    columnName
) {
    const rows =
        db.prepare(
            `PRAGMA table_info(${tableName})`
        ).all();

    return rows.some(
        row =>
            row.name ===
            columnName
    );
}

if (
    !hasColumn(
        "accounts",
        "custom_label"
    )
) {
    db.exec(`
        ALTER TABLE accounts
        ADD COLUMN custom_label TEXT
    `);
}

/*
Older databases made slot_id globally unique, which limited an account
to one streamer. Rebuild the junction table so only each streamer/account
pair is unique and the same account can be assigned to many streamers.
*/
const streamerAccountsSchema =
    db.prepare(`
        SELECT sql
        FROM sqlite_master
        WHERE type = 'table' AND name = 'streamer_accounts'
    `).get();

if (
    streamerAccountsSchema &&
    /slot_id\s+INTEGER\s+NOT\s+NULL\s+UNIQUE/i.test(
        streamerAccountsSchema.sql || ""
    )
) {
    db.pragma("foreign_keys = OFF");

    const migrateStreamerAccounts = db.transaction(() => {
        db.exec(`
            ALTER TABLE streamer_accounts
            RENAME TO streamer_accounts_legacy;

            CREATE TABLE streamer_accounts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                streamer_id INTEGER NOT NULL,
                slot_id INTEGER NOT NULL,
                created_at INTEGER NOT NULL,
                UNIQUE(streamer_id, slot_id),
                FOREIGN KEY (streamer_id)
                    REFERENCES streamers(id)
                    ON DELETE CASCADE,
                FOREIGN KEY (slot_id)
                    REFERENCES account_slots(id)
                    ON DELETE CASCADE
            );

            INSERT OR IGNORE INTO streamer_accounts (
                id,
                streamer_id,
                slot_id,
                created_at
            )
            SELECT
                id,
                streamer_id,
                slot_id,
                created_at
            FROM streamer_accounts_legacy;

            DROP TABLE streamer_accounts_legacy;
        `);
    });

    migrateStreamerAccounts();
    db.pragma("foreign_keys = ON");
}

if (
    !hasColumn(
        "presets",
        "account_id"
    )
) {
    db.exec(`
        ALTER TABLE presets
        ADD COLUMN account_id INTEGER
    `);
}

if (!hasColumn("presets", "category_match")) {
    db.exec(`ALTER TABLE presets ADD COLUMN category_match TEXT NOT NULL DEFAULT ''`);
}

if (!hasColumn("presets", "preset_type")) {
    db.exec(`ALTER TABLE presets ADD COLUMN preset_type TEXT NOT NULL DEFAULT 'regular'`);
    db.exec(`UPDATE presets SET preset_type = 'burst' WHERE distribution_mode = 'burst'`);
}

if (!hasColumn("customer_comment_options", "comment_mode")) {
    db.exec(`ALTER TABLE customer_comment_options ADD COLUMN comment_mode TEXT NOT NULL DEFAULT 'random'`);
}
if (!hasColumn("customer_comment_options", "avoid_repeats")) {
    db.exec(`ALTER TABLE customer_comment_options ADD COLUMN avoid_repeats INTEGER NOT NULL DEFAULT 1`);
}

if (!hasColumn("streamers", "account_slot_id")) {
    db.exec(`ALTER TABLE streamers ADD COLUMN account_slot_id INTEGER`);
}

if (!hasColumn("streamer_accounts", "is_active_sender")) {
    db.exec(`ALTER TABLE streamer_accounts ADD COLUMN is_active_sender INTEGER NOT NULL DEFAULT 0`);
    db.exec(`
        UPDATE streamer_accounts
        SET is_active_sender = 1
        WHERE slot_id = (
            SELECT account_slot_id
            FROM streamers
            WHERE streamers.id = streamer_accounts.streamer_id
        )
    `);
}

if (!hasColumn("comment_runs", "streamer_id")) {
    db.exec(`ALTER TABLE comment_runs ADD COLUMN streamer_id INTEGER`);
    db.exec(`
        UPDATE comment_runs
        SET streamer_id = (
            SELECT id FROM streamers
            WHERE streamers.slug = comment_runs.channel
            LIMIT 1
        )
        WHERE streamer_id IS NULL
    `);
}

if (!hasColumn("presets", "distribution_mode")) {
    db.exec(`ALTER TABLE presets ADD COLUMN distribution_mode TEXT NOT NULL DEFAULT 'rotate'`);
}
if (!hasColumn("presets", "burst_size")) {
    db.exec(`ALTER TABLE presets ADD COLUMN burst_size INTEGER NOT NULL DEFAULT 3`);
}
if (!hasColumn("presets", "burst_gap_seconds")) {
    db.exec(`ALTER TABLE presets ADD COLUMN burst_gap_seconds INTEGER NOT NULL DEFAULT 3`);
}

if (!hasColumn("streamers", "preset_id")) {
    db.exec(`ALTER TABLE streamers ADD COLUMN preset_id INTEGER`);
}

if (!hasColumn("streamers", "auto_comment_enabled")) {
    db.exec(`ALTER TABLE streamers ADD COLUMN auto_comment_enabled INTEGER NOT NULL DEFAULT 1`);
}

if (!hasColumn("streamers", "offline_buffer_seconds")) {
    db.exec(`ALTER TABLE streamers ADD COLUMN offline_buffer_seconds INTEGER NOT NULL DEFAULT 180`);
}

if (!hasColumn("streamers", "last_category_id")) {
    db.exec(`ALTER TABLE streamers ADD COLUMN last_category_id INTEGER`);
}

if (!hasColumn("streamers", "last_category_name")) {
    db.exec(`ALTER TABLE streamers ADD COLUMN last_category_name TEXT`);
}

if (!hasColumn("streamers", "last_tags_json")) {
    db.exec(`ALTER TABLE streamers ADD COLUMN last_tags_json TEXT`);
}


if (
    !hasColumn(
        "account_slots",
        "client_id_encrypted"
    )
) {
    db.exec(`
        ALTER TABLE account_slots
        ADD COLUMN client_id_encrypted TEXT
    `);
}

if (
    !hasColumn(
        "account_slots",
        "client_secret_encrypted"
    )
) {
    db.exec(`
        ALTER TABLE account_slots
        ADD COLUMN client_secret_encrypted TEXT
    `);
}

if (
    !hasColumn(
        "account_slots",
        "redirect_uri"
    )
) {
    db.exec(`
        ALTER TABLE account_slots
        ADD COLUMN redirect_uri TEXT
    `);
}

if (
    !hasColumn(
        "account_slots",
        "credential_updated_at"
    )
) {
    db.exec(`
        ALTER TABLE account_slots
        ADD COLUMN credential_updated_at INTEGER
    `);
}

if (
    !hasColumn(
        "account_slots",
        "connection_status"
    )
) {
    db.exec(`
        ALTER TABLE account_slots
        ADD COLUMN connection_status TEXT NOT NULL DEFAULT 'connected'
    `);
}

if (
    !hasColumn(
        "account_slots",
        "connection_status_updated_at"
    )
) {
    db.exec(`
        ALTER TABLE account_slots
        ADD COLUMN connection_status_updated_at INTEGER
    `);
}

db.exec(`
    CREATE INDEX IF NOT EXISTS idx_comment_runs_started
    ON comment_runs(started_at DESC);

    CREATE INDEX IF NOT EXISTS idx_comment_messages_run
    ON comment_messages(run_id, created_at ASC);
`);


db.exec(`
    CREATE INDEX IF NOT EXISTS idx_account_slots_account
    ON account_slots(account_id);

    CREATE INDEX IF NOT EXISTS idx_streamer_accounts_streamer
    ON streamer_accounts(streamer_id);

    CREATE INDEX IF NOT EXISTS idx_streamer_comments_streamer
    ON streamer_comments(streamer_id);

    CREATE INDEX IF NOT EXISTS idx_streamer_assignments_streamer
    ON streamer_comment_assignments(streamer_id);
`);

/*
Backfill old Step 8 monitors into the new Streamers model.
*/
const oldMonitors =
    db.prepare(`
        SELECT *
        FROM monitored_streamers
        ORDER BY id ASC
    `).all();

for (
    const monitor
    of oldMonitors
) {
    const now =
        Date.now();

    db.prepare(`
        INSERT OR IGNORE INTO streamers (
            slug,
            enabled,
            last_status,
            last_title,
            last_viewer_count,
            last_checked_at,
            created_at,
            updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
        monitor.slug,
        monitor.enabled,
        monitor.last_status,
        monitor.last_title,
        monitor.last_viewer_count,
        monitor.last_checked_at,
        monitor.created_at ||
            now,
        now
    );

    const streamer =
        db.prepare(`
            SELECT id
            FROM streamers
            WHERE slug = ?
        `).get(
            monitor.slug
        );

    const slot =
        db.prepare(`
            SELECT id
            FROM account_slots
            WHERE account_id = ?
        `).get(
            monitor.account_id
        );

    if (
        streamer &&
        slot
    ) {
        db.prepare(`
            INSERT OR IGNORE INTO streamer_accounts (
                streamer_id,
                slot_id,
                created_at
            )
            VALUES (?, ?, ?)
        `).run(
            streamer.id,
            slot.id,
            now
        );
    }
}



/*
=====================================
ACCOUNTS
=====================================
*/

function saveAccount(
    account
) {
    const now =
        Date.now();

    db.prepare(`
        INSERT INTO accounts (
            kick_user_id,
            name,
            profile_picture,
            access_token,
            refresh_token,
            token_type,
            scope,
            expires_at,
            created_at,
            updated_at
        )
        VALUES (
            @kick_user_id,
            @name,
            @profile_picture,
            @access_token,
            @refresh_token,
            @token_type,
            @scope,
            @expires_at,
            @created_at,
            @updated_at
        )
        ON CONFLICT(kick_user_id)
        DO UPDATE SET
            name = excluded.name,
            profile_picture = excluded.profile_picture,
            access_token = excluded.access_token,
            refresh_token = excluded.refresh_token,
            token_type = excluded.token_type,
            scope = excluded.scope,
            expires_at = excluded.expires_at,
            updated_at = excluded.updated_at
    `).run({
        kick_user_id:
            account.kick_user_id,

        name:
            account.name,

        profile_picture:
            account.profile_picture ||
            null,

        access_token:
            account.access_token,

        refresh_token:
            account.refresh_token ||
            null,

        token_type:
            account.token_type ||
            "Bearer",

        scope:
            account.scope ||
            "",

        expires_at:
            account.expires_at ||
            null,

        created_at:
            now,

        updated_at:
            now
    });
}

function getAccounts() {
    return db.prepare(`
        SELECT
            id,
            kick_user_id,
            name,
            custom_label,
            profile_picture,
            scope,
            expires_at,
            created_at,
            updated_at
        FROM accounts
        ORDER BY id ASC
    `).all();
}

function createAppUser(username, passwordHash, passwordSalt) {
    const result = db.prepare(`
        INSERT INTO app_users (
            username,
            password_hash,
            password_salt,
            created_at
        ) VALUES (?, ?, ?, ?)
    `).run(username, passwordHash, passwordSalt, Date.now());

    return getAppUserById(result.lastInsertRowid);
}

function getAppUserById(id) {
    return db.prepare(`
        SELECT id, username, password_hash, password_salt, created_at, last_login_at
        FROM app_users
        WHERE id = ?
    `).get(id);
}

function getAppUserByUsername(username) {
    return db.prepare(`
        SELECT id, username, password_hash, password_salt, created_at, last_login_at
        FROM app_users
        WHERE username = ? COLLATE NOCASE
    `).get(username);
}

function updateAppUserLogin(id) {
    return db.prepare(`
        UPDATE app_users
        SET last_login_at = ?
        WHERE id = ?
    `).run(Date.now(), id);
}

function getCustomerSubscription(userId) {
    return db.prepare(`
        SELECT id, user_id, plan_id, status, crypto_currency, amount_usd,
               transaction_hash, created_at, updated_at
        FROM customer_subscriptions WHERE user_id = ?
    `).get(userId);
}

function saveCustomerSubscription(userId, planId, currency, amountUsd, transactionHash) {
    const now = Date.now();
    db.prepare(`
        INSERT INTO customer_subscriptions (
            user_id, plan_id, status, crypto_currency, amount_usd,
            transaction_hash, created_at, updated_at
        ) VALUES (?, ?, 'pending', ?, ?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET
            plan_id = excluded.plan_id,
            status = 'pending',
            crypto_currency = excluded.crypto_currency,
            amount_usd = excluded.amount_usd,
            transaction_hash = excluded.transaction_hash,
            updated_at = excluded.updated_at
    `).run(userId, planId, currency, amountUsd, transactionHash || null, now, now);
    return getCustomerSubscription(userId);
}

function getCustomerChannels(userId) {
    return db.prepare("SELECT id, channel_name, created_at FROM customer_channels WHERE user_id = ? ORDER BY id DESC").all(userId);
}

function createCustomerChannel(userId, channelName) {
    const result = db.prepare("INSERT INTO customer_channels (user_id, channel_name, created_at) VALUES (?, ?, ?)").run(userId, channelName, Date.now());
    return db.prepare("SELECT id, channel_name, created_at FROM customer_channels WHERE id = ?").get(result.lastInsertRowid);
}

function deleteCustomerChannel(userId, id) {
    return db.prepare("DELETE FROM customer_channels WHERE id = ? AND user_id = ?").run(id, userId);
}

function getCustomerCommentOptions(userId) {
    return db.prepare("SELECT id, title, comments_json, comment_mode, avoid_repeats, created_at, updated_at FROM customer_comment_options WHERE user_id = ? ORDER BY updated_at DESC").all(userId).map(row => ({ ...row, avoid_repeats: Boolean(row.avoid_repeats), comments: JSON.parse(row.comments_json) }));
}

function createCustomerCommentOption(userId, title, comments, commentMode = "random", avoidRepeats = true) {
    const now = Date.now();
    const result = db.prepare("INSERT INTO customer_comment_options (user_id, title, comments_json, comment_mode, avoid_repeats, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)").run(userId, title, JSON.stringify(comments), commentMode, avoidRepeats ? 1 : 0, now, now);
    return getCustomerCommentOptions(userId).find(item => item.id === Number(result.lastInsertRowid));
}

function deleteCustomerCommentOption(userId, id) {
    return db.prepare("DELETE FROM customer_comment_options WHERE id = ? AND user_id = ?").run(id, userId);
}

function getCustomerChannelSetups(userId) {
    return db.prepare(`
        SELECT s.id, s.setup_name, s.created_at, c.channel_name,
               o.title AS comment_option_title, o.comment_mode, o.avoid_repeats,
               json_array_length(o.comments_json) AS comment_count
        FROM customer_channel_setups s
        JOIN customer_channels c ON c.id = s.channel_id AND c.user_id = s.user_id
        JOIN customer_comment_options o ON o.id = s.comment_option_id AND o.user_id = s.user_id
        WHERE s.user_id = ? ORDER BY s.id DESC
    `).all(userId).map(row => ({ ...row, avoid_repeats: Boolean(row.avoid_repeats) }));
}

function createCustomerChannelSetup(userId, setupName, channelId, commentOptionId) {
    const channel = db.prepare("SELECT id FROM customer_channels WHERE id = ? AND user_id = ?").get(channelId, userId);
    const option = db.prepare("SELECT id FROM customer_comment_options WHERE id = ? AND user_id = ?").get(commentOptionId, userId);
    if (!channel || !option) return null;
    const result = db.prepare("INSERT INTO customer_channel_setups (user_id, channel_id, comment_option_id, setup_name, created_at) VALUES (?, ?, ?, ?, ?)").run(userId, channelId, commentOptionId, setupName, Date.now());
    return getCustomerChannelSetups(userId).find(item => item.id === Number(result.lastInsertRowid));
}

function deleteCustomerChannelSetup(userId, id) {
    return db.prepare("DELETE FROM customer_channel_setups WHERE id = ? AND user_id = ?").run(id, userId);
}

function getAdminCustomerInputs() {
    const users = db.prepare(`SELECT u.id, u.username, u.created_at, p.display_name
        FROM app_users u LEFT JOIN customer_preferences p ON p.user_id = u.id ORDER BY u.created_at DESC`).all();
    const channels = db.prepare("SELECT user_id, id, channel_name, created_at FROM customer_channels ORDER BY id DESC").all();
    const options = db.prepare("SELECT user_id, id, title, comments_json, comment_mode, avoid_repeats, updated_at FROM customer_comment_options ORDER BY updated_at DESC").all().map(row => ({ ...row, avoid_repeats: Boolean(row.avoid_repeats), comments: JSON.parse(row.comments_json) }));
    const setups = db.prepare(`SELECT s.user_id, s.id, s.setup_name, c.channel_name, o.title AS comment_option_title, o.comment_mode, o.avoid_repeats, json_array_length(o.comments_json) AS comment_count, s.created_at
        FROM customer_channel_setups s JOIN customer_channels c ON c.id=s.channel_id JOIN customer_comment_options o ON o.id=s.comment_option_id ORDER BY s.id DESC`).all().map(row => ({ ...row, avoid_repeats: Boolean(row.avoid_repeats) }));
    return users.map(user => ({ ...user, channels: channels.filter(item => item.user_id === user.id), commentOptions: options.filter(item => item.user_id === user.id), setups: setups.filter(item => item.user_id === user.id) }));
}

function getWebSession(sid) { return db.prepare("SELECT session_json, expires_at FROM web_sessions WHERE sid = ? AND expires_at > ?").get(sid, Date.now()); }
function saveWebSession(sid, sessionJson, expiresAt) { return db.prepare("INSERT INTO web_sessions (sid, session_json, expires_at) VALUES (?, ?, ?) ON CONFLICT(sid) DO UPDATE SET session_json = excluded.session_json, expires_at = excluded.expires_at").run(sid, sessionJson, expiresAt); }
function deleteWebSession(sid) { return db.prepare("DELETE FROM web_sessions WHERE sid = ?").run(sid); }
function clearExpiredWebSessions() { return db.prepare("DELETE FROM web_sessions WHERE expires_at <= ?").run(Date.now()); }

function getCustomerPreferences(userId) {
    return db.prepare("SELECT display_name, accent, density, default_tab, updated_at FROM customer_preferences WHERE user_id = ?").get(userId) || { display_name: "", accent: "green", density: "comfortable", default_tab: "channelsPanel", updated_at: null };
}
function saveCustomerPreferences(userId, preferences) {
    const now = Date.now();
    db.prepare(`INSERT INTO customer_preferences (user_id, display_name, accent, density, default_tab, updated_at) VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT(user_id) DO UPDATE SET display_name=excluded.display_name, accent=excluded.accent, density=excluded.density, default_tab=excluded.default_tab, updated_at=excluded.updated_at`).run(userId, preferences.displayName, preferences.accent, preferences.density, preferences.defaultTab, now);
    return getCustomerPreferences(userId);
}

function getAccountById(
    id
) {
    return db.prepare(`
        SELECT *
        FROM accounts
        WHERE id = ?
    `).get(id);
}

function updateAccountLabel(
    id,
    customLabel
) {
    return db.prepare(`
        UPDATE accounts
        SET
            custom_label = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        customLabel || null,
        Date.now(),
        id
    );
}

function deleteAccount(
    id
) {
    return db.prepare(`
        DELETE FROM accounts
        WHERE id = ?
    `).run(id);
}

function updateAccountTokens(
    id,
    token
) {
    const current =
        getAccountById(id);

    if (!current) {
        return false;
    }

    const expiresIn =
        Number(
            token.expires_in ||
            0
        );

    const expiresAt =
        expiresIn > 0
            ? Date.now() +
              expiresIn * 1000
            : current.expires_at;

    db.prepare(`
        UPDATE accounts
        SET
            access_token = ?,
            refresh_token = ?,
            token_type = ?,
            scope = ?,
            expires_at = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        token.access_token,

        token.refresh_token ||
            current.refresh_token,

        token.token_type ||
            current.token_type ||
            "Bearer",

        token.scope ||
            current.scope ||
            "",

        expiresAt ||
            null,

        Date.now(),

        id
    );

    return true;
}


/*
=====================================
PRESETS
=====================================
*/

function mapPreset(
    row
) {
    if (!row) {
        return null;
    }

    let comments = [];

    try {
        comments =
            JSON.parse(
                row.comments_json ||
                "[]"
            );
    }
    catch {
        comments = [];
    }

    return {
        ...row,

        preset_type:
            row.preset_type === "burst"
                ? "burst"
                : "regular",

        comments,

        avoid_repeats:
            Boolean(
                row.avoid_repeats
            )
    };
}

function getPresets() {
    return db.prepare(`
        SELECT
            p.id,
            p.name,
            p.preset_type,
            p.account_id,
            p.channel,
            p.comments_json,
            p.mode,
            p.distribution_mode,
            p.burst_size,
            p.burst_gap_seconds,
            p.avoid_repeats,
            p.min_delay,
            p.max_delay,
            p.created_at,
            p.updated_at,
            a.name AS account_name,
            a.custom_label AS account_label
        FROM presets p
        LEFT JOIN accounts a
            ON a.id = p.account_id
        ORDER BY
            p.updated_at DESC,
            p.id DESC
    `)
    .all()
    .map(
        mapPreset
    );
}

function getPresetById(
    id
) {
    return mapPreset(
        db.prepare(`
            SELECT
                p.*,
                a.name AS account_name,
                a.custom_label AS account_label
            FROM presets p
            LEFT JOIN accounts a
                ON a.id = p.account_id
            WHERE p.id = ?
        `).get(id)
    );
}

function savePreset(
    preset
) {
    const now =
        Date.now();

    const presetId = Number(preset.id);

    if (Number.isInteger(presetId) && presetId > 0) {
        const result = db.prepare(`
            UPDATE presets
            SET
                name = ?,
                preset_type = ?,
                account_id = ?,
                channel = ?,
                category_match = ?,
                comments_json = ?,
                mode = ?,
                distribution_mode = ?,
                burst_size = ?,
                burst_gap_seconds = ?,
                avoid_repeats = ?,
                min_delay = ?,
                max_delay = ?,
                updated_at = ?
            WHERE id = ?
        `).run(
            preset.name,
            preset.preset_type === "burst" ? "burst" : "regular",
            preset.account_id || null,
            preset.channel || "",
            String(preset.category_match || "").trim().slice(0, 300),
            JSON.stringify(preset.comments || []),
            preset.mode || "random",
            preset.distribution_mode || "rotate",
            Math.max(1, Math.min(10, Number(preset.burst_size) || 3)),
            Math.max(3, Math.min(30, Number(preset.burst_gap_seconds) || 3)),
            preset.avoid_repeats ? 1 : 0,
            preset.min_delay,
            preset.max_delay,
            now,
            presetId
        );

        return result.changes > 0 ? { id: presetId } : null;
    }

    db.prepare(`
        INSERT INTO presets (
            name,
            preset_type,
            account_id,
            channel,
            category_match,
            comments_json,
            mode,
            distribution_mode,
            burst_size,
            burst_gap_seconds,
            avoid_repeats,
            min_delay,
            max_delay,
            created_at,
            updated_at
        )
        VALUES (
            ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
        )
        ON CONFLICT(name)
        DO UPDATE SET
            account_id = excluded.account_id,
            preset_type = excluded.preset_type,
            channel = excluded.channel,
            category_match = excluded.category_match,
            comments_json = excluded.comments_json,
            mode = excluded.mode,
            distribution_mode = excluded.distribution_mode,
            burst_size = excluded.burst_size,
            burst_gap_seconds = excluded.burst_gap_seconds,
            avoid_repeats = excluded.avoid_repeats,
            min_delay = excluded.min_delay,
            max_delay = excluded.max_delay,
            updated_at = excluded.updated_at
    `).run(
        preset.name,

        preset.preset_type === "burst" ? "burst" : "regular",

        preset.account_id ||
            null,

        preset.channel ||
            "",

        String(preset.category_match || "").trim().slice(0, 300),

        JSON.stringify(
            preset.comments ||
            []
        ),

        preset.mode ||
            "random",

        preset.distribution_mode || "rotate",

        Math.max(1, Math.min(10, Number(preset.burst_size) || 3)),

        Math.max(3, Math.min(30, Number(preset.burst_gap_seconds) || 3)),

        preset.avoid_repeats
            ? 1
            : 0,

        preset.min_delay,

        preset.max_delay,

        now,

        now
    );

    return db.prepare(`
        SELECT id
        FROM presets
        WHERE name = ?
    `).get(
        preset.name
    );
}

function deletePreset(
    id
) {
    return db.prepare(`
        DELETE FROM presets
        WHERE id = ?
    `).run(id);
}


/*
=====================================
RUN HISTORY
=====================================
*/

function createRun({
    streamerId,
    accountId,
    accountName,
    accountLabel,
    channel,
    mode,
    minDelay,
    maxDelay,
    commentCount
}) {
    const result =
        db.prepare(`
            INSERT INTO comment_runs (
                streamer_id,
                account_id,
                account_name,
                account_label,
                channel,
                mode,
                min_delay,
                max_delay,
                comment_count,
                sent_count,
                error_count,
                started_at
            )
            VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?
            )
        `).run(
            streamerId || null,

            accountId ||
                null,

            accountName,

            accountLabel ||
                null,

            channel,

            mode,

            minDelay,

            maxDelay,

            commentCount,

            Date.now()
        );

    return Number(
        result.lastInsertRowid
    );
}

function updateRunCounts(
    runId,
    sentCount,
    errorCount
) {
    return db.prepare(`
        UPDATE comment_runs
        SET
            sent_count = ?,
            error_count = ?
        WHERE id = ?
    `).run(
        sentCount,
        errorCount,
        runId
    );
}

function finishRun(
    runId,
    sentCount,
    errorCount,
    stopReason
) {
    if (!runId) {
        return;
    }

    return db.prepare(`
        UPDATE comment_runs
        SET
            sent_count = ?,
            error_count = ?,
            ended_at = ?,
            stop_reason = ?
        WHERE id = ?
    `).run(
        sentCount,
        errorCount,
        Date.now(),
        stopReason ||
            null,
        runId
    );
}

function addRunMessage({
    runId,
    accountId,
    accountName,
    channel,
    message,
    status,
    errorText
}) {
    return db.prepare(`
        INSERT INTO comment_messages (
            run_id,
            account_id,
            account_name,
            channel,
            message,
            status,
            error_text,
            created_at
        )
        VALUES (
            ?, ?, ?, ?, ?, ?, ?, ?
        )
    `).run(
        runId,
        accountId ||
            null,
        accountName,
        channel,
        message,
        status,
        errorText ||
            null,
        Date.now()
    );
}

function getRunHistory(
    limit = 50,
    streamerId = null
) {
    const safeLimit =
        Math.max(
            1,
            Math.min(
                200,
                Number(limit) ||
                50
            )
        );

    const selectedStreamerId = Number(streamerId);
    if (Number.isInteger(selectedStreamerId) && selectedStreamerId > 0) {
        return db.prepare(`
            SELECT cr.*, st.slug AS streamer_slug
            FROM comment_runs cr
            LEFT JOIN streamers st ON st.id = cr.streamer_id
            WHERE cr.streamer_id = ?
            ORDER BY cr.started_at DESC, cr.id DESC
            LIMIT ?
        `).all(selectedStreamerId, safeLimit);
    }

    return db.prepare(`
        SELECT cr.*, st.slug AS streamer_slug
        FROM comment_runs cr
        LEFT JOIN streamers st ON st.id = cr.streamer_id
        ORDER BY cr.started_at DESC, cr.id DESC
        LIMIT ?
    `).all(safeLimit);
}

function getRunMessages(
    runId
) {
    return db.prepare(`
        SELECT *
        FROM comment_messages
        WHERE run_id = ?
        ORDER BY
            created_at ASC,
            id ASC
    `).all(
        runId
    );
}

function getActivityLogs(limit = 500) {
    const safeLimit = Math.max(1, Math.min(2000, Number(limit) || 500));
    return db.prepare(`
        SELECT
            cm.*,
            cr.streamer_id,
            cr.id AS history_run_id,
            cr.account_name AS run_account_name,
            cr.account_label AS run_account_label,
            cr.mode AS run_mode,
            cr.min_delay AS run_min_delay,
            cr.max_delay AS run_max_delay,
            cr.comment_count AS run_comment_count,
            cr.sent_count AS run_sent_count,
            cr.error_count AS run_error_count,
            cr.started_at AS run_started_at,
            cr.ended_at AS run_ended_at,
            cr.stop_reason AS run_stop_reason,
            COALESCE(st.slug, cr.channel) AS streamer_slug,
            st.last_status AS streamer_status,
            st.last_title AS streamer_title,
            st.last_viewer_count AS streamer_viewer_count,
            a.kick_user_id AS account_kick_user_id,
            a.profile_picture AS account_profile_picture,
            slots.label AS account_slot_label
        FROM comment_messages cm
        INNER JOIN comment_runs cr ON cr.id = cm.run_id
        LEFT JOIN streamers st ON st.id = cr.streamer_id
        LEFT JOIN accounts a ON a.id = cm.account_id
        LEFT JOIN account_slots slots ON slots.account_id = cm.account_id
        ORDER BY cm.created_at DESC, cm.id DESC
        LIMIT ?
    `).all(safeLimit);
}

function clearRunHistory() {
    const transaction =
        db.transaction(
            () => {
                db.prepare(`
                    DELETE FROM comment_messages
                `).run();

                db.prepare(`
                    DELETE FROM comment_runs
                `).run();
            }
        );

    transaction();

    return true;
}



/*
=====================================
MONITORED STREAMERS
=====================================
*/

function getMonitors() {
    return db.prepare(`
        SELECT
            m.id,
            m.slug,
            m.account_id,
            m.enabled,
            m.last_status,
            m.last_title,
            m.last_viewer_count,
            m.last_checked_at,
            m.created_at,
            m.updated_at,
            a.name AS account_name,
            a.custom_label AS account_label,
            a.profile_picture AS account_profile_picture
        FROM monitored_streamers m
        INNER JOIN accounts a
            ON a.id = m.account_id
        ORDER BY
            m.id ASC
    `).all().map(
        row => ({
            ...row,
            enabled:
                Boolean(
                    row.enabled
                )
        })
    );
}

function getMonitorById(
    id
) {
    const row =
        db.prepare(`
            SELECT
                m.*,
                a.name AS account_name,
                a.custom_label AS account_label,
                a.profile_picture AS account_profile_picture
            FROM monitored_streamers m
            INNER JOIN accounts a
                ON a.id = m.account_id
            WHERE m.id = ?
        `).get(id);

    if (!row) {
        return null;
    }

    return {
        ...row,
        enabled:
            Boolean(
                row.enabled
            )
    };
}

function saveMonitor({
    slug,
    accountId
}) {
    const now =
        Date.now();

    const result =
        db.prepare(`
            INSERT INTO monitored_streamers (
                slug,
                account_id,
                enabled,
                last_status,
                created_at,
                updated_at
            )
            VALUES (
                ?, ?, 1, 'unknown', ?, ?
            )
        `).run(
            slug,
            accountId,
            now,
            now
        );

    return Number(
        result.lastInsertRowid
    );
}

function updateMonitor(
    id,
    {
        slug,
        accountId,
        enabled
    }
) {
    return db.prepare(`
        UPDATE monitored_streamers
        SET
            slug = ?,
            account_id = ?,
            enabled = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        slug,
        accountId,
        enabled
            ? 1
            : 0,
        Date.now(),
        id
    );
}

function updateMonitorStatus(
    id,
    {
        status,
        title,
        viewerCount
    }
) {
    return db.prepare(`
        UPDATE monitored_streamers
        SET
            last_status = ?,
            last_title = ?,
            last_viewer_count = ?,
            last_checked_at = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        status ||
            "unknown",

        title ||
            null,

        Number.isFinite(
            Number(
                viewerCount
            )
        )
            ? Number(
                viewerCount
            )
            : null,

        Date.now(),

        Date.now(),

        id
    );
}

function deleteMonitor(
    id
) {
    return db.prepare(`
        DELETE FROM monitored_streamers
        WHERE id = ?
    `).run(id);
}


/*
=====================================
ACCOUNT SLOTS / READINESS
=====================================
*/

function getAccountSlots() {
    return db.prepare(`
        SELECT
            s.id,
            s.label,
            s.account_id,
            s.enabled,
            s.callback_name,
            s.client_id_encrypted,
            s.client_secret_encrypted,
            s.redirect_uri,
            s.credential_updated_at,
            s.connection_status,
            s.connection_status_updated_at,
            s.created_at,
            s.updated_at,

            a.kick_user_id,
            a.name AS kick_name,
            a.custom_label AS legacy_label,
            a.profile_picture,
            a.scope,
            a.expires_at,

            COALESCE(
                (
                    SELECT COUNT(*)
                    FROM comment_messages cm
                    WHERE
                        cm.account_id = a.id
                        AND cm.status = 'sent'
                ),
                0
            ) AS sent_count

        FROM account_slots s

        LEFT JOIN accounts a
            ON a.id = s.account_id

        ORDER BY
            s.created_at DESC,
            s.id DESC
    `)
    .all()
    .map(
        row => ({
            ...row,

            enabled:
                Boolean(
                    row.enabled
                ),

            connected:
                Boolean(
                    row.account_id &&
                    row.kick_user_id
                ),

            connection_status:
                !row.account_id ||
                !row.kick_user_id
                    ? "not_connected"
                    : row.connection_status === "reconnect_required"
                        ? "reconnect_required"
                        : "connected"
        })
    );
}

function getAccountSlotById(
    id
) {
    const row =
        db.prepare(`
            SELECT
                s.*,
                a.kick_user_id,
                a.name AS kick_name,
                a.profile_picture,
                a.scope,
                a.expires_at
            FROM account_slots s
            LEFT JOIN accounts a
                ON a.id = s.account_id
            WHERE s.id = ?
        `).get(id);

    if (!row) {
        return null;
    }

    return {
        ...row,

        enabled:
            Boolean(
                row.enabled
            ),

        connected:
            Boolean(
                row.account_id &&
                row.kick_user_id
            ),

        connection_status:
            !row.account_id ||
            !row.kick_user_id
                ? "not_connected"
                : row.connection_status === "reconnect_required"
                    ? "reconnect_required"
                    : "connected"
    };
}

function getAccountSlotByAccountId(
    accountId
) {
    const row =
        db.prepare(`
            SELECT *
            FROM account_slots
            WHERE account_id = ?
        `).get(accountId);

    return row ||
        null;
}

function createAccountSlot({
    label,
    clientIdEncrypted,
    clientSecretEncrypted,
    redirectUri
}) {
    const now =
        Date.now();

    const result =
        db.prepare(`
            INSERT INTO account_slots (
                label,
                account_id,
                enabled,
                callback_name,
                client_id_encrypted,
                client_secret_encrypted,
                redirect_uri,
            credential_updated_at,
            connection_status,
            connection_status_updated_at,
            created_at,
            updated_at
            )
            VALUES (
                ?, NULL, 1, 'Default',
                ?, ?, ?, ?, 'not_connected', ?, ?, ?
            )
        `).run(
            label,
            clientIdEncrypted,
            clientSecretEncrypted,
            redirectUri,
            now,
            now,
            now
        );

    return Number(
        result.lastInsertRowid
    );
}

function connectAccountSlot(
    slotId,
    accountId
) {
    return db.prepare(`
        UPDATE account_slots
        SET
            account_id = ?,
            connection_status = 'connected',
            connection_status_updated_at = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        accountId,
        Date.now(),
        Date.now(),
        slotId
    );
}

function relinkAccountSlot(slotId, accountId) {
    const targetSlotId = Number(slotId);
    const targetAccountId = Number(accountId);

    return db.transaction(() => {
        const previousSlot = db.prepare(`
            SELECT id, label
            FROM account_slots
            WHERE account_id = ? AND id <> ?
        `).get(targetAccountId, targetSlotId);

        if (previousSlot) {
            const assignments = db.prepare(`
                SELECT streamer_id, is_active_sender
                FROM streamer_accounts
                WHERE slot_id = ?
            `).all(previousSlot.id);

            for (const assignment of assignments) {
                const targetAssignment = db.prepare(`
                    SELECT id, is_active_sender
                    FROM streamer_accounts
                    WHERE streamer_id = ? AND slot_id = ?
                `).get(assignment.streamer_id, targetSlotId);

                if (targetAssignment) {
                    db.prepare(`
                        UPDATE streamer_accounts
                        SET is_active_sender = ?
                        WHERE id = ?
                    `).run(
                        assignment.is_active_sender || targetAssignment.is_active_sender ? 1 : 0,
                        targetAssignment.id
                    );
                    db.prepare(`DELETE FROM streamer_accounts WHERE streamer_id = ? AND slot_id = ?`)
                        .run(assignment.streamer_id, previousSlot.id);
                }
                else {
                    db.prepare(`UPDATE streamer_accounts SET slot_id = ? WHERE streamer_id = ? AND slot_id = ?`)
                        .run(targetSlotId, assignment.streamer_id, previousSlot.id);
                }
            }

            db.prepare(`UPDATE streamer_comment_assignments SET slot_id = ? WHERE slot_id = ?`)
                .run(targetSlotId, previousSlot.id);
            db.prepare(`UPDATE streamers SET account_slot_id = ?, updated_at = ? WHERE account_slot_id = ?`)
                .run(targetSlotId, Date.now(), previousSlot.id);
            db.prepare(`
                UPDATE account_slots
                SET
                    account_id = NULL,
                    connection_status = 'not_connected',
                    connection_status_updated_at = ?,
                    updated_at = ?
                WHERE id = ?
            `).run(Date.now(), Date.now(), previousSlot.id);
        }

        db.prepare(`
            UPDATE account_slots
            SET
                account_id = ?,
                connection_status = 'connected',
                connection_status_updated_at = ?,
                updated_at = ?
            WHERE id = ?
        `).run(targetAccountId, Date.now(), Date.now(), targetSlotId);

        return previousSlot || null;
    })();
}

function updateAccountSlot(
    id,
    {
        label,
        enabled
    }
) {
    return db.prepare(`
        UPDATE account_slots
        SET
            label = ?,
            enabled = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        label,
        enabled
            ? 1
            : 0,
        Date.now(),
        id
    );
}

function updateAccountSlotCredentials(
    id,
    {
        clientIdEncrypted,
        clientSecretEncrypted,
        redirectUri
    }
) {
    const current =
        getAccountSlotById(
            id
        );

    if (!current) {
        return false;
    }

    return db.prepare(`
        UPDATE account_slots
        SET
            client_id_encrypted = ?,
            client_secret_encrypted = ?,
            redirect_uri = ?,
            credential_updated_at = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        clientIdEncrypted !== undefined
            ? clientIdEncrypted
            : current.client_id_encrypted,

        clientSecretEncrypted !== undefined
            ? clientSecretEncrypted
            : current.client_secret_encrypted,

        redirectUri !== undefined
            ? redirectUri
            : current.redirect_uri,

        Date.now(),
        Date.now(),
        id
    );
}

function deleteAccountSlot(
    id
) {
    return db.transaction(() => {
        const slot = db.prepare(`
            SELECT account_id
            FROM account_slots
            WHERE id = ?
        `).get(id);

        const result = db.prepare(`
            DELETE FROM account_slots
            WHERE id = ?
        `).run(id);

        if (slot?.account_id) {
            /* Keep comment_runs and comment_messages as historical audit data. */
            db.prepare(`
                UPDATE presets
                SET account_id = NULL
                WHERE account_id = ?
            `).run(slot.account_id);

            db.prepare(`
                DELETE FROM monitored_streamers
                WHERE account_id = ?
            `).run(slot.account_id);

            db.prepare(`
                DELETE FROM accounts
                WHERE id = ?
            `).run(slot.account_id);
        }

        return result;
    })();
}

function markAccountSlotReconnectRequired(
    accountId
) {
    return db.prepare(`
        UPDATE account_slots
        SET
            connection_status = 'reconnect_required',
            connection_status_updated_at = ?,
            updated_at = ?
        WHERE account_id = ?
    `).run(
        Date.now(),
        Date.now(),
        accountId
    );
}

function getConnectedAccountSlots() {
    return getAccountSlots()
        .filter(
            slot =>
                slot.connected &&
                slot.enabled &&
                slot.connection_status !== "reconnect_required"
        );
}

function getAccountByKickUserId(
    kickUserId
) {
    return db.prepare(`
        SELECT *
        FROM accounts
        WHERE kick_user_id = ?
    `).get(kickUserId);
}


/*
=====================================
STREAMERS + COMMENT DISTRIBUTION
=====================================
*/

function getStreamerAssignedSlots(
    streamerId
) {
    return db.prepare(`
        SELECT
            s.id AS slot_id,
            s.label,
            s.account_id,
            s.enabled,
            CAST(sa.is_active_sender AS INTEGER) AS is_active_sender,
            a.name AS kick_name,
            a.kick_user_id,
            a.profile_picture,

            COALESCE(
                (
                    SELECT COUNT(*)
                    FROM streamer_comment_assignments sca
                    WHERE
                        sca.streamer_id = ?
                        AND sca.slot_id = s.id
                ),
                0
            ) AS assigned_comment_count

        FROM streamer_accounts sa

        INNER JOIN account_slots s
            ON s.id = sa.slot_id

        LEFT JOIN accounts a
            ON a.id = s.account_id

        WHERE
            sa.streamer_id = ?

        ORDER BY
            s.label COLLATE NOCASE ASC,
            s.id ASC
    `).all(
        streamerId,
        streamerId
    );
}

function getStreamers() {
    const rows =
        db.prepare(`
            SELECT
                st.*,

                COALESCE(
                    (
                        SELECT COUNT(*)
                        FROM streamer_accounts sa
                        WHERE
                            sa.streamer_id = st.id
                    ),
                    0
                ) AS assigned_account_count,

                COALESCE(
                    (
                        SELECT COUNT(*)
                        FROM streamer_comments sc
                        WHERE
                            sc.streamer_id = st.id
                    ),
                    0
                ) AS comment_count,

                COALESCE(
                    (
                        SELECT COUNT(*)
                        FROM streamer_comment_assignments sca
                        WHERE
                            sca.streamer_id = st.id
                    ),
                    0
                ) AS distributed_comment_count

            FROM streamers st

            ORDER BY
                st.created_at DESC,
                st.id DESC
        `).all();

    return rows.map(
        row => ({
            ...row,

            enabled:
                Boolean(
                    row.enabled
                ),

            last_tags:
                (() => {
                    try {
                        const parsed = JSON.parse(row.last_tags_json || "[]");
                        return Array.isArray(parsed) ? parsed : [];
                    }
                    catch (_) {
                        return [];
                    }
                })(),

            assigned_accounts:
                getStreamerAssignedSlots(
                    row.id
                )
        })
    );
}

function getStreamerById(
    id
) {
    const row =
        db.prepare(`
            SELECT *
            FROM streamers
            WHERE id = ?
        `).get(id);

    if (!row) {
        return null;
    }

    return {
        ...row,

        enabled:
            Boolean(
                row.enabled
            ),

        last_tags:
            (() => {
                try {
                    const parsed = JSON.parse(row.last_tags_json || "[]");
                    return Array.isArray(parsed) ? parsed : [];
                }
                catch (_) {
                    return [];
                }
            })(),

        assigned_accounts:
            getStreamerAssignedSlots(
                id
            )
    };
}

function createStreamer(
    slug
) {
    const now =
        Date.now();

    const result =
        db.prepare(`
            INSERT INTO streamers (
                slug,
                enabled,
                auto_comment_enabled,
                last_status,
                created_at,
                updated_at
            )
            VALUES (
                ?, 1, 1, 'unknown', ?, ?
            )
        `).run(
            slug,
            now,
            now
        );

    return Number(
        result.lastInsertRowid
    );
}

function deleteStreamer(
    id
) {
    return db.prepare(`
        DELETE FROM streamers
        WHERE id = ?
    `).run(id);
}

function updateStreamerStatus(
    id,
    {
        status,
        title,
        viewerCount,
        categoryId,
        categoryName,
        tags
    }
) {
    const normalizedTags = Array.isArray(tags)
        ? tags
            .map(item => String(item || "").trim())
            .filter(Boolean)
            .slice(0, 20)
        : [];

    return db.prepare(`
        UPDATE streamers
        SET
            last_status = ?,
            last_title = ?,
            last_viewer_count = ?,
            last_category_id = ?,
            last_category_name = ?,
            last_tags_json = ?,
            last_checked_at = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        status ||
            "unknown",

        title ||
            null,

        Number.isFinite(
            Number(
                viewerCount
            )
        )
            ? Number(
                viewerCount
            )
            : null,

        Number.isFinite(Number(categoryId))
            ? Number(categoryId)
            : null,

        categoryName
            ? String(categoryName).trim().slice(0, 160)
            : null,

        JSON.stringify(normalizedTags),

        Date.now(),

        Date.now(),

        id
    );
}

function updateStreamerAutomation(
    id,
    {
        accountSlotId,
        presetId,
        autoCommentEnabled,
        offlineBufferSeconds
    }
) {
    return db.prepare(`
        UPDATE streamers
        SET
            account_slot_id = ?,
            preset_id = ?,
            auto_comment_enabled = ?,
            offline_buffer_seconds = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        accountSlotId || null,
        presetId || null,
        autoCommentEnabled ? 1 : 0,
        Math.max(30, Math.min(1800, Number(offlineBufferSeconds) || 180)),
        Date.now(),
        id
    );
}

function updateStreamerPreset(
    id,
    presetId
) {
    return db.prepare(`
        UPDATE streamers
        SET
            preset_id = ?,
            updated_at = ?
        WHERE id = ?
    `).run(
        presetId || null,
        Date.now(),
        id
    );
}

function replaceStreamerAccounts(
    streamerId,
    slotIds,
    activeSlotIds
) {
    const uniqueSlotIds = [...new Set(slotIds.map(Number))];
    const uniqueActiveSlotIds = [...new Set(activeSlotIds.map(Number))];
    const activeSlotIdSet = new Set(uniqueActiveSlotIds);

    const transaction = db.transaction(() => {
        db.prepare(`
            DELETE FROM streamer_comment_assignments
            WHERE streamer_id = ?
        `).run(streamerId);

        db.prepare(`
            DELETE FROM streamer_accounts
            WHERE streamer_id = ?
        `).run(streamerId);

        const insert = db.prepare(`
            INSERT INTO streamer_accounts (
                streamer_id,
                slot_id,
                is_active_sender,
                created_at
            ) VALUES (?, ?, ?, ?)
        `);

        const now = Date.now();
        uniqueSlotIds.forEach(slotId => insert.run(
            streamerId,
            slotId,
            activeSlotIdSet.has(slotId) ? 1 : 0,
            now
        ));

        db.prepare(`
            UPDATE streamers
            SET account_slot_id = ?, updated_at = ?
            WHERE id = ?
        `).run(uniqueActiveSlotIds[0] || null, now, streamerId);
    });

    transaction();
    return getStreamerById(streamerId);
}

function replaceStreamerComments(
    streamerId,
    comments
) {
    const transaction =
        db.transaction(
            () => {
                db.prepare(`
                    DELETE FROM streamer_comment_assignments
                    WHERE streamer_id = ?
                `).run(
                    streamerId
                );

                db.prepare(`
                    DELETE FROM streamer_comments
                    WHERE streamer_id = ?
                `).run(
                    streamerId
                );

                const insert =
                    db.prepare(`
                        INSERT INTO streamer_comments (
                            streamer_id,
                            content,
                            created_at
                        )
                        VALUES (?, ?, ?)
                    `);

                const now =
                    Date.now();

                for (
                    const comment
                    of comments
                ) {
                    insert.run(
                        streamerId,
                        comment,
                        now
                    );
                }
            }
        );

    transaction();

    return true;
}

function getStreamerComments(
    streamerId
) {
    return db.prepare(`
        SELECT
            id,
            content,
            created_at
        FROM streamer_comments
        WHERE streamer_id = ?
        ORDER BY
            id ASC
    `).all(
        streamerId
    );
}

function distributeAccountsAcrossStreamers() {
    const streamers =
        db.prepare(`
            SELECT id
            FROM streamers
            WHERE enabled = 1
            ORDER BY
                created_at ASC,
                id ASC
        `).all();

    const slots = db.prepare(`
            SELECT
                s.id
            FROM account_slots s
            INNER JOIN accounts a
                ON a.id = s.account_id
            WHERE
                s.enabled = 1
            ORDER BY
                s.created_at ASC,
                s.id ASC
        `).all();

    if (
        streamers.length === 0
    ) {
        throw new Error(
            "Add at least one streamer first."
        );
    }

    if (slots.length === 0) {
        throw new Error(
            "Connect and enable at least one account first."
        );
    }

    const transaction =
        db.transaction(
            () => {
                db.prepare(`
                    DELETE FROM streamer_comment_assignments
                `).run();

                db.prepare(`
                    DELETE FROM streamer_accounts
                `).run();

                const insert =
                    db.prepare(`
                        INSERT INTO streamer_accounts (
                            streamer_id,
                            slot_id,
                            is_active_sender,
                            created_at
                        )
                        VALUES (?, ?, 1, ?)
                    `);

                const now =
                    Date.now();

                const updateStreamerAccount =
                    db.prepare(`
                        UPDATE streamers
                        SET account_slot_id = ?, updated_at = ?
                        WHERE id = ?
                    `);

                streamers.forEach(
                    (streamer, index) => {
                        const slot = slots[index % slots.length];
                        insert.run(streamer.id, slot.id, now);
                        updateStreamerAccount.run(slot.id, now, streamer.id);
                    }
                );
            }
        );

    transaction();

    return {
        streamerCount:
            streamers.length,

        accountCount:
            streamers.length
    };
}

function distributeStreamerComments(
    streamerId
) {
    const comments =
        getStreamerComments(
            streamerId
        );

    const slots =
        getStreamerAssignedSlots(
            streamerId
        ).filter(
            slot =>
                slot.account_id &&
                slot.enabled
        );

    if (
        comments.length === 0
    ) {
        throw new Error(
            "Add comments to this streamer first."
        );
    }

    if (
        slots.length === 0
    ) {
        throw new Error(
            "No connected accounts are assigned to this streamer. Use Assign All Connected Accounts first."
        );
    }

    const transaction =
        db.transaction(
            () => {
                db.prepare(`
                    DELETE FROM streamer_comment_assignments
                    WHERE streamer_id = ?
                `).run(
                    streamerId
                );

                const insert =
                    db.prepare(`
                        INSERT INTO streamer_comment_assignments (
                            streamer_id,
                            slot_id,
                            comment_id,
                            position,
                            created_at
                        )
                        VALUES (?, ?, ?, ?, ?)
                    `);

                const now =
                    Date.now();

                comments.forEach(
                    (
                        comment,
                        index
                    ) => {
                        const slot =
                            slots[
                                index %
                                slots.length
                            ];

                        insert.run(
                            streamerId,
                            slot.slot_id,
                            comment.id,
                            index,
                            now
                        );
                    }
                );
            }
        );

    transaction();

    return getStreamerDistribution(
        streamerId
    );
}

function getStreamerDistribution(
    streamerId
) {
    const slots =
        getStreamerAssignedSlots(
            streamerId
        );

    return slots.map(
        slot => ({
            ...slot,

            comments:
                db.prepare(`
                    SELECT
                        sc.id,
                        sc.content,
                        sca.position
                    FROM streamer_comment_assignments sca

                    INNER JOIN streamer_comments sc
                        ON sc.id = sca.comment_id

                    WHERE
                        sca.streamer_id = ?
                        AND sca.slot_id = ?

                    ORDER BY
                        sca.position ASC,
                        sca.id ASC
                `).all(
                    streamerId,
                    slot.slot_id
                )
        })
    );
}

module.exports = {
    createAppUser,
    getAppUserById,
    getAppUserByUsername,
    updateAppUserLogin,
    getCustomerSubscription,
    saveCustomerSubscription,
    getCustomerChannels,
    createCustomerChannel,
    deleteCustomerChannel,
    getCustomerCommentOptions,
    createCustomerCommentOption,
    deleteCustomerCommentOption,
    getCustomerChannelSetups,
    createCustomerChannelSetup,
    deleteCustomerChannelSetup,
    getAdminCustomerInputs,
    getWebSession,
    saveWebSession,
    deleteWebSession,
    clearExpiredWebSessions,
    getCustomerPreferences,
    saveCustomerPreferences,
    db,

    saveAccount,
    getAccounts,
    getAccountById,
    updateAccountLabel,
    deleteAccount,
    updateAccountTokens,

    getPresets,
    getPresetById,
    savePreset,
    deletePreset,

    createRun,
    updateRunCounts,
    finishRun,
    addRunMessage,
    getRunHistory,
    getRunMessages,
    getActivityLogs,
    clearRunHistory,

    getMonitors,
    getMonitorById,
    saveMonitor,
    updateMonitor,
    updateMonitorStatus,
    deleteMonitor,

    getAccountSlots,
    getAccountSlotById,
    getAccountSlotByAccountId,
    createAccountSlot,
    connectAccountSlot,
    relinkAccountSlot,
    updateAccountSlot,
    updateAccountSlotCredentials,
    deleteAccountSlot,
    markAccountSlotReconnectRequired,
    getConnectedAccountSlots,
    getAccountByKickUserId,

    getStreamers,
    getStreamerById,
    createStreamer,
    deleteStreamer,
    updateStreamerStatus,
    updateStreamerAutomation,
    updateStreamerPreset,
    replaceStreamerAccounts,
    replaceStreamerComments,
    getStreamerComments,
    distributeAccountsAcrossStreamers,
    distributeStreamerComments,
    getStreamerDistribution
};
