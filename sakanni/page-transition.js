/* Lightweight, respectful page transition handler */
(function () {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function revealPage() {
        document.body.classList.remove("page-leaving");
        document.body.classList.add("page-ready");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", revealPage);
    } else {
        revealPage();
    }

    // Ensure back/forward cache restores visibility immediately
    window.addEventListener("pageshow", revealPage);

    if (prefersReduced) return;

    document.addEventListener("click", (event) => {
        const link = event.target.closest("a[href]");
        if (!link) return;
        if (link.target === "_blank" || link.hasAttribute("download")) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        const rawHref = link.getAttribute("href");
        if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:") || rawHref.startsWith("javascript:")) {
            return;
        }

        let targetUrl;
        try {
            targetUrl = new URL(link.href, window.location.href);
        } catch {
            return;
        }

        if (targetUrl.origin !== window.location.origin) return;
        if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
            return;
        }

        event.preventDefault();

        let bar = document.getElementById("pageProgress");
        if (!bar) {
            bar = document.createElement("div");
            bar.id = "pageProgress";
            document.body.appendChild(bar);
        }
        requestAnimationFrame(() => {
            bar.style.width = "72%";
        });
        document.body.classList.add("page-leaving");

        setTimeout(() => {
            window.location.href = targetUrl.href;
        }, 180);
    });
})();
