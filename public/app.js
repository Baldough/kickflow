const accountsContainer =
    document.getElementById("accounts");

const accountCount =
    document.getElementById("accountCount");

const selectAllConnectedButton =
    document.getElementById("selectAllConnectedButton");

const selectedAccountCount =
    document.getElementById("selectedAccountCount");

const accountSelect =
    document.getElementById("accountSelect");

const selectAllCommenterAccountsButton =
    document.getElementById("selectAllCommenterAccountsButton");

const addAccountButton =
    document.getElementById("addAccountButton");

const messageBox =
    document.getElementById("message");

const navItems =
    document.querySelectorAll(".nav-item");

const logoutButton = document.getElementById("logoutButton");
const signedInUsername = document.getElementById("signedInUsername");
const customerInputsList = document.getElementById("customerInputsList");
const refreshCustomerInputs = document.getElementById("refreshCustomerInputs");
const clientStreamersList = document.getElementById("clientStreamersList");
const refreshClientStreamers = document.getElementById("refreshClientStreamers");

const pages =
    document.querySelectorAll(".page");

const channelInput =
    document.getElementById("channelInput");

const commentsInput =
    document.getElementById("commentsInput");

const commentCount =
    document.getElementById("commentCount");

const modeSelect =
    document.getElementById("modeSelect");

const distributionModeSelect = document.getElementById("distributionModeSelect");
const burstSizeInput = document.getElementById("burstSizeInput");
const burstGapInput = document.getElementById("burstGapInput");
const presetTypeSelect = document.getElementById("presetTypeSelect");
const commentDistributionPreview = document.getElementById("commentDistributionPreview");

const avoidRepeats =
    document.getElementById("avoidRepeats");

const minDelay =
    document.getElementById("minDelay");

const maxDelay =
    document.getElementById("maxDelay");

const autoLiveMode =
    document.getElementById("autoLiveMode");

const offlineBufferSeconds =
    document.getElementById("offlineBufferSeconds");

const offlineBufferField =
    document.getElementById("offlineBufferField");

const startButton =
    document.getElementById("startButton");

const stopButton =
    document.getElementById("stopButton");

const commenterResult =
    document.getElementById("commenterResult");

const runningPill =
    document.getElementById("runningPill");

const sentCount =
    document.getElementById("sentCount");

const errorCount =
    document.getElementById("errorCount");

const nextMessage =
    document.getElementById("nextMessage");

const currentAccount =
    document.getElementById("currentAccount");

const currentChannel =
    document.getElementById("currentChannel");

const lastMessage =
    document.getElementById("lastMessage");

const logsContainer =
    document.getElementById("logs");

const importCommentsButton =
    document.getElementById(
        "importCommentsButton"
    );

const exportCommentsButton =
    document.getElementById(
        "exportCommentsButton"
    );

const savePresetButton =
    document.getElementById(
        "savePresetButton"
    );

const newPresetButton = document.getElementById("newPresetButton");
const presetEditorPanel = document.getElementById("presetEditorPanel");
const presetEditorTitle = document.getElementById("presetEditorTitle");
const closePresetEditorButton = document.getElementById("closePresetEditorButton");

const commentsFileInput =
    document.getElementById(
        "commentsFileInput"
    );

const presetsList =
    document.getElementById(
        "presetsList"
    );

const presetCount =
    document.getElementById(
        "presetCount"
    );

const refreshPresetsButton =
    document.getElementById(
        "refreshPresetsButton"
    );

const simulationPresetSelect = document.getElementById("simulationPresetSelect");
const simulationPresetPickerButton = document.getElementById("simulationPresetPickerButton");
const simulationAccountCount = document.getElementById("simulationAccountCount");
const simulationDuration = document.getElementById("simulationDuration");
const simulationConfigPreview = document.getElementById("simulationConfigPreview");
const startSimulationButton = document.getElementById("startSimulationButton");
const stopSimulationButton = document.getElementById("stopSimulationButton");
const simulationStatus = document.getElementById("simulationStatus");
const simulationClock = document.getElementById("simulationClock");
const simulationSentCount = document.getElementById("simulationSentCount");
const simulationAccountsUsed = document.getElementById("simulationAccountsUsed");
const simulationLog = document.getElementById("simulationLog");


const historyList =
    document.getElementById(
        "historyList"
    );

const historyCount =
    document.getElementById(
        "historyCount"
    );

const historyStreamerFilter =
    document.getElementById(
        "historyStreamerFilter"
    );

const refreshHistoryButton =
    document.getElementById(
        "refreshHistoryButton"
    );

const clearHistoryButton =
    document.getElementById(
        "clearHistoryButton"
    );

const historyMessagesCard =
    document.getElementById(
        "historyMessagesCard"
    );

const historyMessagesTitle =
    document.getElementById(
        "historyMessagesTitle"
    );

const historyMessages =
    document.getElementById(
        "historyMessages"
    );

const closeHistoryMessagesButton =
    document.getElementById(
        "closeHistoryMessagesButton"
    );


const accountSearchInput =
    document.getElementById(
        "accountSearchInput"
    );

const accountStatusFilter =
    document.getElementById(
        "accountStatusFilter"
    );

const accountSortSelect =
    document.getElementById(
        "accountSortSelect"
    );


const accountEditorPanel =
    document.getElementById(
        "accountEditorPanel"
    );

const accountEditorTitle =
    document.getElementById(
        "accountEditorTitle"
    );

const accountEditorId =
    document.getElementById(
        "accountEditorId"
    );

const accountEditorLabel =
    document.getElementById(
        "accountEditorLabel"
    );

const accountEditorClientId =
    document.getElementById(
        "accountEditorClientId"
    );

const accountEditorClientSecret =
    document.getElementById(
        "accountEditorClientSecret"
    );

const accountEditorRedirectUri =
    document.getElementById(
        "accountEditorRedirectUri"
    );

const accountEditorSecretHelp =
    document.getElementById(
        "accountEditorSecretHelp"
    );

const saveAccountEditorButton =
    document.getElementById(
        "saveAccountEditorButton"
    );

const cancelAccountEditorButton =
    document.getElementById(
        "cancelAccountEditorButton"
    );

const closeAccountEditorButton =
    document.getElementById(
        "closeAccountEditorButton"
    );

const addStreamerButton =
    document.getElementById(
        "addStreamerButton"
    );

const emergencyStopButton =
    document.getElementById("emergencyStopButton");

const distributeAccountsButton =
    document.getElementById(
        "distributeAccountsButton"
    );

const refreshStreamersButton =
    document.getElementById(
        "refreshStreamersButton"
    );

const streamerViewFilter = document.getElementById("streamerViewFilter");
const liveStreamersOnlyButton = document.getElementById("liveStreamersOnlyButton");
const streamerPagination = document.getElementById("streamerPagination");
const previousStreamerPageButton = document.getElementById("previousStreamerPageButton");
const nextStreamerPageButton = document.getElementById("nextStreamerPageButton");
const streamerPageLabel = document.getElementById("streamerPageLabel");

const streamerResult =
    document.getElementById(
        "streamerResult"
    );

const streamerList =
    document.getElementById(
        "streamerList"
    );

const streamerCountBadge =
    document.getElementById(
        "streamerCountBadge"
    );

const streamerTotalCount =
    document.getElementById(
        "streamerTotalCount"
    );

const streamerAccountCount =
    document.getElementById(
        "streamerAccountCount"
    );

const streamerLiveCount =
    document.getElementById(
        "streamerLiveCount"
    );

const streamerCommentsPanel =
    document.getElementById(
        "streamerCommentsPanel"
    );

const streamerCommentsTitle =
    document.getElementById(
        "streamerCommentsTitle"
    );

const streamerCommentsInput =
    document.getElementById(
        "streamerCommentsInput"
    );

const streamerCommentCountLabel =
    document.getElementById(
        "streamerCommentCountLabel"
    );

const saveStreamerCommentsButton =
    document.getElementById(
        "saveStreamerCommentsButton"
    );

const closeStreamerCommentsButton =
    document.getElementById(
        "closeStreamerCommentsButton"
    );

const distributionPanel =
    document.getElementById(
        "distributionPanel"
    );

const distributionTitle =
    document.getElementById(
        "distributionTitle"
    );

const distributionList =
    document.getElementById(
        "distributionList"
    );

const closeDistributionButton =
    document.getElementById(
        "closeDistributionButton"
    );

let connectedAccountsCache =
    [];

let accountSlotsCache =
    [];

const selectedAccountSlotIds =
    new Set();

let streamersCache =
    [];

let presetsCache =
    [];

let activeEditingPresetId = null;

let activeStreamerForComments =
    null;

let lastStatus = null;
let streamerCurrentPage = 1;
let streamerLiveOnly = false;
const STREAMERS_PER_PAGE = 4;

const quickDialogPanel = document.getElementById("quickDialogPanel");
const quickDialogTitle = document.getElementById("quickDialogTitle");
const quickDialogDescription = document.getElementById("quickDialogDescription");
const quickDialogInputWrap = document.getElementById("quickDialogInputWrap");
const quickDialogInputLabel = document.getElementById("quickDialogInputLabel");
const quickDialogInput = document.getElementById("quickDialogInput");
const quickDialogSearchWrap = document.getElementById("quickDialogSearchWrap");
const quickDialogSearch = document.getElementById("quickDialogSearch");
const quickDialogSearchCount = document.getElementById("quickDialogSearchCount");
const quickDialogOptions = document.getElementById("quickDialogOptions");
const quickDialogConfirmButton = document.getElementById("quickDialogConfirmButton");
let quickDialogResolve = null;
let quickDialogReturnPanel = null;
let quickDialogSubmitValue = null;

function finishQuickDialog(value) {
    if (!quickDialogResolve) return;
    const resolve = quickDialogResolve;
    quickDialogResolve = null;
    quickDialogSubmitValue = null;
    closeCompactModal(quickDialogPanel);
    const returnPanel = quickDialogReturnPanel;
    quickDialogReturnPanel = null;
    if (returnPanel && returnPanel.isConnected) openCompactModal(returnPanel);
    resolve(value);
}

function requestTextDialog({ title, description = "", label = "Name", value = "" }) {
    if (quickDialogResolve) finishQuickDialog(null);
    quickDialogReturnPanel = document.querySelector(".compact-modal:not(.hidden-card)");
    quickDialogTitle.textContent = title;
    quickDialogDescription.textContent = description;
    quickDialogInputLabel.textContent = label;
    quickDialogInput.value = value;
    quickDialogInputWrap.classList.remove("hidden-card");
    quickDialogSearchWrap.classList.add("hidden-card");
    quickDialogOptions.classList.add("hidden-card");
    quickDialogConfirmButton.classList.remove("hidden-card", "danger-button");
    quickDialogConfirmButton.classList.add("primary-button");
    quickDialogConfirmButton.textContent = "Save";
    openCompactModal(quickDialogPanel, quickDialogInput);
    setTimeout(() => quickDialogInput.select(), 60);
    return new Promise(resolve => { quickDialogResolve = resolve; });
}

function requestChoiceDialog({ title, description = "", options = [], selectedValue = "" }) {
    if (quickDialogResolve) finishQuickDialog(null);
    quickDialogReturnPanel = document.querySelector(".compact-modal:not(.hidden-card)");
    quickDialogTitle.textContent = title;
    quickDialogDescription.textContent = description;
    quickDialogInputWrap.classList.add("hidden-card");
    quickDialogSearchWrap.classList.remove("hidden-card");
    quickDialogSearch.value = "";
    quickDialogSearchCount.textContent = `${options.length} options`;
    quickDialogConfirmButton.classList.add("hidden-card");
    quickDialogOptions.classList.remove("hidden-card");
    quickDialogOptions.innerHTML = options.length
        ? options.map(option => `<button class="quick-dialog-option ${String(option.value) === String(selectedValue) ? "selected" : ""}" type="button" data-value="${escapeHtml(String(option.value))}"><span>${escapeHtml(option.label)}</span>${option.meta ? `<small>${escapeHtml(option.meta)}</small>` : ""}</button>`).join("")
        : `<div class="empty">No options available.</div>`;
    quickDialogOptions.querySelectorAll(".quick-dialog-option").forEach(button => {
        button.addEventListener("click", () => finishQuickDialog(button.dataset.value));
    });
    openCompactModal(quickDialogPanel, quickDialogSearch);
    return new Promise(resolve => { quickDialogResolve = resolve; });
}

function requestMultiChoiceDialog({ title, description = "", options = [], selectedValues = [] }) {
    if (quickDialogResolve) finishQuickDialog(null);
    quickDialogReturnPanel = document.querySelector(".compact-modal:not(.hidden-card)");
    const selected = new Set(selectedValues.map(String));
    quickDialogTitle.textContent = title;
    const updateCount = () => {
        quickDialogDescription.textContent = `${description} ${selected.size} selected.`;
    };
    updateCount();
    quickDialogInputWrap.classList.add("hidden-card");
    quickDialogSearchWrap.classList.remove("hidden-card");
    quickDialogSearch.value = "";
    quickDialogSearchCount.textContent = `${options.length} options`;
    quickDialogOptions.classList.remove("hidden-card");
    quickDialogConfirmButton.classList.remove("hidden-card", "danger-button");
    quickDialogConfirmButton.classList.add("primary-button");
    quickDialogConfirmButton.textContent = "Apply";
    quickDialogOptions.innerHTML = options.map(option => `<button class="quick-dialog-option ${selected.has(String(option.value)) ? "selected" : ""}" type="button" data-value="${escapeHtml(String(option.value))}"><span>${escapeHtml(option.label)}</span><small>${selected.has(String(option.value)) ? "Selected" : "Select"}</small></button>`).join("");
    quickDialogOptions.querySelectorAll(".quick-dialog-option").forEach(button => button.addEventListener("click", () => {
        const value = String(button.dataset.value);
        if (selected.has(value)) selected.delete(value); else selected.add(value);
        button.classList.toggle("selected", selected.has(value));
        button.querySelector("small").textContent = selected.has(value) ? "Selected" : "Select";
        updateCount();
    }));
    quickDialogSubmitValue = () => [...selected];
    openCompactModal(quickDialogPanel, quickDialogSearch);
    return new Promise(resolve => { quickDialogResolve = resolve; });
}

function requestConfirmDialog({ title, description, confirmLabel = "Confirm", danger = false }) {
    if (quickDialogResolve) finishQuickDialog(null);
    quickDialogReturnPanel = document.querySelector(".compact-modal:not(.hidden-card)");
    quickDialogTitle.textContent = title;
    quickDialogDescription.textContent = description;
    quickDialogInputWrap.classList.add("hidden-card");
    quickDialogSearchWrap.classList.add("hidden-card");
    quickDialogOptions.classList.add("hidden-card");
    quickDialogConfirmButton.classList.remove("hidden-card", "primary-button", "danger-button");
    quickDialogConfirmButton.classList.add(danger ? "danger-button" : "primary-button");
    quickDialogConfirmButton.textContent = confirmLabel;
    openCompactModal(quickDialogPanel, quickDialogConfirmButton);
    return new Promise(resolve => { quickDialogResolve = value => resolve(Boolean(value)); });
}

