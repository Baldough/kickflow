const logsList = document.getElementById("allLogsList");
const logsCount = document.getElementById("allLogsCount");
const searchInput = document.getElementById("logsSearchInput");
const streamerFilter = document.getElementById("logsStreamerFilter");
const statusFilter = document.getElementById("logsStatusFilter");
const accountFilter = document.getElementById("logsAccountFilter");
const timeFilter = document.getElementById("logsTimeFilter");
const refreshButton = document.getElementById("refreshAllLogsButton");
const activeJobs = document.getElementById("activeLogJobs");
const liveState = document.getElementById("logsLiveState");

const logsChoicePanel = document.createElement("section");
logsChoicePanel.className = "card compact-modal quick-dialog logs-choice-dialog hidden-card";
logsChoicePanel.setAttribute("role", "dialog");
logsChoicePanel.setAttribute("aria-modal", "true");
logsChoicePanel.innerHTML = `
    <div class="card-header">
        <div><h3>Choose a filter</h3><p>Select one option from the list.</p></div>
        <button class="secondary-button logs-choice-close" type="button">Close</button>
    </div>
    <div class="quick-dialog-options"></div>`;
document.body.appendChild(logsChoicePanel);

function closeLogsChoiceDialog() {
    logsChoicePanel.classList.add("hidden-card");
    document.body.classList.remove("modal-open");
}

function enhanceLogsSelect(select) {
    if (select.multiple || select.dataset.dialogEnhanced) return;
    select.dataset.dialogEnhanced = "true";
    select.classList.add("native-select-hidden");
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "selection-dialog-trigger native-select-trigger";
    trigger.innerHTML = `<span></span><b aria-hidden="true">Choose</b>`;
    select.insertAdjacentElement("afterend", trigger);

    const sync = () => {
        trigger.querySelector("span").textContent = select.selectedOptions[0]?.textContent?.trim() || "Choose a filter";
        trigger.classList.toggle("has-selection", Boolean(select.value));
        trigger.disabled = select.disabled;
    };
    trigger.addEventListener("click", () => {
        logsChoicePanel.querySelector("h3").textContent = select.getAttribute("aria-label") || "Choose a filter";
        const list = logsChoicePanel.querySelector(".quick-dialog-options");
        list.innerHTML = [...select.options].map(option => `
            <button class="quick-dialog-option ${option.selected ? "selected" : ""}" type="button" data-value="${escapeHtml(option.value)}">
                <span>${escapeHtml(option.textContent.trim())}</span>
            </button>`).join("");
        list.querySelectorAll("button").forEach(optionButton => optionButton.addEventListener("click", () => {
            select.value = optionButton.dataset.value;
            select.dispatchEvent(new Event("change", { bubbles: true }));
            sync();
            closeLogsChoiceDialog();
        }));
        logsChoicePanel.classList.remove("hidden-card");
        document.body.classList.add("modal-open");
        setTimeout(() => (list.querySelector(".selected") || list.querySelector("button"))?.focus(), 50);
    });
    select.addEventListener("change", sync);
    new MutationObserver(sync).observe(select, { childList: true, subtree: true, attributes: true });
    sync();
}

document.querySelectorAll("select").forEach(enhanceLogsSelect);
logsChoicePanel.querySelector(".logs-choice-close").addEventListener("click", closeLogsChoiceDialog);
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !logsChoicePanel.classList.contains("hidden-card")) closeLogsChoiceDialog();
});

let logCache = [];
let jobCache = [];

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function displayValue(value, fallback = "—") {
    return value === null || value === undefined || value === "" ? fallback : escapeHtml(value);
}

function detail(label, value, fallback) {
    return `<div><small>${escapeHtml(label)}</small><strong>${displayValue(value, fallback)}</strong></div>`;
}

function renderJobs() {
    activeJobs.innerHTML = jobCache.length
        ? jobCache.map(job => `
            <div class="logs-job-card ${job.lastError ? "error" : ""}">
                <strong>@${escapeHtml(job.channel)}</strong>
                <span>${escapeHtml(job.liveState)} &middot; ${Number(job.accountCount || 0)} senders &middot; ${escapeHtml(job.distributionMode || "rotate")}</span>
                <small>${Number(job.sent || 0)} sent &middot; ${Number(job.errors || 0)} errors &middot; ${Number(job.commentCount || 0)} comments</small>
                <small>Run #${displayValue(job.runId)} &middot; delay ${Number(job.minDelay || 0)}–${Number(job.maxDelay || 0)}s${job.nextSendAt ? ` &middot; next ${new Date(Number(job.nextSendAt)).toLocaleTimeString()}` : ""}</small>
                ${job.lastError ? `<small class="all-log-error">${escapeHtml(job.lastError)}</small>` : ""}
            </div>`).join("")
        : `<div class="logs-no-jobs">No streamer automation jobs are currently armed.</div>`;
}

