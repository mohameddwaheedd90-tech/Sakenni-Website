/* ==========================================================================
   SAKENNI - HOMEPAGE SCRIPT
   Renders UAE featured residences & Cairo room previews from SAKENNI_LISTINGS
   and powers the hero search bar.
   ========================================================================== */

(function () {
    const listings = window.SAKENNI_LISTINGS || [];
    const uaeGrid = document.querySelector("#uaeCardsGrid");
    const cairoGrid = document.querySelector("#cairoPreviewGrid");
    const searchForm = document.querySelector("#heroSearchForm");
    const searchInput = document.querySelector("#heroSearchInput");
    const searchType = document.querySelector("#heroSearchType");

    function createPropertyCard(item) {
        const detailUrl = `../Property Details Page/property.html?id=${encodeURIComponent(item.id)}`;
        const isApt = item.category === "apartment";
        const badgePrimary = isApt
            ? `<span class="badge badge-slate">UAE</span>`
            : `<span class="badge badge-slate">${item.displayType}</span>`;
        const badgeSecondary = isApt
            ? ""
            : `<span class="badge badge-cream">${item.furnishedLabel}</span>`;

        const specsHtml = isApt
            ? `
                <span class="card-spec"><i class="fa-solid fa-bed" aria-hidden="true"></i>${item.bedsLabel}</span>
                <span class="card-spec"><i class="fa-solid fa-building" aria-hidden="true"></i>Apartments</span>
            `
            : `
                <span class="card-spec"><i class="fa-solid fa-couch" aria-hidden="true"></i>${item.furnishedLabel}</span>
                <span class="card-spec"><i class="fa-solid fa-user-group" aria-hidden="true"></i>${item.genderLabel}</span>
            `;

        const ctaLabel = isApt ? "Rent" : "View room";

        return `
            <article class="property-card">
                <div class="property-card-media">
                    <a href="${detailUrl}" aria-label="View details for ${item.title} in ${item.shortLocation}">
                        <img src="${item.image}" alt="${item.title} in ${item.location}" loading="lazy" decoding="async">
                    </a>
                    <div class="card-badge-group">
                        ${badgePrimary}
                        ${badgeSecondary}
                    </div>
                    <button type="button" class="fav-btn" data-fav-id="${item.id}" aria-label="Save listing" aria-pressed="false">
                        <i class="fa-regular fa-heart" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="property-card-body">
                    <p class="card-location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${item.shortLocation}</p>
                    <h3 class="card-title"><a href="${detailUrl}">${item.title}</a></h3>
                    <p class="card-price">${item.priceLabel} <span>/ ${isApt ? "mo est." : "month"}</span></p>
                    <div class="card-specs">${specsHtml}</div>
                    <div class="card-footer-action">
                        <a href="${detailUrl}" class="btn btn-primary btn-block">${ctaLabel}</a>
                    </div>
                </div>
            </article>
        `;
    }

    if (uaeGrid) {
        const uaeItems = listings.filter((item) => item.category === "apartment");
        uaeGrid.innerHTML = uaeItems.map(createPropertyCard).join("");
    }

    if (cairoGrid) {
        const featuredRooms = listings.filter((item) => item.category === "room").slice(0, 3);
        cairoGrid.innerHTML = featuredRooms.map(createPropertyCard).join("");
    }

    if (window.sakanniFavorites) {
        window.sakanniFavorites.syncFavoriteUI();
    }

    // Wire up Hero Search to real destinations
    if (searchForm) {
        searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const q = searchInput ? searchInput.value.trim() : "";
            const type = searchType ? searchType.value : "any";
            const qLower = q.toLowerCase();

            // Check direct UAE city match
            const uaeMatch = listings.find(
                (item) =>
                    item.category === "apartment" &&
                    qLower &&
                    (item.title.toLowerCase().includes(qLower) || item.location.toLowerCase().includes(qLower))
            );
            if (uaeMatch && (type === "any" || type === "apartment")) {
                window.location.href = `../Property Details Page/property.html?id=${encodeURIComponent(uaeMatch.id)}`;
                return;
            }

            if (type === "apartment" && !q) {
                const cardsSection = document.querySelector("#CardsSec");
                if (cardsSection) {
                    cardsSection.scrollIntoView({ behavior: "smooth" });
                    return;
                }
            }

            const params = new URLSearchParams();
            if (q) params.set("q", q);
            if (type && type !== "any" && type !== "apartment") params.set("type", type);
            const qs = params.toString();
            window.location.href = `../Rental Rooms Page/rooms.html${qs ? "?" + qs : ""}`;
        });
    }
})();