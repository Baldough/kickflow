require("dotenv").config();

const express = require("express");
const session = require("express-session");
const path = require("path");
const crypto = require("crypto");

const {
    db,
    saveAccount,
    getAccounts,
    getAccountById,
    deleteAccount,
    updateAccountLabel,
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
    replaceStreamerAccounts,
    replaceStreamerComments,
    getStreamerComments,
    distributeAccountsAcrossStreamers,
    distributeStreamerComments,
    getStreamerDistribution
} = require("./database");

const { createAppUser,getAppUserById,getAppUserByUsername,updateAppUserLogin,getCustomerSubscription,saveCustomerSubscription,getCustomerChannels,createCustomerChannel,deleteCustomerChannel,getCustomerCommentOptions,createCustomerCommentOption,deleteCustomerCommentOption,getCustomerChannelSetups,getCustomerSetupForService,createCustomerChannelSetup,deleteCustomerChannelSetup,getWebSession,saveWebSession,deleteWebSession,clearExpiredWebSessions,getCustomerPreferences,saveCustomerPreferences,getAdminCustomerInputs,adminUpdateCustomerInput,adminDeleteCustomerInput,adminDeleteCustomerAccount,getTokenWallet,getTokenTransactions,grantCustomerTokens,submitSetupWithToken,refundSetupSubmission } = require("./customer-database");

let autoStartStreamerHandler = null;

function invokeAutoStartStreamer(streamerId, body = {}) {
    if (!autoStartStreamerHandler) return Promise.reject(new Error("Auto-detect service is not ready."));
    return new Promise((resolve, reject) => {
        let statusCode = 200;
        const response = {
            status(code) { statusCode = code; return this; },
            json(payload) {
                if (statusCode >= 400 || !payload.success) return reject(new Error(payload.error || "Could not enable auto-detect."));
                resolve(payload);
            }
        };
        Promise.resolve(autoStartStreamerHandler({ params: { id: String(streamerId) }, body }, response)).catch(reject);
    });
}

function ensureMainStreamer(slug) {
    const normalized = normalizeChannelSlug(slug);
    let streamer = getStreamers().find(item => item.slug.toLowerCase() === normalized.toLowerCase());
    if (!streamer) streamer = getStreamerById(createStreamer(normalized));
    return streamer;
}

const {
    generateRandomString,
    generatePKCE,
    createAuthorizationUrl,
    exchangeCodeForToken,
    refreshAccessToken,
    getCurrentUser,
    getChannelBySlug,
    getLivestreamByBroadcasterId,
    sendChatMessage
} = require("./kick");

const {
    encryptSecret,
    decryptSecret
} = require("./credentials");

const app = express();

app.set("trust proxy", 1);

const PORT = Number(process.env.PORT) || 3000;

const SESSION_SECRET =
    process.env.SESSION_SECRET;

const DEFAULT_REDIRECT_URI =
    process.env.KICK_REDIRECT_URI ||
    "https://kickflow.lenaide.com/auth/kick/callback";

if (!SESSION_SECRET) {
    console.error(
        "ERROR: SESSION_SECRET is missing from .env"
    );

    process.exit(1);
}

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

class SQLiteSessionStore extends session.Store {
    get(sid, callback) { try { const row = getWebSession(sid); callback(null, row ? JSON.parse(row.session_json) : null); } catch (error) { callback(error); } }
    set(sid, value, callback) { try { const expiresAt = value.cookie?.expires ? new Date(value.cookie.expires).getTime() : Date.now() + 30 * 24 * 60 * 60 * 1000; saveWebSession(sid, JSON.stringify(value), expiresAt); callback?.(); } catch (error) { callback?.(error); } }
    destroy(sid, callback) { try { deleteWebSession(sid); callback?.(); } catch (error) { callback?.(error); } }
    touch(sid, value, callback) { this.set(sid, value, callback); }
}
clearExpiredWebSessions();
setInterval(clearExpiredWebSessions, 60 * 60 * 1000).unref();

app.use(
    session({
        store: new SQLiteSessionStore(),
        secret: SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        proxy: true,
        cookie: {
            httpOnly: true,
            sameSite: "lax",
            secure: "auto"
            ,maxAge: 30 * 24 * 60 * 60 * 1000
        }
    })
);

const publicDirectory = path.join(__dirname, "public");
const authAttempts = new Map();

const WEBSITE_PASSWORD_SALT = process.env.WEBSITE_PASSWORD_SALT;
const WEBSITE_PASSWORD_HASH = process.env.WEBSITE_PASSWORD_HASH;
if (!WEBSITE_PASSWORD_SALT || !/^[a-f0-9]{128}$/i.test(String(WEBSITE_PASSWORD_HASH || ""))) {
    console.error("ERROR: WEBSITE_PASSWORD_SALT and a 128-character WEBSITE_PASSWORD_HASH are required.");
    process.exit(1);
}
const WEBSITE_ACCESS_COOKIE = "kickflow_access";
const WEBSITE_ACCESS_LIFETIME = 1000 * 60 * 60 * 12;

function websitePasswordMatches(password) {
    const supplied = crypto.scryptSync(String(password || ""), WEBSITE_PASSWORD_SALT, 64);
    const saved = Buffer.from(WEBSITE_PASSWORD_HASH, "hex");
    return supplied.length === saved.length && crypto.timingSafeEqual(supplied, saved);
}

function websiteAccessToken() {
    const payload = `${Date.now()}.${crypto.randomBytes(16).toString("hex")}`;
    const signature = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
    return `${payload}.${signature}`;
}

function requestCookie(req, name) {
    const prefix = `${name}=`;
    const value = String(req.headers.cookie || "").split(";")
        .map(item => item.trim())
        .find(item => item.startsWith(prefix));
    return value ? decodeURIComponent(value.slice(prefix.length)) : "";
}

function hasWebsiteAccess(req) {
    const token = requestCookie(req, WEBSITE_ACCESS_COOKIE);
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const [createdAt, nonce, suppliedSignature] = parts;
    const timestamp = Number(createdAt);
    if (!Number.isFinite(timestamp) || timestamp > Date.now() || Date.now() - timestamp > WEBSITE_ACCESS_LIFETIME) return false;
    const expected = crypto.createHmac("sha256", SESSION_SECRET).update(`${createdAt}.${nonce}`).digest();
    const supplied = Buffer.from(suppliedSignature, "hex");
    return supplied.length === expected.length && crypto.timingSafeEqual(supplied, expected);
}

function authRateLimited(req) {
    const key = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const current = authAttempts.get(key);
    if (!current || current.resetAt <= now) {
        authAttempts.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
        return false;
    }
    current.count += 1;
    return current.count > 20;
}

function beginAuthenticatedSession(req) {
    return new Promise((resolve, reject) => {
        req.session.regenerate(error => {
            if (error) return reject(error);
            req.session.save(saveError => saveError ? reject(saveError) : resolve());
        });
    });
}

app.get("/admin/login", (req, res) => {
    if (hasWebsiteAccess(req)) return res.redirect("/");
    res.sendFile(path.join(publicDirectory, "login.html"));
});

app.get("/admin", (req, res) => res.redirect("/"));
app.get("/login.html", (req, res) => res.redirect("/admin/login"));
app.get("/login.js", (req, res) => res.sendFile(path.join(publicDirectory, "login.js")));
app.get("/style.css", (req, res) => res.sendFile(path.join(publicDirectory, "style.css")));
app.get("/admin-customer.css", (req, res) => res.sendFile(path.join(publicDirectory, "admin-customer.css")));
app.get("/kickflow-icon.png", (req, res) => res.sendFile(path.join(publicDirectory, "kickflow-icon.png")));
app.get("/kickflow-logo-v2.png", (req, res) => res.sendFile(path.join(publicDirectory, "kickflow-logo-v2.png")));

const CUSTOMER_PLANS = {
    starter: { id: "starter", name: "Starter", price: 19, accounts: 3 },
    pro: { id: "pro", name: "Pro", price: 49, accounts: 12 },
    agency: { id: "agency", name: "Agency", price: 99, accounts: 40 }
};
const CRYPTO_WALLETS = {
    USDT: process.env.CRYPTO_USDT_ADDRESS || "Contact support for the USDT wallet address",
    USDC: process.env.CRYPTO_USDC_ADDRESS || "Contact support for the USDC wallet address"
};

function customerPasswordHash(password, salt = crypto.randomBytes(16).toString("hex")) {
    return { salt, hash: crypto.scryptSync(password, salt, 64).toString("hex") };
}

function customerPublicUser(user) {
    return { id: user.id, username: user.username, createdAt: user.created_at };
}

function requireCustomer(req, res, next) {
    const user = req.session.customerUserId && getAppUserById(req.session.customerUserId);
    if (!user) return res.status(401).json({ success: false, error: "Customer sign-in required." });
    req.customer = user;
    next();
}

app.get(["/login", "/register"], (req, res) => res.sendFile(path.join(publicDirectory, "customer-auth.html")));
app.get("/customer", (req, res) => {
    res.sendFile(path.join(publicDirectory, "customer.html"));
});
app.get("/customer.js", (req, res) => res.sendFile(path.join(publicDirectory, "customer.js")));
app.get("/customer-auth.js", (req, res) => res.sendFile(path.join(publicDirectory, "customer-auth.js")));

app.get("/api/customer/session", (req, res) => {
    const user = req.session.customerUserId && getAppUserById(req.session.customerUserId);
    res.json({ success: true, authenticated: Boolean(user), user: user ? customerPublicUser(user) : null });
});

app.get("/api/customer/plans", (req, res) => {
    res.json({ success: true, plans: Object.values(CUSTOMER_PLANS) });
});

app.post("/api/customer/register", async (req, res) => {
    try {
        if (authRateLimited(req)) return res.status(429).json({ success: false, error: "Too many attempts. Try again later." });
        const username = String(req.body.username || "").trim();
        const password = String(req.body.password || "");
        if (!/^[a-zA-Z0-9._-]{3,40}$/.test(username)) return res.status(400).json({ success: false, error: "Use 3–40 letters, numbers, dots, dashes, or underscores." });
        if (password.length < 10) return res.status(400).json({ success: false, error: "Password must be at least 10 characters." });
        if (getAppUserByUsername(username)) return res.status(409).json({ success: false, error: "That username is already registered." });
        const secured = customerPasswordHash(password);
        const user = createAppUser(username, secured.hash, secured.salt);
        await beginAuthenticatedSession(req);
        req.session.customerUserId = user.id;
        req.session.save(error => error ? res.status(500).json({ success: false, error: "Could not start your session." }) : res.json({ success: true, user: customerPublicUser(user) }));
    } catch (error) {
        console.error("Customer registration error:", error);
        res.status(500).json({ success: false, error: "Could not create the account." });
    }
});

app.post("/api/customer/login", async (req, res) => {
    try {
        if (authRateLimited(req)) return res.status(429).json({ success: false, error: "Too many attempts. Try again later." });
        const user = getAppUserByUsername(String(req.body.username || "").trim());
        if (!user) return res.status(401).json({ success: false, error: "Incorrect username or password." });
        const supplied = customerPasswordHash(String(req.body.password || ""), user.password_salt).hash;
        if (!crypto.timingSafeEqual(Buffer.from(supplied, "hex"), Buffer.from(user.password_hash, "hex"))) return res.status(401).json({ success: false, error: "Incorrect username or password." });
        await beginAuthenticatedSession(req);
        req.session.customerUserId = user.id;
        updateAppUserLogin(user.id);
        req.session.save(error => error ? res.status(500).json({ success: false, error: "Could not start your session." }) : res.json({ success: true, user: customerPublicUser(user) }));
    } catch (error) {
        console.error("Customer login error:", error);
        res.status(500).json({ success: false, error: "Could not sign in." });
    }
});

app.post("/api/customer/logout", (req, res) => {
    delete req.session.customerUserId;
    req.session.save(error => error ? res.status(500).json({ success: false }) : res.json({ success: true }));
});

app.get("/api/customer/subscription", requireCustomer, (req, res) => {
    res.json({ success: true, plans: Object.values(CUSTOMER_PLANS), wallets: CRYPTO_WALLETS, subscription: getCustomerSubscription(req.customer.id) || null });
});

app.post("/api/customer/checkout", requireCustomer, (req, res) => {
    res.status(410).json({ success: false, error: "Checkout is temporarily unavailable." });
});

app.post("/api/customer/payment", requireCustomer, (req, res) => {
    res.status(410).json({ success: false, error: "Payment submission is temporarily unavailable." });
});

app.get("/api/customer/channels", requireCustomer, (req, res) => {
    res.json({ success: true, channels: getCustomerChannels(req.customer.id) });
});

app.post("/api/customer/channels", requireCustomer, (req, res) => {
    const channelName = String(req.body.channelName || "").trim().replace(/^@/, "");
    if (!/^[a-zA-Z0-9_]{2,40}$/.test(channelName)) return res.status(400).json({ success: false, error: "Enter a valid Kick channel name." });
    try {
        const channel = createCustomerChannel(req.customer.id, channelName);
        if (!channel) return res.status(409).json({ success: false, error: "Your plan includes one streamer. Remove your current channel to add a different one." });
        const streamer = ensureMainStreamer(channelName);
        res.json({ success: true, channel, streamer: { id: streamer.id, slug: streamer.slug } });
    }
    catch (error) { res.status(409).json({ success: false, error: "That channel is already saved." }); }
});