function renderLogs() {
    const search = searchInput.value.trim().toLowerCase();
    const streamerId = Number(streamerFilter.value || 0);
    const accountId = Number(accountFilter.value || 0);
    const status = statusFilter.value;
    const hours = Number(timeFilter.value || 0);
    const earliest = hours ? Date.now() - hours * 60 * 60 * 1000 : 0;
    const rows = logCache.filter(item => {
        if (streamerId && Number(item.streamer_id) !== streamerId) return false;
        if (accountId && Number(item.account_id) !== accountId) return false;
        if (status && item.status !== status) return false;
        if (earliest && Number(item.created_at) < earliest) return false;
        if (!search) return true;
        return [item.streamer_slug, item.channel, item.account_name, item.account_slot_label,
            item.account_kick_user_id, item.message, item.error_text, item.run_stop_reason,
            item.streamer_title, item.history_run_id]
            .some(value => String(value || "").toLowerCase().includes(search));
    });

    logsCount.textContent = `${rows.length} logs`;
    logsList.innerHTML = rows.length
        ? rows.map(item => {
            const sender = item.account_slot_label || item.run_account_label || item.account_name || "Unknown account";
            const createdAt = Number(item.created_at);
            const runDuration = item.run_started_at && item.run_ended_at
                ? `${Math.max(0, Math.round((Number(item.run_ended_at) - Number(item.run_started_at)) / 1000))} seconds`
                : item.run_started_at ? "Still running / not recorded" : null;
            return `
                <article class="all-log-row ${escapeHtml(item.status)}">
                    <div class="all-log-heading">
                        <strong>@${escapeHtml(item.streamer_slug || item.channel || "unknown")}</strong>
                        <span>${Number.isFinite(createdAt) ? new Date(createdAt).toLocaleString() : "Unknown time"}</span>
                    </div>
                    <div class="all-log-meta">${escapeHtml(sender)} &middot; ${escapeHtml(item.status || "unknown")} &middot; Run #${displayValue(item.history_run_id)}</div>
                    <div class="all-log-message">${escapeHtml(item.message || "")}</div>
                    <div class="all-log-summary">
                        <span class="log-detail-chip">Account ID: ${displayValue(item.account_id)}</span>
                        <span class="log-detail-chip">Mode: ${displayValue(item.run_mode)}</span>
                        <span class="log-detail-chip">Run totals: ${Number(item.run_sent_count || 0)} sent / ${Number(item.run_error_count || 0)} errors</span>
                        ${item.streamer_status ? `<span class="log-detail-chip">Stream: ${escapeHtml(item.streamer_status)}</span>` : ""}
                    </div>
                    ${item.error_text ? `<div class="all-log-error">${escapeHtml(item.error_text)}</div>` : ""}
                    <details class="all-log-details">
                        <summary>More details</summary>
                        <div class="all-log-detail-grid">
                            ${detail("Log ID", item.id)}
                            ${detail("Run ID", item.history_run_id)}
                            ${detail("Sender label", sender)}
                            ${detail("Kick username", item.account_name)}
                            ${detail("Kick user ID", item.account_kick_user_id)}
                            ${detail("Internal account ID", item.account_id)}
                            ${detail("Streamer ID", item.streamer_id)}
                            ${detail("Streamer title", item.streamer_title)}
                            ${detail("Viewer count", item.streamer_viewer_count)}
                            ${detail("Comment mode", item.run_mode)}
                            ${detail("Delay range", item.run_min_delay != null ? `${item.run_min_delay}–${item.run_max_delay} seconds` : null)}
                            ${detail("Comment library", item.run_comment_count != null ? `${item.run_comment_count} comments` : null)}
                            ${detail("Run started", item.run_started_at ? new Date(Number(item.run_started_at)).toLocaleString() : null)}
                            ${detail("Run ended", item.run_ended_at ? new Date(Number(item.run_ended_at)).toLocaleString() : null)}
                            ${detail("Run duration", runDuration)}
                            ${detail("Stop reason", item.run_stop_reason)}
                        </div>
                    </details>
                </article>`;
        }).join("")
        : `<div class="empty">No logs match the current filters.</div>`;
    paginateRenderedList(logsList, "all-logs", ".all-log-row", 12, "logs");
}