function requestInfoDialog({ title, description }) {
    return requestConfirmDialog({ title, description, confirmLabel: "Close" });
}

document.getElementById("quickDialogCloseButton")?.addEventListener("click", () => finishQuickDialog(null));
document.getElementById("quickDialogCancelButton")?.addEventListener("click", () => finishQuickDialog(null));
quickDialogConfirmButton?.addEventListener("click", () => {
    const isTextDialog = !quickDialogInputWrap.classList.contains("hidden-card");
    finishQuickDialog(isTextDialog ? quickDialogInput.value : (quickDialogSubmitValue ? quickDialogSubmitValue() : true));
});
quickDialogInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") finishQuickDialog(quickDialogInput.value);
});
quickDialogSearch?.addEventListener("input", () => {
    const query = quickDialogSearch.value.trim().toLowerCase();
    let visible = 0;
    quickDialogOptions.querySelectorAll(".quick-dialog-option").forEach(option => {
        const matches = !query || option.textContent.toLowerCase().includes(query);
        option.classList.toggle("hidden-card", !matches);
        if (matches) visible += 1;
    });
    quickDialogSearchCount.textContent = `${visible} shown`;
});

const enhancedSelects = new WeakSet();

function enhanceNativeSelect(select) {
    if (!(select instanceof HTMLSelectElement) || enhancedSelects.has(select)) return;
    enhancedSelects.add(select);
    select.classList.add("native-select-hidden");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "selection-dialog-trigger native-select-trigger";
    trigger.innerHTML = `<span></span><b aria-hidden="true">Choose</b>`;
    trigger.setAttribute("aria-haspopup", "dialog");
    if (select.getAttribute("aria-label")) trigger.setAttribute("aria-label", select.getAttribute("aria-label"));
    select.insertAdjacentElement("afterend", trigger);

    const syncTrigger = () => {
        const selected = [...select.selectedOptions];
        trigger.querySelector("span").textContent = select.multiple
            ? (selected.length ? `${selected.length} selected` : "Choose options")
            : (selected[0]?.textContent.trim() || "Choose an option");
        trigger.querySelector("b").textContent = select.multiple ? `Choose · ${selected.length}` : "Choose";
        trigger.classList.toggle("has-selection", select.multiple ? selected.length > 0 : Boolean(select.value));
        trigger.disabled = select.disabled || select.options.length === 0;
    };

    trigger.addEventListener("click", async () => {
        const label = select.closest("label, .field")?.querySelector("label, :scope > span")?.textContent?.trim();
        const dialogOptions = {
            title: label || select.getAttribute("aria-label") || "Choose an option",
            description: select.multiple ? "Select one or more options, then choose Apply." : "Select one option from the list.",
            options: [...select.options].filter(option => !option.disabled).map(option => ({
                value: option.value,
                label: option.textContent.trim()
            }))
        };
        const value = select.multiple
            ? await requestMultiChoiceDialog({ ...dialogOptions, selectedValues: [...select.selectedOptions].map(option => option.value) })
            : await requestChoiceDialog({ ...dialogOptions, selectedValue: select.value });
        if (value === null) return;
        if (select.multiple) {
            const selected = new Set(value.map(String));
            [...select.options].forEach(option => { option.selected = selected.has(String(option.value)); });
        } else select.value = value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        syncTrigger();
    });

    select.addEventListener("change", syncTrigger);
    new MutationObserver(syncTrigger).observe(select, { childList: true, subtree: true, attributes: true });
    syncTrigger();
}

function enhanceDropdowns(root = document) {
    if (root instanceof HTMLSelectElement) enhanceNativeSelect(root);
    root.querySelectorAll?.("select").forEach(enhanceNativeSelect);
}

enhanceDropdowns();
new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
    if (node instanceof Element) enhanceDropdowns(node);
}))).observe(document.body, { childList: true, subtree: true });

function openCompactModal(panel, focusTarget = null) {
    document.querySelectorAll(".compact-modal:not(.hidden-card)").forEach(openPanel => {
        if (openPanel !== panel) openPanel.classList.add("hidden-card");
    });
    panel.classList.remove("hidden-card");
    document.body.classList.add("modal-open");
    setTimeout(() => (focusTarget || panel.querySelector("button, input, textarea, select"))?.focus(), 50);
}

function closeCompactModal(panel) {
    panel.classList.add("hidden-card");
    if (!document.querySelector(".compact-modal:not(.hidden-card)")) {
        document.body.classList.remove("modal-open");
    }
}

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const openPanel = document.querySelector(".compact-modal:not(.hidden-card)");
    if (openPanel === quickDialogPanel) finishQuickDialog(null);
    else if (openPanel) closeCompactModal(openPanel);
});

navItems.forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".compact-modal:not(.hidden-card)").forEach(closeCompactModal);
        navItems.forEach(item =>
            {
                item.classList.remove("active");
                item.removeAttribute("aria-current");
            }
        );

        pages.forEach(page =>
            page.classList.remove("active-page")
        );

        button.classList.add("active");
        button.setAttribute("aria-current", "page");

        document
            .getElementById(button.dataset.target)
            .classList.add("active-page");

        window.scrollTo({ top: 0, behavior: "smooth" });
        if (button.dataset.target === "customerInputsPage") loadCustomerInputs();
        if (button.dataset.target === "clientStreamersPage") loadClientStreamers();
    });
});

async function loadCustomerInputs() {
    if (!customerInputsList) return;
    try {
        const response = await fetch("/api/admin/customer-inputs", { cache: "no-store" });
        const result = await readApiJson(response, "Customer inputs");
        const customers = result.customers || [];
        document.getElementById("customerInputCustomerCount").textContent = customers.length;
        document.getElementById("customerInputChannelCount").textContent = customers.reduce((sum, item) => sum + item.channels.length, 0);
        document.getElementById("customerInputOptionCount").textContent = customers.reduce((sum, item) => sum + item.commentOptions.length, 0);
        document.getElementById("customerInputSetupCount").textContent = customers.reduce((sum, item) => sum + item.setups.length, 0);
        customerInputsList.innerHTML = customers.length ? customers.map(customer => `
            <article class="admin-customer-card"><header><div><span>CUSTOMER</span><h3>${escapeHtml(customer.display_name || customer.username)}</h3><small>@${escapeHtml(customer.username)}</small></div><div class="admin-customer-header-actions"><span><b>${customer.channels.length}</b> channels · <b>${customer.commentOptions.length}</b> sets · <b>${customer.setups.length}</b> ready</span><button class="danger-button" data-delete-customer="${customer.id}" data-username="${escapeHtml(customer.username)}">Delete account</button></div></header>
            <div class="admin-customer-columns"><section><h4>Channels</h4>${customer.channels.length ? customer.channels.map(channel => `<div class="admin-input-row"><div><strong>@${escapeHtml(channel.channel_name)}</strong><small>Customer channel</small></div><div class="admin-input-actions"><button data-admin-edit="channel" data-id="${channel.id}" data-name="${escapeHtml(channel.channel_name)}">Edit</button><button class="delete" data-admin-delete="channel" data-id="${channel.id}" data-name="@${escapeHtml(channel.channel_name)}">Delete</button></div></div>`).join("") : "<p>No channels submitted.</p>"}</section>
            <section><h4>Comment sets</h4>${customer.commentOptions.length ? customer.commentOptions.map(option => `<div class="admin-input-row"><div><strong>${escapeHtml(option.title)}</strong><small>${option.comments.length} comments · ${option.comment_mode === "sequential" ? "Sequential" : "Random"} · ${option.avoid_repeats ? "Avoid repeats" : "Repeats allowed"}</small><p>${option.comments.slice(0, 3).map(escapeHtml).join(" · ")}</p></div><div class="admin-input-actions"><button data-admin-edit="option" data-id="${option.id}" data-name="${escapeHtml(option.title)}" data-mode="${option.comment_mode}" data-repeats="${option.avoid_repeats}">Edit</button><button class="delete" data-admin-delete="option" data-id="${option.id}" data-name="${escapeHtml(option.title)}">Delete</button></div></div>`).join("") : "<p>No comment sets submitted.</p>"}</section>
            <section><h4>Channel setups</h4>${customer.setups.length ? customer.setups.map(setup => `<div class="admin-input-row"><div><strong>${escapeHtml(setup.setup_name)}</strong><small>@${escapeHtml(setup.channel_name)} → ${escapeHtml(setup.comment_option_title)}</small><p>${setup.comment_count} comments · ${setup.comment_mode === "sequential" ? "Sequential" : "Random"} · ${setup.avoid_repeats ? "Avoid repeats" : "Repeats allowed"}</p></div><div class="admin-input-actions"><button data-admin-edit="setup" data-id="${setup.id}" data-name="${escapeHtml(setup.setup_name)}">Edit</button><button class="delete" data-admin-delete="setup" data-id="${setup.id}" data-name="${escapeHtml(setup.setup_name)}">Delete</button></div></div>`).join("") : "<p>No ready setups.</p>"}</section></div></article>`).join("") : '<div class="empty-state">No customer inputs yet.</div>';
        customerInputsList.querySelectorAll(".admin-customer-card").forEach((card, index) => {
            const customer = customers[index];
            const actions = card.querySelector(".admin-customer-header-actions");
            if (!customer || !actions) return;
            actions.querySelector("span").innerHTML = `<b>${customer.wallet.balance}</b> tokens · <b>${customer.channels.length}</b> channels · <b>${customer.setups.length}</b> setups`;
            actions.insertAdjacentHTML("afterbegin", `<button class="secondary-button" data-grant-tokens="${customer.id}" data-username="${escapeHtml(customer.username)}">Grant tokens</button>`);
            card.querySelectorAll(".admin-setup-input p, .admin-input-row p").forEach(() => {});
        });
    } catch (error) { customerInputsList.innerHTML = `<div class="auth-message">${escapeHtml(error.message)}</div>`; }
}
refreshCustomerInputs?.addEventListener("click", loadCustomerInputs);

async function loadClientStreamers() {
    if (!clientStreamersList) return;
    try {
        const [customerResult, streamerResult] = await Promise.all([
            readApiJson(await fetch("/api/admin/customer-inputs", { cache: "no-store" }), "Client streamers"),
            readApiJson(await fetch("/api/streamers", { cache: "no-store" }), "Streamers")
        ]);
        const streamersBySlug = new Map((streamerResult.streamers || []).map(item => [String(item.slug).toLowerCase(), item]));
        const clients = [];
        for (const customer of customerResult.customers || []) for (const channel of customer.channels || []) {
            const streamer = streamersBySlug.get(String(channel.channel_name).toLowerCase()) || null;
            const setups = (customer.setups || []).filter(setup => String(setup.channel_name).toLowerCase() === String(channel.channel_name).toLowerCase());
            clients.push({ customer, channel, streamer, setups });
        }
        const jobs = lastStatus && Array.isArray(lastStatus.automationJobs) ? lastStatus.automationJobs : [];
        const jobFor = streamer => streamer ? jobs.find(job => Number(job.streamerId) === Number(streamer.id)) : null;
        document.getElementById("clientStreamerCount").textContent = clients.length;
        document.getElementById("clientStreamerLiveCount").textContent = clients.filter(item => item.streamer?.last_status === "live").length;
        document.getElementById("clientStreamerArmedCount").textContent = clients.filter(item => jobFor(item.streamer)?.armed).length;
        document.getElementById("clientStreamerSetupCount").textContent = clients.reduce((sum, item) => sum + item.setups.filter(setup => setup.request_status === "submitted").length, 0);
        clientStreamersList.innerHTML = clients.length ? clients.map(({ customer, channel, streamer, setups }) => {
            const job = jobFor(streamer), live = streamer?.last_status === "live", submitted = setups.filter(setup => setup.request_status === "submitted");
            return `<article class="streamer-row client-streamer-row"><div class="streamer-main"><div><span class="eyebrow">CLIENT STREAMER · ${escapeHtml(customer.display_name || customer.username)}</span><h3>@${escapeHtml(channel.channel_name)}</h3><p>@${escapeHtml(customer.username)} · ${customer.wallet.balance} tokens · ${submitted.length} submitted setup${submitted.length === 1 ? "" : "s"}</p></div><span class="status-badge ${live ? "live" : "offline"}">${live ? "LIVE" : "OFFLINE"}</span></div><div class="streamer-automation-panel"><div><span>Service status</span><strong>${job ? escapeHtml(automationJobButtonLabel(job).replace(/^Pause · /, "")) : streamer?.auto_comment_enabled ? "Queued to arm" : "Paused"}</strong></div><div><span>Comment setup</span><strong>${submitted.length ? escapeHtml(submitted[0].comment_option_title) : "No submitted setup"}</strong></div><div class="streamer-actions"><button class="secondary-button" type="button" data-open-client-stream="${escapeHtml(channel.channel_name)}">Open stream</button><button class="secondary-button" type="button" data-open-main-streamer="${streamer?.id || ""}">Manage in Streamers</button></div></div></article>`;
        }).join("") : '<div class="empty-state compact-empty"><h3>No client streamers</h3><p>Customer-added channels will appear here.</p></div>';
    } catch (error) { clientStreamersList.innerHTML = `<div class="auth-message">${escapeHtml(error.message)}</div>`; }
}