app.delete("/api/customer/channels/:id", requireCustomer, (req, res) => {
    const result = deleteCustomerChannel(req.customer.id, Number(req.params.id));
    res.status(result.changes ? 200 : 404).json({ success: Boolean(result.changes), error: result.changes ? undefined : "Channel not found." });
});

app.get("/api/customer/comment-options", requireCustomer, (req, res) => {
    res.json({ success: true, options: getCustomerCommentOptions(req.customer.id) });
});

app.post("/api/customer/comment-options", requireCustomer, (req, res) => {
    const title = String(req.body.title || "").trim();
    const comments = String(req.body.comments || "").split(/\r?\n/).map(value => value.trim()).filter(Boolean);
    if (title.length < 2 || title.length > 60) return res.status(400).json({ success: false, error: "Enter a title between 2 and 60 characters." });
    if (!comments.length || comments.length > 200) return res.status(400).json({ success: false, error: "Add between 1 and 200 comments." });
    if (comments.some(comment => comment.length > 500)) return res.status(400).json({ success: false, error: "Each comment must be 500 characters or less." });
    const commentMode = req.body.commentMode === "sequential" ? "sequential" : "random";
    const avoidRepeats = req.body.avoidRepeats !== false;
    res.json({ success: true, option: createCustomerCommentOption(req.customer.id, title, comments, commentMode, avoidRepeats) });
});

// Admin presets customers may copy: regular sets only (bursts are admin tools), not ones auto-made from customer setups.
const isCustomerPreset = preset => preset && preset.preset_type === "regular" && preset.comments.length > 0 && !preset.name.startsWith("Customer ");

app.get("/api/customer/presets", requireCustomer, (req, res) => {
    res.json({ success: true, presets: getPresets().filter(isCustomerPreset).map(preset => ({ id: preset.id, name: preset.name, mode: preset.mode, avoid_repeats: preset.avoid_repeats, comment_count: preset.comments.length, sample: preset.comments.slice(0, 3) })) });
});

app.post("/api/customer/presets/:id/use", requireCustomer, (req, res) => {
    const preset = getPresetById(Number(req.params.id));
    if (!isCustomerPreset(preset)) return res.status(404).json({ success: false, error: "Preset not found." });
    const mode = preset.mode === "sequential" ? "sequential" : "random";
    res.json({ success: true, option: createCustomerCommentOption(req.customer.id, preset.name.slice(0, 60), preset.comments, mode, preset.avoid_repeats) });
});

app.get("/api/admin/customer-inputs", (req, res) => {
    if (!hasWebsiteAccess(req)) return res.status(401).json({ success: false, error: "Administrator access required." });
    res.json({ success: true, customers: getAdminCustomerInputs() });
});

app.patch("/api/admin/customer-inputs/:type/:id", (req, res) => {
    if (!hasWebsiteAccess(req)) return res.status(401).json({ success: false, error: "Administrator access required." });
    const type = String(req.params.type); const id = Number(req.params.id);
    if (!Number.isInteger(id) || !["channel", "option", "setup"].includes(type)) return res.status(400).json({ success: false, error: "Invalid customer input." });
    const values = {
        channelName: String(req.body.channelName || "").trim().replace(/^@/, ""),
        title: String(req.body.title || "").trim(), setupName: String(req.body.setupName || "").trim(),
        commentMode: req.body.commentMode === "sequential" ? "sequential" : "random", avoidRepeats: req.body.avoidRepeats !== false
    };
    if (type === "channel" && !/^[a-zA-Z0-9_]{2,40}$/.test(values.channelName)) return res.status(400).json({ success: false, error: "Enter a valid channel name." });
    if (type === "option" && (values.title.length < 2 || values.title.length > 60)) return res.status(400).json({ success: false, error: "Enter a valid preset name." });
    if (type === "setup" && (values.setupName.length < 2 || values.setupName.length > 60)) return res.status(400).json({ success: false, error: "Enter a valid setup name." });
    try { const result = adminUpdateCustomerInput(type, id, values); res.status(result.changes ? 200 : 404).json({ success: Boolean(result.changes), error: result.changes ? undefined : "Customer input not found." }); }
    catch (error) { res.status(409).json({ success: false, error: "That value is already in use." }); }
});

app.delete("/api/admin/customer-inputs/:type/:id", (req, res) => {
    if (!hasWebsiteAccess(req)) return res.status(401).json({ success: false, error: "Administrator access required." });
    const type = String(req.params.type); const id = Number(req.params.id);
    if (!Number.isInteger(id) || !["channel", "option", "setup"].includes(type)) return res.status(400).json({ success: false, error: "Invalid customer input." });
    const result = adminDeleteCustomerInput(type, id);
    res.status(result.changes ? 200 : 404).json({ success: Boolean(result.changes), error: result.changes ? undefined : "Customer input not found." });
});

app.delete("/api/admin/customers/:id", (req, res) => {
    if (!hasWebsiteAccess(req)) return res.status(401).json({ success: false, error: "Administrator access required." });
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ success: false, error: "Invalid customer account." });
    const deleted = adminDeleteCustomerAccount(id);
    if (!deleted) return res.status(404).json({ success: false, error: "Customer account not found." });
    res.json({ success: true, customer: { id: deleted.id, username: deleted.username } });
});

app.post("/api/admin/customers/:id/tokens", (req,res)=>{if(!hasWebsiteAccess(req))return res.status(401).json({success:false,error:"Administrator access required."});const amount=Math.floor(Number(req.body.amount));if(!Number.isInteger(amount)||amount<1||amount>10000)return res.status(400).json({success:false,error:"Grant between 1 and 10,000 tokens."});const wallet=grantCustomerTokens(Number(req.params.id),amount,String(req.body.reason||"Admin token grant").slice(0,120));if(!wallet)return res.status(404).json({success:false,error:"Customer not found."});res.json({success:true,wallet});});

app.delete("/api/customer/comment-options/:id", requireCustomer, (req, res) => {
    const result = deleteCustomerCommentOption(req.customer.id, Number(req.params.id));
    res.status(result.changes ? 200 : 404).json({ success: Boolean(result.changes), error: result.changes ? undefined : "Comment option not found." });
});

app.get("/api/customer/channel-setups", requireCustomer, (req, res) => {
    res.json({ success: true, setups: getCustomerChannelSetups(req.customer.id) });
});

app.get("/api/customer/tokens", requireCustomer, (req, res) => res.json({ success: true, wallet: getTokenWallet(req.customer.id), transactions: getTokenTransactions(req.customer.id) }));
app.post("/api/customer/channel-setups/:id/submit", requireCustomer, async (req, res) => {
    const setupId = Number(req.params.id);
    const setup = getCustomerSetupForService(req.customer.id, setupId);
    if (!setup) return res.status(404).json({ success: false, error: "Setup not found." });
    const slotIds = getConnectedAccountSlots().filter(slot => slot.enabled && slot.account_id).map(slot => Number(slot.id));
    if (!slotIds.length) return res.status(409).json({ success: false, error: "The service has no connected sender accounts available yet." });

    // Charge first: the transaction rejects repeat submits before anything below touches the streamer.
    const result = submitSetupWithToken(req.customer.id, setupId);
    if (result.error) return res.status(result.error.includes("token") ? 402 : 409).json({ success: false, error: result.error });

    try {
        const streamer = ensureMainStreamer(setup.channel_name);
        const presetResult = savePreset({
            name: `Customer ${req.customer.id} · Setup ${setup.id}`,
            preset_type: "regular",
            channel: setup.channel_name,
            comments: setup.comments,
            mode: setup.comment_mode,
            distribution_mode: "rotate",
            avoid_repeats: setup.avoid_repeats,
            min_delay: 30,
            max_delay: 90
        });

        replaceStreamerAccounts(streamer.id, slotIds, slotIds);
        replaceStreamerComments(streamer.id, setup.comments);
        updateStreamerAutomation(streamer.id, { accountSlotId: slotIds[0], presetId: presetResult.id, autoCommentEnabled: true, offlineBufferSeconds: 180 });

        const activation = await invokeAutoStartStreamer(streamer.id, { presetId: presetResult.id, offlineBufferSeconds: 180 });
        res.json({ success: true, ...result, activation: activation.job });
    }
    catch (error) {
        refundSetupSubmission(req.customer.id, setupId);
        res.status(500).json({ success: false, error: `Your token was refunded. ${error.message || "Could not activate the stream service."}` });
    }
});

app.get("/api/customer/preferences", requireCustomer, (req, res) => {
    res.json({ success: true, preferences: getCustomerPreferences(req.customer.id) });
});

app.put("/api/customer/preferences", requireCustomer, (req, res) => {
    const displayName = String(req.body.displayName || "").trim();
    const accent = String(req.body.accent || "green");
    const density = String(req.body.density || "comfortable");
    const defaultTab = String(req.body.defaultTab || "channelsPanel");
    if (displayName.length > 40) return res.status(400).json({ success: false, error: "Display name must be 40 characters or less." });
    if (!["green", "blue", "violet", "amber"].includes(accent) || !["comfortable", "compact"].includes(density) || !["overviewPanel", "channelsPanel", "commentsPanel", "setupsPanel"].includes(defaultTab)) return res.status(400).json({ success: false, error: "Choose valid workspace preferences." });
    res.json({ success: true, preferences: saveCustomerPreferences(req.customer.id, { displayName, accent, density, defaultTab }) });
});

app.post("/api/customer/channel-setups", requireCustomer, (req, res) => {
    const setupName = String(req.body.setupName || "").trim();
    if (setupName.length < 2 || setupName.length > 60) return res.status(400).json({ success: false, error: "Enter a setup name between 2 and 60 characters." });
    try {
        const setup = createCustomerChannelSetup(req.customer.id, setupName, Number(req.body.channelId), Number(req.body.commentOptionId));
        if (!setup) return res.status(400).json({ success: false, error: "Choose one of your channels and comment sets." });
        res.json({ success: true, setup });
    } catch (error) { res.status(409).json({ success: false, error: "That channel and comment-set pairing already exists." }); }
});

app.delete("/api/customer/channel-setups/:id", requireCustomer, (req, res) => {
    const result = deleteCustomerChannelSetup(req.customer.id, Number(req.params.id));
    res.status(result.changes ? 200 : 404).json({ success: Boolean(result.changes), error: result.changes ? undefined : "Setup not found." });
});

app.get("/api/auth/status", (req, res) => {
    const authenticated = hasWebsiteAccess(req);
    res.json({ success: true, authenticated, user: authenticated ? { username: "Website access" } : null });
});

app.get("/healthz", (req, res) => {
    try {
        db.prepare("SELECT 1 AS ok").get();
        res.setHeader("Cache-Control", "no-store");
        res.json({
            status: "ok",
            database: "ok",
            uptimeSeconds: Math.floor(process.uptime()),
            version: require("./package.json").version
        });
    }
    catch (error) {
        res.status(503).json({
            status: "error",
            database: "unavailable"
        });
    }
});

app.post("/api/auth/login", async (req, res) => {
    try {
        if (authRateLimited(req)) return res.status(429).json({ success: false, error: "Too many attempts. Try again in 15 minutes." });
        const password = String(req.body.password || "");
        if (!websitePasswordMatches(password)) {
            return res.status(401).json({ success: false, error: "Incorrect website password." });
        }
        await beginAuthenticatedSession(req);
        res.cookie(WEBSITE_ACCESS_COOKIE, websiteAccessToken(), {
            httpOnly: true,
            sameSite: "lax",
            secure: req.secure,
            path: "/"
        });
        res.json({ success: true });
    }
    catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ success: false, error: "Could not log in." });
    }
});

app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(error => {
        if (error) return res.status(500).json({ success: false, error: "Could not log out." });
        res.clearCookie("connect.sid", { httpOnly: true, sameSite: "lax", secure: req.secure });
        res.clearCookie(WEBSITE_ACCESS_COOKIE, { httpOnly: true, sameSite: "lax", secure: req.secure, path: "/" });
        res.json({ success: true });
    });
});

app.use((req, res, next) => {
    if (hasWebsiteAccess(req)) return next();
    // The OAuth callback is already protected by the one-time state stored in
    // the session. Let Kick return here even if the website-access cookie was
    // not carried across the external redirect.
    if (req.path === "/auth/kick/callback") return next();
    if (req.path === "/auth/kick") {
        return res.redirect(`/admin/login?next=${encodeURIComponent(req.originalUrl)}`);
    }
    if (req.path.startsWith("/api/")) {
        return res.status(401).json({ success: false, error: "Authentication required." });
    }
    return res.redirect("/admin/login");
});

app.use(express.static(publicDirectory, {
    setHeaders(res, filePath) {
        if (filePath.endsWith(".html") || filePath.endsWith(".js")) {
            res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
            res.setHeader("Pragma", "no-cache");
            res.setHeader("Expires", "0");
        }
    }
}));

const commenter = {
    running: false,
    armed: false,
    timer: null,
    liveMonitorBusy: false,
    autoLive: false,
    streamLive: null,
    liveState: "manual",
    offlineSince: null,
    offlineBufferSeconds: 180,

    accountId: null,
    accountIds: [],
    accountIndex: 0,
    accountName: "",

    channelSlug: "",
    broadcasterUserId: null,

    comments: [],
    mode: "random",
    avoidRepeats: true,

    minDelay: 5,
    maxDelay: 5,

    sequentialIndex: 0,
    lastMessage: "",

    sent: 0,
    errors: 0,

    startedAt: null,
    nextSendAt: null,

    logs: [],

    runId:
        null
};