function updateFilterOptions() {
    const previousStreamer = streamerFilter.value;
    const previousAccount = accountFilter.value;
    const streamers = new Map();
    const accounts = new Map();
    logCache.forEach(item => {
        if (item.streamer_id) streamers.set(Number(item.streamer_id), item.streamer_slug || item.channel);
        if (item.account_id) accounts.set(Number(item.account_id), item.account_slot_label || item.run_account_label || item.account_name);
    });
    jobCache.forEach(job => streamers.set(Number(job.streamerId), job.channel));
    streamerFilter.innerHTML = `<option value="">All streamers</option>${[...streamers]
        .sort((a, b) => String(a[1]).localeCompare(String(b[1])))
        .map(([id, slug]) => `<option value="${id}">@${escapeHtml(slug)}</option>`).join("")}`;
    accountFilter.innerHTML = `<option value="">All accounts</option>${[...accounts]
        .sort((a, b) => String(a[1]).localeCompare(String(b[1])))
        .map(([id, name]) => `<option value="${id}">${escapeHtml(name || `Account ${id}`)}</option>`).join("")}`;
    if ([...streamerFilter.options].some(option => option.value === previousStreamer)) streamerFilter.value = previousStreamer;
    if ([...accountFilter.options].some(option => option.value === previousAccount)) accountFilter.value = previousAccount;
}

async function readJsonResponse(response, feature) {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) throw new Error(`${feature} API returned a web page instead of JSON. Redeploy or restart the server.`);
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.error || `${feature} request failed.`);
    return result;
}

async function loadLogsFromHistoryFallback() {
    const [historyResponse, statusResponse, accountsResponse] = await Promise.all([
        fetch("/api/history?limit=100", { cache: "no-store" }),
        fetch("/api/commenter/status", { cache: "no-store" }),
        fetch("/api/accounts", { cache: "no-store" })
    ]);
    const history = await readJsonResponse(historyResponse, "History");
    const status = await readJsonResponse(statusResponse, "Status");
    const accountsResult = await readJsonResponse(accountsResponse, "Accounts");
    const accounts = new Map((accountsResult.accounts || []).map(account => [Number(account.id), account]));
    const runs = Array.isArray(history.runs) ? history.runs : [];
    const messageGroups = await Promise.all(runs.map(async run => {
        const response = await fetch(`/api/history/${run.id}/messages`, { cache: "no-store" });
        const result = await readJsonResponse(response, "History messages");
        return (result.messages || []).map(message => {
            const account = accounts.get(Number(message.account_id));
            return {
                ...message,
                streamer_id: run.streamer_id || null,
                streamer_slug: run.streamer_slug || run.channel,
                history_run_id: run.id,
                account_slot_label: account?.custom_label || account?.label,
                account_kick_user_id: account?.kick_user_id,
                run_account_label: run.account_label,
                run_mode: run.mode,
                run_min_delay: run.min_delay,
                run_max_delay: run.max_delay,
                run_comment_count: run.comment_count,
                run_sent_count: run.sent_count,
                run_error_count: run.error_count,
                run_started_at: run.started_at,
                run_ended_at: run.ended_at,
                run_stop_reason: run.stop_reason
            };
        });
    }));
    return {
        logs: messageGroups.flat().sort((a, b) => Number(b.created_at) - Number(a.created_at)),
        automationJobs: status.status && Array.isArray(status.status.automationJobs) ? status.status.automationJobs : []
    };
}

async function loadAllLogs() {
    refreshButton.disabled = true;
    try {
        const response = await fetch("/api/logs?limit=1000", { cache: "no-store" });
        let result;
        try { result = await readJsonResponse(response, "All logs"); }
        catch (error) { result = await loadLogsFromHistoryFallback(); }
        logCache = Array.isArray(result.logs) ? result.logs : [];
        jobCache = Array.isArray(result.automationJobs) ? result.automationJobs : [];
        updateFilterOptions();
        renderJobs();
        renderLogs();
        liveState.textContent = "LIVE";
        liveState.className = "status-pill running";
    }
    catch (error) {
        liveState.textContent = "ERROR";
        liveState.className = "status-pill stopped";
        logsList.innerHTML = `<div class="empty">${escapeHtml(error.message)}</div>`;
    }
    finally { refreshButton.disabled = false; }
}

[searchInput, streamerFilter, statusFilter, accountFilter, timeFilter].forEach(element => {
    element.addEventListener(element === searchInput ? "input" : "change", renderLogs);
});
refreshButton.addEventListener("click", loadAllLogs);
loadAllLogs();
setInterval(loadAllLogs, 5000);
