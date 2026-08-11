(function () {
    "use strict";

    const pageState = Object.create(null);

    window.paginateRenderedList = function paginateRenderedList(
        container,
        key,
        itemSelector,
        pageSize = 6,
        itemLabel = "items"
    ) {
        if (!container) return;
        const items = [...container.querySelectorAll(`:scope > ${itemSelector}`)];
        let pager = container.nextElementSibling;
        if (!pager?.matches(`[data-pagination-for="${key}"]`)) {
            pager = document.createElement("div");
            pager.className = "list-pagination hidden-card";
            pager.dataset.paginationFor = key;
            pager.innerHTML = `<button class="secondary-button previous-page" type="button">Previous</button><span></span><button class="secondary-button next-page" type="button">Next</button>`;
            container.insertAdjacentElement("afterend", pager);
        }

        const totalPages = Math.ceil(items.length / pageSize);
        if (totalPages <= 1) {
            items.forEach(item => item.classList.remove("hidden-card"));
            pager.classList.add("hidden-card");
            pageState[key] = 1;
            return;
        }

        const renderPage = page => {
            const current = Math.min(Math.max(1, page), totalPages);
            pageState[key] = current;
            const start = (current - 1) * pageSize;
            items.forEach((item, index) => item.classList.toggle("hidden-card", index < start || index >= start + pageSize));
            pager.classList.remove("hidden-card");
            pager.querySelector("span").textContent = `Page ${current} of ${totalPages} · ${items.length} ${itemLabel}`;
            pager.querySelector(".previous-page").disabled = current === 1;
            pager.querySelector(".next-page").disabled = current === totalPages;
        };

        pager.querySelector(".previous-page").onclick = () => {
            renderPage((pageState[key] || 1) - 1);
            container.scrollIntoView({ behavior: "smooth", block: "start" });
        };
        pager.querySelector(".next-page").onclick = () => {
            renderPage((pageState[key] || 1) + 1);
            container.scrollIntoView({ behavior: "smooth", block: "start" });
        };
        renderPage(pageState[key] || 1);
    };
})();