function normalizeChannelSlug(value) {
    if (!value) return "";

    let slug = String(value).trim();

    slug = slug.replace(
        /^https?:\/\/(www\.)?kick\.com\//i,
        ""
    );

    slug = slug.replace(/^@/, "");
    slug = slug.split("?")[0];
    slug = slug.split("#")[0];
    slug = slug.split("/")[0];

    return slug.trim();
}


function normalizeRedirectUri(
    value
) {
    const text =
        String(
            value ||
            ""
        ).trim();

    return text ||
        DEFAULT_REDIRECT_URI;
}

function getSlotCredentials(
    slot
) {
    if (!slot) {
        throw new Error(
            "Account slot was not found."
        );
    }

    if (
        !slot.client_id_encrypted ||
        !slot.client_secret_encrypted
    ) {
        throw new Error(
            `Kick Developer App credentials are missing for "${slot.label}". Edit the account and save its Client ID and Client Secret first.`
        );
    }

    const clientId =
        decryptSecret(
            slot.client_id_encrypted
        );

    const clientSecret =
        decryptSecret(
            slot.client_secret_encrypted
        );

    if (
        !clientId ||
        !clientSecret
    ) {
        throw new Error(
            `Saved Kick credentials for "${slot.label}" could not be read.`
        );
    }

    return {
        clientId,
        clientSecret,

        redirectUri:
            normalizeRedirectUri(
                slot.redirect_uri
            )
    };
}

function publicAccountSlot(
    slot
) {
    if (!slot) {
        return null;
    }

    let clientId =
        null;

    if (
        slot.client_id_encrypted
    ) {
        try {
            clientId =
                decryptSecret(
                    slot.client_id_encrypted
                );
        }
        catch {
            clientId =
                null;
        }
    }

    return {
        id:
            slot.id,

        label:
            slot.label,

        account_id:
            slot.account_id,

        enabled:
            Boolean(
                slot.enabled
            ),

        callback_name:
            slot.callback_name ||
            "Default",

        redirect_uri:
            slot.redirect_uri ||
            DEFAULT_REDIRECT_URI,

        client_id:
            clientId,

        has_client_id:
            Boolean(
                slot.client_id_encrypted
            ),

        has_client_secret:
            Boolean(
                slot.client_secret_encrypted
            ),

        credentials_ready:
            Boolean(
                slot.client_id_encrypted &&
                slot.client_secret_encrypted &&
                (
                    slot.redirect_uri ||
                    DEFAULT_REDIRECT_URI
                )
            ),

        credential_updated_at:
            slot.credential_updated_at,

        created_at:
            slot.created_at,

        updated_at:
            slot.updated_at,

        kick_user_id:
            slot.kick_user_id,

        kick_name:
            slot.kick_name,

        profile_picture:
            slot.profile_picture,

        scope:
            slot.scope,

        expires_at:
            slot.expires_at,

        sent_count:
            Number(
                slot.sent_count ||
                0
            ),

        connected:
            Boolean(
                slot.connected
            ),

        connection_status:
            slot.connection_status ||
            "not_connected",

        connection_status_updated_at:
            slot.connection_status_updated_at ||
            null
    };
}

function publicAccountSlots(
    slots
) {
    return slots.map(
        publicAccountSlot
    );
}

function addLog(type, text) {
    commenter.logs.unshift({
        time: new Date().toISOString(),
        type,
        text
    });

    commenter.logs = commenter.logs.slice(0, 100);
}

function randomDelaySeconds() {
    const min = commenter.minDelay;
    const max = commenter.maxDelay;

    return (
        Math.floor(
            Math.random() * (max - min + 1)
        ) + min
    );
}

function randomDifferentAccountIndex(currentIndex, accountCount) {
    const count = Math.max(0, Number(accountCount) || 0);
    if (count <= 1) return 0;
    const current = ((Number(currentIndex) || 0) % count + count) % count;
    const offset = 1 + Math.floor(Math.random() * (count - 1));
    return (current + offset) % count;
}

function pickComment() {
    if (commenter.comments.length === 0) {
        return null;
    }

    if (commenter.mode === "sequential") {
        const message =
            commenter.comments[
                commenter.sequentialIndex %
                commenter.comments.length
            ];

        commenter.sequentialIndex += 1;
        return message;
    }

    if (commenter.comments.length === 1) {
        return commenter.comments[0];
    }

    let message =
        commenter.comments[
            Math.floor(
                Math.random() *
                commenter.comments.length
            )
        ];

    if (
        commenter.avoidRepeats &&
        message === commenter.lastMessage
    ) {
        for (let i = 0; i < 10; i++) {
            const candidate =
                commenter.comments[
                    Math.floor(
                        Math.random() *
                        commenter.comments.length
                    )
                ];

            if (candidate !== commenter.lastMessage) {
                message = candidate;
                break;
            }
        }
    }

    return message;
}

// Kick refresh tokens are single-use, so concurrent jobs sharing an account must share one refresh.
const accountRefreshes = new Map();

function refreshStoredAccount(account) {
    const id = Number(account && account.id);
    if (!accountRefreshes.has(id)) {
        accountRefreshes.set(id, refreshStoredAccountNow(getAccountById(id) || account).finally(() => accountRefreshes.delete(id)));
    }
    return accountRefreshes.get(id);
}

async function refreshStoredAccountNow(
    account
) {
    if (
        !account ||
        !account.refresh_token
    ) {
        throw new Error(
            "No refresh token is available. Reconnect the Kick account."
        );
    }

    const slot =
        getAccountSlotByAccountId(
            account.id
        );

    if (!slot) {
        throw new Error(
            "This Kick account is not attached to an account slot."
        );
    }

    const credentials =
        getSlotCredentials(
            slot
        );

    let token;

    try {
        token = await refreshAccessToken({
            refreshToken:
                account.refresh_token,

            clientId:
                credentials.clientId,

            clientSecret:
                credentials.clientSecret
        });
    }
    catch (error) {
        if (
            error.response &&
            error.response.status === 401 &&
            error.response.data &&
            error.response.data.error === "invalid_grant"
        ) {
            markAccountSlotReconnectRequired(
                account.id
            );
        }

        throw error;
    }

    if (
        !token ||
        !token.access_token
    ) {
        throw new Error(
            "Kick did not return a refreshed access token."
        );
    }

    updateAccountTokens(
        account.id,
        token
    );

    return getAccountById(
        account.id
    );
}

async function ensureFreshAccount(account) {
    if (!account) {
        throw new Error("Kick account not found.");
    }

    const expiresAt = Number(account.expires_at || 0);

    if (
        expiresAt > 0 &&
        expiresAt <= Date.now() + 60 * 1000
    ) {
        return await refreshStoredAccount(account);
    }

    return account;
}

let accountTokenRefreshInProgress =
    false;

async function refreshAccountsBeforeExpiry() {
    if (accountTokenRefreshInProgress) {
        return;
    }

    accountTokenRefreshInProgress =
        true;

    try {
        const refreshBy =
            Date.now() +
            10 * 60 * 1000;

        const slots =
            getConnectedAccountSlots();

        for (const slot of slots) {
            const account =
                getAccountById(
                    Number(slot.account_id)
                );

            if (!account) {
                continue;
            }

            const expiresAt =
                Number(
                    account.expires_at ||
                    0
                );

            if (
                expiresAt <= 0 ||
                expiresAt > refreshBy
            ) {
                continue;
            }

            try {
                await refreshStoredAccount(
                    account
                );
            }
            catch (error) {
                console.error(
                    `[Account ${slot.label}] Token refresh failed:`,
                    error.response &&
                    error.response.data
                        ? error.response.data
                        : error.message
                );
            }
        }
    }
    finally {
        accountTokenRefreshInProgress =
            false;
    }
}

async function sendWithRefreshRetry(
    account,
    broadcasterUserId,
    message
) {
    let activeAccount =
        await ensureFreshAccount(account);

    try {
        return await sendChatMessage(
            activeAccount.access_token,
            broadcasterUserId,
            message
        );
    } catch (error) {
        if (
            error.response &&
            error.response.status === 401 &&
            activeAccount.refresh_token
        ) {
            activeAccount =
                await refreshStoredAccount(activeAccount);

            return await sendChatMessage(
                activeAccount.access_token,
                broadcasterUserId,
                message
            );
        }

        throw error;
    }
}

function resetCommenterState() {
    if (commenter.timer) {
        clearTimeout(commenter.timer);
    }

    commenter.running = false;
    commenter.armed = false;
    commenter.timer = null;
    commenter.liveMonitorBusy = false;
    commenter.autoLive = false;
    commenter.streamLive = null;
    commenter.liveState = "manual";
    commenter.offlineSince = null;
    commenter.offlineBufferSeconds = 180;

    commenter.accountId = null;
    commenter.accountIds = [];
    commenter.accountIndex = 0;
    commenter.accountName = "";

    commenter.channelSlug = "";
    commenter.broadcasterUserId = null;

    commenter.comments = [];
    commenter.mode = "random";
    commenter.avoidRepeats = true;

    commenter.minDelay = 5;
    commenter.maxDelay = 5;

    commenter.sequentialIndex = 0;
    commenter.lastMessage = "";

    commenter.sent = 0;
    commenter.errors = 0;

    commenter.startedAt = null;
    commenter.nextSendAt = null;

    commenter.logs = [];

    commenter.runId =
        null;
}

function stopCommenter(
    reason
) {
    if (
        commenter.timer
    ) {
        clearTimeout(
            commenter.timer
        );
    }

    commenter.timer =
        null;

    commenter.running =
        false;

    commenter.armed =
        false;

    commenter.liveState =
        "stopped";

    commenter.offlineSince =
        null;

    commenter.nextSendAt =
        null;

    if (reason) {
        addLog(
            "info",
            reason
        );
    }

    if (
        commenter.runId
    ) {
        try {
            finishRun(
                commenter.runId,
                commenter.sent,
                commenter.errors,
                reason ||
                    "Stopped"
            );
        }
        catch (error) {
            console.error(
                "Could not finalize run history:",
                error
            );
        }
    }
}

function pauseCommenterForOffline() {
    if (commenter.timer) {
        clearTimeout(commenter.timer);
    }

    commenter.timer = null;
    commenter.running = false;
    commenter.nextSendAt = null;
}

async function checkCommenterLiveStatus() {
    if (
        !commenter.armed ||
        !commenter.autoLive ||
        commenter.liveMonitorBusy ||
        commenter.accountIds.length === 0
    ) {
        return;
    }

    commenter.liveMonitorBusy = true;

    try {
        let account = getAccountById(commenter.accountIds[0]);
        if (!account) {
            stopCommenter("Live monitoring stopped because its account is unavailable.");
            return;
        }

        account = await ensureFreshAccount(account);

        const livestream = await getLivestreamByBroadcasterId(
            account.access_token,
            commenter.broadcasterUserId
        );

        if (livestream) {
            const wasPaused = !commenter.running;
            commenter.streamLive = true;
            commenter.offlineSince = null;
            commenter.liveState = "live";

            if (wasPaused) {
                commenter.running = true;
                addLog("success", `@${commenter.channelSlug} is live. Commenting started.`);
                scheduleNext(randomDelaySeconds());
            }
            return;
        }

        commenter.streamLive = false;

        if (!commenter.offlineSince) {
            commenter.offlineSince = Date.now();
            commenter.liveState = "buffering";
            pauseCommenterForOffline();
            addLog(
                "warning",
                `Stream went offline. Waiting ${commenter.offlineBufferSeconds} seconds for it to resume.`
            );
            return;
        }

        const offlineSeconds =
            Math.floor((Date.now() - commenter.offlineSince) / 1000);

        commenter.liveState =
            offlineSeconds < commenter.offlineBufferSeconds
                ? "buffering"
                : "waiting";
    }
    catch (error) {
        addLog("warning", `Could not check live status: ${error.message}`);
    }
    finally {
        commenter.liveMonitorBusy = false;
    }
}

function scheduleNext(delaySeconds) {
    if (!commenter.running) {
        return;
    }

    const delayMs = delaySeconds * 1000;

    commenter.nextSendAt =
        Date.now() + delayMs;

    commenter.timer =
        setTimeout(
            runCommenterOnce,
            delayMs
        );
}

