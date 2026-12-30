/* ==========================================================================
   SAKENNI - LOGIN & SIGN UP SCRIPT
   Preserves POST /api/auth/login and POST /api/auth/register contracts,
   adds accessible password toggles, mobile switching, and honest error msgs.
   ========================================================================== */

(function () {
    const signInBtn = document.querySelector("#sign-in-btn");
    const signUpBtn = document.querySelector("#sign-up-btn");
    const mobileToSignUp = document.querySelector("#mobileToSignUp");
    const mobileToSignIn = document.querySelector("#mobileToSignIn");
    const container = document.querySelector("#container");
    const signInForm = document.querySelector(".sign-in-form");
    const signUpForm = document.querySelector(".sign-up-form");

    const SERVER_ORIGIN =
        window.location.port === "3000" ? window.location.origin : "http://localhost:3000";
    const HOME_PAGE = "../Home Page/index.html";

    const showSignUp = () => container.classList.add("sign-up-mode");
    const showSignIn = () => container.classList.remove("sign-up-mode");

    if (signUpBtn) signUpBtn.addEventListener("click", showSignUp);
    if (signInBtn) signInBtn.addEventListener("click", showSignIn);
    if (mobileToSignUp) mobileToSignUp.addEventListener("click", showSignUp);
    if (mobileToSignIn) mobileToSignIn.addEventListener("click", showSignIn);

    if (window.location.hash === "#signup") {
        showSignUp();
    }

    function setMessage(form, text, type) {
        const msg = form.querySelector(".form-message");
        if (!msg) return;
        msg.textContent = text;
        msg.className = "form-message";
        if (type) msg.classList.add(type);
    }

    async function api(path, body) {
        const res = await fetch(SERVER_ORIGIN + path, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(body),
        });
        const data = await res.json().catch(() => ({}));
        return { ok: res.ok, data };
    }

    if (signInForm) {
        signInForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const username = signInForm.querySelector('input[name="username"]').value.trim();
            const password = signInForm.querySelector('input[name="password"]').value;
            const submitBtn = signInForm.querySelector('button[type="submit"]');

            if (!username || !password) {
                setMessage(signInForm, "Please enter your username and password.", "error");
                return;
            }

            submitBtn.disabled = true;
            setMessage(signInForm, "");

            try {
                const { ok, data } = await api("/api/auth/login", { identifier: username, password });

                if (ok) {
                    sessionStorage.setItem("sakanniUser", data.user.username);
                    setMessage(signInForm, "Welcome back! Redirecting...", "success");
                    window.location.href = HOME_PAGE;
                } else {
                    setMessage(signInForm, data.error || "Login failed. Please try again.", "error");
                }
            } catch {
                setMessage(
                    signInForm,
                    "Can't reach the authentication server right now. Start your backend on port 3000 to sign in.",
                    "error"
                );
            } finally {
                submitBtn.disabled = false;
            }
        });
    }

    if (signUpForm) {
        signUpForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const username = signUpForm.querySelector('input[name="username"]').value.trim();
            const email = signUpForm.querySelector('input[name="email"]').value.trim();
            const password = signUpForm.querySelector('input[name="password"]').value;
            const submitBtn = signUpForm.querySelector('button[type="submit"]');

            if (!username || !email || !password) {
                setMessage(signUpForm, "Please complete all fields to create your account.", "error");
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setMessage(signUpForm, "Please enter a valid email address.", "error");
                return;
            }

            submitBtn.disabled = true;
            setMessage(signUpForm, "");

            try {
                const { ok, data } = await api("/api/auth/register", { username, email, password });

                if (ok) {
                    sessionStorage.setItem("sakanniUser", data.user.username);
                    setMessage(signUpForm, "Account created! Redirecting...", "success");
                    window.location.href = HOME_PAGE;
                } else {
                    setMessage(signUpForm, data.error || "Sign up failed. Please try again.", "error");
                }
            } catch {
                setMessage(
                    signUpForm,
                    "Can't reach the authentication server right now. Start your backend on port 3000 to create an account.",
                    "error"
                );
            } finally {
                submitBtn.disabled = false;
            }
        });
    }

    document.querySelectorAll(".toggle-password").forEach((btn) => {
        const input = btn.parentElement.querySelector("input");
        const icon = btn.querySelector("i");
        if (!input || !icon) return;

        btn.addEventListener("click", () => {
            const showing = input.type === "text";
            input.type = showing ? "password" : "text";
            icon.classList.toggle("fa-eye", showing);
            icon.classList.toggle("fa-eye-slash", !showing);
            btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
        });
    });
})();