refreshClientStreamers?.addEventListener("click", async () => { await pollStatus(); await loadClientStreamers(); });
clientStreamersList?.addEventListener("click", event => {
    const open = event.target.closest("[data-open-client-stream]");
    if (open) window.open(`https://kick.com/${encodeURIComponent(open.dataset.openClientStream)}`, "_blank", "noopener,noreferrer");
    const manage = event.target.closest("[data-open-main-streamer]");
    if (manage) { document.querySelector('[data-target="streamersPage"]')?.click(); if (streamerViewFilter) { streamerViewFilter.value = manage.dataset.openMainStreamer; streamerViewFilter.dispatchEvent(new Event("change")); } }
});
customerInputsList?.addEventListener("click", async event => {
    const grantButton = event.target.closest("[data-grant-tokens]");
    if (grantButton) {
        const value = await requestTextDialog({ title: "Grant stream tokens", description: `Add tokens to @${grantButton.dataset.username}. One token pays for one submitted stream.`, label: "Token amount", value: "1" });
        if (value === null) return;
        try { await readApiJson(await fetch(`/api/admin/customers/${grantButton.dataset.grantTokens}/tokens`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: Number(value) }) }), "Grant tokens"); await loadCustomerInputs(); showMessage("Customer tokens granted."); } catch (error) { showMessage(error.message); }
        return;
    }
    const editButton = event.target.closest("[data-admin-edit]");
    const deleteButton = event.target.closest("[data-admin-delete]");
    const deleteCustomerButton = event.target.closest("[data-delete-customer]");
    if (deleteCustomerButton) {
        const confirmed = await requestConfirmDialog({ title: "Permanently delete customer?", description: `Delete @${deleteCustomerButton.dataset.username} and all of their sessions, channels, presets, setups, preferences, and subscription records? This cannot be undone.`, confirmLabel: "Delete customer", danger: true });
        if (!confirmed) return;
        try { const result = await readApiJson(await fetch(`/api/admin/customers/${deleteCustomerButton.dataset.deleteCustomer}`, { method: "DELETE" }), "Delete customer account"); await loadCustomerInputs(); showMessage(`Customer @${result.customer.username} deleted.`); } catch (error) { showMessage(error.message); }
        return;
    }
    if (editButton) {
        const type = editButton.dataset.adminEdit; const id = editButton.dataset.id;
        const name = await requestTextDialog({ title: `Edit customer ${type}`, description: "This updates the customer's saved configuration.", label: type === "channel" ? "Channel name" : type === "option" ? "Preset name" : "Setup name", value: editButton.dataset.name || "" });
        if (name === null) return;
        const body = type === "channel" ? { channelName: name } : type === "setup" ? { setupName: name } : { title: name, commentMode: editButton.dataset.mode, avoidRepeats: editButton.dataset.repeats === "true" };
        if (type === "option") {
            const mode = await requestChoiceDialog({ title: "Comment order", description: "Choose how this customer preset should be used.", selectedValue: editButton.dataset.mode, options: [{ value: "random", label: "Random" }, { value: "sequential", label: "Sequential" }] });
            if (!mode) return; body.commentMode = mode;
            body.avoidRepeats = await requestConfirmDialog({ title: "Avoid immediate repeats?", description: "Confirm to avoid using the same comment twice in a row. Cancel to allow repeats.", confirmLabel: "Avoid repeats" });
        }
        try { await readApiJson(await fetch(`/api/admin/customer-inputs/${type}/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }), "Edit customer input"); await loadCustomerInputs(); showMessage("Customer input updated."); } catch (error) { showMessage(error.message); }
    }
    if (deleteButton) {
        const type = deleteButton.dataset.adminDelete; const id = deleteButton.dataset.id;
        const confirmed = await requestConfirmDialog({ title: "Delete customer input?", description: `Delete ${deleteButton.dataset.name}? Related prepared setups may also be removed.`, confirmLabel: "Delete", danger: true });
        if (!confirmed) return;
        try { await readApiJson(await fetch(`/api/admin/customer-inputs/${type}/${id}`, { method: "DELETE" }), "Delete customer input"); await loadCustomerInputs(); showMessage("Customer input deleted."); } catch (error) { showMessage(error.message); }
    }
});

addAccountButton.addEventListener(
    "click",
    () => {
        openAccountEditor(
            null
        );
    }
);

function escapeHtml(value) {
    if (
        value === undefined ||
        value === null
    ) {
        return "";
    }

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className =
        `message ${type}`;

    setTimeout(() => {
        messageBox.className =
            "message hidden";
    }, 5000);
}

function showCommenterResult(
    text,
    type
) {
    commenterResult.textContent =
        text;

    commenterResult.className =
        `send-result ${type}`;
}

function getComments() {
    return commentsInput.value
        .split(/\r?\n/)
        .map(item => item.trim())
        .filter(Boolean);
}

function updateCommentCount() {
    const count =
        getComments().length;

    commentCount.textContent =
        `${count} comment${count === 1 ? "" : "s"}`;
}

function updateCommentDistributionPreview() {
    const accountIds = getSelectedCommenterAccountIds();
    const comments = getComments();
    const distribution = distributionModeSelect.value;

    document.querySelectorAll(".burst-setting").forEach(element => {
        element.classList.toggle("muted-setting", distribution !== "burst");
    });
    modeSelect.disabled = distribution === "burst";
    if (distribution === "burst") modeSelect.value = "random";
    modeSelect.title = distribution === "burst"
        ? "Burst mode always picks random comments and allows repeats."
        : "";

    if (accountIds.length === 0 || comments.length === 0) {
        commentDistributionPreview.innerHTML = "<small>Select accounts and add comments to preview distribution.</small>";
        return;
    }

    const names = accountIds.map(id => {
        const slot = accountSlotsCache.find(item => Number(item.account_id) === Number(id));
        return slot ? slot.label : `Account ${id}`;
    });

    if (distribution === "split") {
        commentDistributionPreview.innerHTML = names.map((name, accountIndex) => {
            const assigned = comments.filter((_, commentIndex) => commentIndex % names.length === accountIndex);
            return `<div><strong>${escapeHtml(name)}</strong><span>${assigned.length} comments</span><small>${assigned.slice(0, 3).map(escapeHtml).join(" · ")}${assigned.length > 3 ? " …" : ""}</small></div>`;
        }).join("");
        return;
    }

    const description = distribution === "burst"
        ? `One account sends ${Math.max(1, Number(burstSizeInput.value) || 3)} random comments, then the next account takes a turn. Repeats are allowed.`
        : "One comment per delay, rotating through selected accounts";
    commentDistributionPreview.innerHTML = `<div><strong>${distribution === "burst" ? "Account-by-account burst" : "Account rotation"}</strong><span>${names.length} senders · ${comments.length} comments</span><small>${description}</small></div>`;
}

function saveForm() {
    localStorage.setItem(
        "kick_channel",
        channelInput.value
    );

    localStorage.setItem(
        "kick_comments",
        commentsInput.value
    );

    localStorage.setItem(
        "kick_mode",
        modeSelect.value
    );

    localStorage.setItem(
        "kick_avoid_repeats",
        avoidRepeats.checked
            ? "1"
            : "0"
    );

    localStorage.setItem(
        "kick_min_delay",
        minDelay.value
    );

    localStorage.setItem(
        "kick_max_delay",
        maxDelay.value
    );
}

function restoreForm() {
    channelInput.value =
        localStorage.getItem(
            "kick_channel"
        ) || "";

    commentsInput.value =
        localStorage.getItem(
            "kick_comments"
        ) || "";

    modeSelect.value =
        localStorage.getItem(
            "kick_mode"
        ) || "random";

    avoidRepeats.checked =
        localStorage.getItem(
            "kick_avoid_repeats"
        ) !== "0";

    minDelay.value = "5";
    maxDelay.value = "5";

    updateCommentCount();
}


function defaultRedirectUri() {
    return "https://kickflow.lenaide.com/auth/kick/callback";
}


function openAccountEditor(
    slot
) {
    const editing =
        Boolean(
            slot
        );

    accountEditorTitle.textContent =
        editing
            ? `Edit ${slot.label}`
            : "Add account";

    accountEditorId.value =
        editing
            ? String(
                slot.id
            )
            : "";

    accountEditorLabel.value =
        editing
            ? slot.label
            : "";

    accountEditorClientId.value =
        editing
            ? (
                slot.client_id ||
                ""
            )
            : "";

    /*
    Never prefill a saved secret.
    */
    accountEditorClientSecret.value =
        "";

    accountEditorRedirectUri.value =
        editing
            ? (
                slot.redirect_uri ||
                defaultRedirectUri()
            )
            : defaultRedirectUri();

    accountEditorSecretHelp.textContent =
        editing &&
        slot.has_client_secret
            ? "A Client Secret is already saved. Leave this field blank to keep it, or enter a new secret to replace it."
            : "The secret is encrypted before it is stored in SQLite.";

    saveAccountEditorButton.textContent =
        editing
            ? "Save changes"
            : "Save account";

    openCompactModal(accountEditorPanel, accountEditorLabel);
}


function closeAccountEditor() {
    closeCompactModal(accountEditorPanel);

    accountEditorId.value =
        "";

    accountEditorClientSecret.value =
        "";
}


cancelAccountEditorButton.addEventListener(
    "click",
    closeAccountEditor
);


closeAccountEditorButton.addEventListener(
    "click",
    closeAccountEditor
);


saveAccountEditorButton.addEventListener(
    "click",
    async () => {
        const id =
            Number(
                accountEditorId.value ||
                0
            );

        const editing =
            id > 0;

        const label =
            accountEditorLabel.value
                .trim();

        const clientId =
            accountEditorClientId.value
                .trim();

        const clientSecret =
            accountEditorClientSecret.value
                .trim();

        const redirectUri =
            accountEditorRedirectUri.value
                .trim();

        if (!label) {
            showMessage(
                "Enter an account label.",
                "error"
            );

            return;
        }

        if (!clientId) {
            showMessage(
                "Enter the Kick Client ID.",
                "error"
            );

            return;
        }

        const currentSlot =
            editing
                ? accountSlotsCache.find(
                    item =>
                        Number(
                            item.id
                        ) ===
                        id
                )
                : null;

        if (
            !editing &&
            !clientSecret
        ) {
            showMessage(
                "Enter the Kick Client Secret.",
                "error"
            );

            return;
        }

        if (
            editing &&
            !clientSecret &&
            currentSlot &&
            !currentSlot.has_client_secret
        ) {
            showMessage(
                "This account does not have a saved Client Secret yet. Enter one.",
                "error"
            );

            return;
        }

        if (!redirectUri) {
            showMessage(
                "Enter the OAuth Redirect URI.",
                "error"
            );

            return;
        }

        saveAccountEditorButton.disabled =
            true;

        saveAccountEditorButton.textContent =
            "Saving...";

        try {
            const payload = {
                label,
                clientId,
                redirectUri
            };

            /*
            On edit, blank secret means keep it.
            */
            if (
                !editing ||
                clientSecret
            ) {
                payload.clientSecret =
                    clientSecret;
            }

            if (editing) {
                payload.enabled =
                    currentSlot
                        ? currentSlot.enabled
                        : true;
            }

            const response =
                await fetch(
                    editing
                        ? `/api/account-slots/${id}`
                        : "/api/account-slots",

                    {
                        method:
                            editing
                                ? "PATCH"
                                : "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(
                                payload
                            )
                    }
                );

            const result =
                await response.json();

            if (!result.success) {
                throw new Error(
                    result.error
                );
            }

            closeAccountEditor();

            await loadAccounts();

            showMessage(
                editing
                    ? "Account credentials updated."
                    : "Account saved. Click Connect Kick when ready.",
                "success"
            );
        }
        catch (error) {
            showMessage(
                error.message,
                "error"
            );
        }
        finally {
            saveAccountEditorButton.disabled =
                false;

            saveAccountEditorButton.textContent =
                editing
                    ? "Save changes"
                    : "Save account";
        }
    }
);

function checkUrlMessage() {
    const params =
        new URLSearchParams(
            window.location.search
        );

    if (
        params.get("connected") === "1"
    ) {
        showMessage(
            params.get("relinked")
                ? `Kick account reconnected successfully. It was moved from "${params.get("relinked")}".`
                : "Kick account connected successfully.",
            "success"
        );

        window.history.replaceState(
            {},
            "",
            "/"
        );
    }

    if (params.get("error")) {
        showMessage(
            "Kick authorization failed. Check the PowerShell terminal.",
            "error"
        );

        window.history.replaceState(
            {},
            "",
            "/"
        );
    }
}


async function loadAccounts() {
    try {
        const [
            slotsResponse,
            accountsResponse
        ] =
            await Promise.all([
                fetch(
                    "/api/account-slots",
                    {
                        cache:
                            "no-store"
                    }
                ),

                fetch(
                    "/api/accounts",
                    {
                        cache:
                            "no-store"
                    }
                )
            ]);

        const slotsResult =
            await slotsResponse.json();

        const accountsResult =
            await accountsResponse.json();

        if (!slotsResult.success) {
            throw new Error(
                slotsResult.error
            );
        }

        if (!accountsResult.success) {
            throw new Error(
                accountsResult.error
            );
        }

        accountSlotsCache =
            slotsResult.slots;

        connectedAccountsCache =
            accountsResult.accounts;

        renderAccountSlots();

        renderAccountSelect(
            connectedAccountsCache
        );

        if (streamersCache.length > 0) {
            renderStreamers();
        }
    }
    catch (error) {
        console.error(
            error
        );

        accountsContainer.innerHTML =
            `
                <div class="empty">
                    Could not load account readiness.
                </div>
            `;

        accountSelect.innerHTML =
            `
                <option value="">
                    Could not load accounts
                </option>
            `;
    }
}


function renderAccountSelect(
    accounts
) {
    const previous = new Set(
        [...accountSelect.selectedOptions].map(option => String(option.value))
    );

    const connectedIds =
        new Set(
            accountSlotsCache
                .filter(
                    slot =>
                        slot.connected &&
                        slot.enabled &&
                        slot.connection_status !== "reconnect_required"
                )
                .map(
                    slot =>
                        Number(
                            slot.account_id
                        )
                )
        );

    const usableAccounts =
        accounts.filter(
            account =>
                connectedIds.has(
                    Number(
                        account.id
                    )
                )
        );

    if (
        usableAccounts.length ===
        0
    ) {
        accountSelect.innerHTML =
            `
                <option value="">
                    No connected enabled accounts
                </option>
            `;

        selectAllCommenterAccountsButton.disabled = true;
        selectAllCommenterAccountsButton.textContent = "Select all";

        return;
    }

    accountSelect.innerHTML =
        usableAccounts
            .map(
                account => {
                    const slot =
                        accountSlotsCache.find(
                            item =>
                                Number(
                                    item.account_id
                                ) ===
                                Number(
                                    account.id
                                )
                        );

                    const display =
                        slot
                            ? `${slot.label} (${account.name})`
                            : account.name;

                    return `
                        <option value="${account.id}">
                            ${escapeHtml(display)}
                        </option>
                    `;
                }
            )
            .join("");

    [...accountSelect.options].forEach(option => {
        option.selected = previous.has(String(option.value));
    });
    selectAllCommenterAccountsButton.disabled = false;
    updateCommenterSelectAllButton();
    updateCommentDistributionPreview();
}

function getSelectedCommenterAccountIds() {
    return [...accountSelect.selectedOptions]
        .map(option => Number(option.value))
        .filter(id => Number.isInteger(id) && id > 0);
}

function selectOnlyCommenterAccount(accountId) {
    [...accountSelect.options].forEach(option => {
        option.selected = String(option.value) === String(accountId);
    });
    accountSelect.dispatchEvent(new Event("change", { bubbles: true }));
    updateCommenterSelectAllButton();
}

function updateCommenterSelectAllButton() {
    const options = [...accountSelect.options].filter(option => option.value);
    const allSelected = options.length > 0 && options.every(option => option.selected);
    selectAllCommenterAccountsButton.textContent = allSelected ? "Clear all" : "Select all";
}

selectAllCommenterAccountsButton.addEventListener("click", () => {
    const options = [...accountSelect.options].filter(option => option.value);
    const selectAll = !options.every(option => option.selected);
    options.forEach(option => { option.selected = selectAll; });
    accountSelect.dispatchEvent(new Event("change", { bubbles: true }));
    updateCommenterSelectAllButton();
    updateCommentDistributionPreview();
});

accountSelect.addEventListener("change", updateCommenterSelectAllButton);
accountSelect.addEventListener("change", updateCommentDistributionPreview);
distributionModeSelect.addEventListener("change", updateCommentDistributionPreview);
presetTypeSelect.addEventListener("change", () => {
    if (presetTypeSelect.value === "burst") {
        distributionModeSelect.value = "burst";
        modeSelect.value = "random";
    }
    else if (distributionModeSelect.value === "burst") {
        distributionModeSelect.value = "rotate";
    }
    updateCommentDistributionPreview();
});
burstSizeInput.addEventListener("input", updateCommentDistributionPreview);
burstGapInput.addEventListener("input", updateCommentDistributionPreview);


function getFilteredAccountSlots() {
    const search =
        (
            accountSearchInput.value ||
            ""
        )
            .trim()
            .toLowerCase();

    const filter =
        accountStatusFilter.value;

    const sort =
        accountSortSelect.value;

    let rows =
        accountSlotsCache.filter(
            slot => {
                const haystack =
                    [
                        slot.label,
                        slot.kick_name,
                        slot.kick_user_id,
                        slot.callback_name,
                        slot.client_id,
                        slot.credentials_ready
                            ? "credentials ready"
                            : "credentials missing",
                        slot.connected
                            ? "connected"
                            : "not connected",

                        slot.connection_status === "reconnect_required"
                            ? "reconnect required"
                            : "",
                        slot.enabled
                            ? "enabled"
                            : "disabled"
                    ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();

                if (
                    search &&
                    !haystack.includes(
                        search
                    )
                ) {
                    return false;
                }

                if (
                    filter ===
                        "connected" &&
                    !slot.connected
                ) {
                    return false;
                }

                if (
                    filter ===
                        "not_connected" &&
                    slot.connected
                ) {
                    return false;
                }

                if (
                    filter ===
                        "reconnect_required" &&
                    slot.connection_status !==
                        "reconnect_required"
                ) {
                    return false;
                }

                if (
                    filter ===
                        "enabled" &&
                    !slot.enabled
                ) {
                    return false;
                }

                if (
                    filter ===
                        "disabled" &&
                    slot.enabled
                ) {
                    return false;
                }

                return true;
            }
        );

    rows =
        [...rows];

    if (
        sort ===
        "oldest"
    ) {
        rows.sort(
            (
                a,
                b
            ) =>
                Number(
                    a.created_at
                ) -
                Number(
                    b.created_at
                )
        );
    }
    else if (
        sort ===
        "label"
    ) {
        rows.sort(
            (
                a,
                b
            ) =>
                String(
                    a.label
                ).localeCompare(
                    String(
                        b.label
                    )
                )
        );
    }
    else if (
        sort ===
        "sent"
    ) {
        rows.sort(
            (
                a,
                b
            ) =>
                Number(
                    b.sent_count ||
                    0
                ) -
                Number(
                    a.sent_count ||
                    0
                )
        );
    }
    else {
        rows.sort(
            (
                a,
                b
            ) =>
                Number(
                    b.created_at
                ) -
                Number(
                    a.created_at
                )
        );
    }

    return rows;
}


function renderAccountSlots() {
    const rows =
        getFilteredAccountSlots();

    accountCount.textContent =
        `${rows.length}/${accountSlotsCache.length} shown`;

    const validSlotIds =
        new Set(
            accountSlotsCache.map(
                slot => Number(slot.id)
            )
        );

    selectedAccountSlotIds.forEach(
        id => {
            if (!validSlotIds.has(id)) {
                selectedAccountSlotIds.delete(id);
            }
        }
    );

    updateAccountSelectionControls();

    if (
        rows.length ===
        0
    ) {
        accountsContainer.innerHTML =
            `
                <div class="empty-state compact-empty">

                    <div class="empty-icon">
                        A
                    </div>

                    <h3>
                        No accounts match
                    </h3>

                    <p>
                        Add an account or adjust the filters.
                    </p>

                </div>
            `;
        paginateRenderedList(accountsContainer, "accounts", ".account-readiness-row", 4);
        return;
    }

    accountsContainer.innerHTML =
        rows
            .map(
                slot => {
                    const kickStatus =
                        slot.connection_status === "reconnect_required"
                            ? `
                                <div class="kick-reconnect-required-pill">
                                    Reconnect required
                                </div>

                                <div class="kick-connected-text">
                                    Kick rejected this account's refresh token. Reconnect it before sending comments.
                                </div>
                            `
                            : slot.connected
                            ? `
                                <div class="kick-connected-pill">
                                    Connected
                                </div>

                                <div class="kick-connected-text">
                                    Kick OAuth completed successfully.
                                </div>
                            `
                            : `
                                <div class="kick-not-connected-pill">
                                    Not connected
                                </div>

                                <div class="kick-connected-text">
                                    Connect this slot to a Kick account.
                                </div>
                            `;

                    return `
                        <div class="account-readiness-row">

                            <div class="account-cell account-identity">
                                <input
                                    class="account-select-checkbox"
                                    type="checkbox"
                                    data-slot-id="${slot.id}"
                                    aria-label="Select ${escapeHtml(slot.label)}"
                                    ${slot.connected && slot.connection_status !== "reconnect_required" ? "" : "disabled"}
                                    ${selectedAccountSlotIds.has(Number(slot.id)) ? "checked" : ""}
                                >

                                <div>
                                    <strong class="readiness-account-label">
                                        ${escapeHtml(slot.label)}
                                    </strong>

                                    <span class="readiness-account-id">
                                        ${
                                            slot.kick_user_id
                                                ? escapeHtml(
                                                    String(
                                                        slot.kick_user_id
                                                    )
                                                )
                                                : "No Kick ID"
                                        }
                                    </span>
                                </div>
                            </div>


                            <div class="credentials-cell">

                                ${
                                    slot.credentials_ready
                                        ? `
                                            <div class="credential-ready-pill">
                                                App saved
                                            </div>
                                        `
                                        : `
                                            <div class="credential-missing-pill">
                                                Missing
                                            </div>
                                        `
                                }

                                <div class="credential-client-id">
                                    ${
                                        slot.client_id
                                            ? `Client ID: ${escapeHtml(slot.client_id)}`
                                            : "No Client ID"
                                    }
                                </div>

                                <div class="credential-secret-status">
                                    ${
                                        slot.has_client_secret
                                            ? "Client Secret: ••••••••••••"
                                            : "No Client Secret"
                                    }
                                </div>

                            </div>


                            <div class="kick-cell">
                                ${kickStatus}

                                ${
                                    slot.kick_name
                                        ? `
                                            <div class="kick-username">
                                                @${escapeHtml(slot.kick_name)}
                                            </div>
                                        `
                                        : ""
                                }
                            </div>


                            <div>
                                <span class="enabled-pill ${
                                    slot.enabled
                                        ? "enabled"
                                        : "disabled"
                                }">
                                    ${
                                        slot.enabled
                                            ? "Enabled"
                                            : "Disabled"
                                    }
                                </span>
                            </div>


                            <div class="sent-cell">
                                ${Number(
                                    slot.sent_count ||
                                    0
                                )}
                            </div>


                            <div class="callback-cell">
                                ${escapeHtml(
                                    slot.callback_name ||
                                    "Default"
                                )}
                            </div>


                            <div class="readiness-actions">

                                ${
                                    slot.connection_status === "reconnect_required"
                                        ? slot.credentials_ready
                                            ? `
                                                <a
                                                    class="connect-kick-button"
                                                    href="/auth/kick?slotId=${encodeURIComponent(slot.id)}"
                                                >
                                                    Reconnect Kick
                                                </a>
                                            `
                                            : `
                                                <button
                                                    class="secondary-button credentials-needed-button"
                                                    data-slot-id="${slot.id}"
                                                >
                                                    Add credentials
                                                </button>
                                            `
                                        : slot.connected
                                        ? `
                                            <button
                                                class="secondary-button view-slot-button"
                                                data-slot-id="${slot.id}"
                                            >
                                                View
                                            </button>
                                        `
                                        : slot.credentials_ready
                                            ? `
                                                <a
                                                    class="connect-kick-button"
                                                    href="/auth/kick?slotId=${encodeURIComponent(slot.id)}"
                                                >
                                                    Connect Kick
                                                </a>
                                            `
                                            : `
                                                <button
                                                    class="secondary-button credentials-needed-button"
                                                    data-slot-id="${slot.id}"
                                                >
                                                    Add credentials
                                                </button>
                                            `
                                }

                                <button
                                    class="secondary-button toggle-slot-button"
                                    data-slot-id="${slot.id}"
                                >
                                    ${
                                        slot.enabled
                                            ? "Disable"
                                            : "Enable"
                                    }
                                </button>

                                <button
                                    class="secondary-button edit-slot-button"
                                    data-slot-id="${slot.id}"
                                >
                                    Edit
                                </button>

                                <button
                                    class="remove-button delete-slot-button"
                                    data-slot-id="${slot.id}"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    `;
                }
            )
            .join("");

    paginateRenderedList(accountsContainer, "accounts", ".account-readiness-row", 4);

    accountsContainer
        .querySelectorAll(".account-select-checkbox")
        .forEach(
            checkbox => {
                checkbox.addEventListener(
                    "change",
                    async () => {
                        const id =
                            Number(checkbox.dataset.slotId);

                        if (checkbox.checked) {
                            selectedAccountSlotIds.add(id);
                        }
                        else {
                            selectedAccountSlotIds.delete(id);
                        }

                        updateAccountSelectionControls();
                    }
                );
            }
        );

    accountsContainer
        .querySelectorAll(
            ".credentials-needed-button"
        )
        .forEach(
            button => {
                button.addEventListener(
                    "click",
                    async () => {
                        const slot =
                            accountSlotsCache.find(
                                item =>
                                    String(
                                        item.id
                                    ) ===
                                    String(
                                        button.dataset.slotId
                                    )
                            );

                        if (slot) {
                            openAccountEditor(
                                slot
                            );
                        }
                    }
                );
            }
        );

    accountsContainer
        .querySelectorAll(
            ".view-slot-button"
        )
        .forEach(
            button => {
                button.addEventListener(
                    "click",
                    async () => {
                        const slot =
                            accountSlotsCache.find(
                                item =>
                                    String(
                                        item.id
                                    ) ===
                                    String(
                                        button.dataset.slotId
                                    )
                            );

                        if (!slot) {
                            return;
                        }

                        await requestInfoDialog({
                            title: "Account details",
                            description: [
                                `Label: ${slot.label}`,
                                `Client ID: ${slot.client_id || "—"}`,
                                `Client Secret: ${slot.has_client_secret ? "Saved" : "Missing"}`,
                                `Redirect URI: ${slot.redirect_uri || "—"}`,
                                `Kick: ${slot.kick_name || "Not connected"}`,
                                `Kick ID: ${slot.kick_user_id || "—"}`,
                                `Status: ${slot.enabled ? "Enabled" : "Disabled"}`,
                                `Sent: ${slot.sent_count || 0}`,
                                `Callback: ${slot.callback_name || "Default"}`
                            ].join("\n")
                        });
                    }
                );
            }
        );

    accountsContainer
        .querySelectorAll(
            ".edit-slot-button"
        )
        .forEach(
            button => {
                button.addEventListener(
                    "click",
                    () => {
                        editAccountSlot(
                            Number(
                                button.dataset.slotId
                            )
                        );
                    }
                );
            }
        );

    accountsContainer
        .querySelectorAll(
            ".toggle-slot-button"
        )
        .forEach(
            button => {
                button.addEventListener(
                    "click",
                    () => {
                        toggleAccountSlot(
                            Number(
                                button.dataset.slotId
                            )
                        );
                    }
                );
            }
        );

    accountsContainer
        .querySelectorAll(
            ".delete-slot-button"
        )
        .forEach(
            button => {
                button.addEventListener(
                    "click",
                    () => {
                        removeAccountSlot(
                            Number(
                                button.dataset.slotId
                            )
                        );
                    }
                );
            }
        );
}


function updateAccountSelectionControls() {
    const connectedIds =
        accountSlotsCache
            .filter(slot => slot.connected)
            .map(slot => Number(slot.id));

    const selectedConnectedCount =
        connectedIds.filter(
            id => selectedAccountSlotIds.has(id)
        ).length;

    const allConnectedSelected =
        connectedIds.length > 0 &&
        selectedConnectedCount === connectedIds.length;

    selectAllConnectedButton.disabled =
        connectedIds.length === 0;

    selectAllConnectedButton.textContent =
        allConnectedSelected
            ? "Clear connected"
            : "Select all connected";

    selectedAccountCount.textContent =
        `${selectedAccountSlotIds.size} selected`;

    selectedAccountCount.classList.toggle(
        "hidden",
        selectedAccountSlotIds.size === 0
    );
}


selectAllConnectedButton.addEventListener(
    "click",
    () => {
        const connectedIds =
            accountSlotsCache
                .filter(slot => slot.connected)
                .map(slot => Number(slot.id));

        const allConnectedSelected =
            connectedIds.length > 0 &&
            connectedIds.every(
                id => selectedAccountSlotIds.has(id)
            );

        connectedIds.forEach(
            id => {
                if (allConnectedSelected) {
                    selectedAccountSlotIds.delete(id);
                }
                else {
                    selectedAccountSlotIds.add(id);
                }
            }
        );

        renderAccountSlots();
    }
);


function showStreamerResult(
    text,
    type = "success"
) {
    streamerResult.textContent = text;
    streamerResult.className =
        `send-result ${type}`;
}

function getStreamerReadiness(streamer, automationJob = null, overrides = {}) {
    const presetId = Number(overrides.presetId || (automationJob && automationJob.presetId) || streamer.preset_id);
    const buffer = Number(overrides.buffer || streamer.offline_buffer_seconds || 180);
    const preset = presetsCache.find(item => Number(item.id) === presetId && item.preset_type !== "burst");
    const accounts = Array.isArray(streamer.assigned_accounts) ? streamer.assigned_accounts : [];
    const assignedSlots = accounts
        .map(account => accountSlotsCache.find(slot => Number(slot.id) === Number(account.slot_id)))
        .filter(Boolean);
    const activeSlots = accounts
        .filter(account => account.is_active_sender)
        .map(account => accountSlotsCache.find(slot => Number(slot.id) === Number(account.slot_id)))
        .filter(slot => slot && slot.connected && slot.enabled && slot.connection_status !== "reconnect_required");
    const minimumDelay = Number(preset && preset.min_delay);
    const maximumDelay = Number(preset && preset.max_delay);
    const checks = [
        { label: "Streamer selected", passed: Boolean(streamer && streamer.id) },
        { label: "Regular preset with comments", passed: Boolean(preset && Array.isArray(preset.comments) && preset.comments.length > 0) },
        { label: "Account authenticated", passed: assignedSlots.some(slot => slot.connected && slot.enabled && slot.connection_status !== "reconnect_required") },
        { label: "Active sender available", passed: activeSlots.length > 0 },
        { label: "Valid comment delay", passed: Boolean(preset && minimumDelay >= 5 && maximumDelay >= minimumDelay) },
        { label: "Offline buffer configured", passed: buffer >= 30 && buffer <= 1800 }
    ];
    return {
        checks,
        ready: checks.every(check => check.passed),
        passed: checks.filter(check => check.passed).length,
        total: checks.length,
        burstAvailable: presetsCache.some(item => item.preset_type === "burst" && item.comments.length > 0)
    };
}


function renderStreamers() {
    streamerCountBadge.textContent =
        streamersCache.length;

    streamerTotalCount.textContent =
        streamersCache.length;

    streamerAccountCount.textContent =
        accountSlotsCache.filter(
            slot => slot.connected && slot.enabled && slot.connection_status !== "reconnect_required"
        ).length;

    streamerLiveCount.textContent =
        streamersCache.filter(
            streamer => streamer.last_status === "live"
        ).length;

    if (streamersCache.length === 0) {
        streamerPagination?.classList.add("hidden-card");
        streamerList.innerHTML = `
            <div class="empty-state compact-empty">
                <div class="empty-icon">S</div>
                <h3>No streamers added</h3>
                <p>Add a Kick channel to begin distributing accounts and comments.</p>
            </div>
        `;
        return;
    }

    const selectedStreamerId = Number(streamerViewFilter?.value || 0);
    const visibleStreamers = streamersCache
        .filter(streamer => (!selectedStreamerId || Number(streamer.id) === selectedStreamerId) && (!streamerLiveOnly || streamer.last_status === "live"))
        .sort((a, b) => {
            const liveDifference = Number(b.last_status === "live") - Number(a.last_status === "live");
            return liveDifference || String(a.slug).localeCompare(String(b.slug));
        });

    if (visibleStreamers.length === 0) {
        streamerPagination?.classList.add("hidden-card");
        streamerList.innerHTML = `<div class="empty-state compact-empty"><h3>${streamerLiveOnly ? "No streamers are live" : "Streamer not found"}</h3><p>${streamerLiveOnly ? "Live channels will appear here automatically." : "Choose All streamers or select another channel."}</p></div>`;
        return;
    }

    const totalPages = Math.max(1, Math.ceil(visibleStreamers.length / STREAMERS_PER_PAGE));
    streamerCurrentPage = Math.min(Math.max(1, streamerCurrentPage), totalPages);
    const pageStart = (streamerCurrentPage - 1) * STREAMERS_PER_PAGE;
    const pagedStreamers = visibleStreamers.slice(pageStart, pageStart + STREAMERS_PER_PAGE);
    streamerPagination?.classList.toggle("hidden-card", totalPages <= 1);
    if (streamerPageLabel) streamerPageLabel.textContent = `Page ${streamerCurrentPage} of ${totalPages} · ${visibleStreamers.length} streamers`;
    if (previousStreamerPageButton) previousStreamerPageButton.disabled = streamerCurrentPage <= 1;
    if (nextStreamerPageButton) nextStreamerPageButton.disabled = streamerCurrentPage >= totalPages;

    streamerList.innerHTML =
        pagedStreamers.map(
            streamer => {
                const status =
                    streamer.last_status || "unknown";

                const accounts =
                    Array.isArray(streamer.assigned_accounts)
                        ? streamer.assigned_accounts
                        : [];

                const automationActive =
                    Boolean(
                        lastStatus &&
                        Array.isArray(lastStatus.automationJobs) &&
                        lastStatus.automationJobs.some(job => Number(job.streamerId) === Number(streamer.id))
                    );
                const automationJob = lastStatus && Array.isArray(lastStatus.automationJobs)
                    ? lastStatus.automationJobs.find(job => Number(job.streamerId) === Number(streamer.id))
                    : null;
                const readiness = getStreamerReadiness(streamer, automationJob);

                return `
                    <div class="streamer-row">
                        <div class="streamer-main">
                            <div class="streamer-heading">
                                <div>
                                    <strong class="streamer-name">@${escapeHtml(streamer.slug)}</strong>
                                    <div class="streamer-meta-line">
                                        ${Number(streamer.comment_count || 0)} comments ·
                                        ${Number(streamer.assigned_account_count || accounts.length)} accounts
                                        ${streamer.last_category_name ? ` · <span class="streamer-category-text">${escapeHtml(streamer.last_category_name)}</span>` : ""}
                                    </div>
                                </div>
                                <span class="monitor-status ${escapeHtml(status)}">
                                    ${escapeHtml(status.toUpperCase())}
                                </span>
                            </div>

                            ${streamer.last_title ? `
                                <div class="streamer-title">${escapeHtml(streamer.last_title)}</div>
                            ` : ""}

                            ${status === "live" ? `
                                <div class="streamer-live-category">
                                    <span>Live category</span>
                                    <strong>${escapeHtml(streamer.last_category_name || "Uncategorized")}</strong>
                                </div>
                            ` : ""}

                            <div class="streamer-automation-config">
                                <label>
                                    <span>Comment preset</span>
                                    <select class="streamer-preset-select" data-streamer-id="${streamer.id}">
                                        <option value="">Choose saved comments</option>
                                        ${presetsCache.filter(preset => preset.preset_type !== "burst").map(preset => `
                                            <option value="${preset.id}" ${Number(automationJob && automationJob.presetId || streamer.preset_id) === Number(preset.id) ? "selected" : ""}>
                                                ${escapeHtml(preset.name)} (${preset.comments.length})
                                            </option>`).join("")}
                                    </select>
                                    <small>The selected preset stays assigned until you change it.</small>
                                </label>
                                <label>
                                    <span>Offline buffer</span>
                                    <div class="input-with-unit">
                                        <input class="streamer-buffer-input" data-streamer-id="${streamer.id}" type="number" min="30" max="1800" value="${Number(streamer.offline_buffer_seconds || 180)}">
                                        <span>sec</span>
                                    </div>
                                </label>
                                <button class="secondary-button save-streamer-automation-button" data-streamer-id="${streamer.id}">
                                    Save setup
                                </button>
                            </div>

                            <button class="streamer-readiness-button ${readiness.ready ? "ready" : "incomplete"}" type="button" data-streamer-id="${streamer.id}">
                                <span>${readiness.ready ? "Ready to run" : "Setup incomplete"}</span>
                                <strong>${readiness.passed}/${readiness.total}</strong>
                            </button>

                        </div>

                        <details class="streamer-accounts-details" ${accounts.length === 0 ? "open" : ""}>
                                    <summary>
                                        <span>
                                            <strong>${accounts.length}</strong> assigned accounts
                                            <small>${accounts.filter(account => account.account_id).length} connected</small>
                                        </span>
                                        <span class="details-toggle-label">View accounts</span>
                                    </summary>

                                    <div class="streamer-account-manager" data-streamer-id="${streamer.id}">
                                        <div class="account-manager-heading">
                                            <div>
                                                <strong>Account association</strong>
                                                <small>Select monitored accounts and choose one or more active senders.</small>
                                            </div>
                                            <div class="account-manager-heading-actions">
                                                <button class="text-button select-all-streamer-accounts-button" type="button">${accountSlotsCache.filter(slot => slot.connected && slot.enabled && slot.connection_status !== "reconnect_required").length > 0 && accountSlotsCache.filter(slot => slot.connected && slot.enabled && slot.connection_status !== "reconnect_required").every(slot => accounts.some(account => Number(account.slot_id) === Number(slot.id) && account.is_active_sender)) ? "Clear all" : "Select all"}</button>
                                                <span>Active sender</span>
                                            </div>
                                        </div>

                                        <div class="account-manager-options">
                                            ${accountSlotsCache
                                                .filter(slot => slot.connected && slot.enabled && slot.connection_status !== "reconnect_required")
                                                .map(slot => {
                                                    const assigned = accounts.some(account => Number(account.slot_id) === Number(slot.id));
                                                    const assignedAccount = accounts.find(account => Number(account.slot_id) === Number(slot.id));
                                                    const active = Boolean(assignedAccount && assignedAccount.is_active_sender);
                                                    return `
                                                        <label class="account-manager-option ${active ? "active" : ""}">
                                                            <input class="associated-account-checkbox" type="checkbox" value="${slot.id}" ${assigned ? "checked" : ""}>
                                                            <span>${escapeHtml(slot.label)}</span>
                                                            <input class="active-sender-checkbox" type="checkbox" value="${slot.id}" ${active ? "checked" : ""} aria-label="Use ${escapeHtml(slot.label)} as an active sender">
                                                        </label>`;
                                                }).join("")}
                                        </div>

                                        <div class="account-manager-footer">
                                            <small>Associated accounts are monitoring-only unless marked as an active sender.</small>
                                            <button class="secondary-button save-streamer-accounts-button" data-streamer-id="${streamer.id}">Save accounts</button>
                                        </div>
                                    </div>

                                    <div class="streamer-account-chips">
                                        ${accounts.map(account => `
                                            <span class="streamer-account-chip ${account.account_id ? "connected" : "disconnected"}">
                                                <i></i>
                                                <span>${escapeHtml(account.label)}</span>
                                                <small>${Number(account.assigned_comment_count || 0)}</small>
                                            </span>
                                        `).join("")}
                                    </div>
                        </details>

                        <div class="streamer-actions">
                            <div class="streamer-burst-control">
                                <select class="streamer-burst-preset" data-streamer-id="${streamer.id}" aria-label="Burst preset for @${escapeHtml(streamer.slug)}">
                                    <option value="">Choose burst preset</option>
                                    ${presetsCache.filter(preset => preset.preset_type === "burst").map(preset => `
                                        <option value="${preset.id}" ${Number(automationJob && automationJob.manualBurstPresetId) === Number(preset.id) ? "selected" : ""}>
                                            ${escapeHtml(preset.name)} (${preset.comments.length})
                                        </option>`).join("")}
                                </select>
                                <div class="input-with-unit">
                                    <input class="streamer-burst-duration" data-streamer-id="${streamer.id}" type="number" min="5" max="300" value="30" aria-label="Burst duration for @${escapeHtml(streamer.slug)}">
                                    <span>sec</span>
                                </div>
                                <button class="secondary-button streamer-burst-button" data-streamer-id="${streamer.id}" ${automationJob && Number(automationJob.manualBurstUntil || 0) > Date.now() ? "disabled" : ""}>
                                    ${automationJob && Number(automationJob.manualBurstUntil || 0) > Date.now() ? "Bursting…" : "Burst now"}
                                </button>
                            </div>
                            <button class="secondary-button open-stream-preview-button" data-streamer-id="${streamer.id}">
                                Open stream
                            </button>
                            <button class="secondary-button edit-streamer-comments-button" data-streamer-id="${streamer.id}">
                                Comments
                            </button>
                            <button class="${automationActive ? "danger-button" : "primary-button"} auto-comment-streamer-button" data-streamer-id="${streamer.id}" title="${escapeHtml(automationJob && automationJob.lastError ? automationJob.lastError : "")}">
                                ${automationJob ? automationJobButtonLabel(automationJob) : "Enable auto-detect"}
                            </button>
                            <button class="remove-button delete-streamer-button" data-streamer-id="${streamer.id}">
                                Delete
                            </button>
                        </div>
                    </div>
                `;
            }
        ).join("");

    streamerList.querySelectorAll(".open-stream-preview-button").forEach(button => {
        button.addEventListener("click", () => {
            const streamer = streamersCache.find(
                item => Number(item.id) === Number(button.dataset.streamerId)
            );
            if (!streamer) return;

            window.open(
                `https://kick.com/${encodeURIComponent(streamer.slug)}`,
                "_blank",
                "noopener,noreferrer"
            );
        });
    });

    streamerList.querySelectorAll(".streamer-readiness-button").forEach(button => {
        button.addEventListener("click", async () => {
            const streamer = streamersCache.find(item => Number(item.id) === Number(button.dataset.streamerId));
            if (!streamer) return;
            const row = button.closest(".streamer-row");
            const readiness = getStreamerReadiness(streamer, null, {
                presetId: Number(row.querySelector(".streamer-preset-select").value),
                buffer: Number(row.querySelector(".streamer-buffer-input").value)
            });
            await requestInfoDialog({
                title: `Readiness for @${streamer.slug}`,
                description: `${readiness.checks.map(check => `${check.passed ? "✓" : "○"} ${check.label}`).join("\n")}\n${readiness.burstAvailable ? "✓" : "○"} Burst preset available (optional)`
            });
        });
    });

    streamerList.querySelectorAll(".active-sender-checkbox").forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            const option = checkbox.closest(".account-manager-option");
            option.querySelector(".associated-account-checkbox").checked = true;
            option.classList.toggle("active", checkbox.checked);
        });
    });

    streamerList.querySelectorAll(".associated-account-checkbox").forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) return;
            const option = checkbox.closest(".account-manager-option");
            const activeCheckbox = option.querySelector(".active-sender-checkbox");
            activeCheckbox.checked = false;
            option.classList.remove("active");
        });
    });

    streamerList.querySelectorAll(".select-all-streamer-accounts-button").forEach(button => {
        button.addEventListener("click", () => {
            const manager = button.closest(".streamer-account-manager");
            const associated = [...manager.querySelectorAll(".associated-account-checkbox")];
            const active = [...manager.querySelectorAll(".active-sender-checkbox")];
            const selectAll = !active.every(checkbox => checkbox.checked);

            associated.forEach(checkbox => { checkbox.checked = selectAll; });
            active.forEach(checkbox => {
                checkbox.checked = selectAll;
                checkbox.closest(".account-manager-option").classList.toggle("active", selectAll);
            });
            button.textContent = selectAll ? "Clear all" : "Select all";
        });
    });

    streamerList.querySelectorAll(".save-streamer-accounts-button").forEach(button => {
        button.addEventListener("click", async () => {
            const manager = button.closest(".streamer-account-manager");
            const slotIds = [...manager.querySelectorAll(".associated-account-checkbox:checked")]
                .map(input => Number(input.value));
            const activeSlotIds = [...manager.querySelectorAll(".active-sender-checkbox:checked")]
                .map(input => Number(input.value));

            button.disabled = true;
            try {
                const response = await fetch(`/api/streamers/${button.dataset.streamerId}/accounts`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ slotIds, activeSlotIds })
                });
                const result = await readApiJson(response, "Account assignment");
                await loadStreamers();
                showStreamerResult(`Account associations saved. ${activeSlotIds.length} active sender${activeSlotIds.length === 1 ? " is" : "s are"} configured.`);
            }
            catch (error) {
                showStreamerResult(error.message, "error");
            }
            finally {
                button.disabled = false;
            }
        });
    });

    streamerList
        .querySelectorAll(".save-streamer-automation-button")
        .forEach(button => {
            button.addEventListener("click", async () => {
                const id = Number(button.dataset.streamerId);
                const row = button.closest(".streamer-row");
                const streamer = streamersCache.find(item => Number(item.id) === id);
                const accountSlotId = Number(streamer && streamer.account_slot_id);
                const presetId = Number(row.querySelector(".streamer-preset-select").value);
                const buffer = Number(row.querySelector(".streamer-buffer-input").value);

                button.disabled = true;
                try {
                    const response = await fetch(`/api/streamers/${id}/automation`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            accountSlotId,
                            presetId,
                            offlineBufferSeconds: buffer,
                            autoCommentEnabled: true
                        })
                    });
                    const result = await response.json();
                    if (!result.success) throw new Error(result.error);
                    await loadStreamers();
                    showStreamerResult(
                        result.hotReloaded
                            ? "Streamer setup saved and active commenting updated without restart."
                            : "Streamer setup saved."
                    );
                }
                catch (error) {
                    showStreamerResult(error.message, "error");
                }
                finally {
                    button.disabled = false;
                }
            });
        });

    streamerList
        .querySelectorAll(".edit-streamer-comments-button")
        .forEach(button => {
            button.addEventListener("click", async () => {
                const streamer = streamersCache.find(
                    item => Number(item.id) === Number(button.dataset.streamerId)
                );
                if (!streamer) return;

                try {
                    const response = await fetch(
                        `/api/streamers/${streamer.id}/comments`,
                        { cache: "no-store" }
                    );
                    const result = await response.json();
                    if (!result.success) throw new Error(result.error);

                    activeStreamerForComments = streamer;
                    streamerCommentsTitle.textContent = `Comments for @${streamer.slug}`;
                    streamerCommentsInput.value = (result.comments || [])
                        .map(item => item.content)
                        .join("\n");
                    streamerCommentCountLabel.textContent =
                        `${(result.comments || []).length} comments`;
                    openCompactModal(streamerCommentsPanel, streamerCommentsInput);
                }
                catch (error) {
                    showStreamerResult(error.message, "error");
                }
            });
        });

    streamerList
        .querySelectorAll(".auto-comment-streamer-button")
        .forEach(button => {
            button.addEventListener("click", async () => {
                const streamer = streamersCache.find(
                    item => Number(item.id) === Number(button.dataset.streamerId)
                );
                if (!streamer) return;

                const activeJob = lastStatus && Array.isArray(lastStatus.automationJobs)
                    ? lastStatus.automationJobs.find(job => Number(job.streamerId) === Number(streamer.id))
                    : null;

                if (activeJob) {
                    button.disabled = true;
                    try {
                        const response = await fetch(`/api/streamers/${streamer.id}/auto-stop`, { method: "POST" });
                        await readApiJson(response, "Auto-detect");
                        await pollStatus();
                        showStreamerResult(`Auto-detect paused for @${streamer.slug}.`, "success");
                    }
                    catch (error) {
                        showStreamerResult(error.message, "error");
                    }
                    button.disabled = false;
                    renderStreamers();
                    return;
                }

                const activeAccounts = (streamer.assigned_accounts || [])
                    .filter(account => account.is_active_sender)
                    .map(account => accountSlotsCache.find(item => Number(item.id) === Number(account.slot_id)))
                    .filter(slot => slot && slot.connected && slot.enabled && slot.connection_status !== "reconnect_required");
                const row = button.closest(".streamer-row");
                const selectedPresetId = Number(row.querySelector(".streamer-preset-select").value);
                const selectedBuffer = Number(row.querySelector(".streamer-buffer-input").value);
                const selectedPreset = presetsCache.find(
                    item => Number(item.id) === selectedPresetId
                );

                const readiness = getStreamerReadiness(streamer, null, {
                    presetId: selectedPresetId,
                    buffer: selectedBuffer
                });

                if (!readiness.ready || activeAccounts.length === 0 || !selectedPreset) {
                    await requestInfoDialog({
                        title: "Setup incomplete",
                        description: readiness.checks.map(check => `${check.passed ? "✓" : "○"} ${check.label}`).join("\n")
                    });
                    showStreamerResult("Complete the streamer readiness checklist before enabling auto-detect.", "error");
                    return;
                }

                button.disabled = true;

                try {
                    const startResponse = await fetch(
                        `/api/streamers/${streamer.id}/auto-start`,
                        {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                presetId: selectedPresetId,
                                offlineBufferSeconds: selectedBuffer
                            })
                        }
                    );

                    const startResult = await readApiJson(startResponse, "Auto-detect");
                    await pollStatus();
                    showStreamerResult(
                        startResult.job && startResult.job.running
                            ? `@${streamer.slug} is live. Auto-commenting started.`
                            : `Auto-detect armed for @${streamer.slug}. It will start automatically when the stream goes live.`,
                        "success"
                    );
                }
                catch (error) {
                    showStreamerResult(error.message, "error");
                }
                finally {
                    button.disabled = false;
                }
            });
        });

    streamerList
        .querySelectorAll(".delete-streamer-button")
        .forEach(button => {
            button.addEventListener("click", async () => {
                const streamer = streamersCache.find(
                    item => Number(item.id) === Number(button.dataset.streamerId)
                );

                if (!streamer || !(await requestConfirmDialog({
                    title: "Delete streamer?",
                    description: `Delete @${streamer.slug} and its saved setup?`,
                    confirmLabel: "Delete",
                    danger: true
                }))) {
                    return;
                }

                try {
                    const response = await fetch(
                        `/api/streamers/${streamer.id}`,
                        { method: "DELETE" }
                    );
                    const result = await response.json();
                    if (!result.success) throw new Error(result.error);
                    await loadStreamers();
                    showStreamerResult(`@${streamer.slug} deleted.`);
                }
                catch (error) {
                    showStreamerResult(error.message, "error");
                }
            });
        });

    streamerList.querySelectorAll(".streamer-burst-button").forEach(button => {
        button.addEventListener("click", async () => {
            const streamerId = Number(button.dataset.streamerId);
            const row = button.closest(".streamer-row");
            const durationInput = row.querySelector(".streamer-burst-duration");
            const presetSelect = row.querySelector(".streamer-burst-preset");
            const durationSeconds = Math.floor(Number(durationInput.value));
            const presetId = Number(presetSelect.value);

            if (!presetId) {
                showStreamerResult("Choose a separate preset for this burst.", "error");
                return;
            }

            button.disabled = true;
            try {
                const response = await fetch(`/api/streamers/${streamerId}/burst`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ durationSeconds, presetId })
                });
                const result = await readApiJson(response, "Streamer burst");
                button.textContent = "Bursting…";
                showStreamerResult(
                    `Burst preset "${result.presetName}" started for @${result.job.channel} for ${result.durationSeconds} seconds.`,
                    "success"
                );
                await pollStatus();
            }
            catch (error) {
                showStreamerResult(error.message, "error");
            }
            finally {
                const job = lastStatus && Array.isArray(lastStatus.automationJobs)
                    ? lastStatus.automationJobs.find(item => Number(item.streamerId) === streamerId)
                    : null;
                button.disabled = Boolean(job && Number(job.manualBurstUntil || 0) > Date.now());
            }
        });
    });
}