async function runCommenterOnce() {
    commenter.timer = null;
    commenter.nextSendAt = null;

    if (!commenter.running) {
        return;
    }

    const activeAccountId =
        commenter.accountIds.length > 0
            ? commenter.accountIds[
                commenter.accountIndex % commenter.accountIds.length
            ]
            : commenter.accountId;

    const account =
        getAccountById(activeAccountId);

    if (!account) {
        commenter.errors += 1;

        stopCommenter(
            "Stopped because a selected account no longer exists."
        );

        return;
    }

    const message = pickComment();

    if (!message) {
        commenter.errors += 1;

        stopCommenter(
            "Stopped because there are no comments to send."
        );

        return;
    }

    try {
        await sendWithRefreshRetry(
            account,
            commenter.broadcasterUserId,
            message
        );

        commenter.sent += 1;
        commenter.lastMessage = message;

        if (
            commenter.runId
        ) {
            addRunMessage({
                runId:
                    commenter.runId,

                accountId:
                    account.id,

                accountName:
                    account.name,

                channel:
                    commenter.channelSlug,

                message:
                    message,

                status:
                    "sent",

                errorText:
                    null
            });

            updateRunCounts(
                commenter.runId,
                commenter.sent,
                commenter.errors
            );
        }

        addLog(
            "success",
            `${account.name} → ${commenter.channelSlug}: ${message}`
        );

        commenter.accountIndex = randomDifferentAccountIndex(
            commenter.accountIndex,
            commenter.accountIds.length
        );

        scheduleNext(
            randomDelaySeconds()
        );
    } catch (error) {
        commenter.errors += 1;

        const errorTextForHistory =
            error.response &&
            error.response.data &&
            error.response.data.message
                ? String(
                    error.response.data.message
                )
                : String(
                    error.message ||
                    "Unknown error"
                );

        if (
            commenter.runId
        ) {
            addRunMessage({
                runId:
                    commenter.runId,

                accountId:
                    account.id,

                accountName:
                    account.name,

                channel:
                    commenter.channelSlug,

                message:
                    message,

                status:
                    "error",

                errorText:
                    errorTextForHistory
            });

            updateRunCounts(
                commenter.runId,
                commenter.sent,
                commenter.errors
            );
        }

        const status =
            error.response
                ? error.response.status
                : 0;

        if (status === 429) {
            addLog(
                "warning",
                "Kick rate limit reached. Waiting before the next attempt."
            );

            scheduleNext(
                Math.max(
                    60,
                    commenter.maxDelay
                )
            );

            return;
        }

        if (
            status === 401 ||
            status === 403
        ) {
            stopCommenter(
                "Kick authorization or permission failed. Reconnect the account and start again."
            );

            return;
        }

        const messageText =
            error.response &&
            error.response.data &&
            error.response.data.message
                ? error.response.data.message
                : error.message;

        addLog(
            "error",
            `Send failed: ${messageText}`
        );

        scheduleNext(
            Math.max(
                60,
                commenter.minDelay
            )
        );
    }
}

function getPublicCommenterStatus() {
    return {
        running: commenter.running,
        armed: commenter.armed,
        autoLive: commenter.autoLive,
        streamLive: commenter.streamLive,
        liveState: commenter.liveState,
        offlineSince: commenter.offlineSince,
        offlineBufferSeconds: commenter.offlineBufferSeconds,

        accountId: commenter.accountId,
        accountIds: commenter.accountIds,
        accountCount:
            commenter.accountIds.length ||
            (commenter.accountId ? 1 : 0),
        accountName: commenter.accountName,

        channel: commenter.channelSlug,

        mode: commenter.mode,
        minDelay: commenter.minDelay,
        maxDelay: commenter.maxDelay,

        sent: commenter.sent,
        errors: commenter.errors,

        startedAt: commenter.startedAt,
        nextSendAt: commenter.nextSendAt,

        lastMessage: commenter.lastMessage,
        commentCount: commenter.comments.length,

        runId:
            commenter.runId,

        logs: commenter.logs
    };
}

const streamerAutomationJobs = new Map();

function clearExpiredManualBurst(job) {
    if (!job || !job.manualBurstUntil || Number(job.manualBurstUntil) > Date.now()) return false;
    job.manualBurstUntil = null;
    job.manualBurstComments = null;
    job.manualBurstPresetId = null;
    job.manualBurstPresetName = null;
    job.manualBurstSize = null;
    job.manualBurstGapSeconds = null;
    job.burstRemaining = job.burstSize;
    job.lastMessage = "";
    console.log(`[Auto @${job.channelSlug}] Optional burst finished; resumed regular preset ${job.presetName}.`);
    return true;
}

function applyPresetToAutomationJob(job, preset, reason = "Preset updated") {
    if (!job || !preset || !Array.isArray(preset.comments) || preset.comments.length === 0) return false;

    job.presetId = Number(preset.id);
    job.presetName = preset.name || `Preset ${preset.id}`;
    job.comments = [...preset.comments];
    job.mode = preset.mode === "sequential" ? "sequential" : "random";
    job.distributionMode = ["rotate", "split", "burst"].includes(preset.distribution_mode)
        ? preset.distribution_mode
        : "rotate";
    job.burstSize = Math.max(1, Math.min(10, Number(preset.burst_size) || 3));
    job.burstGapSeconds = Math.max(3, Math.min(30, Number(preset.burst_gap_seconds) || 3));
    job.burstRemaining = job.burstSize;
    job.avoidRepeats = preset.avoid_repeats !== false;
    job.minDelay = Math.max(5, Number(preset.min_delay) || 5);
    job.maxDelay = Math.max(job.minDelay, Number(preset.max_delay) || job.minDelay);
    job.sequentialIndex = 0;
    job.accountSequentialIndexes = {};
    job.lastMessage = "";

    const fullAccountIds = Array.isArray(job.allAccountIds) && job.allAccountIds.length
        ? [...job.allAccountIds]
        : [...job.accountIds];
    job.allAccountIds = fullAccountIds;
    job.accountIds = [...fullAccountIds];
    if (job.distributionMode === "split" && job.accountIds.length > job.comments.length) {
        job.accountIds = job.accountIds.slice(0, job.comments.length);
    }
    if (job.accountIds.length > 0) job.accountIndex %= job.accountIds.length;
    else job.accountIndex = 0;

    console.log(`[Auto @${job.channelSlug}] ${reason}: ${job.presetName} (${job.comments.length} comments)`);
    return true;
}

function hotReloadPresetForActiveJobs(presetId, reason = "Preset hot-reloaded") {
    const preset = getPresetById(Number(presetId));
    if (!preset) return 0;
    let changed = 0;
    for (const job of streamerAutomationJobs.values()) {
        if (Number(job.presetId) !== Number(preset.id)) continue;
        if (applyPresetToAutomationJob(job, preset, reason)) changed += 1;
    }
    return changed;
}

function getPublicStreamerAutomationJobs() {
    return [...streamerAutomationJobs.values()].map(job => {
        clearExpiredManualBurst(job);
        return ({
        streamerId: job.streamerId,
        channel: job.channelSlug,
        running: job.running,
        armed: job.armed,
        streamLive: job.streamLive,
        liveState: job.liveState,
        runId: job.runId,
        accountCount: job.accountIds.length,
        mode: job.mode,
        distributionMode: job.distributionMode,
        presetId: job.presetId,
        presetName: job.presetName || null,
        minDelay: job.minDelay,
        maxDelay: job.maxDelay,
        burstSize: job.burstSize,
        burstGapSeconds: job.burstGapSeconds,
        manualBurstUntil: job.manualBurstUntil || null,
        manualBurstPresetId: job.manualBurstPresetId || null,
        manualBurstPresetName: job.manualBurstPresetName || null,
        commentCount: job.comments.length,
        sent: job.sent,
        errors: job.errors,
        nextSendAt: job.nextSendAt,
        lastSentAt: job.lastSentAt,
        lastError: job.lastError
        });
    });
}

function stopStreamerAutomationJob(streamerId, reason = "Stopped by user.") {
    const job = streamerAutomationJobs.get(Number(streamerId));
    if (!job) return false;
    const alreadyFailed = job.liveState === "error";
    if (job.timer) clearTimeout(job.timer);
    job.timer = null;
    job.running = false;
    job.armed = false;
    job.liveState = "stopped";
    job.nextSendAt = null;
    if (!alreadyFailed) finishRun(job.runId, job.sent, job.errors, reason);
    streamerAutomationJobs.delete(Number(streamerId));
    console.log(`[Auto @${job.channelSlug}] ${reason}`);
    return true;
}

function pickStreamerAutomationComment(job) {
    clearExpiredManualBurst(job);
    const manualBurstActive = Number(job.manualBurstUntil || 0) > Date.now();
    let commentPool = manualBurstActive && Array.isArray(job.manualBurstComments)
        ? job.manualBurstComments
        : job.comments;
    const accountPosition = job.accountIndex % job.accountIds.length;
    if (!manualBurstActive && job.distributionMode === "split") {
        commentPool = commentPool.filter((_, commentIndex) =>
            commentIndex % job.accountIds.length === accountPosition
        );
    }
    if (commentPool.length === 0) return "";
    // Burst mode intentionally allows random repeats. The active sender keeps
    // the whole burst before the scheduler rotates to the next sender.
    if (job.distributionMode === "burst" || Number(job.manualBurstUntil || 0) > Date.now()) {
        return commentPool[Math.floor(Math.random() * commentPool.length)];
    }
    if (job.mode === "sequential") {
        const indexKey = String(accountPosition);
        const currentIndex = job.distributionMode === "split"
            ? Number(job.accountSequentialIndexes[indexKey] || 0)
            : job.sequentialIndex;
        const message = commentPool[currentIndex % commentPool.length];
        if (job.distributionMode === "split") job.accountSequentialIndexes[indexKey] = currentIndex + 1;
        else job.sequentialIndex += 1;
        return message;
    }
    if (commentPool.length === 1) return commentPool[0];
    let message = commentPool[Math.floor(Math.random() * commentPool.length)];
    if (job.avoidRepeats && message === job.lastMessage) {
        const alternatives = commentPool.filter(item => item !== job.lastMessage);
        if (alternatives.length) message = alternatives[Math.floor(Math.random() * alternatives.length)];
    }
    return message;
}

function scheduleStreamerAutomationJob(job, delaySeconds) {
    if (!job.running || !job.armed) return;
    const delayMs = Math.max(1, Number(delaySeconds)) * 1000;
    job.nextSendAt = Date.now() + delayMs;
    job.timer = setTimeout(() => runStreamerAutomationJobOnce(job), delayMs);
}

function failStreamerAutomationJob(job, message) {
    if (job.timer) clearTimeout(job.timer);
    job.timer = null;
    job.running = false;
    job.armed = false;
    job.liveState = "error";
    job.nextSendAt = null;
    job.lastError = message;
    finishRun(job.runId, job.sent, job.errors, message);
    console.error(`[Auto @${job.channelSlug}] ${message}`);
}

async function runStreamerAutomationJobOnce(job) {
    job.timer = null;
    job.nextSendAt = null;
    if (!job.running || !job.armed || !streamerAutomationJobs.has(job.streamerId)) return;
    if (job.manualBurstOnly && Number(job.manualBurstUntil || 0) <= Date.now()) {
        stopStreamerAutomationJob(job.streamerId, "On-demand burst finished.");
        return;
    }
    clearExpiredManualBurst(job);

    const accountId = job.accountIds[job.accountIndex % job.accountIds.length];
    const account = getAccountById(accountId);
    const message = pickStreamerAutomationComment(job);
    if (!account || !message) {
        job.errors += 1;
        stopStreamerAutomationJob(job.streamerId, "An account or comment is unavailable.");
        return;
    }

    try {
        await sendWithRefreshRetry(account, job.broadcasterUserId, message);
        job.sent += 1;
        job.lastMessage = message;
        job.lastSentAt = Date.now();
        job.lastError = null;
        addRunMessage({
            runId: job.runId,
            accountId: account.id,
            accountName: account.name,
            channel: job.channelSlug,
            message,
            status: "sent",
            errorText: null
        });
        updateRunCounts(job.runId, job.sent, job.errors);
        console.log(`[Auto @${job.channelSlug}] ${account.name}: ${message}`);
        const manualBurstActive = Number(job.manualBurstUntil || 0) > Date.now();
        if (manualBurstActive) {
            if (job.burstRemaining > 1) {
                job.burstRemaining -= 1;
            }
            else {
                job.accountIndex = randomDifferentAccountIndex(job.accountIndex, job.accountIds.length);
                job.burstRemaining = job.manualBurstSize;
            }
            scheduleStreamerAutomationJob(job, job.manualBurstGapSeconds);
        }
        else if (job.distributionMode === "burst" && job.burstRemaining > 1) {
            job.burstRemaining -= 1;
            scheduleStreamerAutomationJob(job, job.burstGapSeconds);
        }
        else {
            clearExpiredManualBurst(job);
            job.accountIndex = randomDifferentAccountIndex(job.accountIndex, job.accountIds.length);
            job.burstRemaining = job.burstSize;
            const delay = job.minDelay + Math.floor(Math.random() * (job.maxDelay - job.minDelay + 1));
            scheduleStreamerAutomationJob(job, delay);
        }
    }
    catch (error) {
        job.errors += 1;
        const status = error.response ? error.response.status : 0;
        const errorMessage = error.response && error.response.data && error.response.data.message
            ? String(error.response.data.message)
            : String(error.message || "Unknown send error");
        job.lastError = `Send failed: ${errorMessage}`;
        job.burstRemaining = job.burstSize;
        console.error(`[Auto @${job.channelSlug}] ${job.lastError}`);
        addRunMessage({
            runId: job.runId,
            accountId: account.id,
            accountName: account.name,
            channel: job.channelSlug,
            message,
            status: "error",
            errorText: errorMessage
        });
        updateRunCounts(job.runId, job.sent, job.errors);
        if ((status === 401 || status === 403) && job.accountIds.length > 1) {
            job.accountIds = job.accountIds.filter(id => id !== accountId);
            job.accountIndex %= job.accountIds.length;
        }
        else if (status === 401 || status === 403) {
            failStreamerAutomationJob(job, "Sender authorization failed. Reconnect the account and enable auto-detect again.");
            return;
        }
        scheduleStreamerAutomationJob(job, Math.max(status === 429 ? 60 : job.minDelay, job.minDelay));
    }
}

