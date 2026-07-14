/* =====================================================
   Lightweight client-side auth using localStorage.
   NOT for production. No real security.
===================================================== */

const AUTH_KEYS = {
    USERS: "sn_users",
    SESSION: "sn_session"
};

/* ---------- Storage helpers ---------- */
const getUsers = () => {
    try {
        return JSON.parse(localStorage.getItem(AUTH_KEYS.USERS) || "[]");
    } catch {
        return [];
    }
};

const saveUsers = (users) => {
    localStorage.setItem(AUTH_KEYS.USERS, JSON.stringify(users));
};

const getSession = () => {
    try {
        const raw = localStorage.getItem(AUTH_KEYS.SESSION);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

const setSession = (user) => {
    localStorage.setItem(
        AUTH_KEYS.SESSION,
        JSON.stringify({ email: user.email, name: user.name, loggedInAt: Date.now() })
    );
};

const clearSession = () => {
    localStorage.removeItem(AUTH_KEYS.SESSION);
};

/* ---------- Crypto helpers ---------- */
const hashPassword = async (password) => {
    const enc = new TextEncoder();
    const data = enc.encode(password);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
};

/* ---------- Public API ---------- */
const registerUser = async ({ name, email, password }) => {
    const users = getUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
        return { ok: false, error: "An account with that email already exists." };
    }
    const passwordHash = await hashPassword(password);
    const user = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        name,
        email,
        passwordHash,
        createdAt: new Date().toISOString()
    };
    users.push(user);
    saveUsers(users);
    setSession(user);
    return { ok: true, user };
};

const loginUser = async ({ email, password }) => {
    const users = getUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { ok: false, error: "No account found with that email." };

    const passwordHash = await hashPassword(password);
    if (passwordHash !== user.passwordHash) {
        return { ok: false, error: "Incorrect password. Try again." };
    }
    setSession(user);
    return { ok: true, user };
};

const logoutUser = () => {
    clearSession();
};

const exportUsers = () => {
    const users = getUsers();
    if (users.length === 0) {
        alert("No registered users to export yet.");
        return;
    }
    const blob = new Blob([JSON.stringify(users, null, 2)], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dokotela-nyanganduna-users.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

/* ---------- Toast (shared, defensive) ---------- */
const showAuthToast = (message) => {
    const toast = document.querySelector(".toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showAuthToast._t);
    showAuthToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
};

/* ---------- Header session indicator ----------
   Renders into .auth-actions container in the header. */
const renderAuthNav = () => {
    const container = document.querySelector(".auth-actions");
    if (!container) return;

    container.innerHTML = "";
    const session = getSession();

    if (session) {
        const firstName = session.name.split(" ")[0];

        const greet = document.createElement("span");
        greet.className = "auth-greet";
        greet.textContent = `Hi, ${firstName}`;
        container.appendChild(greet);

        const sep = document.createElement("span");
        sep.className = "auth-sep";
        sep.textContent = "·";
        container.appendChild(sep);

        const logout = document.createElement("a");
        logout.href = "#";
        logout.className = "auth-link";
        logout.textContent = "Log out";
        logout.addEventListener("click", (e) => {
            e.preventDefault();
            logoutUser();
            renderAuthNav();
            showAuthToast("You have been logged out.");
        });
        container.appendChild(logout);
    } else {
        const login = document.createElement("a");
        login.href = "login.html";
        login.className = "auth-link";
        login.textContent = "Log in";
        container.appendChild(login);

        const sep = document.createElement("span");
        sep.className = "auth-sep";
        sep.textContent = "/";
        container.appendChild(sep);

        const signup = document.createElement("a");
        signup.href = "signup.html";
        signup.className = "auth-link strong";
        signup.textContent = "Sign up";
        container.appendChild(signup);
    }

    renderMobileAuthNav();
};

/* ---------- Shared mobile navigation ---------- */
const renderMobileAuthNav = () => {
    const nav = document.querySelector(".main-nav");
    if (!nav) return;

    let panel = nav.querySelector(".mobile-account-panel");
    if (!panel) {
        panel = document.createElement("div");
        panel.className = "mobile-account-panel";
        nav.appendChild(panel);
    }

    panel.innerHTML = "";
    const label = document.createElement("span");
    label.className = "mobile-account-label";
    label.textContent = "YOUR ACCOUNT";
    panel.appendChild(label);

    const accountLinks = document.createElement("div");
    accountLinks.className = "mobile-account-links";
    const session = getSession();

    if (session) {
        const greeting = document.createElement("span");
        greeting.className = "mobile-account-greeting";
        greeting.textContent = `Hello, ${session.name.split(" ")[0]}`;
        accountLinks.appendChild(greeting);

        const logout = document.createElement("button");
        logout.type = "button";
        logout.className = "mobile-logout";
        logout.textContent = "Log out";
        logout.addEventListener("click", () => {
            logoutUser();
            renderAuthNav();
            showAuthToast("You have been logged out.");
        });
        accountLinks.appendChild(logout);
    } else {
        const login = document.createElement("a");
        login.href = "login.html";
        login.textContent = "Log in";
        accountLinks.appendChild(login);

        const signup = document.createElement("a");
        signup.href = "signup.html";
        signup.className = "mobile-signup";
        signup.textContent = "Create account";
        accountLinks.appendChild(signup);
    }

    panel.appendChild(accountLinks);

    const consultation = document.createElement("a");
    consultation.href = "contact.html";
    consultation.className = "mobile-consultation-link";
    consultation.innerHTML = 'Book a consultation <span aria-hidden="true">→</span>';
    panel.appendChild(consultation);
};

const setupMobileNav = () => {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");
    if (!toggle || !nav || toggle.dataset.navReady === "true") return;

    toggle.dataset.navReady = "true";
    toggle.setAttribute("aria-controls", "mobile-navigation");
    nav.id = "mobile-navigation";

    const backdrop = document.createElement("button");
    backdrop.type = "button";
    backdrop.className = "mobile-nav-backdrop";
    backdrop.setAttribute("aria-label", "Close navigation");
    document.body.appendChild(backdrop);

    const closeNav = () => {
        nav.classList.remove("mobile-open");
        toggle.classList.remove("is-open");
        backdrop.classList.remove("is-visible");
        document.body.classList.remove("mobile-nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
    };

    const openNav = () => {
        nav.classList.add("mobile-open");
        toggle.classList.add("is-open");
        backdrop.classList.add("is-visible");
        document.body.classList.add("mobile-nav-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
    };

    toggle.addEventListener("click", () => {
        nav.classList.contains("mobile-open") ? closeNav() : openNav();
    });
    backdrop.addEventListener("click", closeNav);
    nav.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("mobile-open")) {
            closeNav();
            toggle.focus();
        }
    });
};

document.addEventListener("DOMContentLoaded", () => {
    renderAuthNav();
    setupMobileNav();
});
