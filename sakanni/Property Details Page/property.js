/* ==========================================================================
   SAKENNI - PROPERTY DETAILS SCRIPT
   Loads the selected listing from ?id=, renders interactive photo gallery,
   lightbox, inquiry links, JSON-LD metadata, and related listings.
   ========================================================================== */

(function () {
    const listings = window.SAKENNI_LISTINGS || [];
    const contact = window.SAKENNI_CONTACT || {};
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const item = listings.find((entry) => entry.id === id) || listings[0];
    const container = document.querySelector("#detailContainer");
    const relatedGrid = document.querySelector("#relatedGrid");
    const crumbParent = document.querySelector("#crumbParent");
    const crumbCurrent = document.querySelector("#crumbCurrent");
    const backLink = document.querySelector("#backLink");
    const relatedHeading = document.querySelector("#relatedHeading");
    const relatedAllLink = document.querySelector("#relatedAllLink");

    if (!item || !container) {
        if (container) {
            container.innerHTML = `
                <div class="not-found">
                    <h1>Listing not found</h1>
                    <p>This listing may have moved or the link may be incomplete.</p>
                    <a href="../Rental Rooms Page/rooms.html" class="btn btn-primary" style="margin-top:16px">Browse all rooms</a>
                </div>
            `;
        }
        return;
    }

    const isApt = item.category === "apartment";
    document.title = `${item.title} - ${item.shortLocation} | Sakenni-سكنّي`;

    if (crumbParent) {
        crumbParent.textContent = isApt ? "UAE Apartments" : "Rooms & Partitions";
        crumbParent.href = isApt ? "../Home Page/index.html#CardsSec" : "../Rental Rooms Page/rooms.html";
    }
    if (crumbCurrent) crumbCurrent.textContent = `${item.title} (${item.shortLocation})`;
    if (backLink) {
        backLink.href = isApt ? "../Home Page/index.html#CardsSec" : "../Rental Rooms Page/rooms.html";
        backLink.innerHTML = `<i class="fa-solid fa-arrow-left" aria-hidden="true"></i> ${isApt ? "Back to UAE apartments" : "Back to all rooms"}`;
    }

    // Dynamic JSON-LD structured data using strictly verified listing fields
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Accommodation",
        name: `${item.title} - ${item.shortLocation}`,
        description: item.description,
        address: {
            "@type": "PostalAddress",
            streetAddress: item.location
        }
    });
    document.head.appendChild(ld);

    const gallery = item.gallery && item.gallery.length ? item.gallery : [item.image];
    const whatsappMessage = encodeURIComponent(
        `Hello Sakenni, I'm interested in the ${item.displayType} in ${item.location} (${item.priceLabel} ${item.priceUnit}). Could you share current availability and what's included?`
    );
    const whatsappHref = `${contact.whatsappUrl || "https://wa.me/971509207829"}?text=${whatsappMessage}`;
    const contactHref = `../Contact Page/contact.html?property=${encodeURIComponent(`${item.displayType} - ${item.location}`)}`;

    const specsHtml = isApt
        ? `
            <div class="spec-box">
                <p class="spec-label">Layouts</p>
                <p class="spec-value">${item.bedsLabel}</p>
            </div>
            <div class="spec-box">
                <p class="spec-label">Area</p>
                <p class="spec-value">${item.shortLocation}</p>
            </div>
            <div class="spec-box">
                <p class="spec-label">Estimated Range</p>
                <p class="spec-value">${item.priceLabel}</p>
            </div>
        `
        : `
            <div class="spec-box">
                <p class="spec-label">Space Type</p>
                <p class="spec-value">${item.displayType}</p>
            </div>
            <div class="spec-box">
                <p class="spec-label">Furnishing</p>
                <p class="spec-value">${item.furnishedLabel}</p>
            </div>
            <div class="spec-box">
                <p class="spec-label">Preference</p>
                <p class="spec-value">${item.genderLabel}</p>
            </div>
        `;

    container.innerHTML = `
        <div class="detail-layout">
            <div>
                <div class="gallery-main" id="galleryMain" role="button" tabindex="0" aria-label="Open full-size image">
                    <img id="mainGalleryImg" src="${gallery[0]}" alt="${item.displayType} in ${item.location}">
                    <span class="gallery-zoom-hint"><i class="fa-solid fa-expand" aria-hidden="true"></i> Enlarge</span>
                </div>
                ${
                    gallery.length > 1
                        ? `<div class="gallery-thumbs" id="galleryThumbs">
                            ${gallery
                                .map(
                                    (src, idx) => `
                                <button type="button" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-src="${src}" aria-label="View photo ${idx + 1}">
                                    <img src="${src}" alt="${item.title} preview ${idx + 1}">
                                </button>
                            `
                                )
                                .join("")}
                           </div>`
                        : ""
                }
                <p class="photo-note">
                    <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
                    <span>Representative photography &mdash; ask on WhatsApp or via the contact form to confirm current room photos, exact availability, and included utilities before booking.</span>
                </p>

                <div class="detail-header">
                    <div class="detail-badges">
                        <span class="badge badge-slate">${item.displayType}</span>
                        <span class="badge badge-cream">${item.region}</span>
                        ${!isApt ? `<span class="badge badge-terracotta">${item.furnishedLabel}</span>` : ""}
                    </div>
                    <div class="detail-title-row">
                        <h1 class="detail-title">${item.title}</h1>
                        <button type="button" class="detail-save-btn" data-fav-id="${item.id}" aria-pressed="false">
                            <i class="fa-regular fa-heart" aria-hidden="true"></i>
                            <span data-fav-label>Save</span>
                        </button>
                    </div>
                    <p class="detail-location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${item.location}</p>
                </div>

                <div class="specs-grid">${specsHtml}</div>

                <div class="detail-block">
                    <h2>About this listing</h2>
                    <p>${item.description}</p>
                </div>

                <div class="detail-block">
                    <h2>Key details</h2>
                    <ul class="highlights-list">
                        ${item.highlights.map((h) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${h}</span></li>`).join("")}
                    </ul>
                </div>
            </div>

            <aside class="inquiry-card" aria-label="Inquiry options">
                <p class="eyebrow" style="margin-bottom:6px">${isApt ? "Monthly Price Range" : "Monthly Rent"}</p>
                <p class="inquiry-price">${item.priceLabel}<span class="inquiry-price-unit">/ ${item.priceUnit}</span></p>
                <p class="inquiry-note">Direct inquiry through Sakenni &mdash; confirm availability, lease terms, and what&rsquo;s included before committing.</p>

                <div class="inquiry-actions">
                    <a href="${whatsappHref}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-lg btn-block">
                        <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Inquire on WhatsApp
                    </a>
                    <a href="${contactHref}" class="btn btn-primary btn-lg btn-block">
                        <i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send Message
                    </a>
                    <a href="mailto:${contact.email || "hello@sakenni.com"}?subject=${encodeURIComponent(`Inquiry: ${item.displayType} in ${item.shortLocation}`)}" class="btn btn-outline btn-block">
                        <i class="fa-solid fa-envelope" aria-hidden="true"></i> Email ${contact.email || "hello@sakenni.com"}
                    </a>
                </div>

                <div class="inquiry-divider"></div>

                <div class="inquiry-host-row">
                    <div class="host-badge" aria-hidden="true">SK</div>
                    <div>
                        <p class="host-title">Sakenni Sharing</p>
                        <p class="host-sub">${contact.whatsappDisplay || "+971 50 920 7829"}</p>
                    </div>
                </div>

                <p class="inquiry-checklist">
                    <i class="fa-solid fa-shield-halved" style="color:#4F6280;margin-right:6px" aria-hidden="true"></i>
                    Always verify utilities, deposit policy, and visit the space before making any payment.
                </p>
            </aside>
        </div>
    `;

    // Gallery thumbnail switching & lightbox
    const mainImg = document.querySelector("#mainGalleryImg");
    const galleryMain = document.querySelector("#galleryMain");
    const lightbox = document.querySelector("#lightbox");
    const lightboxImg = document.querySelector("#lightboxImg");
    const lightboxClose = document.querySelector("#lightboxClose");

    document.querySelectorAll(".gallery-thumb").forEach((thumb) => {
        thumb.addEventListener("click", () => {
            document.querySelectorAll(".gallery-thumb").forEach((t) => t.classList.remove("active"));
            thumb.classList.add("active");
            if (mainImg) mainImg.src = thumb.dataset.src;
        });
    });

    function openLightbox() {
        if (!lightbox || !lightboxImg || !mainImg) return;
        lightboxImg.src = mainImg.src;
        lightboxImg.alt = mainImg.alt;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    }

    if (galleryMain) {
        galleryMain.addEventListener("click", openLightbox);
        galleryMain.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox();
            }
        });
    }
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
    });

    // Related listings
    const related = listings.filter((entry) => entry.id !== item.id && entry.category === item.category).slice(0, 3);
    if (relatedHeading) {
        relatedHeading.textContent = isApt ? "Other UAE apartment areas" : "More rooms & partitions";
    }
    if (relatedAllLink) {
        relatedAllLink.href = isApt ? "../Home Page/index.html#CardsSec" : "../Rental Rooms Page/rooms.html";
    }
    if (relatedGrid) {
        relatedGrid.innerHTML = related
            .map((rel) => {
                const url = `property.html?id=${encodeURIComponent(rel.id)}`;
                return `
                    <article class="property-card">
                        <div class="property-card-media">
                            <a href="${url}">
                                <img src="${rel.image}" alt="${rel.title} in ${rel.location}" loading="lazy" decoding="async">
                            </a>
                            <div class="card-badge-group">
                                <span class="badge badge-slate">${rel.displayType}</span>
                            </div>
                            <button type="button" class="fav-btn" data-fav-id="${rel.id}" aria-label="Save listing" aria-pressed="false">
                                <i class="fa-regular fa-heart" aria-hidden="true"></i>
                            </button>
                        </div>
                        <div class="property-card-body">
                            <p class="card-location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${rel.shortLocation}</p>
                            <h3 class="card-title"><a href="${url}">${rel.title}</a></h3>
                            <p class="card-price">${rel.priceLabel} <span>/ ${isApt ? "mo est." : "month"}</span></p>
                            <div class="card-footer-action">
                                <a href="${url}" class="btn btn-primary btn-block">${isApt ? "Rent" : "View room"}</a>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join("");
    }

    if (window.sakanniFavorites) {
        window.sakanniFavorites.syncFavoriteUI();
    }
})();
