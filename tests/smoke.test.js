const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("JavaScript entry points parse", () => {
    for (const file of ["server.js", "public/pagination.js", "public/app.js", "public/logs.js", "public/login.js", "public/customer-auth.js", "public/customer.js", "public/customer-home.js"]) {
        const result = spawnSync(process.execPath, ["--check", path.join(root, file)], { encoding: "utf8" });
        assert.equal(result.status, 0, `${file}: ${result.stderr}`);
    }
});

test("customer plans and crypto checkout routes are present", () => {
    const server = read("server.js");
    assert.match(server, /CUSTOMER_PLANS/);
    assert.match(server, /\/api\/customer\/register/);
    assert.match(server, /\/api\/customer\/checkout/);
    assert.match(server, /\/api\/customer\/plans/);
    assert.match(server, /\/api\/payment-test/);
    assert.match(read("public/customer-home.html"), /WHAT YOU GET/);
    assert.match(read("public/customer.html"), /Complete crypto payment/);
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

test("health endpoint checks SQLite", () => {
    const server = read("server.js");
    assert.match(server, /app\.get\("\/healthz"/);
    assert.match(server, /db\.prepare\("SELECT 1 AS ok"\)/);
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
