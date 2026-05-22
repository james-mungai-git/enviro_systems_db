document.addEventListener("DOMContentLoaded", function () {

    // --- ACTIVE NAVIGATION (header + footer) ---
    const currentLocation = window.location.pathname;
    const allNavLinks = document.querySelectorAll(".links-wrapper a, .footer-links-wrapper a");

    allNavLinks.forEach(link => {
        const href = link.getAttribute("href");

        if (href === '/' && currentLocation === '/') {
            link.classList.add("active");
        } else if (href !== '/' && currentLocation.startsWith(href)) {
            link.classList.add("active");
        }
    });

    // --- FORM FEEDBACK ---
    const form = document.getElementById("contact-form");

    if (form) {
        form.addEventListener("submit", function () {
            const btn = form.querySelector("button[type='submit']");
            btn.textContent = "Sending...";
            btn.disabled = true;
        });
    }

    // --- SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

});