async function loadStreamers() {
    try {
        const response = await fetch(
            "/api/streamers",
            { cache: "no-store" }
        );
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        streamersCache = Array.isArray(result.streamers)
            ? result.streamers
            : [];
        renderStreamerSelect();
        renderStreamerViewFilter();
        renderHistoryStreamerFilter();
        renderStreamers();
    }
    catch (error) {
        streamerList.innerHTML = `
            <div class="empty">Could not load streamers.</div>
        `;
        channelInput.innerHTML = `
            <option value="">Could not load saved streamers</option>
        `;
        showStreamerResult(error.message, "error");
    }
}

async function armSavedStreamerAutoDetect() {
    const activeIds = new Set(
        (lastStatus && Array.isArray(lastStatus.automationJobs) ? lastStatus.automationJobs : [])
            .map(job => Number(job.streamerId))
    );

    for (const streamer of streamersCache) {
        if (!streamer.auto_comment_enabled || activeIds.has(Number(streamer.id))) continue;

        const readiness = getStreamerReadiness(streamer);
        if (!readiness.ready) continue;

        try {
            const response = await fetch(`/api/streamers/${streamer.id}/auto-start`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    presetId: Number(streamer.preset_id),
                    offlineBufferSeconds: Number(streamer.offline_buffer_seconds || 180)
                })
            });
            await readApiJson(response, "Auto-detect");
            activeIds.add(Number(streamer.id));
        }
        catch (error) {
            console.warn(`Could not automatically arm @${streamer.slug}:`, error.message);
        }
    }

    await pollStatus();
    renderStreamers();
}

