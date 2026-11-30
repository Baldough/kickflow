const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("JavaScript entry points parse", () => {
    for (const file of ["server.js", "public/pagination.js", "public/app.js", "public/logs.js", "public/login.js", "public/customer-auth.js", "public/customer.js"]) {
        const result = spawnSync(process.execPath, ["--check", path.join(root, file)], { encoding: "utf8" });
        assert.equal(result.status, 0, `${file}: ${result.stderr}`);
    }
});

test("customer configuration routes and mirrored tools are present", () => {
    const server = read("server.js");
    assert.match(server, /CUSTOMER_PLANS/);
    assert.match(server, /\/api\/customer\/register/);
    assert.match(server, /\/api\/customer\/checkout/);
    assert.match(server, /\/api\/customer\/plans/);
    assert.match(read("public/customer.html"), /Streamer configuration/);
    assert.match(read("public/customer.html"), /Message configuration/);
    assert.match(read("public/customer.html"), /Prepared configurations/);
    assert.match(read("public/customer.html"), /WORKSPACE SETTINGS/);
    assert.doesNotMatch(read("public/customer.html"), /Wallet address|Transaction hash/);
});

test("production credentials fail closed", () => {
    const server = read("server.js");
    assert.match(server, /WEBSITE_PASSWORD_SALT\s*=\s*process\.env\.WEBSITE_PASSWORD_SALT/);
    assert.match(server, /WEBSITE_PASSWORD_HASH\s*=\s*process\.env\.WEBSITE_PASSWORD_HASH/);
    assert.doesNotMatch(server, /process\.env\.WEBSITE_PASSWORD_(?:SALT|HASH)\s*\|\|/);
});

