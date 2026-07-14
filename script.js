// Contact form handling, select coloring, mobile menu, smooth scroll,
// scroll-reveal animations, hero parallax.
document.addEventListener("DOMContentLoaded", () => {
    /* -----------------------------
       Scroll Reveal (IntersectionObserver)
    ----------------------------- */
    const revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
        );
        revealEls.forEach((el) => io.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* -----------------------------
       Subtle hero parallax
    ----------------------------- */
    const heroImg = document.querySelector(".home-hero.v2 .home-hero-image");
    const heroAccent = document.querySelector(".home-hero.v2 .hero-image-accent");
    if (heroImg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        let ticking = false;
        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const y = window.scrollY;
                if (y < 800) {
                    heroImg.style.transform = `translateY(${y * 0.08}px)`;
                    if (heroAccent) {
                        heroAccent.style.transform = `translateY(${y * 0.04}px)`;
                    }
                }
                ticking = false;
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
    }


    /* -----------------------------
       Subject select color toggle
    ----------------------------- */
    const subject = document.getElementById("subject");
    if (subject) {
        const requestedService = new URLSearchParams(window.location.search).get("service");
        if (requestedService) {
            const serviceOption = new Option(`Service enquiry: ${requestedService}`, `service:${requestedService}`, true, true);
            subject.add(serviceOption);
        }

        const updateSelectColor = () => {
            if (subject.value) {
                subject.classList.add("has-value");
            } else {
                subject.classList.remove("has-value");
            }
        };
        subject.addEventListener("change", updateSelectColor);
        updateSelectColor();
    }

    /* -----------------------------
       Smooth scroll for in-page links
    ----------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (!href || href === "#") return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    /* -----------------------------
       Form submit
    ----------------------------- */
    const form = document.getElementById("contact-form");
    const toast = document.querySelector(".toast");

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
    };

    /* -----------------------------
       Testimonial carousel
    ----------------------------- */
    const testimonials = document.querySelectorAll(".testimonial");
    const dots = document.querySelectorAll(".testimonial-dots .dot");
    const prevBtn = document.querySelector(".testimonial-arrow.prev");
    const nextBtn = document.querySelector(".testimonial-arrow.next");

    if (testimonials.length > 0) {
        let current = 0;
        let autoplayTimer;
        let isAnimating = false;

        const goTo = (index, direction = "next") => {
            const target = (index + testimonials.length) % testimonials.length;
            if (target === current || isAnimating) return;
            isAnimating = true;

            const currentEl = testimonials[current];
            const nextEl = testimonials[target];

            // Prepare incoming slide off-screen on the correct side
            nextEl.style.transition = "none";
            nextEl.style.transform =
                direction === "next" ? "translateX(40px)" : "translateX(-40px)";
            nextEl.style.opacity = "0";
            nextEl.classList.remove("leaving");

            // Force reflow before re-enabling transition
            void nextEl.offsetWidth;
            nextEl.style.transition = "";

            // Animate the outgoing slide in the opposite direction
            currentEl.classList.remove("active");
            currentEl.classList.add("leaving");
            currentEl.style.transform =
                direction === "next" ? "translateX(-40px)" : "translateX(40px)";

            // Animate the incoming slide in
            nextEl.classList.add("active");
            nextEl.style.transform = "translateX(0)";
            nextEl.style.opacity = "1";

            dots.forEach((d, i) => d.classList.toggle("active", i === target));
            current = target;

            setTimeout(() => {
                currentEl.classList.remove("leaving");
                // Clear inline styles so CSS rules take over again
                currentEl.style.transform = "";
                currentEl.style.opacity = "";
                nextEl.style.transform = "";
                nextEl.style.opacity = "";
                isAnimating = false;
            }, 650);
        };

        const startAutoplay = () => {
            stopAutoplay();
            autoplayTimer = setInterval(() => goTo(current + 1, "next"), 5000);
        };

        const stopAutoplay = () => {
            if (autoplayTimer) clearInterval(autoplayTimer);
        };

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                goTo(current - 1, "prev");
                startAutoplay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                goTo(current + 1, "next");
                startAutoplay();
            });
        }

        dots.forEach((dot) => {
            dot.addEventListener("click", () => {
                const i = parseInt(dot.dataset.index, 10) || 0;
                const dir = i > current ? "next" : "prev";
                goTo(i, dir);
                startAutoplay();
            });
        });

        const stage = document.querySelector(".testimonial-stage");
        if (stage) {
            stage.addEventListener("mouseenter", stopAutoplay);
            stage.addEventListener("mouseleave", startAutoplay);
        }

        startAutoplay();
    }

    /* -----------------------------
       Form submit
    ----------------------------- */
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const subjectVal = form.subject.value;
            const message = form.message.value.trim();

            // Simple validation
            if (!name || !email || !subjectVal || !message) {
                showToast("Please complete all required fields.");
                return;
            }

            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            if (!emailOk) {
                showToast("Please enter a valid email address.");
                return;
            }

            // Simulated submit
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = "SENDING...";

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                form.reset();
                if (subject) subject.classList.remove("has-value");
                showToast("Message sent. I'll be in touch soon.");
            }, 900);
        });
    }
});
