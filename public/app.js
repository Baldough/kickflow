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

let activeStreamerForComments =
    null;

let lastStatus = null;

navItems.forEach(button => {
    button.addEventListener("click", () => {
        navItems.forEach(item =>
            item.classList.remove("active")
        );

        pages.forEach(page =>
            page.classList.remove("active-page")
        );

        button.classList.add("active");

        document
            .getElementById(button.dataset.target)
            .classList.add("active-page");
    });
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
        ? `${Math.max(1, Number(burstSizeInput.value) || 3)} comments per cycle with a ${Math.max(3, Number(burstGapInput.value) || 3)}s gap`
        : "One comment per delay, rotating through selected accounts";
    commentDistributionPreview.innerHTML = `<div><strong>${distribution === "burst" ? "Controlled burst" : "Account rotation"}</strong><span>${names.length} senders · ${comments.length} comments</span><small>${description}</small></div>`;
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

    minDelay.value =
        localStorage.getItem(
            "kick_min_delay"
        ) || "30";

    maxDelay.value =
        localStorage.getItem(
            "kick_max_delay"
        ) || "90";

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

    accountEditorPanel.classList.remove(
        "hidden-card"
    );

    accountEditorPanel.scrollIntoView({
        behavior:
            "smooth",

        block:
            "start"
    });

    setTimeout(
        () => {
            accountEditorLabel.focus();
        },
        250
    );
}


function closeAccountEditor() {
    accountEditorPanel.classList.add(
        "hidden-card"
    );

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
                        slot.enabled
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
    updateCommenterSelectAllButton();
    updateCommentDistributionPreview();
});

