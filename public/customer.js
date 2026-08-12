const planGrid = document.getElementById("planGrid");
const checkoutCard = document.getElementById("checkoutCard");
const message = document.getElementById("customerMessage");
let plans = [], subscription = null, selectedPlan = null;
const features = { starter: ["3 commenting accounts", "Core presets", "Activity history"], pro: ["12 commenting accounts", "Automation tools", "Priority verification"], agency: ["40 commenting accounts", "Multi-streamer operations", "Priority support"] };
function showMessage(text, success = false) { message.textContent = text; message.classList.remove("hidden"); message.classList.toggle("success", success); }
function renderPlans() {
    planGrid.innerHTML = plans.map((plan, i) => `<article class="plan-card ${i === 1 ? "featured" : ""}">${i === 1 ? '<span class="plan-popular">MOST POPULAR</span>' : ""}<h2>${plan.name}</h2><div class="plan-price"><strong>$${plan.price}</strong><span>/ month</span></div><ul>${features[plan.id].map(x => `<li>${x}</li>`).join("")}</ul><button class="${i === 1 ? "primary-button" : "secondary-button"}" data-plan="${plan.id}" type="button">Choose ${plan.name}</button></article>`).join("");
    planGrid.querySelectorAll("[data-plan]").forEach(button => button.addEventListener("click", () => choosePlan(button.dataset.plan)));
}
function choosePlan(id) { selectedPlan = plans.find(p => p.id === id); checkoutCard.classList.remove("hidden-card"); document.getElementById("checkoutSummary").textContent = `${selectedPlan.name} · $${selectedPlan.price} per month`; checkoutCard.scrollIntoView({ behavior: "smooth", block: "start" }); }
function showSubscription() {
    if (!subscription) return; choosePlan(subscription.plan_id); document.getElementById("currencySelect").value = subscription.crypto_currency; document.getElementById("paymentStatus").textContent = subscription.transaction_hash ? "VERIFYING" : subscription.status.toUpperCase();
    if (subscription.transaction_hash) showMessage("Payment submitted. Access will activate after on-chain verification.", true);
}
async function load() {
    const session = await fetch("/api/customer/session").then(r => r.json());
    if (!session.authenticated) {
        document.getElementById("customerName").textContent = "Guest preview";
        document.getElementById("customerLogout").classList.add("hidden-card");
        document.getElementById("customerSignIn").classList.remove("hidden-card");
        document.getElementById("testModeBanner").classList.remove("hidden-card");
        const data = await fetch("/api/customer/plans").then(r => r.json()); plans = data.plans; renderPlans();
        planGrid.querySelectorAll("[data-plan]").forEach(button => button.addEventListener("click", event => { event.stopImmediatePropagation(); location.href = `/register?plan=${button.dataset.plan}`; }, { capture: true }));
        return;
    }
    document.getElementById("customerName").textContent = session.user.username;
    const data = await fetch("/api/customer/subscription").then(r => r.json()); plans = data.plans; subscription = data.subscription; renderPlans(); showSubscription();
}
document.getElementById("createCheckout").addEventListener("click", async () => {
    const response = await fetch("/api/customer/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ planId: selectedPlan.id, currency: document.getElementById("currencySelect").value }) }); const data = await response.json();
    if (!response.ok) return showMessage(data.error); subscription = data.subscription; document.getElementById("paymentAmount").textContent = `$${selectedPlan.price} ${subscription.crypto_currency}`; document.getElementById("walletAddress").textContent = data.wallet; document.getElementById("paymentDetails").classList.remove("hidden-card"); message.classList.add("hidden");
});
document.getElementById("paymentForm").addEventListener("submit", async event => { event.preventDefault(); const response = await fetch("/api/customer/payment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ transactionHash: document.getElementById("transactionHash").value }) }); const data = await response.json(); if (!response.ok) return showMessage(data.error); subscription = data.subscription; document.getElementById("paymentStatus").textContent = "VERIFYING"; showMessage("Transaction submitted for verification. We’ll activate your plan after confirmation.", true); });
document.getElementById("customerLogout").addEventListener("click", async () => { await fetch("/api/customer/logout", { method: "POST" }); location.replace("/login"); });
load().catch(() => showMessage("Could not load your customer portal. Please refresh."));
