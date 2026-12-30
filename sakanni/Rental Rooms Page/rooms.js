/* ==========================================================================
   SAKENNI - RENTAL ROOMS & PARTITIONS SCRIPT
   Powers live search, multi-attribute filtering, sorting, saved-only filter,
   URL query hydration (?q=&type=&saved=1), and active filter chips.
   ========================================================================== */

(function () {
    const allListings = window.SAKENNI_LISTINGS || [];
    const allRooms = allListings.filter((item) => item.category === "room");

    const searchInput = document.querySelector("#roomSearch");
    const typeFilter = document.querySelector("#filterType");
    const priceFilter = document.querySelector("#filterPrice");
    const furnishedFilter = document.querySelector("#filterFurnished");
    const genderFilter = document.querySelector("#filterGender");
    const sortOrder = document.querySelector("#sortOrder");
    const savedOnlyBtn = document.querySelector("#savedOnlyBtn");
    const savedHeaderToggle = document.querySelector("#savedHeaderToggle");
    const resetFiltersBtn = document.querySelector("#resetFiltersBtn");
    const emptyResetBtn = document.querySelector("#emptyResetBtn");
    const activeChips = document.querySelector("#activeChips");
    const roomsGrid = document.querySelector("#RoomsGrid");
    const resultCount = document.querySelector("#resultCount");
    const noResults = document.querySelector("#noResults");
    const emptyTitle = document.querySelector("#emptyTitle");
    const emptyDesc = document.querySelector("#emptyDesc");

    let savedOnly = false;

    // Hydrate initial state from URL params
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("q") && searchInput) {
        searchInput.value = urlParams.get("q");
    }
    if (urlParams.get("type") && ["private_room", "partition"].includes(urlParams.get("type"))) {
        typeFilter.value = urlParams.get("type");
    }
    if (urlParams.get("saved") === "1") {
        savedOnly = true;
    }

    function updateSavedToggleUI() {
        if (savedOnlyBtn) {
            savedOnlyBtn.classList.toggle("active", savedOnly);
            savedOnlyBtn.setAttribute("aria-pressed", String(savedOnly));
            const icon = savedOnlyBtn.querySelector("i");
            if (icon) icon.className = savedOnly ? "fa-solid fa-heart" : "fa-regular fa-heart";
        }
    }

    function createRoomCard(item) {
        const detailUrl = `../Property Details Page/property.html?id=${encodeURIComponent(item.id)}`;
        const isApt = item.category === "apartment";
        const badgePrimary = `<span class="badge badge-slate">${isApt ? "UAE" : item.displayType}</span>`;
        const badgeSecondary = isApt ? `<span class="badge badge-cream">Apartments</span>` : `<span class="badge badge-cream">${item.furnishedLabel}</span>`;
        const specsHtml = isApt
            ? `<span class="card-spec"><i class="fa-solid fa-bed" aria-hidden="true"></i>${item.bedsLabel}</span>
               <span class="card-spec"><i class="fa-solid fa-building" aria-hidden="true"></i>UAE</span>`
            : `<span class="card-spec"><i class="fa-solid fa-couch" aria-hidden="true"></i>${item.furnishedLabel}</span>
               <span class="card-spec"><i class="fa-solid fa-user-group" aria-hidden="true"></i>${item.genderLabel}</span>`;
        return `
            <article class="property-card">
                <div class="property-card-media">
                    <a href="${detailUrl}" aria-label="View ${item.title} in ${item.location}">
                        <img src="${item.image}" alt="${item.displayType} in ${item.location}" loading="lazy" decoding="async">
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
                    <p class="card-location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${item.location}</p>
                    <h2 class="card-title"><a href="${detailUrl}">${isApt ? item.title : item.displayType}</a></h2>
                    <p class="card-price">${item.priceLabel} <span>/ ${isApt ? "mo est." : "month"}</span></p>
                    <div class="card-specs">${specsHtml}</div>
                    <div class="card-footer-action">
                        <a href="${detailUrl}" class="btn btn-primary btn-block">${isApt ? "Rent" : "View room"}</a>
                    </div>
                </div>
            </article>
        `;
    }

    function renderChips(filters) {
        const chips = [];
        if (filters.searchText) {
            chips.push({ label: `"${filters.rawSearch}"`, clear: () => (searchInput.value = "") });
        }
        if (filters.type !== "any") {
            chips.push({
                label: filters.type === "private_room" ? "Private room" : "Partition",
                clear: () => (typeFilter.value = "any")
            });
        }
        if (filters.maxPrice !== Infinity) {
            chips.push({
                label: `Up to ${filters.maxPrice.toLocaleString()} EGP`,
                clear: () => (priceFilter.value = "")
            });
        }
        if (filters.furnished !== "any") {
            chips.push({
                label: filters.furnished === "yes" ? "Furnished" : "Unfurnished",
                clear: () => (furnishedFilter.value = "any")
            });
        }
        if (filters.gender !== "any") {
            chips.push({
                label: filters.gender === "male" ? "Male only" : "Female only",
                clear: () => (genderFilter.value = "any")
            });
        }
        if (savedOnly) {
            chips.push({
                label: "Saved only",
                clear: () => {
                    savedOnly = false;
                    updateSavedToggleUI();
                }
            });
        }

        activeChips.innerHTML = "";
        chips.forEach((chip) => {
            const el = document.createElement("span");
            el.className = "filter-chip";
            el.innerHTML = `<span></span><button type="button" aria-label="Remove filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>`;
            el.querySelector("span").textContent = chip.label;
            el.querySelector("button").addEventListener("click", () => {
                chip.clear();
                applyFilters();
            });
            activeChips.appendChild(el);
        });
    }

    function applyFilters() {
        const rawSearch = searchInput.value.trim();
        const searchText = rawSearch.toLowerCase();
        const type = typeFilter.value;
        const maxPrice = priceFilter.value !== "" ? Number(priceFilter.value) : Infinity;
        const furnished = furnishedFilter.value;
        const gender = genderFilter.value;
        const sort = sortOrder.value;
        const savedList = window.sakanniFavorites ? window.sakanniFavorites.getFavorites() : [];
        const pool = savedOnly ? allListings : allRooms;

        let filtered = pool.filter((item) => {
            const locSearch = (item.searchLocation || "").toLowerCase();
            const matchesSearch =
                searchText === "" ||
                item.title.toLowerCase().includes(searchText) ||
                item.location.toLowerCase().includes(searchText) ||
                locSearch.includes(searchText) ||
                item.displayType.toLowerCase().includes(searchText) ||
                item.region.toLowerCase().includes(searchText);
            const matchesSaved = !savedOnly || savedList.includes(item.id);
            if (item.category === "apartment") {
                return (
                    savedOnly &&
                    matchesSaved &&
                    matchesSearch &&
                    type === "any" &&
                    furnished === "any" &&
                    gender === "any" &&
                    maxPrice === Infinity
                );
            }
            const matchesType = type === "any" || item.type === type;
            const matchesPrice = item.priceNumeric <= maxPrice;
            const matchesFurnished = furnished === "any" || item.furnished === furnished;
            const matchesGender = gender === "any" || item.gender === gender || item.gender === "any";

            return matchesSearch && matchesType && matchesPrice && matchesFurnished && matchesGender && matchesSaved;
        });

        if (sort === "price_asc") {
            filtered = filtered.slice().sort((a, b) => a.priceNumeric - b.priceNumeric);
        } else if (sort === "price_desc") {
            filtered = filtered.slice().sort((a, b) => b.priceNumeric - a.priceNumeric);
        }

        roomsGrid.innerHTML = filtered.map(createRoomCard).join("");
        roomsGrid.style.display = filtered.length > 0 ? "grid" : "none";

        const noun = savedOnly ? "saved listing" : "room";
        resultCount.textContent = `${filtered.length} ${noun}${filtered.length !== 1 ? "s" : ""} found`;

        if (filtered.length === 0) {
            if (savedOnly && savedList.length === 0) {
                emptyTitle.textContent = "No saved rooms yet";
                emptyDesc.textContent = "Click the heart icon on any room or partition to keep a shortlist on this device.";
            } else {
                emptyTitle.textContent = "No rooms match your filters";
                emptyDesc.textContent = "Try widening your maximum price, removing a filter, or clearing your search to browse all available listings.";
            }
            noResults.style.display = "block";
        } else {
            noResults.style.display = "none";
        }

        renderChips({ rawSearch, searchText, type, maxPrice, furnished, gender });

        if (window.sakanniFavorites) {
            window.sakanniFavorites.syncFavoriteUI();
        }
    }

    function resetAllFilters() {
        searchInput.value = "";
        typeFilter.value = "any";
        priceFilter.value = "";
        furnishedFilter.value = "any";
        genderFilter.value = "any";
        sortOrder.value = "default";
        savedOnly = false;
        updateSavedToggleUI();
        applyFilters();
    }

    searchInput.addEventListener("input", applyFilters);
    typeFilter.addEventListener("change", applyFilters);
    priceFilter.addEventListener("input", applyFilters);
    furnishedFilter.addEventListener("change", applyFilters);
    genderFilter.addEventListener("change", applyFilters);
    sortOrder.addEventListener("change", applyFilters);

    if (savedOnlyBtn) {
        savedOnlyBtn.addEventListener("click", () => {
            savedOnly = !savedOnly;
            updateSavedToggleUI();
            applyFilters();
        });
    }

    if (savedHeaderToggle) {
        savedHeaderToggle.addEventListener("click", () => {
            savedOnly = !savedOnly;
            updateSavedToggleUI();
            applyFilters();
            const filterEl = document.querySelector("#FilterBar");
            if (filterEl) filterEl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }

    if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

    document.addEventListener("sakanni:favorites-changed", () => {
        if (savedOnly) applyFilters();
    });

    updateSavedToggleUI();
    applyFilters();
})();