accountSelect.addEventListener("change", updateCommenterSelectAllButton);
accountSelect.addEventListener("change", updateCommentDistributionPreview);
distributionModeSelect.addEventListener("change", updateCommentDistributionPreview);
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

        return;
    }

    accountsContainer.innerHTML =
        rows
            .map(
                slot => {
                    const kickStatus =
                        slot.connected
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
                                    ${slot.connected ? "" : "disabled"}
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
                                    slot.connected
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
                                                    target="_blank"
                                                    rel="noopener noreferrer"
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

    accountsContainer
        .querySelectorAll(".account-select-checkbox")
        .forEach(
            checkbox => {
                checkbox.addEventListener(
                    "change",
                    () => {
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
                    () => {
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
                    () => {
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

                        alert(
                            [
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
                        );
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


function renderStreamers() {
    streamerCountBadge.textContent =
        streamersCache.length;

    streamerTotalCount.textContent =
        streamersCache.length;

    streamerAccountCount.textContent =
        accountSlotsCache.filter(
            slot => slot.connected && slot.enabled
        ).length;

    streamerLiveCount.textContent =
        streamersCache.filter(
            streamer => streamer.last_status === "live"
        ).length;

    if (streamersCache.length === 0) {
        streamerList.innerHTML = `
            <div class="empty-state compact-empty">
                <div class="empty-icon">S</div>
                <h3>No streamers added</h3>
                <p>Add a Kick channel to begin distributing accounts and comments.</p>
            </div>
        `;
        return;
    }

    streamerList.innerHTML =
        streamersCache.map(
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

                return `
                    <div class="streamer-row">
                        <div class="streamer-main">
                            <div class="streamer-heading">
                                <div>
                                    <strong class="streamer-name">@${escapeHtml(streamer.slug)}</strong>
                                    <div class="streamer-meta-line">
                                        ${Number(streamer.comment_count || 0)} comments ·
                                        ${Number(streamer.assigned_account_count || accounts.length)} accounts
                                    </div>
                                </div>
                                <span class="monitor-status ${escapeHtml(status)}">
                                    ${escapeHtml(status.toUpperCase())}
                                </span>
                            </div>

                            ${streamer.last_title ? `
                                <div class="streamer-title">${escapeHtml(streamer.last_title)}</div>
                            ` : ""}

                            <div class="streamer-automation-config">
                                <label>
                                    <span>Comment preset</span>
                                    <select class="streamer-preset-select" data-streamer-id="${streamer.id}">
                                        <option value="">Choose saved comments</option>
                                        ${presetsCache.map(preset => `
                                            <option value="${preset.id}" ${Number(streamer.preset_id) === Number(preset.id) ? "selected" : ""}>
                                                ${escapeHtml(preset.name)} (${preset.comments.length})
                                            </option>`).join("")}
                                    </select>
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
                                                <button class="text-button select-all-streamer-accounts-button" type="button">${accountSlotsCache.filter(slot => slot.connected && slot.enabled).length > 0 && accountSlotsCache.filter(slot => slot.connected && slot.enabled).every(slot => accounts.some(account => Number(account.slot_id) === Number(slot.id) && account.is_active_sender)) ? "Clear all" : "Select all"}</button>
                                                <span>Active sender</span>
                                            </div>
                                        </div>

                                        <div class="account-manager-options">
                                            ${accountSlotsCache
                                                .filter(slot => slot.connected && slot.enabled)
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
                        </div>

                        <div class="streamer-actions">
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
                    showStreamerResult("Streamer setup saved.");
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
                    streamerCommentsPanel.classList.remove("hidden-card");
                    streamerCommentsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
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
                        showStreamerResult(`Auto-detect disabled for @${streamer.slug}.`, "success");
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
                    .filter(slot => slot && slot.connected && slot.enabled);
                const preset = presetsCache.find(
                    item => Number(item.id) === Number(streamer.preset_id)
                );

                if (activeAccounts.length === 0 || !preset) {
                    showStreamerResult("Choose at least one active sender and one comment preset, then save the setup.", "error");
                    return;
                }

                button.disabled = true;

                try {
                    const startResponse = await fetch(
                        `/api/streamers/${streamer.id}/auto-start`,
                        {
                            method: "POST"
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

                if (!streamer || !confirm(`Delete streamer "${streamer.slug}"?`)) {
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
        const input = prompt(
            "Enter a Kick streamer name or channel URL:"
        );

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
    streamerCommentsPanel.classList.add("hidden-card");
    activeStreamerForComments = null;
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

    if (
        !confirm(
            `Delete account slot "${slot.label}"?`
        )
    ) {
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
    if (job.lastError) return "Stop · Error";
    if (job.liveState === "checking") return "Stop · Checking live";
    if (job.liveState === "waiting") return "Stop · Waiting for live";
    if (job.liveState === "buffering") return "Stop · Offline buffer";
    if (job.running && job.nextSendAt) return `Stop · Next ${formatCountdown(job.nextSendAt)}`;
    if (job.running) return "Stop · Starting comments";
    return "Disable auto-detect";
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
        presetsCache = Array.isArray(result.presets) ? result.presets : [];
        presetCount.textContent = presetsCache.length;

        presetsList.innerHTML = presetsCache.length > 0
            ? presetsCache.map(preset => `
                <div class="preset-row">
                    <div class="preset-main">
                        <div class="preset-name">${escapeHtml(preset.name)}</div>
                        <div class="preset-meta">
                            ${preset.comments.length} comments · ${escapeHtml(preset.mode)} · ${escapeHtml(preset.distribution_mode || "rotate")} · ${Number(preset.min_delay)}-${Number(preset.max_delay)} sec
                        </div>
                    </div>
                    <div class="preset-actions">
                        <button class="secondary-button use-preset-button" data-preset-id="${preset.id}">Edit</button>
                        <button class="remove-button delete-preset-button" data-preset-id="${preset.id}">Delete</button>
                    </div>
                </div>`).join("")
            : `<div class="empty">No saved comment presets.</div>`;

        presetsList.querySelectorAll(".use-preset-button").forEach(button => {
            button.addEventListener("click", () => {
                const preset = presetsCache.find(item => Number(item.id) === Number(button.dataset.presetId));
                if (!preset) return;
                commentsInput.value = preset.comments.join("\n");
                modeSelect.value = preset.mode;
                distributionModeSelect.value = preset.distribution_mode || "rotate";
                burstSizeInput.value = preset.burst_size || 3;
                burstGapInput.value = preset.burst_gap_seconds || 3;
                avoidRepeats.checked = preset.avoid_repeats;
                minDelay.value = preset.min_delay;
                maxDelay.value = preset.max_delay;
                updateCommentCount();
                updateCommentDistributionPreview();
                document.querySelector('[data-target="commentingPage"]').click();
            });
        });

        presetsList.querySelectorAll(".delete-preset-button").forEach(button => {
            button.addEventListener("click", async () => {
                if (!confirm("Delete this comment preset?")) return;
                const response = await fetch(`/api/presets/${button.dataset.presetId}`, { method: "DELETE" });
                const result = await readApiJson(response, "Preset");
                await loadPresets();
            });
        });

        if (streamersCache.length > 0) renderStreamers();
    }
    catch (error) {
        presetsList.innerHTML = `<div class="empty">${escapeHtml(error.message)}</div>`;
    }
}

savePresetButton.addEventListener("click", async () => {
    const comments = getComments();
    if (comments.length === 0) return showMessage("Add comments first.", "error");
    const name = prompt("Preset name:");
    if (!name || !name.trim()) return;

    try {
        const response = await fetch("/api/presets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name.trim(),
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
        await loadPresets();
        showMessage(`Preset "${name.trim()}" saved.`, "success");
    }
    catch (error) {
        showMessage(error.message, "error");
    }
});

refreshPresetsButton.addEventListener("click", loadPresets);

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

        historyList.querySelectorAll(".view-history-messages-button").forEach(button => {
            button.addEventListener("click", () => {
                loadHistoryMessages(Number(button.dataset.runId), button.dataset.channel);
            });
        });
    }
    catch (error) {
        historyList.innerHTML = `<div class="empty">${escapeHtml(error.message || "Could not load history.")}</div>`;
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

        historyMessagesCard.classList.remove("hidden-card");
        historyMessagesCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    catch (error) {
        showMessage(error.message, "error");
    }
}

refreshHistoryButton.addEventListener("click", loadHistory);
historyStreamerFilter.addEventListener("change", loadHistory);

closeHistoryMessagesButton.addEventListener("click", () => {
    historyMessagesCard.classList.add("hidden-card");
});

clearHistoryButton.addEventListener("click", async () => {
    if (!confirm("Clear all run history and recorded messages?")) return;
    try {
        const response = await fetch("/api/history", { method: "DELETE" });
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        historyMessagesCard.classList.add("hidden-card");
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
            button.title = job && job.lastError ? job.lastError : "";
            button.classList.toggle("primary-button", !isActive);
            button.classList.toggle("danger-button", isActive);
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
restoreForm();
loadAccounts();
loadPresets();
loadStreamers();
loadHistory();
pollStatus();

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
