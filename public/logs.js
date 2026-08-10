const logsList = document.getElementById("allLogsList");
const logsCount = document.getElementById("allLogsCount");
const searchInput = document.getElementById("logsSearchInput");
const streamerFilter = document.getElementById("logsStreamerFilter");
const statusFilter = document.getElementById("logsStatusFilter");
const refreshButton = document.getElementById("refreshAllLogsButton");
const activeJobs = document.getElementById("activeLogJobs");
const liveState = document.getElementById("logsLiveState");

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

function renderJobs() {
    activeJobs.innerHTML = jobCache.length
        ? jobCache.map(job => `
            <div class="logs-job-card ${job.lastError ? "error" : ""}">
                <strong>@${escapeHtml(job.channel)}</strong>
                <span>${escapeHtml(job.liveState)} · ${Number(job.accountCount || 0)} senders</span>
                <small>${Number(job.sent || 0)} sent · ${Number(job.errors || 0)} errors${job.lastError ? ` · ${escapeHtml(job.lastError)}` : ""}</small>
            </div>`).join("")
        : `<div class="logs-no-jobs">No streamer automation jobs are currently armed.</div>`;
}

function renderLogs() {
    const search = searchInput.value.trim().toLowerCase();
    const streamerId = Number(streamerFilter.value || 0);
    const status = statusFilter.value;
    const rows = logCache.filter(item => {
        if (streamerId && Number(item.streamer_id) !== streamerId) return false;
        if (status && item.status !== status) return false;
        if (!search) return true;
        return [item.streamer_slug, item.channel, item.account_name, item.message, item.error_text]
            .some(value => String(value || "").toLowerCase().includes(search));
    });

    logsCount.textContent = rows.length;
    logsList.innerHTML = rows.length
        ? rows.map(item => `
            <article class="all-log-row ${escapeHtml(item.status)}">
                <div class="all-log-heading">
                    <strong>@${escapeHtml(item.streamer_slug || item.channel || "unknown")}</strong>
                    <span>${new Date(Number(item.created_at)).toLocaleString()}</span>
                </div>
                <div class="all-log-meta">${escapeHtml(item.account_name || "Unknown account")} · ${escapeHtml(item.status || "unknown")}</div>
                <div class="all-log-message">${escapeHtml(item.message || "")}</div>
                ${item.error_text ? `<div class="all-log-error">${escapeHtml(item.error_text)}</div>` : ""}
            </article>`).join("")
        : `<div class="empty">No logs match the current filters.</div>`;
}

function updateStreamerOptions() {
    const previous = streamerFilter.value;
    const streamers = new Map();
    logCache.forEach(item => {
        if (item.streamer_id) streamers.set(Number(item.streamer_id), item.streamer_slug || item.channel);
    });
    jobCache.forEach(job => streamers.set(Number(job.streamerId), job.channel));
    streamerFilter.innerHTML = `<option value="">All streamers</option>${[...streamers]
        .sort((a, b) => String(a[1]).localeCompare(String(b[1])))
        .map(([id, slug]) => `<option value="${id}">@${escapeHtml(slug)}</option>`).join("")}`;
    if ([...streamerFilter.options].some(option => option.value === previous)) streamerFilter.value = previous;
}

async function readJsonResponse(response, feature) {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
        throw new Error(`${feature} API returned a web page instead of JSON. Redeploy or restart the server.`);
    }
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.error || `${feature} request failed.`);
    return result;
}

async function loadLogsFromHistoryFallback() {
    const [historyResponse, statusResponse] = await Promise.all([
        fetch("/api/history?limit=100", { cache: "no-store" }),
        fetch("/api/commenter/status", { cache: "no-store" })
    ]);
    const history = await readJsonResponse(historyResponse, "History");
    const status = await readJsonResponse(statusResponse, "Status");
    const runs = Array.isArray(history.runs) ? history.runs : [];
    const messageGroups = await Promise.all(runs.map(async run => {
        const response = await fetch(`/api/history/${run.id}/messages`, { cache: "no-store" });
        const result = await readJsonResponse(response, "History messages");
        return (result.messages || []).map(message => ({
            ...message,
            streamer_id: run.streamer_id || null,
            streamer_slug: run.streamer_slug || run.channel,
            history_run_id: run.id
        }));
    }));
    return {
        logs: messageGroups.flat().sort((a, b) => Number(b.created_at) - Number(a.created_at)),
        automationJobs: status.status && Array.isArray(status.status.automationJobs)
            ? status.status.automationJobs
            : []
    };
}

async function loadAllLogs() {
    refreshButton.disabled = true;
    try {
        const response = await fetch("/api/logs?limit=1000", { cache: "no-store" });
        let result;
        try {
            result = await readJsonResponse(response, "All logs");
        }
        catch (error) {
            result = await loadLogsFromHistoryFallback();
        }
        logCache = Array.isArray(result.logs) ? result.logs : [];
        jobCache = Array.isArray(result.automationJobs) ? result.automationJobs : [];
        updateStreamerOptions();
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
    finally {
        refreshButton.disabled = false;
    }
}

[searchInput, streamerFilter, statusFilter].forEach(element => {
    element.addEventListener(element === searchInput ? "input" : "change", renderLogs);
});
refreshButton.addEventListener("click", loadAllLogs);
loadAllLogs();
setInterval(loadAllLogs, 5000);