test("native browser dialogs are not used", () => {
    for (const file of ["public/app.js", "public/logs.js", "public/login.js"]) {
        assert.doesNotMatch(read(file), /\b(?:alert|confirm|prompt)\s*\(/, file);
    }
});

test("shared pagination loads before page scripts", () => {
    for (const [htmlFile, entry] of [["public/index.html", "app.js"], ["public/logs.html", "logs.js"]]) {
        const html = read(htmlFile);
        assert.ok(html.indexOf("pagination.js") > -1, `${htmlFile} loads pagination.js`);
        assert.ok(html.indexOf("pagination.js") < html.indexOf(entry), `${htmlFile} loads pagination first`);
    }
});

test("streamer filtering includes live-only and pagination controls", () => {
    const html = read("public/index.html");
    const app = read("public/app.js");
    assert.match(html, /id="liveStreamersOnlyButton"/);
    assert.match(html, /id="streamerPagination"/);
    assert.match(app, /streamerLiveOnly/);
    assert.match(app, /STREAMERS_PER_PAGE/);
});

test("streamer activation has a readiness gate", () => {
    const html = read("public/index.html");
    const app = read("public/app.js");
    assert.match(app, /function getStreamerReadiness/);
    assert.match(app, /Complete the streamer readiness checklist/);
    assert.match(html, /readiness-ci1/);
});

test("new streamers default to live auto-detection", () => {
    const database = read("database.js");
    const server = read("server.js");
    const app = read("public/app.js");
    assert.match(database, /ADD COLUMN auto_comment_enabled INTEGER NOT NULL DEFAULT 1/);
    assert.match(database, /INSERT INTO streamers \([\s\S]*?auto_comment_enabled[\s\S]*?VALUES \([\s\S]*?\?, 1, 1, 'unknown'/);
    assert.match(app, /async function armSavedStreamerAutoDetect/);
    assert.match(app, /await armSavedStreamerAutoDetect\(\)/);
    assert.match(server, /autoCommentEnabled: false/);
    assert.match(app, /Pause · Checking live/);
    assert.doesNotMatch(app, /Stop · (?:Error|Checking live|Waiting for live|Offline buffer|Next|Starting comments)/);
});

test("health endpoint checks SQLite", () => {
    const server = read("server.js");
    assert.match(server, /app\.get\("\/healthz"/);
    assert.match(server, /db\.prepare\("SELECT 1 AS ok"\)/);
});

test("optional burst explicitly restores regular preset state", () => {
    const server = read("server.js");
    const app = read("public/app.js");
    assert.match(server, /function clearExpiredManualBurst/);
    assert.match(server, /resumed regular preset/);
    assert.match(app, /wasBursting && !bursting/);
    assert.match(app, /burstPreset\.value = ""/);
});

test("on-demand burst does not require auto-detect readiness", () => {
    const server = read("server.js");
    const app = read("public/app.js");
    assert.doesNotMatch(server, /Enable auto-detect for this streamer before starting a burst/);
    assert.doesNotMatch(server, /The streamer must be live before starting an on-demand burst/);
    assert.match(server, /manualBurstOnly: true/);
    assert.match(server, /On-demand burst finished\./);
    assert.match(app, /burstButton\.disabled = bursting/);
});

test("offline buffer only begins after a streamer was detected live", () => {
    const server = read("server.js");
    assert.match(server, /job\.hasDetectedLive = true;[\s\S]*?job\.liveState = "live"/);
    assert.match(server, /if \(!job\.hasDetectedLive\) \{[\s\S]*?job\.liveState = "waiting";[\s\S]*?continue;/);
    assert.match(server, /hasDetectedLive: false/);
});

test("comment senders are selected randomly without immediate repeats", () => {
    const server = read("server.js");
    assert.match(server, /function randomDifferentAccountIndex/);
    assert.match(server, /1 \+ Math\.floor\(Math\.random\(\) \* \(count - 1\)\)/);
    assert.doesNotMatch(server, /job\.accountIndex = \(job\.accountIndex \+ 1\)/);
});

test("customer comment modes are visible to administrators", () => {
    assert.match(read("public/customer.html"), /customerCommentMode/);
    assert.match(read("public/index.html"), /Customer inputs/);
    assert.match(read("server.js"), /\/api\/admin\/customer-inputs/);
});

test("customer configuration uses an isolated database and mirrored dashboard", () => {
    assert.match(read("customer-database.js"), /customers\.db/);
    assert.match(read("public/customer.html"), /customer-mirror-sidebar/);
    assert.match(read("public/customer.html"), /CONFIGURATION ONLY/);
});

test("admins can edit and delete customer inputs", () => {
    assert.match(read("server.js"), /app\.patch\("\/api\/admin\/customer-inputs/);
    assert.match(read("server.js"), /app\.delete\("\/api\/admin\/customer-inputs/);
    assert.match(read("public/app.js"), /data-admin-edit/);
    assert.match(read("public/app.js"), /data-admin-delete/);
    assert.match(read("public/index.html"), /admin-customer\.css/);
});

test("admins can delete customer accounts with cascading customer data", () => {
    assert.match(read("server.js"), /app\.delete\("\/api\/admin\/customers\/\:id"/);
    assert.match(read("customer-database.js"), /function adminDeleteCustomerAccount/);
    assert.match(read("public/app.js"), /data-delete-customer/);
});

test("one token is charged transactionally per submitted stream", () => {
    assert.match(read("customer-database.js"), /function submitSetupWithToken/);
    assert.match(read("customer-database.js"), /balance=balance-1/);
    assert.match(read("server.js"), /channel-setups\/\:id\/submit/);
    assert.match(read("public/customer.js"), /Submit stream/);
    assert.match(read("public/app.js"), /Grant stream tokens/);
});

test("customer submissions provision and automatically arm the main service", () => {
    const server = read("server.js");
    assert.match(server, /function ensureMainStreamer/);
    assert.match(server, /replaceStreamerAccounts\(streamer\.id, slotIds, slotIds\)/);
    assert.match(server, /await invokeAutoStartStreamer\(streamer\.id/);
    assert.match(server, /refundSetupSubmission\(req\.customer\.id, setupId\)/);
    assert.match(server, /async function reconcileSavedAutoDetect/);
    assert.match(server, /setTimeout\(\s*reconcileSavedAutoDetect/);
});

test("admin has a client streamers tab using the streamer service format", () => {
    const html = read("public/index.html");
    const app = read("public/app.js");
    assert.match(html, /data-target="clientStreamersPage"/);
    assert.match(html, /id="clientStreamersList"/);
    assert.match(app, /async function loadClientStreamers/);
    assert.match(app, /streamer-row client-streamer-row/);
});

test("CI and guarded deployment workflows exist", () => {
    const ci = read(".github/workflows/ci.yml");
    const deploy = read(".github/workflows/deploy.yml");
    assert.match(ci, /npm run check/);
    assert.match(ci, /npm test/);
    assert.match(deploy, /DEPLOY_ENABLED == 'true'/);
    assert.match(deploy, /rollback/);
    assert.match(deploy, /health_url/);
});

test("token charge rejects repeat submits and refunds exactly once", () => {
    // Load a copy of the module so its database lives in a throwaway data/ folder.
    const dir = fs.mkdtempSync(path.join(__dirname, ".tmp-"));
    try {
        fs.copyFileSync(path.join(root, "customer-database.js"), path.join(dir, "customer-database.js"));
        const store = require(path.join(dir, "customer-database.js"));
        const user = store.createAppUser("refundtest", "aa", "bb");
        const channel = store.createCustomerChannel(user.id, "somechannel");
        assert.equal(store.createCustomerChannel(user.id, "secondchannel"), null, "one streamer per customer");
        store.deleteCustomerChannel(user.id, channel.id);
        const replacement = store.createCustomerChannel(user.id, "secondchannel");
        assert.ok(replacement, "removing the channel frees the slot");
        store.deleteCustomerChannel(user.id, replacement.id);
        const channelAgain = store.createCustomerChannel(user.id, "somechannel");
        assert.ok(channelAgain);
        const option = store.createCustomerCommentOption(user.id, "Set", ["hi"]);
        const setup = store.createCustomerChannelSetup(user.id, "Setup", channelAgain.id, option.id);
        assert.ok(store.submitSetupWithToken(user.id, setup.id).error, "no tokens yet");
        store.grantCustomerTokens(user.id, 1);
        assert.equal(store.submitSetupWithToken(user.id, setup.id).wallet.balance, 0);
        assert.ok(store.submitSetupWithToken(user.id, setup.id).error, "repeat submit is rejected");
        assert.equal(store.refundSetupSubmission(user.id, setup.id).balance, 1);
        assert.equal(store.refundSetupSubmission(user.id, setup.id), null, "second refund is a no-op");
        assert.equal(store.getCustomerChannelSetups(user.id)[0].request_status, "draft");
        store.customerDb.close();
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
