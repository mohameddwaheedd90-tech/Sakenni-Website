/* ==========================================================================
   SAKENNI - CONTACT PAGE SCRIPT
   Validates inputs, hydrates ?property= / ?subject= pre-fill, and sends
   POST /api/contact cleanly with honest error reporting when offline.
   ========================================================================== */

(function () {
    const apiOrigin = window.SAKENNI_API_ORIGIN || "http://localhost:3000";
    const contactForm = document.querySelector("#ContactForm");
    const formMsg = contactForm ? contactForm.querySelector(".form-message") : null;
    const msgField = document.querySelector("#cMsg");
    const contextBanner = document.querySelector("#contextBanner");
    const contextText = document.querySelector("#contextText");

    const params = new URLSearchParams(window.location.search);
    const propertyRef = params.get("property");
    const subjectRef = params.get("subject");

    if (propertyRef && msgField) {
        if (contextBanner && contextText) {
            contextText.textContent = `Inquiry about: ${propertyRef}`;
            contextBanner.hidden = false;
        }
        msgField.value = `Hello Sakenni, I'd like to ask about: ${propertyRef}. Could you share current availability, exact monthly price, and what is included?`;
    } else if (subjectRef && msgField) {
        if (contextBanner && contextText) {
            contextText.textContent = `Topic: ${subjectRef}`;
            contextBanner.hidden = false;
        }
        msgField.value = `Hello Sakenni, I'm reaching out regarding ${subjectRef}.`;
    }

    function setMsg(text, type, showWhatsappFallback = false) {
        if (!formMsg) return;
        formMsg.className = "form-message";
        if (type) formMsg.classList.add(type);
        formMsg.textContent = text;

        if (showWhatsappFallback) {
            const link = document.createElement("a");
            link.href = "https://wa.me/971509207829";
            link.target = "_blank";
            link.rel = "noopener";
            link.textContent = " Message us on WhatsApp instead →";
            link.style.fontWeight = "700";
            link.style.textDecoration = "underline";
            formMsg.appendChild(link);
        }
    }

    if (contactForm) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const nameInput = contactForm.querySelector('input[name="name"]');
            const emailInput = contactForm.querySelector('input[name="email"]');
            const messageInput = contactForm.querySelector('textarea[name="message"]');
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !message) {
                setMsg("Please fill in your name, email address, and message.", "error");
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setMsg("Please enter a valid email address.", "error");
                emailInput.focus();
                return;
            }

            submitBtn.disabled = true;
            setMsg("");

            try {
                const res = await fetch(`${apiOrigin}/api/contact`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ name, email, message }),
                });
                const data = await res.json().catch(() => ({}));

                if (res.ok) {
                    setMsg("Message sent successfully! We'll get back to you soon.", "success");
                    contactForm.reset();
                    if (contextBanner) contextBanner.hidden = true;
                } else {
                    setMsg(data.error || "Failed to send message. Please try again.", "error", true);
                }
            } catch {
                setMsg(
                    "Can't reach the contact server right now (start your backend on port 3000 to submit this form).",
                    "error",
                    true
                );
            } finally {
                submitBtn.disabled = false;
            }
        });
    }
})();