async function checkAllStreamerAutomationJobs() {
    for (const job of streamerAutomationJobs.values()) {
        if (job.manualBurstOnly || Number(job.manualBurstUntil || 0) > Date.now()) continue;
        if (!job.armed || job.liveMonitorBusy || job.accountIds.length === 0) continue;
        job.liveMonitorBusy = true;
        try {
            let account = getAccountById(job.accountIds[0]);
            if (!account) {
                stopStreamerAutomationJob(job.streamerId, "Its monitoring account is unavailable.");
                continue;
            }
            account = await ensureFreshAccount(account);
            const livestream = await getLivestreamByBroadcasterId(account.access_token, job.broadcasterUserId);
            job.streamLive = Boolean(livestream);

            if (livestream) {
                const category = livestream.category || null;
                const categoryName = category && category.name ? String(category.name) : null;
                const tags = Array.isArray(livestream.custom_tags) ? livestream.custom_tags : [];
                updateStreamerStatus(job.streamerId, {
                    status: "live",
                    title: livestream.stream_title || livestream.title || null,
                    viewerCount: Number(livestream.viewer_count || livestream.viewers || 0),
                    categoryId: category && category.id,
                    categoryName,
                    tags
                });
            }

            if (livestream) {
                job.hasDetectedLive = true;
                job.liveState = "live";
                job.offlineSince = null;
                if (!job.running) {
                    job.running = true;
                    job.lastError = null;
                    scheduleStreamerAutomationJob(job, 1);
                }
            }
            else {
                if (!job.hasDetectedLive) {
                    job.liveState = "waiting";
                    job.offlineSince = null;
                    if (job.timer) clearTimeout(job.timer);
                    job.timer = null;
                    job.running = false;
                    job.nextSendAt = null;
                    continue;
                }
                if (!job.offlineSince) job.offlineSince = Date.now();
                const offlineSeconds = Math.floor((Date.now() - job.offlineSince) / 1000);
                job.liveState = offlineSeconds < job.offlineBufferSeconds ? "buffering" : "waiting";
                if (offlineSeconds >= job.offlineBufferSeconds && job.running) {
                    if (job.timer) clearTimeout(job.timer);
                    job.timer = null;
                    job.running = false;
                    job.nextSendAt = null;
                }
            }
        }
        catch (error) {
            job.errors += 1;
            job.lastError = `Live check failed: ${error.message || "Unknown error"}`;
            console.error(`[Auto @${job.channelSlug}] ${job.lastError}`);
            updateRunCounts(job.runId, job.sent, job.errors);
        }
        finally {
            job.liveMonitorBusy = false;
        }
    }
}


/*
========================================
ACCOUNT READINESS / ACCOUNT SLOTS
========================================
*/

app.get(
    "/api/account-slots",
    (req, res) => {
        try {
            res.json({
                success:
                    true,

                slots:
                    publicAccountSlots(
                        getAccountSlots()
                    )
            });
        }
        catch (error) {
            console.error(
                "Account slot list error:",
                error
            );

            res.status(500).json({
                success:
                    false,

                error:
                    "Could not load account readiness."
            });
        }
    }
);


app.post(
    "/api/account-slots",
    (req, res) => {
        try {
            const label =
                String(
                    req.body.label ||
                    ""
                ).trim();

            const clientId =
                String(
                    req.body.clientId ||
                    ""
                ).trim();

            const clientSecret =
                String(
                    req.body.clientSecret ||
                    ""
                ).trim();

            const redirectUri =
                normalizeRedirectUri(
                    req.body.redirectUri
                );

            if (
                !label ||
                label.length > 50
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Account label must contain 1 to 50 characters."
                });
            }

            if (!clientId) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Enter the Kick Developer App Client ID."
                });
            }

            if (!clientSecret) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Enter the Kick Developer App Client Secret."
                });
            }

            if (
                clientId.length > 300 ||
                clientSecret.length > 500 ||
                redirectUri.length > 1000
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "One or more credential fields are too long."
                });
            }

            let id;

            try {
                id =
                    createAccountSlot({
                        label,

                        clientIdEncrypted:
                            encryptSecret(
                                clientId
                            ),

                        clientSecretEncrypted:
                            encryptSecret(
                                clientSecret
                            ),

                        redirectUri:
                            redirectUri
                    });
            }
            catch (databaseError) {
                if (
                    String(
                        databaseError.message ||
                        ""
                    ).includes(
                        "UNIQUE constraint failed"
                    )
                ) {
                    return res.status(409).json({
                        success:
                            false,

                        error:
                            "That account label is already in use."
                    });
                }

                throw databaseError;
            }

            res.json({
                success:
                    true,

                slot:
                    publicAccountSlot(
                        getAccountSlotById(
                            id
                        )
                    )
            });
        }
        catch (error) {
            console.error(
                "Create account slot error:",
                error
            );

            res.status(500).json({
                success:
                    false,

                error:
                    "Could not create the account."
            });
        }
    }
);


app.patch(
    "/api/account-slots/:id",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            const current =
                getAccountSlotById(
                    id
                );

            if (!current) {
                return res.status(404).json({
                    success:
                        false,

                    error:
                        "Account slot not found."
                });
            }

            const label =
                String(
                    req.body.label !==
                        undefined
                        ? req.body.label
                        : current.label
                ).trim();

            const enabled =
                req.body.enabled !==
                    undefined
                    ? Boolean(
                        req.body.enabled
                    )
                    : Boolean(
                        current.enabled
                    );

            const clientIdInput =
                req.body.clientId !==
                    undefined
                    ? String(
                        req.body.clientId ||
                        ""
                    ).trim()
                    : null;

            const clientSecretInput =
                req.body.clientSecret !==
                    undefined
                    ? String(
                        req.body.clientSecret ||
                        ""
                    ).trim()
                    : null;

            const redirectUriInput =
                req.body.redirectUri !==
                    undefined
                    ? normalizeRedirectUri(
                        req.body.redirectUri
                    )
                    : null;

            if (
                !label ||
                label.length > 50
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Account label must contain 1 to 50 characters."
                });
            }

            if (
                clientIdInput !==
                    null &&
                !clientIdInput
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Client ID cannot be empty."
                });
            }

            if (
                clientIdInput &&
                clientIdInput.length > 300
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Client ID is too long."
                });
            }

            if (
                clientSecretInput &&
                clientSecretInput.length > 500
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Client Secret is too long."
                });
            }

            try {
                updateAccountSlot(
                    id,
                    {
                        label,
                        enabled
                    }
                );

                const credentialPatch = {};

                if (
                    clientIdInput !==
                    null
                ) {
                    credentialPatch.clientIdEncrypted =
                        encryptSecret(
                            clientIdInput
                        );
                }

                /*
                Blank Client Secret on Edit means:
                keep the already-saved secret.
                */
                if (
                    clientSecretInput
                ) {
                    credentialPatch.clientSecretEncrypted =
                        encryptSecret(
                            clientSecretInput
                        );
                }

                if (
                    redirectUriInput !==
                    null
                ) {
                    credentialPatch.redirectUri =
                        redirectUriInput;
                }

                if (
                    Object.keys(
                        credentialPatch
                    ).length > 0
                ) {
                    updateAccountSlotCredentials(
                        id,
                        credentialPatch
                    );
                }
            }
            catch (databaseError) {
                if (
                    String(
                        databaseError.message ||
                        ""
                    ).includes(
                        "UNIQUE constraint failed"
                    )
                ) {
                    return res.status(409).json({
                        success:
                            false,

                        error:
                            "That account label is already in use."
                    });
                }

                throw databaseError;
            }

            res.json({
                success:
                    true,

                slot:
                    publicAccountSlot(
                        getAccountSlotById(
                            id
                        )
                    )
            });
        }
        catch (error) {
            console.error(
                "Update account slot error:",
                error
            );

            res.status(500).json({
                success:
                    false,

                error:
                    "Could not update the account."
            });
        }
    }
);


app.delete(
    "/api/account-slots/:id",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            const current =
                getAccountSlotById(
                    id
                );

            if (!current) {
                return res.status(404).json({
                    success:
                        false,

                    error:
                        "Account slot not found."
                });
            }

            if (
                commenter.running &&
                current.account_id &&
                (
                    commenter.accountId === current.account_id ||
                    commenter.accountIds.includes(Number(current.account_id))
                )
            ) {
                return res.status(409).json({
                    success:
                        false,

                    error:
                        "Stop the commenter before deleting its active account slot."
                });
            }

            deleteAccountSlot(
                id
            );

            res.json({
                success:
                    true
            });
        }
        catch (error) {
            console.error(
                "Delete account slot error:",
                error
            );

            res.status(500).json({
                success:
                    false,

                error:
                    "Could not delete the account slot."
            });
        }
    }
);


/*
========================================
STREAMERS + COMMENT DISTRIBUTION
========================================
*/

async function getAnyConnectedAccountForApi() {
    const slots =
        getConnectedAccountSlots();

    if (
        slots.length === 0
    ) {
        throw new Error(
            "Connect at least one Kick account first."
        );
    }

    let account =
        getAccountById(
            slots[0].account_id
        );

    account =
        await ensureFreshAccount(
            account
        );

    return account;
}


async function refreshNewStreamerStatus(
    streamer
) {
    const assigned =
        streamer.assigned_accounts ||
        [];

    let account = null;

    if (
        assigned.length > 0 &&
        assigned[0].account_id
    ) {
        account =
            getAccountById(
                assigned[0].account_id
            );
    }

    if (!account) {
        account =
            await getAnyConnectedAccountForApi();
    }
    else {
        account =
            await ensureFreshAccount(
                account
            );
    }

    const channel =
        await getChannelBySlug(
            account.access_token,
            streamer.slug
        );

    if (!channel) {
        updateStreamerStatus(
            streamer.id,
            {
                status:
                    "not_found",

                title:
                    null,

                viewerCount:
                    null,

                categoryId:
                    null,

                categoryName:
                    null,

                tags:
                    []
            }
        );

        return;
    }

    const livestream =
        await getLivestreamByBroadcasterId(
            account.access_token,
            channel.broadcaster_user_id
        );

    const category =
        (livestream && livestream.category) ||
        channel.category ||
        null;

    const tags =
        (livestream && Array.isArray(livestream.custom_tags)
            ? livestream.custom_tags
            : null) ||
        (Array.isArray(channel.custom_tags)
            ? channel.custom_tags
            : []);

    if (!livestream) {
        updateStreamerStatus(
            streamer.id,
            {
                status:
                    "offline",

                title:
                    null,

                viewerCount:
                    0,

                categoryId:
                    category && category.id,

                categoryName:
                    category && category.name,

                tags
            }
        );

        return;
    }

    updateStreamerStatus(
        streamer.id,
        {
            status:
                "live",

            title:
                livestream.stream_title ||
                livestream.title ||
                null,

            viewerCount:
                Number(
                    livestream.viewer_count ||
                    livestream.viewers ||
                    channel.viewer_count ||
                    0
                ),

            categoryId:
                category && category.id,

            categoryName:
                category && category.name,

            tags
        }
    );
}


app.get(
    "/api/streamers",
    (req, res) => {
        try {
            res.json({
                success:
                    true,

                streamers:
                    getStreamers()
            });
        }
        catch (error) {
            console.error(
                "Streamer list error:",
                error
            );

            res.status(500).json({
                success:
                    false,

                error:
                    "Could not load streamers."
            });
        }
    }
);

app.get("/api/presets", (req, res) => {
    try {
        res.json({ success: true, presets: getPresets() });
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Could not load presets." });
    }
});

app.post("/api/presets", (req, res) => {
    try {
        const presetId = Number(req.body.id || 0);
        const name = String(req.body.name || "").trim();
        const presetType = req.body.presetType === "burst" ? "burst" : "regular";
        const comments = Array.isArray(req.body.comments)
            ? req.body.comments.map(item => String(item).trim()).filter(Boolean)
            : [];
        if (!name) return res.status(400).json({ success: false, error: "Enter a preset name." });
        if (comments.length === 0) return res.status(400).json({ success: false, error: "Add at least one comment." });
        if (presetId > 0 && !getPresetById(presetId)) {
            return res.status(404).json({ success: false, error: "Preset not found." });
        }

        const saved = savePreset({
            id: presetId || null,
            name,
            preset_type: presetType,
            comments,
            mode: req.body.mode,
            distribution_mode: presetType === "burst"
                ? "burst"
                : ["rotate", "split"].includes(req.body.distributionMode)
                ? req.body.distributionMode
                : "rotate",
            burst_size: Math.max(1, Math.min(10, Number(req.body.burstSize) || 3)),
            burst_gap_seconds: Math.max(3, Math.min(30, Number(req.body.burstGapSeconds) || 3)),
            avoid_repeats: req.body.avoidRepeats !== false,
            min_delay: Math.max(5, Number(req.body.minDelay) || 5),
            max_delay: Math.max(5, Number(req.body.maxDelay) || 5)
        });
        const savedPreset = getPresetById(saved.id);
        const hotReloadedJobs = hotReloadPresetForActiveJobs(saved.id, "Preset saved; live job updated");
        res.json({ success: true, preset: savedPreset, hotReloadedJobs });
    }
    catch (error) {
        if (String(error.message || "").includes("UNIQUE constraint failed")) {
            return res.status(409).json({ success: false, error: "A preset with that name already exists." });
        }
        res.status(500).json({ success: false, error: "Could not save preset." });
    }
});

app.delete("/api/presets/:id", (req, res) => {
    try {
        deletePreset(Number(req.params.id));
        res.json({ success: true });
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Could not delete preset." });
    }
});

