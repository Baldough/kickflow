const publicPlanGrid = document.getElementById("publicPlanGrid");
const planFeatures = { starter: ["3 connected accounts", "Comment presets", "Run history"], pro: ["12 connected accounts", "Full automation suite", "Priority verification"], agency: ["40 connected accounts", "Multi-stream operations", "Priority support"] };
fetch("/api/customer/plans", { cache: "no-store" }).then(response => response.json()).then(data => {
    publicPlanGrid.innerHTML = data.plans.map((plan, index) => `<article class="public-plan ${index === 1 ? "recommended" : ""}">${index === 1 ? "<span>RECOMMENDED</span>" : ""}<h3>${plan.name}</h3><div><strong>$${plan.price}</strong><small>/ month</small></div><ul>${planFeatures[plan.id].map(item => `<li>${item}</li>`).join("")}</ul><a href="/register?plan=${plan.id}">Choose ${plan.name}</a></article>`).join("");
}).catch(() => { publicPlanGrid.innerHTML = "<p>Plans are temporarily unavailable.</p>"; });
document.getElementById("sandboxForm").addEventListener("submit", async event => {
    event.preventDefault();
    const result = document.getElementById("sandboxResult"); result.hidden = true;
    const response = await fetch("/api/payment-test", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ planId: document.getElementById("sandboxPlan").value, currency: document.getElementById("sandboxCurrency").value }) });
    const data = await response.json();
    if (!response.ok) { result.textContent = data.error || "Could not create test payment."; result.hidden = false; return; }
    const payment = data.payment;
    result.innerHTML = `<span>TEST PAYMENT · DO NOT SEND FUNDS</span><div><small>Reference</small><strong>${payment.reference}</strong></div><div><small>Amount</small><strong>$${payment.amount} ${payment.currency}</strong></div><div><small>Network</small><strong>${payment.network}</strong></div><div><small>Sandbox address</small><code>${payment.address}</code></div>`;
    result.hidden = false; result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