function renderStreamerViewFilter() {
    if (!streamerViewFilter) return;
    const previous = streamerViewFilter.value;
    const sorted = streamersCache.filter(streamer => !streamerLiveOnly || streamer.last_status === "live").sort((a, b) => {
        const liveDifference = Number(b.last_status === "live") - Number(a.last_status === "live");
        return liveDifference || String(a.slug).localeCompare(String(b.slug));
    });
    streamerViewFilter.innerHTML = `
        <option value="">All streamers</option>
        ${sorted.map(streamer => `<option value="${streamer.id}">${streamer.last_status === "live" ? "LIVE · " : ""}@${escapeHtml(streamer.slug)}</option>`).join("")}
    `;
    if (sorted.some(streamer => String(streamer.id) === previous)) streamerViewFilter.value = previous;
}

streamerViewFilter?.addEventListener("change", () => {
    streamerCurrentPage = 1;
    renderStreamers();
});

liveStreamersOnlyButton?.addEventListener("click", () => {
    streamerLiveOnly = !streamerLiveOnly;
    streamerCurrentPage = 1;
    liveStreamersOnlyButton.classList.toggle("active", streamerLiveOnly);
    liveStreamersOnlyButton.setAttribute("aria-pressed", String(streamerLiveOnly));
    liveStreamersOnlyButton.innerHTML = `<span class="live-now-dot" aria-hidden="true"></span>${streamerLiveOnly ? "Showing live" : "Live now"}`;
    if (streamerLiveOnly) streamerViewFilter.value = "";
    renderStreamerViewFilter();
    streamerViewFilter.dispatchEvent(new Event("change", { bubbles: true }));
});

