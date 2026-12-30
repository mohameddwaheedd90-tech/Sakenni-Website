/* ==========================================================================
   SAKENNI - SHARED INTERACTIONS, AUTH MENU, MOBILE NAV, FAVORITES & REVEALS
   Preserves backend API contracts (/api/auth/me, /api/auth/logout) against
   http://localhost:3000 without faking backend operations.
   ========================================================================== */

(function () {
    const SERVER_ORIGIN =
        window.location.port === "3000" ? window.location.origin : "http://localhost:3000";

    window.SAKENNI_API_ORIGIN = SERVER_ORIGIN;

    /* ---------- Toast helper ---------- */
    let toastContainer = null;
    function showToast(message, iconClass = "fa-solid fa-check") {
        if (!toastContainer) {
            toastContainer = document.createElement("div");
            toastContainer.className = "toast-container";
            toastContainer.setAttribute("aria-live", "polite");
            document.body.appendChild(toastContainer);
        }
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><span></span>`;
        toast.querySelector("span").textContent = message;
        toastContainer.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add("visible"));
        setTimeout(() => {
            toast.classList.remove("visible");
            setTimeout(() => toast.remove(), 320);
        }, 2800);
    }
    window.sakanniToast = showToast;

    /* ---------- Favorites (Client-side localStorage) ---------- */
    const FAV_KEY = "sakanniSavedListings";

    function getFavorites() {
        try {
            const raw = localStorage.getItem(FAV_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function saveFavorites(list) {
        try {
            localStorage.setItem(FAV_KEY, JSON.stringify(list));
        } catch {
            /* ignore storage quota issues */
        }
        syncFavoriteUI();
    }

    function isFavorite(id) {
        return getFavorites().includes(id);
    }

    function toggleFavorite(id) {
        const list = getFavorites();
        const idx = list.indexOf(id);
        let added = false;
        if (idx === -1) {
            list.push(id);
            added = true;
        } else {
            list.splice(idx, 1);
        }
        saveFavorites(list);
        showToast(
            added ? "Saved to your list on this device" : "Removed from saved list",
            added ? "fa-solid fa-heart" : "fa-regular fa-heart"
        );
        document.dispatchEvent(new CustomEvent("sakanni:favorites-changed", { detail: { id, added, list } }));
        return added;
    }

    function syncFavoriteUI() {
        const list = getFavorites();
        document.querySelectorAll("[data-fav-id]").forEach((btn) => {
            const id = btn.dataset.favId;
            const saved = list.includes(id);
            btn.classList.toggle("is-saved", saved);
            btn.setAttribute("aria-pressed", String(saved));
            btn.setAttribute("aria-label", saved ? "Remove from saved listings" : "Save listing");
            const icon = btn.querySelector("i");
            if (icon) {
                icon.className = saved ? "fa-solid fa-heart" : "fa-regular fa-heart";
            }
            const label = btn.querySelector("[data-fav-label]");
            if (label) {
                label.textContent = saved ? "Saved" : "Save";
            }
        });

        document.querySelectorAll(".saved-count").forEach((badge) => {
            badge.textContent = String(list.length);
            badge.classList.toggle("has-items", list.length > 0);
        });
    }

    window.sakanniFavorites = { getFavorites, isFavorite, toggleFavorite, syncFavoriteUI };

    document.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-fav-id]");
        if (!btn) return;
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(btn.dataset.favId);
    });

    /* ---------- Header scroll elevation ---------- */
    const header = document.querySelector(".site-header");
    if (header) {
        const onScroll = () => {
            header.classList.toggle("scrolled", window.scrollY > 12);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* ---------- Mobile Navigation Drawer ---------- */
    const mobileToggle = document.querySelector("#mobileToggle");
    const mobileDrawer = document.querySelector("#mobileDrawer");
    const mobileBackdrop = document.querySelector("#mobileBackdrop");
    const mobileClose = document.querySelector("#mobileDrawerClose");

    function setDrawerOpen(open) {
        if (!mobileDrawer || !mobileBackdrop) return;
        mobileDrawer.classList.toggle("open", open);
        mobileBackdrop.classList.toggle("open", open);
        mobileDrawer.setAttribute("aria-hidden", String(!open));
        if (mobileToggle) mobileToggle.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
    }

    if (mobileToggle) mobileToggle.addEventListener("click", () => setDrawerOpen(true));
    if (mobileClose) mobileClose.addEventListener("click", () => setDrawerOpen(false));
    if (mobileBackdrop) mobileBackdrop.addEventListener("click", () => setDrawerOpen(false));
    if (mobileDrawer) {
        mobileDrawer.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setDrawerOpen(false));
        });
    }
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setDrawerOpen(false);
            if (accountArea) {
                accountArea.classList.remove("open");
                if (accountBtn) accountBtn.setAttribute("aria-expanded", "false");
            }
        }
    });

    /* ---------- Auth State & Account Menu ---------- */
    const navBtn = document.querySelector("#navBtn");
    const accountArea = document.querySelector("#accountArea");
    const accountBtn = document.querySelector("#accountBtn");
    const accountLabel = document.querySelector("#accountLabel");
    const accountEmail = document.querySelector("#accountEmail");
    const accountName = document.querySelector("#accountName");
    const avatar = document.querySelector("#avatar");
    const btnAvatar = document.querySelector("#btnAvatar");
    const logoutBtn = document.querySelector("#logoutBtn");

    function initials(name) {
        const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
        const letters = (parts[0] ? parts[0][0] : "") + (parts.length > 1 ? parts[parts.length - 1][0] : "");
        return letters.toUpperCase() || "?";
    }

    if (accountBtn && accountArea) {
        accountBtn.addEventListener("click", (event) => {
            event.preventDefault();
            const open = accountArea.classList.toggle("open");
            accountBtn.setAttribute("aria-expanded", String(open));
        });

        document.addEventListener("click", (event) => {
            if (!accountArea.contains(event.target)) {
                accountArea.classList.remove("open");
                accountBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", async () => {
            await fetch(`${SERVER_ORIGIN}/api/auth/logout`, {
                method: "POST",
                credentials: "include",
            }).catch(() => {});
            sessionStorage.removeItem("sakanniUser");
            window.location.reload();
        });
    }

    function showLoggedIn(user) {
        if (!navBtn || !user || !user.username) return;
        const init = initials(user.username);
        if (accountLabel) accountLabel.textContent = user.username;
        if (accountName) accountName.textContent = user.username;
        if (accountEmail) accountEmail.textContent = user.email || "";
        if (avatar) avatar.textContent = init;
        if (btnAvatar) btnAvatar.textContent = init;
        navBtn.classList.add("logged-in");
    }

    // Only check remote auth endpoint when served on port 3000 (preserves backend compatibility without noisy console errors on static previews)
    (async () => {
        if (window.location.port === "3000") {
            const res = await fetch(`${SERVER_ORIGIN}/api/auth/me`, { credentials: "include" }).catch(() => null);
            if (res && res.ok) {
                const { user } = await res.json();
                if (!sessionStorage.getItem("sakanniUser")) {
                    sessionStorage.setItem("sakanniUser", user.username);
                }
                showLoggedIn(user);
                return;
            }
        }
        const savedUser = sessionStorage.getItem("sakanniUser");
        if (savedUser) {
            showLoggedIn({ username: savedUser, email: "" });
        }
    })();

    /* ---------- Subtle scroll reveal ---------- */
    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length > 0) {
        const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced || !("IntersectionObserver" in window)) {
            reveals.forEach((el) => el.classList.add("is-visible"));
        } else {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
            );
            reveals.forEach((el) => observer.observe(el));
        }
    }

    /* ---------- Sync saved hearts on initial load ---------- */
    syncFavoriteUI();
})();