app.patch("/api/streamers/:id/automation", (req, res) => {
    try {
        const id = Number(req.params.id);
        const accountSlotId = Number(req.body.accountSlotId || 0);
        const presetId = Number(req.body.presetId || 0);
        const offlineBufferSeconds = Number(req.body.offlineBufferSeconds || 180);

        const streamer = getStreamerById(id);
        const slot = getAccountSlotById(accountSlotId);
        const preset = getPresetById(presetId);

        if (!streamer) return res.status(404).json({ success: false, error: "Streamer not found." });
        if (!slot || !slot.connected || !slot.enabled) {
            return res.status(400).json({ success: false, error: "Choose one connected, enabled account." });
        }
        if (!preset || preset.preset_type === "burst") return res.status(400).json({ success: false, error: "Choose a regular comment preset." });
        if (offlineBufferSeconds < 30 || offlineBufferSeconds > 1800) {
            return res.status(400).json({ success: false, error: "Buffer must be between 30 and 1800 seconds." });
        }

        updateStreamerAutomation(id, {
            accountSlotId,
            presetId,
            autoCommentEnabled: req.body.autoCommentEnabled === true,
            offlineBufferSeconds
        });

        const activeJob = streamerAutomationJobs.get(id);
        let hotReloaded = false;
        if (activeJob) {
            activeJob.offlineBufferSeconds = Math.floor(offlineBufferSeconds);
            hotReloaded = applyPresetToAutomationJob(
                activeJob,
                preset,
                "Streamer preset changed; active commenting updated without restart"
            );
        }

        res.json({ success: true, streamer: getStreamerById(id), hotReloaded });
    }
    catch (error) {
        console.error("Streamer automation update error:", error);
        res.status(500).json({ success: false, error: "Could not save streamer automation." });
    }
});

app.patch("/api/streamers/:id/accounts", (req, res) => {
    try {
        const id = Number(req.params.id);
        const slotIds = Array.isArray(req.body.slotIds)
            ? [...new Set(req.body.slotIds.map(Number))]
            : [];
        const activeSlotIds = Array.isArray(req.body.activeSlotIds)
            ? [...new Set(req.body.activeSlotIds.map(Number))]
            : [Number(req.body.activeSlotId)].filter(Number.isInteger);

        if (!getStreamerById(id)) {
            return res.status(404).json({ success: false, error: "Streamer not found." });
        }

        if (
            slotIds.length === 0 ||
            activeSlotIds.length === 0 ||
            activeSlotIds.some(slotId => !slotIds.includes(slotId))
        ) {
            return res.status(400).json({
                success: false,
                error: "Select at least one account and designate one or more active senders."
            });
        }

        const slots = slotIds.map(slotId => getAccountSlotById(slotId));
        if (slots.some(slot => !slot || !slot.connected || !slot.enabled)) {
            return res.status(400).json({
                success: false,
                error: "Only connected, enabled accounts can be associated."
            });
        }

        const streamer = replaceStreamerAccounts(id, slotIds, activeSlotIds);
        res.json({ success: true, streamer });
    }
    catch (error) {
        console.error("Streamer account assignment error:", error);
        res.status(500).json({ success: false, error: "Could not save streamer accounts." });
    }
});

autoStartStreamerHandler = async (req, res) => {
    try {
        const streamerId = Number(req.params.id);
        const streamer = getStreamerById(streamerId);
        if (!streamer) return res.status(404).json({ success: false, error: "Streamer not found." });
        if (streamerAutomationJobs.has(streamerId)) {
            return res.status(409).json({ success: false, error: "Auto-detect is already enabled for this streamer." });
        }

        const requestedPresetId = Number(req.body.presetId || streamer.preset_id);
        const requestedOfflineBuffer = Number(
            req.body.offlineBufferSeconds || streamer.offline_buffer_seconds || 180
        );
        const activeSlots = (streamer.assigned_accounts || [])
            .filter(item => item.is_active_sender && item.account_id && item.enabled);
        const preset = getPresetById(requestedPresetId);
        if (activeSlots.length === 0) {
            return res.status(400).json({ success: false, error: "Choose at least one connected, enabled active sender." });
        }
        if (!preset || preset.preset_type === "burst" || !Array.isArray(preset.comments) || preset.comments.length === 0) {
            return res.status(400).json({ success: false, error: "Choose a regular comment preset." });
        }
        if (requestedOfflineBuffer < 30 || requestedOfflineBuffer > 1800) {
            return res.status(400).json({ success: false, error: "Buffer must be between 30 and 1800 seconds." });
        }

        // Persist exactly the setup used to create this job. This prevents an
        // auto-start click from using a stale cached preset when several
        // streamer rows are configured independently.
        updateStreamerAutomation(streamerId, {
            accountSlotId: streamer.account_slot_id,
            presetId: requestedPresetId,
            autoCommentEnabled: true,
            offlineBufferSeconds: requestedOfflineBuffer
        });

        const freshAccounts = [];
        for (const slot of activeSlots) {
            freshAccounts.push(await ensureFreshAccount(getAccountById(Number(slot.account_id))));
        }
        const channel = await getChannelBySlug(freshAccounts[0].access_token, streamer.slug);
        if (!channel) return res.status(404).json({ success: false, error: "Kick channel was not found." });

        const job = {
            streamerId,
            presetId: requestedPresetId,
            channelSlug: channel.slug || streamer.slug,
            broadcasterUserId: channel.broadcaster_user_id,
            accountIds: freshAccounts.map(account => Number(account.id)),
            allAccountIds: freshAccounts.map(account => Number(account.id)),
            accountIndex: Math.floor(Math.random() * Math.max(freshAccounts.length, 1)),
            comments: [...preset.comments],
            presetName: preset.name || null,
            mode: preset.mode === "sequential" ? "sequential" : "random",
            distributionMode: ["rotate", "split", "burst"].includes(preset.distribution_mode)
                ? preset.distribution_mode
                : "rotate",
            burstSize: Math.max(1, Math.min(10, Number(preset.burst_size) || 3)),
            burstGapSeconds: Math.max(3, Math.min(30, Number(preset.burst_gap_seconds) || 3)),
            burstRemaining: Math.max(1, Math.min(10, Number(preset.burst_size) || 3)),
            avoidRepeats: preset.avoid_repeats !== false,
            sequentialIndex: 0,
            accountSequentialIndexes: {},
            lastMessage: "",
            minDelay: Math.max(5, Number(preset.min_delay) || 5),
            maxDelay: Math.max(5, Number(preset.max_delay) || 5),
            offlineBufferSeconds: Math.floor(requestedOfflineBuffer),
            offlineSince: null,
            hasDetectedLive: false,
            running: false,
            armed: true,
            streamLive: null,
            liveState: "checking",
            liveMonitorBusy: false,
            timer: null,
            nextSendAt: null,
            sent: 0,
            errors: 0,
            lastSentAt: null,
            lastError: null,
            manualBurstUntil: null,
            manualBurstComments: null,
            manualBurstPresetId: null,
            manualBurstPresetName: null,
            manualBurstSize: null,
            manualBurstGapSeconds: null,
            runId: null
        };
        if (job.distributionMode === "split" && job.accountIds.length > job.comments.length) {
            job.accountIds = job.accountIds.slice(0, job.comments.length);
        }
        job.runId = createRun({
            streamerId,
            accountId: freshAccounts.length === 1 ? freshAccounts[0].id : null,
            accountName: freshAccounts.length === 1
                ? freshAccounts[0].name
                : `${freshAccounts.length} active senders`,
            accountLabel: "Streamer auto-detect",
            channel: job.channelSlug,
            mode: `${job.mode}/${job.distributionMode}`,
            minDelay: job.minDelay,
            maxDelay: job.maxDelay,
            commentCount: job.comments.length
        });
        streamerAutomationJobs.set(streamerId, job);
        await checkAllStreamerAutomationJobs();
        res.json({ success: true, job: getPublicStreamerAutomationJobs().find(item => item.streamerId === streamerId) });
    }
    catch (error) {
        console.error("Start streamer automation error:", error);
        res.status(500).json({ success: false, error: error.message || "Could not enable auto-detect." });
    }
};
app.post("/api/streamers/:id/auto-start", autoStartStreamerHandler);

let autoDetectReconcileBusy = false;
async function reconcileSavedAutoDetect() {
    if (autoDetectReconcileBusy) return;
    autoDetectReconcileBusy = true;
    try {
        for (const streamer of getStreamers()) {
            if (!streamer.auto_comment_enabled || streamerAutomationJobs.has(Number(streamer.id))) continue;
            if (!streamer.preset_id || !(streamer.assigned_accounts || []).some(item => item.is_active_sender && item.account_id && item.enabled)) continue;
            try {
                await invokeAutoStartStreamer(streamer.id, {
                    presetId: streamer.preset_id,
                    offlineBufferSeconds: streamer.offline_buffer_seconds || 180
                });
            }
            catch (error) {
                console.warn(`[Auto @${streamer.slug}] Saved auto-detect could not be armed: ${error.message}`);
            }
        }
    }
    finally {
        autoDetectReconcileBusy = false;
    }
}

app.post("/api/streamers/:id/auto-stop", (req, res) => {
    const streamerId = Number(req.params.id);
    const streamer = getStreamerById(streamerId);
    if (!streamer) return res.status(404).json({ success: false, error: "Streamer not found." });
    stopStreamerAutomationJob(streamerId);
    updateStreamerAutomation(streamerId, {
        accountSlotId: streamer.account_slot_id,
        presetId: streamer.preset_id,
        autoCommentEnabled: false,
        offlineBufferSeconds: streamer.offline_buffer_seconds
    });
    res.json({ success: true, jobs: getPublicStreamerAutomationJobs() });
});

app.post("/api/streamers/:id/burst", async (req, res) => {
    try {
        const streamerId = Number(req.params.id);
        const durationSeconds = Math.floor(Number(req.body.durationSeconds));
        const presetId = Number(req.body.presetId);
        const streamer = getStreamerById(streamerId);
        const burstPreset = getPresetById(presetId);

        if (!streamer) return res.status(404).json({ success: false, error: "Streamer not found." });
        if (!Number.isInteger(durationSeconds) || durationSeconds < 5 || durationSeconds > 300) {
            return res.status(400).json({
                success: false,
                error: "Burst duration must be between 5 and 300 seconds."
            });
        }
        if (!burstPreset || burstPreset.preset_type !== "burst" || !Array.isArray(burstPreset.comments) || burstPreset.comments.length === 0) {
            return res.status(400).json({
                success: false,
                error: "Choose a burst preset containing at least one comment."
            });
        }

        let job = streamerAutomationJobs.get(streamerId);
        if (!job) {
            const assignedSlots = (streamer.assigned_accounts || [])
                .filter(item => item.is_active_sender && item.account_id && item.enabled);
            const availableSlots = assignedSlots.length > 0
                ? assignedSlots
                : getConnectedAccountSlots().filter(slot => slot.enabled && slot.account_id);
            if (availableSlots.length === 0) {
                return res.status(409).json({
                    success: false,
                    error: "Connect at least one sender account before starting a burst."
                });
            }

            const freshAccounts = [];
            for (const slot of availableSlots) {
                freshAccounts.push(await ensureFreshAccount(getAccountById(Number(slot.account_id))));
            }
            const channel = await getChannelBySlug(freshAccounts[0].access_token, streamer.slug);
            if (!channel) return res.status(404).json({ success: false, error: "Kick channel was not found." });

            job = {
                streamerId,
                presetId: Number(burstPreset.id),
                channelSlug: channel.slug || streamer.slug,
                broadcasterUserId: channel.broadcaster_user_id,
                accountIds: freshAccounts.map(account => Number(account.id)),
                allAccountIds: freshAccounts.map(account => Number(account.id)),
                accountIndex: Math.floor(Math.random() * freshAccounts.length),
                comments: [...burstPreset.comments],
                presetName: burstPreset.name,
                mode: "random",
                distributionMode: "burst",
                burstSize: Math.max(1, Math.min(10, Number(burstPreset.burst_size) || 3)),
                burstGapSeconds: Math.max(3, Math.min(30, Number(burstPreset.burst_gap_seconds) || 3)),
                burstRemaining: Math.max(1, Math.min(10, Number(burstPreset.burst_size) || 3)),
                avoidRepeats: false,
                sequentialIndex: 0,
                accountSequentialIndexes: {},
                lastMessage: "",
                minDelay: 5,
                maxDelay: 5,
                offlineBufferSeconds: 0,
                offlineSince: null,
                hasDetectedLive: false,
                running: true,
                armed: true,
                streamLive: null,
                liveState: "burst",
                liveMonitorBusy: false,
                timer: null,
                nextSendAt: null,
                sent: 0,
                errors: 0,
                lastSentAt: null,
                lastError: null,
                manualBurstOnly: true,
                manualBurstUntil: null,
                manualBurstComments: null,
                manualBurstPresetId: null,
                manualBurstPresetName: null,
                manualBurstSize: null,
                manualBurstGapSeconds: null,
                runId: null
            };
            job.runId = createRun({
                streamerId,
                accountId: freshAccounts.length === 1 ? freshAccounts[0].id : null,
                accountName: freshAccounts.length === 1 ? freshAccounts[0].name : `${freshAccounts.length} burst senders`,
                accountLabel: "On-demand burst",
                channel: job.channelSlug,
                mode: "random/burst",
                minDelay: job.burstGapSeconds,
                maxDelay: job.burstGapSeconds,
                commentCount: burstPreset.comments.length
            });
            streamerAutomationJobs.set(streamerId, job);
        }

        job.running = true;
        job.armed = true;

        if (job.timer) clearTimeout(job.timer);
        job.timer = null;
        job.nextSendAt = null;
        job.manualBurstUntil = Date.now() + durationSeconds * 1000;
        job.manualBurstComments = [...burstPreset.comments];
        job.manualBurstPresetId = Number(burstPreset.id);
        job.manualBurstPresetName = burstPreset.name;
        job.manualBurstSize = Math.max(1, Math.min(10, Number(burstPreset.burst_size) || 3));
        job.manualBurstGapSeconds = Math.max(3, Math.min(30, Number(burstPreset.burst_gap_seconds) || 3));
        job.burstRemaining = job.manualBurstSize;
        job.lastError = null;
        scheduleStreamerAutomationJob(job, 1);

        res.json({
            success: true,
            durationSeconds,
            presetId: job.manualBurstPresetId,
            presetName: job.manualBurstPresetName,
            burstUntil: job.manualBurstUntil,
            job: getPublicStreamerAutomationJobs().find(item => item.streamerId === streamerId)
        });
    }
    catch (error) {
        console.error("On-demand streamer burst error:", error);
        res.status(500).json({ success: false, error: "Could not start the streamer burst." });
    }
});