previousStreamerPageButton?.addEventListener("click", () => {
    if (streamerCurrentPage <= 1) return;
    streamerCurrentPage -= 1;
    renderStreamers();
    streamerList.scrollIntoView({ behavior: "smooth", block: "start" });
});

nextStreamerPageButton?.addEventListener("click", () => {
    streamerCurrentPage += 1;
    renderStreamers();
    streamerList.scrollIntoView({ behavior: "smooth", block: "start" });
});

function renderHistoryStreamerFilter() {
    const previous = historyStreamerFilter.value;
    historyStreamerFilter.innerHTML = `
        <option value="">All streamers</option>
        ${streamersCache.map(streamer => `
            <option value="${streamer.id}">@${escapeHtml(streamer.slug)}</option>
        `).join("")}
    `;
    if (streamersCache.some(streamer => String(streamer.id) === previous)) {
        historyStreamerFilter.value = previous;
    }
}


function renderStreamerSelect() {
    const previous =
        channelInput.value ||
        localStorage.getItem("kick_channel") ||
        "";

    if (streamersCache.length === 0) {
        channelInput.innerHTML = `
            <option value="">Add a streamer on the Streamers tab</option>
        `;
        return;
    }

    channelInput.innerHTML = `
        <option value="">Select saved streamer</option>
        ${streamersCache.map(streamer => `
            <option value="${escapeHtml(streamer.slug)}">
                @${escapeHtml(streamer.slug)} · ${escapeHtml(String(streamer.last_status || "unknown"))}
            </option>
        `).join("")}
    `;

    if (streamersCache.some(streamer => streamer.slug === previous)) {
        channelInput.value = previous;
    }
}


async function refreshStreamerStatuses(
    quiet = false
) {
    if (refreshStreamersButton.disabled) return;

    refreshStreamersButton.disabled = true;

    try {
        const response = await fetch(
            "/api/streamers/refresh",
            { method: "POST" }
        );
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        streamersCache = result.streamers || [];
        renderStreamerViewFilter();
        renderStreamers();
        if (!quiet) showStreamerResult("Streamer statuses refreshed.");
    }
    catch (error) {
        if (!quiet) showStreamerResult(error.message, "error");
    }
    finally {
        refreshStreamersButton.disabled = false;
    }
}


addStreamerButton.addEventListener(
    "click",
    async () => {
        const input = await requestTextDialog({
            title: "Add streamer",
            description: "Enter a Kick channel name or URL.",
            label: "Streamer"
        });

        if (input === null) return;

        const slug = input.trim();
        if (!slug) {
            showStreamerResult("Enter a Kick streamer.", "error");
            return;
        }

        addStreamerButton.disabled = true;
        addStreamerButton.textContent = "Adding...";

        try {
            const response = await fetch(
                "/api/streamers",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ slug })
                }
            );
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
            await loadStreamers();
            showStreamerResult(`@${result.streamer.slug} added.`);
        }
        catch (error) {
            showStreamerResult(error.message, "error");
        }
        finally {
            addStreamerButton.disabled = false;
            addStreamerButton.textContent = "+ Add streamer";
        }
    }
);


refreshStreamersButton.addEventListener(
    "click",
    () => refreshStreamerStatuses(false)
);


distributeAccountsButton.addEventListener(
    "click",
    async () => {
        distributeAccountsButton.disabled = true;
        distributeAccountsButton.textContent = "Assigning...";

        try {
            const response = await fetch(
                "/api/streamers/distribute-accounts",
                { method: "POST" }
            );
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
            streamersCache = result.streamers || [];
            renderStreamers();
            renderStreamerSelect();
            showStreamerResult(
                `Assigned connected accounts across ${result.result.streamerCount} streamers.`
            );
        }
        catch (error) {
            showStreamerResult(error.message, "error");
        }
        finally {
            distributeAccountsButton.disabled = false;
            distributeAccountsButton.textContent = "Assign all connected accounts";
        }
    }
);


streamerCommentsInput.addEventListener("input", () => {
    const count = streamerCommentsInput.value
        .split(/\r?\n/)
        .map(item => item.trim())
        .filter(Boolean)
        .length;
    streamerCommentCountLabel.textContent = `${count} comments`;
});

closeStreamerCommentsButton.addEventListener("click", () => {
    closeCompactModal(streamerCommentsPanel);
    activeStreamerForComments = null;
});

closeDistributionButton.addEventListener("click", () => {
    closeCompactModal(distributionPanel);
});

saveStreamerCommentsButton.addEventListener("click", async () => {
    if (!activeStreamerForComments) return;

    const comments = streamerCommentsInput.value
        .split(/\r?\n/)
        .map(item => item.trim())
        .filter(Boolean);

    saveStreamerCommentsButton.disabled = true;

    try {
        const response = await fetch(
            `/api/streamers/${activeStreamerForComments.id}/comments`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ comments })
            }
        );
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        showStreamerResult(
            `${result.count} comments saved for @${activeStreamerForComments.slug}.`
        );
        await loadStreamers();
    }
    catch (error) {
        showStreamerResult(error.message, "error");
    }
    finally {
        saveStreamerCommentsButton.disabled = false;
    }
});


async function editAccountSlot(
    id
) {
    const slot =
        accountSlotsCache.find(
            item =>
                Number(
                    item.id
                ) ===
                Number(
                    id
                )
        );

    if (!slot) {
        return;
    }

    openAccountEditor(
        slot
    );
}


async function toggleAccountSlot(
    id
) {
    const slot =
        accountSlotsCache.find(
            item =>
                Number(
                    item.id
                ) ===
                Number(
                    id
                )
        );

    if (!slot) {
        return;
    }

    try {
        const response =
            await fetch(
                `/api/account-slots/${id}`,
                {
                    method:
                        "PATCH",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            label:
                                slot.label,

                            enabled:
                                !slot.enabled
                        })
                }
            );

        const result =
            await response.json();

        if (!result.success) {
            throw new Error(
                result.error
            );
        }

        await loadAccounts();
    }
    catch (error) {
        showMessage(
            error.message,
            "error"
        );
    }
}


