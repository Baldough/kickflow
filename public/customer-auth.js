const form = document.getElementById("customerAuthForm");
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const title = document.getElementById("authTitle");
const intro = document.getElementById("authIntro");
const username = document.getElementById("customerUsername");
const password = document.getElementById("customerPassword");
const message = document.getElementById("customerAuthMessage");
const submit = document.getElementById("customerAuthSubmit");
let mode = location.pathname === "/register" ? "register" : "login";

function renderMode() {
    const registering = mode === "register";
    loginTab.classList.toggle("active", !registering);
    registerTab.classList.toggle("active", registering);
    title.textContent = registering ? "Create your account" : "Welcome back";
    intro.textContent = registering ? "Start with a plan, then submit your crypto payment." : "Sign in to manage your KickFlow plan.";
    submit.textContent = registering ? "Create account" : "Sign in";
    password.autocomplete = registering ? "new-password" : "current-password";
    history.replaceState({}, "", registering ? "/register" : "/login");
    message.classList.add("hidden");
}

loginTab.addEventListener("click", () => { mode = "login"; renderMode(); });
registerTab.addEventListener("click", () => { mode = "register"; renderMode(); });
form.addEventListener("submit", async event => {
    event.preventDefault(); message.classList.add("hidden"); submit.disabled = true;
    try {
        const response = await fetch(`/api/customer/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: username.value, password: password.value }) });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.error || "Unable to continue.");
        location.replace("/customer");
    } catch (error) {
        message.textContent = error.message; message.classList.remove("hidden"); password.value = ""; password.focus(); submit.disabled = false; renderMode();
    }
});
fetch("/api/customer/session", { cache: "no-store" }).then(r => r.json()).then(r => { if (r.authenticated) location.replace("/customer"); }).catch(() => {});
renderMode();