app.post("/api/streamers/auto-stop-all", (req, res) => {
    [...streamerAutomationJobs.keys()].forEach(streamerId => stopStreamerAutomationJob(streamerId, "Emergency stop."));
    res.json({ success: true, jobs: [] });
});


app.post(
    "/api/streamers",
    async (req, res) => {
        try {
            const requestedSlug =
                normalizeChannelSlug(
                    req.body.slug
                );

            if (!requestedSlug) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Enter a Kick streamer."
                });
            }

            const account =
                await getAnyConnectedAccountForApi();

            const channel =
                await getChannelBySlug(
                    account.access_token,
                    requestedSlug
                );

            if (!channel) {
                return res.status(404).json({
                    success:
                        false,

                    error:
                        "Kick streamer was not found."
                });
            }

            let id;

            try {
                id =
                    createStreamer(
                        channel.slug ||
                        requestedSlug
                    );
            }
            catch (databaseError) {
                if (
                    String(
                        databaseError.message ||
                        ""
                    ).includes(
                        "UNIQUE constraint failed"
                    )
                ) {
                    return res.status(409).json({
                        success:
                            false,

                        error:
                            "That streamer is already added."
                    });
                }

                throw databaseError;
            }

            try {
                await refreshNewStreamerStatus(
                    getStreamerById(
                        id
                    )
                );
            }
            catch (statusError) {
                console.error(
                    "Initial streamer status error:",
                    statusError.response
                        ? statusError.response.data
                        : statusError.message
                );
            }

            res.json({
                success:
                    true,

                streamer:
                    getStreamerById(
                        id
                    )
            });
        }
        catch (error) {
            console.error(
                "Create streamer error:",
                error.response
                    ? error.response.data
                    : error.message
            );

            res.status(
                error.response
                    ? error.response.status
                    : 500
            ).json({
                success:
                    false,

                error:
                    error.message ||
                    "Could not add the streamer."
            });
        }
    }
);


app.delete(
    "/api/streamers/:id",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            stopStreamerAutomationJob(id, "The streamer was deleted.");

            const result =
                deleteStreamer(
                    id
                );

            if (
                result.changes === 0
            ) {
                return res.status(404).json({
                    success:
                        false,

                    error:
                        "Streamer not found."
                });
            }

            res.json({
                success:
                    true
            });
        }
        catch (error) {
            console.error(
                "Delete streamer error:",
                error
            );

            res.status(500).json({
                success:
                    false,

                error:
                    "Could not delete the streamer."
            });
        }
    }
);


app.post(
    "/api/streamers/distribute-accounts",
    (req, res) => {
        try {
            const result =
                distributeAccountsAcrossStreamers();

            res.json({
                success:
                    true,

                result,

                streamers:
                    getStreamers()
            });
        }
        catch (error) {
            res.status(400).json({
                success:
                    false,

                error:
                    error.message
            });
        }
    }
);


app.get(
    "/api/streamers/:id/comments",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            res.json({
                success:
                    true,

                comments:
                    getStreamerComments(
                        id
                    )
            });
        }
        catch (error) {
            res.status(500).json({
                success:
                    false,

                error:
                    "Could not load comments."
            });
        }
    }
);


app.post(
    "/api/streamers/:id/ai-comments",
    async (req, res) => {
        return res.status(410).json({
            success: false,
            error: "AI comment generation has been removed."
        });

        /* Legacy handler is unreachable and can be discarded safely after
           any older server process has been restarted. */
        try {
            const id =
                Number(
                    req.params.id
                );

            const streamer =
                getStreamerById(
                    id
                );

            if (!streamer) {
                return res.status(404).json({
                    success:
                        false,

                    error:
                        "Streamer not found."
                });
            }

            const requestedCount =
                Math.max(
                    5,
                    Math.min(
                        200,
                        Number(req.body.count) || 50
                    )
                );

            const style =
                String(
                    req.body.style || "mixed"
                )
                    .trim()
                    .toLowerCase();

            const assigned =
                streamer.assigned_accounts ||
                [];

            let account = null;

            const assignedConnected =
                assigned.find(
                    item => item.account_id
                );

            if (assignedConnected) {
                account =
                    getAccountById(
                        assignedConnected.account_id
                    );
            }

            if (account) {
                account =
                    await ensureFreshAccount(
                        account
                    );
            }
            else {
                account =
                    await getAnyConnectedAccountForApi();
            }

            const channel =
                await getChannelBySlug(
                    account.access_token,
                    streamer.slug
                );

            if (!channel) {
                return res.status(404).json({
                    success:
                        false,

                    error:
                        "Kick could not find this streamer."
                });
            }

            const livestream =
                await getLivestreamByBroadcasterId(
                    account.access_token,
                    channel.broadcaster_user_id
                );

            const category =
                (livestream && livestream.category) ||
                channel.category ||
                null;

            const tags =
                (livestream && Array.isArray(livestream.custom_tags)
                    ? livestream.custom_tags
                    : null) ||
                (Array.isArray(channel.custom_tags)
                    ? channel.custom_tags
                    : []);

            const title =
                (livestream && (
                    livestream.stream_title ||
                    livestream.title
                )) ||
                streamer.last_title ||
                null;

            const viewerCount =
                livestream
                    ? Number(
                        livestream.viewer_count ||
                        livestream.viewers ||
                        channel.viewer_count ||
                        0
                    )
                    : 0;

            updateStreamerStatus(
                id,
                {
                    status:
                        livestream ? "live" : "offline",

                    title:
                        livestream ? title : null,

                    viewerCount,

                    categoryId:
                        category && category.id,

                    categoryName:
                        category && category.name,

                    tags
                }
            );

            const generation =
                await generateAiComments({
                    slug:
                        streamer.slug,

                    category:
                        category && category.name,

                    title,

                    tags,

                    channelDescription:
                        channel.channel_description ||
                        channel.description ||
                        "",

                    count:
                        requestedCount,

                    style
                });

            res.json({
                success:
                    true,

                category:
                    (category && category.name) ||
                    generation.category ||
                    "Unknown",

                categorySource:
                    category && category.name
                        ? "kick"
                        : "ai_inferred",

                title:
                    title || "",

                tags,

                status:
                    livestream ? "live" : "offline",

                model:
                    generation.model,

                requestedCount:
                    generation.requestedCount,

                count:
                    generation.comments.length,

                comments:
                    generation.comments
            });
        }
        catch (error) {
            console.error(
                "AI comment generation error:",
                error.response
                    ? error.response.data
                    : error.message
            );

            const status =
                error.code === "AI_NOT_CONFIGURED"
                    ? 400
                    : 500;

            res.status(status).json({
                success:
                    false,

                error:
                    error.message ||
                    "Could not generate AI comments."
            });
        }
    }
);


app.post(
    "/api/streamers/:id/comments",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            const streamer =
                getStreamerById(
                    id
                );

            if (!streamer) {
                return res.status(404).json({
                    success:
                        false,

                    error:
                        "Streamer not found."
                });
            }

            let comments =
                req.body.comments;

            if (
                typeof comments ===
                "string"
            ) {
                comments =
                    comments
                        .split(/\r?\n/)
                        .map(
                            item =>
                                item.trim()
                        )
                        .filter(Boolean);
            }

            if (
                !Array.isArray(
                    comments
                )
            ) {
                comments = [];
            }

            comments =
                comments
                    .map(
                        item =>
                            String(item)
                                .trim()
                    )
                    .filter(Boolean);

            if (
                comments.length === 0
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Paste at least one comment."
                });
            }

            if (
                comments.length > 2000
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Use at most 2000 comments per streamer."
                });
            }

            if (
                comments.some(
                    comment =>
                        comment.length > 500
                )
            ) {
                return res.status(400).json({
                    success:
                        false,

                    error:
                        "Every comment must be 500 characters or less."
                });
            }

            replaceStreamerComments(
                id,
                comments
            );

            res.json({
                success:
                    true,

                count:
                    comments.length
            });
        }
        catch (error) {
            console.error(
                "Save streamer comments error:",
                error
            );

            res.status(500).json({
                success:
                    false,

                error:
                    "Could not save streamer comments."
            });
        }
    }
);


app.post(
    "/api/streamers/:id/distribute-comments",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            const distribution =
                distributeStreamerComments(
                    id
                );

            res.json({
                success:
                    true,

                distribution
            });
        }
        catch (error) {
            res.status(400).json({
                success:
                    false,

                error:
                    error.message
            });
        }
    }
);


app.get(
    "/api/streamers/:id/distribution",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            res.json({
                success:
                    true,

                distribution:
                    getStreamerDistribution(
                        id
                    )
            });
        }
        catch (error) {
            res.status(500).json({
                success:
                    false,

                error:
                    "Could not load comment distribution."
            });
        }
    }
);


app.post(
    "/api/streamers/refresh",
    async (req, res) => {
        const streamers =
            getStreamers();

        for (
            const streamer
            of streamers
        ) {
            try {
                await refreshNewStreamerStatus(
                    streamer
                );
            }
            catch (error) {
                console.error(
                    `Streamer refresh error for ${streamer.slug}:`,
                    error.response
                        ? error.response.data
                        : error.message
                );
            }
        }

        res.json({
            success:
                true,

            streamers:
                getStreamers()
        });
    }
);

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        status: "online"
    });
});

app.get("/api/accounts", (req, res) => {
    try {
        res.json({
            success: true,
            accounts: getAccounts()
        });
    } catch (error) {
        console.error(
            "Account list error:",
            error
        );

        res.status(500).json({
            success: false,
            error: "Could not load accounts."
        });
    }
});


app.patch(
    "/api/accounts/:id/profile",
    (req, res) => {
        try {
            const id =
                Number(
                    req.params.id
                );

            if (
                !Number.isInteger(id) ||
                id <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Invalid account ID."
                });
            }

            const account =
                getAccountById(id);

            if (!account) {
                return res.status(404).json({
                    success: false,
                    error:
                        "Account not found."
                });
            }

            const label =
                String(
                    req.body.label || ""
                ).trim();

            if (
                label.length > 40
            ) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Account label can be at most 40 characters."
                });
            }

            updateAccountLabel(
                id,
                label ||
                    null
            );

            res.json({
                success: true
            });
        }
        catch (error) {
            console.error(
                "Account profile update error:",
                error
            );

            res.status(500).json({
                success: false,
                error:
                    "Could not update the account label."
            });
        }
    }
);

app.delete("/api/accounts/:id", (req, res) => {
    try {
        const id =
            Number(req.params.id);

        if (
            !Number.isInteger(id) ||
            id <= 0
        ) {
            return res.status(400).json({
                success: false,
                error: "Invalid account ID."
            });
        }

        if (
            commenter.running &&
            (
                commenter.accountId === id ||
                commenter.accountIds.includes(id)
            )
        ) {
            return res.status(409).json({
                success: false,
                error:
                    "Stop the commenter before removing the active account."
            });
        }

        const result =
            deleteAccount(id);

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                error: "Account not found."
            });
        }

        res.json({
            success: true
        });
    } catch (error) {
        console.error(
            "Delete account error:",
            error
        );

        res.status(500).json({
            success: false,
            error: "Could not remove account."
        });
    }
});

app.get(
    "/auth/kick",
    (req, res) => {
        try {
            const slotId =
                Number(
                    req.query.slotId ||
                    0
                );

            if (
                !Number.isInteger(
                    slotId
                ) ||
                slotId <= 0
            ) {
                return res.redirect(
                    "/?error=select_account_slot"
                );
            }

            const slot =
                getAccountSlotById(
                    slotId
                );

            if (!slot) {
                return res.redirect(
                    "/?error=slot_not_found"
                );
            }

            const credentials =
                getSlotCredentials(
                    slot
                );

            const state =
                generateRandomString(32);

            const {
                codeVerifier,
                codeChallenge
            } = generatePKCE();

            req.session.kickOAuth = {
                state,
                codeVerifier,

                createdAt:
                    Date.now(),

                slotId:
                    slotId
            };

            const authorizationUrl =
                createAuthorizationUrl({
                    clientId:
                        credentials.clientId,

                    redirectUri:
                        credentials.redirectUri,

                    state,

                    codeChallenge
                });

            res.redirect(
                authorizationUrl
            );
        }
        catch (error) {
            console.error(
                "OAuth start error:",
                error
            );

            res.redirect(
                "/?error=oauth_start"
            );
        }
    }
);