async function removeAccountSlot(
    id
) {
    const slot =
        accountSlotsCache.find(
            item =>
                Number(
                    item.id
                ) ===
                Number(
                    id
                )
        );

    if (!slot) {
        return;
    }

    if (!(await requestConfirmDialog({
        title: "Delete account?",
        description: `Delete account slot "${slot.label}"?`,
        confirmLabel: "Delete",
        danger: true
    }))) {
        return;
    }

    try {
        const response =
            await fetch(
                `/api/account-slots/${id}`,
                {
                    method:
                        "DELETE"
                }
            );

        const result =
            await response.json();

        if (!result.success) {
            throw new Error(
                result.error
            );
        }

        await loadAccounts();
        await loadStreamers();

        showMessage(
            `${slot.label} deleted.`,
            "success"
        );
    }
    catch (error) {
        showMessage(
            error.message,
            "error"
        );
    }
}


[
    channelInput,
    commentsInput,
    modeSelect,
    distributionModeSelect,
    burstSizeInput,
    burstGapInput,
    avoidRepeats,
    minDelay,
    maxDelay
].forEach(element => {
    element.addEventListener(
        "input",
        () => {
            updateCommentCount();
            updateCommentDistributionPreview();
            saveForm();
        }
    );

    element.addEventListener(
        "change",
        () => {
            updateCommentCount();
            updateCommentDistributionPreview();
            saveForm();
        }
    );
});

startButton.addEventListener(
    "click",
    async () => {
        const comments =
            getComments();

        const accountIds = getSelectedCommenterAccountIds();

        if (accountIds.length === 0) {
            showCommenterResult(
                "Select at least one account.",
                "error"
            );
            return;
        }

        if (!channelInput.value.trim()) {
            showCommenterResult(
                "Enter a target channel.",
                "error"
            );
            return;
        }

        if (comments.length === 0) {
            showCommenterResult(
                "Add at least one comment.",
                "error"
            );
            return;
        }

        startButton.disabled = true;
        startButton.textContent =
            "Starting...";

        try {
            const response =
                await fetch(
                    "/api/commenter/start",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                accountIds,

                                channel:
                                    channelInput.value,

                                comments,

                                mode:
                                    modeSelect.value,

                                avoidRepeats:
                                    avoidRepeats.checked,

                                minDelay:
                                    Number(
                                        minDelay.value
                                    ),

                                maxDelay:
                                    Number(
                                        maxDelay.value
                                    ),

                                autoLive:
                                    autoLiveMode.checked,

                                offlineBufferSeconds:
                                    Number(offlineBufferSeconds.value)
                            })
                    }
                );

            const result =
                await response.json();

            if (!result.success) {
                throw new Error(
                    result.error
                );
            }

            showCommenterResult(
                `Commenter started with ${accountIds.length} account${accountIds.length === 1 ? "" : "s"}. Messages will rotate across the selection.`,
                "success"
            );

            renderStatus(
                result.status
            );

            loadHistory();
        } catch (error) {
            showCommenterResult(
                error.message,
                "error"
            );
        } finally {
            startButton.textContent =
                "▶ START";

            if (
                !lastStatus ||
                !lastStatus.running
            ) {
                startButton.disabled =
                    false;
            }
        }
    }
);

async function stopAutomation() {
        stopButton.disabled = true;

        try {
            const response =
                await fetch(
                    "/api/commenter/stop",
                    {
                        method: "POST"
                    }
                );

            const result =
                await response.json();

            renderStatus(
                result.status
            );

            loadHistory();

            showCommenterResult(
                "Commenter stopped.",
                "success"
            );
        } catch (error) {
            showCommenterResult(
                "Could not stop the commenter.",
                "error"
            );
        }
}

stopButton.addEventListener(
    "click",
    stopAutomation
);

emergencyStopButton.addEventListener("click", async () => {
    emergencyStopButton.disabled = true;
    try {
        await Promise.all([
            fetch("/api/commenter/stop", { method: "POST" }),
            fetch("/api/streamers/auto-stop-all", { method: "POST" })
        ]);
        await pollStatus();
        showStreamerResult("Emergency stop applied. All streamer automation is disarmed.", "success");
        renderStreamers();
    }
    catch (error) {
        showStreamerResult("Could not stop all automation.", "error");
    }
    finally {
        emergencyStopButton.disabled = false;
    }
});

function formatCountdown(nextSendAt) {
    if (!nextSendAt) {
        return "—";
    }

    const seconds =
        Math.max(
            0,
            Math.ceil(
                (nextSendAt - Date.now()) /
                1000
            )
        );

    return `${seconds}s`;
}

function automationJobButtonLabel(job) {
    if (job.lastError) return "Pause · Error";
    if (job.liveState === "checking") return "Pause · Checking live";
    if (job.liveState === "waiting") return "Pause · Waiting for live";
    if (job.liveState === "buffering") return "Pause · Offline buffer";
    if (job.running && job.nextSendAt) return `Pause · Next ${formatCountdown(job.nextSendAt)}`;
    if (job.running) return "Pause · Starting comments";
    return "Pause auto-detect";
}

async function readApiJson(response, featureName) {
    const contentType = response.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
        throw new Error(
            `${featureName} API is not active. Restart the server, then refresh the page.`
        );
    }

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.error || `${featureName} request failed.`);
    }

    return result;
}

async function loadPresets() {
    try {
        const response = await fetch("/api/presets", { cache: "no-store" });
        const result = await readApiJson(response, "Preset");
        presetsCache = Array.isArray(result.presets)
            ? result.presets.map(preset => ({
                ...preset,
                preset_type:
                    preset.preset_type === "burst" ||
                    (!preset.preset_type && preset.distribution_mode === "burst")
                        ? "burst"
                        : "regular"
            }))
            : [];
        presetCount.textContent = presetsCache.length;
        renderSimulationPresetOptions();

        presetsList.innerHTML = presetsCache.length > 0
            ? presetsCache.map(preset => `
                <div class="preset-row">
                    <div class="preset-main">
                        <div class="preset-name">${escapeHtml(preset.name)}</div>
                        <div class="preset-meta">${preset.comments.length} comments · ${preset.preset_type === "burst" ? "Burst only" : "Regular"}</div>
                        <div class="preset-mode-controls">
                            <label>
                                <span>Comment order</span>
                                <select class="preset-order-select" data-preset-id="${preset.id}" ${preset.preset_type === "burst" ? "disabled" : ""}>
                                    <option value="random" ${preset.mode === "random" ? "selected" : ""}>Random</option>
                                    <option value="sequential" ${preset.mode === "sequential" ? "selected" : ""}>Sequential</option>
                                </select>
                            </label>
                            <label>
                                <span>Distribution</span>
                                <select class="preset-distribution-select" data-preset-id="${preset.id}" ${preset.preset_type === "burst" ? "disabled" : ""}>
                                    <option value="rotate" ${(preset.distribution_mode || "rotate") === "rotate" ? "selected" : ""}>Rotate accounts</option>
                                    <option value="split" ${preset.distribution_mode === "split" ? "selected" : ""}>Split by account</option>
                                    <option value="burst" ${preset.distribution_mode === "burst" ? "selected" : ""}>Controlled burst</option>
                                </select>
                            </label>
                        </div>
                    </div>
                    <div class="preset-actions">
                        <button class="secondary-button use-preset-button" data-preset-id="${preset.id}">Edit</button>
                        <button class="remove-button delete-preset-button" data-preset-id="${preset.id}">Delete</button>
                    </div>
                </div>`).join("")
            : `<div class="empty">No saved comment presets.</div>`;

        paginateRenderedList(presetsList, "presets", ".preset-row", 4);

        presetsList.querySelectorAll(".use-preset-button").forEach(button => {
            button.addEventListener("click", () => {
                const preset = presetsCache.find(item => Number(item.id) === Number(button.dataset.presetId));
                if (!preset) return;
                commentsInput.value = preset.comments.join("\n");
                activeEditingPresetId = Number(preset.id);
                presetTypeSelect.value = preset.preset_type === "burst" ? "burst" : "regular";
                presetEditorTitle.textContent = `Edit ${preset.name}`;
                modeSelect.value = preset.mode;
                distributionModeSelect.value = preset.distribution_mode || "rotate";
                burstSizeInput.value = preset.burst_size || 3;
                burstGapInput.value = preset.burst_gap_seconds || 3;
                avoidRepeats.checked = preset.avoid_repeats;
                minDelay.value = preset.min_delay;
                maxDelay.value = preset.max_delay;
                updateCommentCount();
                updateCommentDistributionPreview();
                savePresetButton.textContent = "Update Preset";
                openCompactModal(presetEditorPanel, commentsInput);
            });
        });

        presetsList.querySelectorAll(".preset-order-select, .preset-distribution-select").forEach(select => {
            select.addEventListener("change", async () => {
                const preset = presetsCache.find(item => Number(item.id) === Number(select.dataset.presetId));
                if (!preset) return;
                const row = select.closest(".preset-row");
                const order = row.querySelector(".preset-order-select").value;
                const distribution = row.querySelector(".preset-distribution-select").value;
                select.disabled = true;
                try {
                    const response = await fetch("/api/presets", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            id: preset.id,
                            name: preset.name,
                            presetType: preset.preset_type === "burst" ? "burst" : "regular",
                            comments: preset.comments,
                            mode: order,
                            distributionMode: distribution,
                            burstSize: preset.burst_size,
                            burstGapSeconds: preset.burst_gap_seconds,
                            avoidRepeats: preset.avoid_repeats,
                            minDelay: preset.min_delay,
                            maxDelay: preset.max_delay
                        })
                    });
                    await readApiJson(response, "Preset");
                    preset.mode = order;
                    preset.distribution_mode = distribution;
                    showMessage(`Preset "${preset.name}" mode updated.`, "success");
                }
                catch (error) {
                    showMessage(error.message, "error");
                    await loadPresets();
                }
                finally {
                    select.disabled = false;
                }
            });
        });

        presetsList.querySelectorAll(".delete-preset-button").forEach(button => {
            button.addEventListener("click", async () => {
                if (!(await requestConfirmDialog({
                    title: "Delete preset?",
                    description: "This comment preset will be permanently removed.",
                    confirmLabel: "Delete",
                    danger: true
                }))) return;
                const deletedPresetId = Number(button.dataset.presetId);
                const response = await fetch(`/api/presets/${deletedPresetId}`, { method: "DELETE" });
                const result = await readApiJson(response, "Preset");
                if (Number(activeEditingPresetId) === deletedPresetId) {
                    activeEditingPresetId = null;
                    savePresetButton.textContent = "Save Preset";
                }
                await loadPresets();
            });
        });

        if (streamersCache.length > 0) renderStreamers();
    }
    catch (error) {
        presetsList.innerHTML = `<div class="empty">${escapeHtml(error.message)}</div>`;
        paginateRenderedList(presetsList, "presets", ".preset-row", 4);
    }
}

savePresetButton.addEventListener("click", async () => {
    const comments = getComments();
    if (comments.length === 0) return showMessage("Add comments first.", "error");
    const editingPreset = presetsCache.find(
        preset => Number(preset.id) === Number(activeEditingPresetId)
    );
    const name = await requestTextDialog({
        title: editingPreset ? "Update preset" : "Save preset",
        description: editingPreset ? "Rename this preset or keep its current name." : "Give this comment preset a clear name.",
        label: "Preset name",
        value: editingPreset ? editingPreset.name : ""
    });
    if (!name || !name.trim()) return;
    try {
        const response = await fetch("/api/presets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id: editingPreset ? editingPreset.id : null,
                name: name.trim(),
                presetType: presetTypeSelect.value,
                comments,
                mode: modeSelect.value,
                distributionMode: distributionModeSelect.value,
                burstSize: Number(burstSizeInput.value),
                burstGapSeconds: Number(burstGapInput.value),
                avoidRepeats: avoidRepeats.checked,
                minDelay: Number(minDelay.value),
                maxDelay: Number(maxDelay.value)
            })
        });
        const result = await readApiJson(response, "Preset");
        activeEditingPresetId = null;
        savePresetButton.textContent = "Save Preset";
        closeCompactModal(presetEditorPanel);
        await loadPresets();
        showMessage(
            editingPreset
                ? `Preset "${name.trim()}" updated.`
                : `Preset "${name.trim()}" saved.`,
            "success"
        );
    }
    catch (error) {
        showMessage(error.message, "error");
    }
});

newPresetButton.addEventListener("click", () => {
    activeEditingPresetId = null;
    presetEditorTitle.textContent = "New comment preset";
    savePresetButton.textContent = "Save Preset";
    commentsInput.value = "";
    presetTypeSelect.value = "regular";
    modeSelect.value = "random";
    distributionModeSelect.value = "rotate";
    avoidRepeats.checked = true;
    burstSizeInput.value = "3";
    burstGapInput.value = "3";
    minDelay.value = "5";
    maxDelay.value = "5";
    updateCommentCount();
    updateCommentDistributionPreview();
    openCompactModal(presetEditorPanel, commentsInput);
});

closePresetEditorButton.addEventListener("click", () => {
    closeCompactModal(presetEditorPanel);
});

refreshPresetsButton.addEventListener("click", loadPresets);

let simulationTimer = null;
let simulationState = null;

function selectedSimulationPreset() {
    return presetsCache.find(item => Number(item.id) === Number(simulationPresetSelect.value));
}

function renderSimulationPresetOptions() {
    if (!simulationPresetSelect) return;
    const currentValue = simulationPresetSelect.value;
    simulationPresetSelect.innerHTML = presetsCache.length
        ? presetsCache.map(preset => `<option value="${preset.id}">${escapeHtml(preset.name)}</option>`).join("")
        : `<option value="">No saved presets</option>`;
    if (presetsCache.some(preset => String(preset.id) === currentValue)) {
        simulationPresetSelect.value = currentValue;
    } else if (presetsCache.length) {
        simulationPresetSelect.value = String(presetsCache[0].id);
    }
    const selected = selectedSimulationPreset();
    if (simulationPresetPickerButton) {
        simulationPresetPickerButton.querySelector("span").textContent = selected ? selected.name : "No saved presets";
        simulationPresetPickerButton.disabled = presetsCache.length === 0;
    }
    renderSimulationConfigPreview();
}

function renderSimulationConfigPreview() {
    if (!simulationConfigPreview) return;
    const preset = selectedSimulationPreset();
    if (!preset) {
        simulationConfigPreview.innerHTML = `<div class="empty">Save a comment preset before running a test.</div>`;
        startSimulationButton.disabled = true;
        return;
    }
    startSimulationButton.disabled = Boolean(simulationTimer);
    simulationConfigPreview.innerHTML = `
        <div><span>Comments</span><strong>${preset.comments.length}</strong></div>
        <div><span>Order</span><strong>${escapeHtml(preset.mode)}</strong></div>
        <div><span>Distribution</span><strong>${escapeHtml(preset.distribution_mode || "rotate")}</strong></div>
        <div><span>Delay</span><strong>${Number(preset.min_delay)}–${Number(preset.max_delay)}s</strong></div>`;
}

function simulationRandomDelay(preset) {
    const min = Math.max(1, Number(preset.min_delay) || 5);
    const max = Math.max(min, Number(preset.max_delay) || min);
    return min + Math.floor(Math.random() * (max - min + 1));
}

