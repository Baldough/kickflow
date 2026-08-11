const form = document.getElementById("authForm");
const passwordInput = document.getElementById("authPassword");
const message = document.getElementById("authMessage");
const submitButton = document.getElementById("authSubmitButton");

function nextDestination() {
    const next = new URLSearchParams(window.location.search).get("next") || "/";
    return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

async function readResult(response) {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) throw new Error("The authentication server returned an invalid response.");
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.error || "Access denied.");
    return result;
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    message.classList.add("hidden");
    submitButton.disabled = true;
    submitButton.textContent = "Checking…";
    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: passwordInput.value })
        });
        await readResult(response);
        passwordInput.value = "";
        window.location.replace(nextDestination());
    }
    catch (error) {
        passwordInput.value = "";
        passwordInput.focus();
        message.textContent = error.message;
        message.classList.remove("hidden");
        submitButton.disabled = false;
        submitButton.textContent = "Unlock website";
    }
});

fetch("/api/auth/status", { cache: "no-store" })
    .then(response => response.json())
    .then(result => { if (result.authenticated) window.location.replace(nextDestination()); })
    .catch(() => {});