app.get(
    "/auth/kick/callback",
    async (req, res) => {
        try {
            const {
                code,
                state,
                error
            } = req.query;

            if (error) {
                return res.redirect(
                    "/?error=authorization_denied"
                );
            }

            if (!code || !state) {
                return res.redirect(
                    "/?error=missing_callback_data"
                );
            }

            const oauthSession =
                req.session.kickOAuth;

            if (!oauthSession) {
                return res.redirect(
                    "/?error=session_expired"
                );
            }

            if (
                state !== oauthSession.state
            ) {
                delete req.session.kickOAuth;

                return res.redirect(
                    "/?error=invalid_state"
                );
            }

            if (
                Date.now() -
                    oauthSession.createdAt >
                10 * 60 * 1000
            ) {
                delete req.session.kickOAuth;

                return res.redirect(
                    "/?error=oauth_expired"
                );
            }

            const slot =
                getAccountSlotById(
                    oauthSession.slotId
                );

            if (!slot) {
                throw new Error(
                    "The account slot used for OAuth no longer exists."
                );
            }

            const credentials =
                getSlotCredentials(
                    slot
                );

            const token =
                await exchangeCodeForToken({
                    code,

                    codeVerifier:
                        oauthSession.codeVerifier,

                    clientId:
                        credentials.clientId,

                    clientSecret:
                        credentials.clientSecret,

                    redirectUri:
                        credentials.redirectUri
                });

            if (!token.access_token) {
                throw new Error(
                    "Kick did not return an access token."
                );
            }

            const user =
                await getCurrentUser(
                    token.access_token
                );

            const expiresIn =
                Number(
                    token.expires_in || 0
                );

            const expiresAt =
                expiresIn > 0
                    ? Date.now() +
                      expiresIn * 1000
                    : null;

            saveAccount({
                kick_user_id:
                    user.user_id,

                name:
                    user.name ||
                    `Kick User ${user.user_id}`,

                profile_picture:
                    user.profile_picture ||
                    null,

                access_token:
                    token.access_token,

                refresh_token:
                    token.refresh_token ||
                    null,

                token_type:
                    token.token_type ||
                    "Bearer",

                scope:
                    token.scope ||
                    "",

                expires_at:
                    expiresAt
            });

            const savedAccount =
                getAccountByKickUserId(
                    user.user_id
                );

            if (
                oauthSession.slotId
            ) {
                const previousSlot = relinkAccountSlot(
                    oauthSession.slotId,
                    savedAccount.id
                );

                delete req.session.kickOAuth;

                return res.redirect(
                    previousSlot
                        ? `/?connected=1&relinked=${encodeURIComponent(previousSlot.label)}`
                        : "/?connected=1"
                );
            }

            delete req.session.kickOAuth;

            res.redirect(
                "/?connected=1"
            );
        } catch (error) {
            delete req.session.kickOAuth;

            console.error(
                "OAuth callback failed:",
                error.response
                    ? error.response.data
                    : error.message
            );

            res.redirect(
                "/?error=oauth_callback"
            );
        }
    }
);

app.post(
    "/api/send-test-message",
    async (req, res) => {
        try {
            const accountId =
                Number(
                    req.body.accountId
                );

            const channelSlug =
                normalizeChannelSlug(
                    req.body.channel
                );

            const message =
                String(
                    req.body.message || ""
                ).trim();

            if (
                !Number.isInteger(accountId) ||
                accountId <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    error: "Select a Kick account."
                });
            }

            if (!channelSlug) {
                return res.status(400).json({
                    success: false,
                    error: "Enter a Kick channel."
                });
            }

            if (
                !message ||
                message.length > 500
            ) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Message must contain 1 to 500 characters."
                });
            }

            let account =
                getAccountById(accountId);

            account =
                await ensureFreshAccount(
                    account
                );

            const channel =
                await getChannelBySlug(
                    account.access_token,
                    channelSlug
                );

            if (!channel) {
                return res.status(404).json({
                    success: false,
                    error:
                        "Kick channel was not found."
                });
            }

            await sendWithRefreshRetry(
                account,
                channel.broadcaster_user_id,
                message
            );

            res.json({
                success: true,
                account: account.name,
                channel:
                    channel.slug || channelSlug
            });
        } catch (error) {
            console.error(
                "Test message error:",
                error.response
                    ? error.response.data
                    : error.message
            );

            const status =
                error.response
                    ? error.response.status
                    : 500;

            res.status(status).json({
                success: false,
                error:
                    status === 429
                        ? "Kick rate limit reached. Wait before trying again."
                        : "Unable to send the test message."
            });
        }
    }
);

app.get(
    "/api/commenter/status",
    (req, res) => {
        res.json({
            success: true,
            status: {
                ...getPublicCommenterStatus(),
                automationJobs: getPublicStreamerAutomationJobs()
            }
        });
    }
);

app.get("/api/history", (req, res) => {
    try {
        res.json({
            success: true,
            runs: getRunHistory(req.query.limit, req.query.streamerId)
        });
    }
    catch (error) {
        console.error("History list error:", error);
        res.status(500).json({ success: false, error: "Could not load run history." });
    }
});

app.get("/api/history/:id/messages", (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ success: false, error: "Invalid run ID." });
        }
        res.json({ success: true, messages: getRunMessages(id) });
    }
    catch (error) {
        console.error("History messages error:", error);
        res.status(500).json({ success: false, error: "Could not load run messages." });
    }
});

app.get("/api/logs", (req, res) => {
    try {
        res.json({
            success: true,
            logs: getActivityLogs(req.query.limit),
            automationJobs: getPublicStreamerAutomationJobs(),
            commenter: getPublicCommenterStatus()
        });
    }
    catch (error) {
        console.error("All logs error:", error);
        res.status(500).json({ success: false, error: "Could not load activity logs." });
    }
});

app.delete("/api/history", (req, res) => {
    try {
        if (
            commenter.running ||
            commenter.armed ||
            streamerAutomationJobs.size > 0
        ) {
            return res.status(409).json({
                success: false,
                error: "Stop the commenter and all streamer auto-detect jobs before clearing history."
            });
        }
        clearRunHistory();
        res.json({ success: true });
    }
    catch (error) {
        console.error("Clear history error:", error);
        res.status(500).json({ success: false, error: "Could not clear run history." });
    }
});

app.post(
    "/api/commenter/start",
    async (req, res) => {
        try {
            if (commenter.running || commenter.armed) {
                return res.status(409).json({
                    success: false,
                    error:
                        "The commenter is already running."
                });
            }

            const rawAccountIds = Array.isArray(req.body.accountIds)
                ? req.body.accountIds
                : [req.body.accountId];

            const requestedAccountIds = [
                ...new Set(rawAccountIds.map(id => Number(id)))
            ];

            const useAllConnected = requestedAccountIds.length > 1;

            const channelSlug =
                normalizeChannelSlug(
                    req.body.channel
                );

            const mode =
                req.body.mode === "sequential"
                    ? "sequential"
                    : "random";

            const avoidRepeats =
                req.body.avoidRepeats !== false;

            const minDelay =
                Number(
                    req.body.minDelay
                );

            const maxDelay =
                Number(
                    req.body.maxDelay
                );

            const autoLive =
                req.body.autoLive === true;

            const offlineBufferSeconds =
                Number(req.body.offlineBufferSeconds || 180);

            let comments =
                req.body.comments;

            if (
                typeof comments === "string"
            ) {
                comments =
                    comments
                        .split(/\r?\n/)
                        .map(
                            item =>
                                item.trim()
                        )
                        .filter(Boolean);
            }

            if (!Array.isArray(comments)) {
                comments = [];
            }

            comments =
                comments
                    .map(
                        item =>
                            String(item)
                                .trim()
                    )
                    .filter(Boolean);

            if (
                requestedAccountIds.length === 0 ||
                requestedAccountIds.some(
                    id => !Number.isInteger(id) || id <= 0
                )
            ) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Select at least one connected Kick account."
                });
            }

            if (!channelSlug) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Enter a Kick channel."
                });
            }

            if (comments.length === 0) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Add at least one comment."
                });
            }

            if (comments.length > 1000) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Use at most 1000 comments in one run."
                });
            }

            if (
                comments.some(
                    item =>
                        item.length > 500
                )
            ) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Every comment must be 500 characters or less."
                });
            }

            if (
                !Number.isFinite(minDelay) ||
                !Number.isFinite(maxDelay) ||
                minDelay < 5 ||
                maxDelay < minDelay ||
                maxDelay > 3600
            ) {
                return res.status(400).json({
                    success: false,
                    error:
                        "Delay must be 5–3600 seconds, and maximum delay must be at least the minimum."
                });
            }

            if (
                autoLive &&
                (
                    !Number.isFinite(offlineBufferSeconds) ||
                    offlineBufferSeconds < 30 ||
                    offlineBufferSeconds > 1800
                )
            ) {
                return res.status(400).json({
                    success: false,
                    error: "Offline buffer must be between 30 and 1800 seconds."
                });
            }

            const accounts =
                requestedAccountIds
                    .map(id => getAccountById(id))
                    .filter(Boolean);

            if (accounts.length !== requestedAccountIds.length) {
                return res.status(404).json({
                    success: false,
                    error:
                        "Kick account was not found."
                });
            }

            const usableAccountIds = new Set(
                getConnectedAccountSlots()
                    .filter(slot => slot.enabled)
                    .map(slot => Number(slot.account_id))
            );

            if (requestedAccountIds.some(id => !usableAccountIds.has(id))) {
                return res.status(400).json({
                    success: false,
                    error: "Every selected account must be connected and enabled."
                });
            }

            const freshAccounts = [];

            for (const selectedAccount of accounts) {
                freshAccounts.push(
                    await ensureFreshAccount(selectedAccount)
                );
            }

            const account = freshAccounts[0];

            const channel =
                await getChannelBySlug(
                    account.access_token,
                    channelSlug
                );

            if (!channel) {
                return res.status(404).json({
                    success: false,
                    error:
                        "Kick channel was not found."
                });
            }

            resetCommenterState();

            commenter.armed = true;
            commenter.autoLive = autoLive;
            commenter.offlineBufferSeconds =
                Math.floor(offlineBufferSeconds);

            commenter.accountId =
                useAllConnected ? null : account.id;

            commenter.accountIds =
                freshAccounts.map(item => Number(item.id));

            commenter.accountIndex = Math.floor(Math.random() * Math.max(freshAccounts.length, 1));

            commenter.accountName =
                useAllConnected
                    ? `${freshAccounts.length} selected accounts`
                    : account.name;

            commenter.channelSlug =
                channel.slug ||
                channelSlug;

            commenter.broadcasterUserId =
                channel.broadcaster_user_id;

            commenter.comments =
                comments;

            commenter.mode =
                mode;

            commenter.avoidRepeats =
                avoidRepeats;

            commenter.minDelay =
                Math.floor(minDelay);

            commenter.maxDelay =
                Math.floor(maxDelay);

            commenter.startedAt =
                Date.now();

            if (autoLive) {
                const livestream =
                    await getLivestreamByBroadcasterId(
                        account.access_token,
                        commenter.broadcasterUserId
                    );

                commenter.streamLive = Boolean(livestream);
                commenter.running = Boolean(livestream);
                commenter.liveState = livestream ? "live" : "waiting";
                commenter.offlineSince = livestream
                    ? null
                    : Date.now() - commenter.offlineBufferSeconds * 1000;
            }
            else {
                commenter.running = true;
                commenter.streamLive = null;
                commenter.liveState = "manual";
            }

            commenter.runId =
                createRun({
                    accountId:
                        useAllConnected ? null : account.id,

                    accountName:
                        commenter.accountName,

                    accountLabel:
                        account.custom_label ||
                        null,

                    channel:
                        commenter.channelSlug,

                    mode:
                        commenter.mode,

                    minDelay:
                        commenter.minDelay,

                    maxDelay:
                        commenter.maxDelay,

                    commentCount:
                        commenter.comments.length
                });

            addLog(
                commenter.running ? "info" : "warning",
                commenter.running
                    ? `Started with ${commenter.accountName} on ${commenter.channelSlug}.`
                    : `@${commenter.channelSlug} is offline. Waiting for the stream to go live.`
            );

            if (commenter.running) {
                scheduleNext(randomDelaySeconds());
            }

            res.json({
                success: true,
                status:
                    getPublicCommenterStatus()
            });
        } catch (error) {
            console.error(
                "Commenter start error:",
                error.response
                    ? error.response.data
                    : error.message
            );

            res.status(
                error.response
                    ? error.response.status
                    : 500
            ).json({
                success: false,
                error:
                    "Could not start the commenter. Check the server terminal for details."
            });
        }
    }
);

app.post(
    "/api/commenter/stop",
    (req, res) => {
        if (commenter.running || commenter.armed) {
            stopCommenter(
                "Stopped by user."
            );
        }

        res.json({
            success: true,
            status:
                getPublicCommenterStatus()
        });
    }
);

setInterval(
    checkCommenterLiveStatus,
    15000
).unref();

setInterval(
    checkAllStreamerAutomationJobs,
    15000
).unref();

setInterval(
    reconcileSavedAutoDetect,
    30000
).unref();

setInterval(
    refreshAccountsBeforeExpiry,
    5 * 60 * 1000
).unref();

setTimeout(
    reconcileSavedAutoDetect,
    2000
).unref();

setTimeout(
    refreshAccountsBeforeExpiry,
    5000
).unref();

app.listen(PORT, () => {
    console.log("");
    console.log(
        "======================================"
    );
    console.log(
        "   KICK COMMENT MANAGER"
    );
    console.log(
        "======================================"
    );
    console.log(
        `Server: http://localhost:${PORT}`
    );
    console.log(
        `Default callback: ${DEFAULT_REDIRECT_URI}`
    );
    console.log(
        "======================================"
    );
    console.log("");
});