function pickSimulationComment(preset, accountIndex) {
    let pool = preset.comments;
    if (preset.distribution_mode === "split") {
        pool = preset.comments.filter((_, index) => index % simulationState.accountCount === accountIndex);
    }
    if (!pool.length) return "";
    if (preset.distribution_mode === "burst") {
        return pool[Math.floor(Math.random() * pool.length)];
    }
    if (preset.mode === "sequential") {
        const key = preset.distribution_mode === "split" ? String(accountIndex) : "all";
        const index = simulationState.commentIndexes[key] || 0;
        simulationState.commentIndexes[key] = index + 1;
        return pool[index % pool.length];
    }
    if (pool.length === 1) return pool[0];
    let comment = pool[Math.floor(Math.random() * pool.length)];
    if (preset.avoid_repeats !== false && comment === simulationState.lastComment) {
        const alternatives = pool.filter(item => item !== simulationState.lastComment);
        if (alternatives.length) comment = alternatives[Math.floor(Math.random() * alternatives.length)];
    }
    return comment;
}

function finishSimulation(label = "COMPLETE") {
    if (simulationTimer) clearInterval(simulationTimer);
    simulationTimer = null;
    simulationStatus.textContent = label;
    simulationStatus.className = `status-pill ${label === "COMPLETE" ? "running" : "stopped"}`;
    startSimulationButton.disabled = !selectedSimulationPreset();
    stopSimulationButton.disabled = true;
}

function runSimulationTick() {
    if (!simulationState) return;
    simulationState.elapsed += 1;
    simulationClock.textContent = `${simulationState.elapsed}s`;
    if (simulationState.elapsed >= simulationState.duration) {
        finishSimulation();
        return;
    }
    if (simulationState.elapsed < simulationState.nextAt) return;

    const preset = simulationState.preset;
    const accountIndex = simulationState.accountIndex % simulationState.accountCount;
    const comment = pickSimulationComment(preset, accountIndex);
    if (comment) {
        simulationState.sent += 1;
        simulationState.usedAccounts.add(accountIndex);
        simulationState.lastComment = comment;
        simulationSentCount.textContent = simulationState.sent;
        simulationAccountsUsed.textContent = simulationState.usedAccounts.size;
        const row = document.createElement("div");
        row.className = "simulation-log-row";
        row.innerHTML = `<time>${simulationState.elapsed}s</time><strong>Account ${accountIndex + 1}</strong><span>${escapeHtml(comment)}</span>`;
        simulationLog.prepend(row);
        while (simulationLog.children.length > 150) simulationLog.lastElementChild.remove();
    }

    if (preset.distribution_mode === "burst" && simulationState.burstRemaining > 1) {
        simulationState.burstRemaining -= 1;
        simulationState.nextAt += Math.max(1, Number(preset.burst_gap_seconds) || 3);
    }
    else {
        simulationState.accountIndex = (accountIndex + 1) % simulationState.accountCount;
        simulationState.burstRemaining = Math.max(1, Number(preset.burst_size) || 3);
        simulationState.nextAt += simulationRandomDelay(preset);
    }
}

simulationPresetSelect?.addEventListener("change", renderSimulationConfigPreview);
simulationPresetPickerButton?.addEventListener("click", async () => {
    const value = await requestChoiceDialog({
        title: "Choose a saved preset",
        description: "Select the comments to use for this test run.",
        selectedValue: simulationPresetSelect.value,
        options: presetsCache.map(preset => ({
            value: preset.id,
            label: preset.name,
            meta: `${preset.comments.length} comments`
        }))
    });
    if (value === null) return;
    simulationPresetSelect.value = value;
    simulationPresetSelect.dispatchEvent(new Event("change"));
    const selected = selectedSimulationPreset();
    simulationPresetPickerButton.querySelector("span").textContent = selected ? selected.name : "Choose saved preset";
});

startSimulationButton?.addEventListener("click", () => {
    const preset = selectedSimulationPreset();
    if (!preset || !preset.comments.length) return showMessage("Choose a preset with comments.", "error");
    const accountCount = Math.max(1, Math.min(50, Number(simulationAccountCount.value) || 1));
    const duration = Math.max(10, Math.min(3600, Number(simulationDuration.value) || 120));
    simulationAccountCount.value = accountCount;
    simulationDuration.value = duration;
    simulationState = {
        preset,
        accountCount,
        duration,
        elapsed: 0,
        nextAt: simulationRandomDelay(preset),
        accountIndex: 0,
        commentIndexes: {},
        lastComment: "",
        burstRemaining: Math.max(1, Number(preset.burst_size) || 3),
        sent: 0,
        usedAccounts: new Set()
    };
    simulationClock.textContent = "0s";
    simulationSentCount.textContent = "0";
    simulationAccountsUsed.textContent = "0";
    simulationLog.innerHTML = "";
    simulationStatus.textContent = "RUNNING";
    simulationStatus.className = "status-pill running";
    startSimulationButton.disabled = true;
    stopSimulationButton.disabled = false;
    simulationTimer = setInterval(runSimulationTick, 50);
});

stopSimulationButton?.addEventListener("click", () => finishSimulation("STOPPED"));

async function loadHistory() {
    try {
        const streamerId = Number(historyStreamerFilter.value || 0);
        const query = new URLSearchParams({ limit: "100" });
        if (streamerId > 0) query.set("streamerId", String(streamerId));
        const response = await fetch(`/api/history?${query}`, { cache: "no-store" });
        const result = await response.json();
        if (!result.success) throw new Error(result.error);

        const runs = Array.isArray(result.runs) ? result.runs : [];
        historyCount.textContent = runs.length;

        if (runs.length === 0) {
            historyList.innerHTML = `
                <div class="empty-state compact-empty">
                    <div class="empty-icon">H</div>
                    <h3>No runs yet</h3>
                    <p>Auto-comment activity will appear here.</p>
                </div>`;
            paginateRenderedList(historyList, "history", ".history-row", 6);
            return;
        }

        historyList.innerHTML = runs.map(run => `
            <div class="history-row">
                <div class="history-main">
                    <div class="history-title">
                        @${escapeHtml(run.channel || "Unknown channel")}
                        <span class="${run.ended_at ? "history-ended" : "history-active"}">
                            ${run.ended_at ? "ENDED" : "ACTIVE"}
                        </span>
                    </div>
                    <div class="history-meta">
                        ${run.streamer_id ? `<strong>Streamer:</strong> @${escapeHtml(run.streamer_slug || run.channel || "Unknown")}` : "Manual commenter"} ·
                        ${escapeHtml(run.account_name || "Unknown account")} ·
                        ${new Date(Number(run.started_at)).toLocaleString()}
                    </div>
                    <div class="history-stats-line">
                        <span><strong>${Number(run.sent_count || 0)}</strong> sent</span>
                        <span><strong>${Number(run.error_count || 0)}</strong> errors</span>
                        <span><strong>${Number(run.comment_count || 0)}</strong> comments</span>
                    </div>
                    ${run.stop_reason ? `<div class="history-reason">${escapeHtml(run.stop_reason)}</div>` : ""}
                </div>
                <button class="secondary-button view-history-messages-button" data-run-id="${run.id}" data-channel="${escapeHtml(run.channel || "")}">
                    View messages
                </button>
            </div>`).join("");

        paginateRenderedList(historyList, "history", ".history-row", 6);

        historyList.querySelectorAll(".view-history-messages-button").forEach(button => {
            button.addEventListener("click", () => {
                loadHistoryMessages(Number(button.dataset.runId), button.dataset.channel);
            });
        });
    }
    catch (error) {
        historyList.innerHTML = `<div class="empty">${escapeHtml(error.message || "Could not load history.")}</div>`;
        paginateRenderedList(historyList, "history", ".history-row", 6);
    }
}

async function loadHistoryMessages(runId, channel) {
    try {
        const response = await fetch(`/api/history/${runId}/messages`, { cache: "no-store" });
        const result = await response.json();
        if (!result.success) throw new Error(result.error);

        const messages = Array.isArray(result.messages) ? result.messages : [];
        historyMessagesTitle.textContent = `Messages for @${channel}`;
        historyMessages.innerHTML = messages.length > 0
            ? messages.map(item => `
                <div class="history-message-row ${escapeHtml(item.status || "error")}">
                    <div class="history-message-top">
                        <strong>${escapeHtml(item.account_name || "Unknown account")}</strong>
                        <span>${new Date(Number(item.created_at)).toLocaleString()}</span>
                    </div>
                    <div class="history-message-text">${escapeHtml(item.message || "")}</div>
                    ${item.error_text ? `<div class="history-message-error">${escapeHtml(item.error_text)}</div>` : ""}
                </div>`).join("")
            : `<div class="empty">No messages recorded for this run.</div>`;

        openCompactModal(historyMessagesCard, closeHistoryMessagesButton);
    }
    catch (error) {
        showMessage(error.message, "error");
    }
}

refreshHistoryButton.addEventListener("click", loadHistory);
historyStreamerFilter.addEventListener("change", loadHistory);

closeHistoryMessagesButton.addEventListener("click", () => {
    closeCompactModal(historyMessagesCard);
});

clearHistoryButton.addEventListener("click", async () => {
    if (!(await requestConfirmDialog({
        title: "Clear run history?",
        description: "All run history and recorded messages will be permanently removed.",
        confirmLabel: "Clear history",
        danger: true
    }))) return;
    try {
        const response = await fetch("/api/history", { method: "DELETE" });
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        closeCompactModal(historyMessagesCard);
        await loadHistory();
        showMessage("Run history cleared.", "success");
    }
    catch (error) {
        showMessage(error.message, "error");
    }
});

function renderLogs(logs) {
    if (
        !Array.isArray(logs) ||
        logs.length === 0
    ) {
        logsContainer.innerHTML =
            `
                <div class="empty-log">
                    No activity yet.
                </div>
            `;
        paginateRenderedList(logsContainer, "activity", ".log-row", 8);
        return;
    }

    logsContainer.innerHTML =
        logs
            .map(log => {
                const time =
                    new Date(
                        log.time
                    ).toLocaleTimeString(
                        [],
                        {
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit"
                        }
                    );

                return `
                    <div class="log-row ${escapeHtml(log.type)}">
                        <span class="log-time">
                            ${escapeHtml(time)}
                        </span>

                        <span>
                            ${escapeHtml(log.text)}
                        </span>
                    </div>
                `;
            })
            .join("");
    paginateRenderedList(logsContainer, "activity", ".log-row", 8);
}

function renderStatus(status) {
    lastStatus = status;

    document
        .querySelectorAll(".auto-comment-streamer-button")
        .forEach(button => {
            const streamer = streamersCache.find(
                item => Number(item.id) === Number(button.dataset.streamerId)
            );
            const isActive = Boolean(
                streamer &&
                Array.isArray(status.automationJobs) &&
                status.automationJobs.some(job => Number(job.streamerId) === Number(streamer.id))
            );

            const job = isActive
                ? status.automationJobs.find(item => Number(item.streamerId) === Number(streamer.id))
                : null;
            button.textContent = job ? automationJobButtonLabel(job) : "Enable auto-detect";
            button.title = job ? (job.lastError || "") : "";
            if (job && job.presetId) {
                const row = button.closest(".streamer-row");
                const presetSelect = row && row.querySelector(".streamer-preset-select");
                if (presetSelect && [...presetSelect.options].some(option => Number(option.value) === Number(job.presetId))) {
                    presetSelect.value = String(job.presetId);
                    presetSelect.dispatchEvent(new Event("change", { bubbles: true }));
                }
            }
            button.classList.toggle("primary-button", !isActive);
            button.classList.toggle("danger-button", isActive);

            const row = button.closest(".streamer-row");
            const burstButton = row && row.querySelector(".streamer-burst-button");
            const burstInput = row && row.querySelector(".streamer-burst-duration");
            const burstPreset = row && row.querySelector(".streamer-burst-preset");
            if (burstButton) {
                const bursting = Boolean(job && Number(job.manualBurstUntil || 0) > Date.now());
                const wasBursting = burstButton.dataset.wasBursting === "true";
                burstButton.textContent = bursting ? "Bursting…" : "Burst now";
                burstButton.disabled = bursting;
                if (burstInput) burstInput.disabled = bursting;
                if (burstPreset) {
                    burstPreset.disabled = bursting;
                    if (wasBursting && !bursting) burstPreset.value = "";
                }
                burstButton.dataset.wasBursting = String(bursting);
            }
        });

    const running = Boolean(status.running);
    const armed = Boolean(status.armed);
    const active = running || armed;

    runningPill.textContent =
        status.liveState === "buffering"
            ? "OFFLINE BUFFER"
            : status.liveState === "waiting"
                ? "WAITING FOR LIVE"
                : running
                    ? "RUNNING"
                    : "STOPPED";

    runningPill.className =
        active
            ? "status-pill running"
            : "status-pill stopped";

    sentCount.textContent =
        status.sent || 0;

    errorCount.textContent =
        status.errors || 0;

    nextMessage.textContent =
        formatCountdown(
            status.nextSendAt
        );

    currentAccount.textContent =
        status.accountName || "—";

    currentChannel.textContent =
        status.channel || "—";

    lastMessage.textContent =
        status.lastMessage || "—";

    startButton.disabled =
        active;

    stopButton.disabled =
        !active;

    accountSelect.disabled =
        active;

    channelInput.disabled =
        active;

    commentsInput.disabled =
        active;

    modeSelect.disabled =
        active;

    avoidRepeats.disabled =
        active;

    minDelay.disabled =
        active;

    maxDelay.disabled =
        active;

    autoLiveMode.disabled = active;
    offlineBufferSeconds.disabled = active;

    renderLogs(
        status.logs
    );
}

autoLiveMode.addEventListener("change", () => {
    offlineBufferField.classList.toggle(
        "hidden-card",
        !autoLiveMode.checked
    );
});

async function pollStatus() {
    try {
        const response =
            await fetch(
                "/api/commenter/status",
                {
                    cache: "no-store"
                }
            );

        const result =
            await response.json();

        if (result.success) {
            renderStatus(
                result.status
            );
        }
    } catch (error) {
        console.error(
            "Status error:",
            error
        );
    }
}

checkUrlMessage();

fetch("/api/auth/status", { cache: "no-store" })
    .then(response => response.json())
    .then(result => {
        if (!result.authenticated) return window.location.replace("/login");
        if (signedInUsername) signedInUsername.textContent = result.user.username;
    })
    .catch(() => {});

logoutButton?.addEventListener("click", async () => {
    logoutButton.disabled = true;
    try {
        await fetch("/api/auth/logout", { method: "POST" });
    }
    finally {
        window.location.replace("/login");
    }
});

restoreForm();
loadHistory();

async function initializeDashboard() {
    await Promise.all([loadAccounts(), loadPresets()]);
    await loadStreamers();
    await pollStatus();
    await armSavedStreamerAutoDetect();
}

initializeDashboard();

window.addEventListener("focus", () => {
    loadAccounts();
});

setInterval(
    pollStatus,
    1000
);


setInterval(
    () => {
        const streamersPage =
            document.getElementById(
                "streamersPage"
            );

        if (
            streamersPage &&
            streamersPage.classList.contains(
                "active-page"
            )
        ) {
            refreshStreamerStatuses(
                false
            );
        }
    },
    60000
);
