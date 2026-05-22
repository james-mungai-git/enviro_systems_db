document.addEventListener("DOMContentLoaded", function () {

    // --- SYNC TOKEN TO COOKIE ---
    const token = localStorage.getItem("authToken");
    if (token) {
        document.cookie = `authToken=${token}; path=/; SameSite=Lax`;
    }

    // --- ACTIVE NAVIGATION ---
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll(".links-wrapper a");
    navLinks.forEach(link => {
        if (currentLocation.includes(link.getAttribute("href"))) {
            link.classList.add("active");
        }
    });

    // --- DROPDOWN NAVIGATION ---
    const dropdown = document.querySelector(".nav-link.dropdown");
    const dropdownMenu = document.querySelector(".dropdown-menu");
    const dropdownTrigger = document.querySelector(".dropdown-trigger");

    if (dropdown && dropdownMenu && dropdownTrigger) {

        const isTouchDevice = () => window.matchMedia("(hover: none)").matches;

        dropdown.addEventListener("mouseenter", function () {
            if (!isTouchDevice()) {
                dropdownMenu.style.display = "flex";
                dropdownTrigger.querySelector("i").style.transform = "rotate(180deg)";
            }
        });

        dropdown.addEventListener("mouseleave", function () {
            if (!isTouchDevice()) {
                dropdownMenu.style.display = "none";
                dropdownTrigger.querySelector("i").style.transform = "rotate(0deg)";
            }
        });

        dropdownTrigger.addEventListener("click", function (e) {
            e.stopPropagation();
            const isVisible = dropdownMenu.style.display === "flex";
            dropdownMenu.style.display = isVisible ? "none" : "flex";
            dropdownTrigger.querySelector("i").style.transform = isVisible ? "rotate(0deg)" : "rotate(180deg)";
        });

        document.addEventListener("click", function (e) {
            if (!dropdown.contains(e.target)) {
                dropdownMenu.style.display = "none";
                dropdownTrigger.querySelector("i").style.transform = "rotate(0deg)";
            }
        });

        const dropdownLinks = dropdownMenu.querySelectorAll("a");
        dropdownLinks.forEach(link => {
            if (currentLocation.includes(link.getAttribute("href"))) {
                link.classList.add("active");
                dropdownTrigger.classList.add("active");
            }
        });
    }

    // --- ADMIN LINK VISIBILITY ---
    const adminLink = document.getElementById("admin-link");
    if (adminLink) {
        const isStaff = localStorage.getItem("isStaff");
        if (isStaff === "true") {
            adminLink.style.display = "block";
        }
    }
    

    // --- AUTH NAV LINK ---
    const authNav = document.getElementById('auth-nav');
    if (authNav) {
        const token = localStorage.getItem('authToken');
        if (token) {
            // logged in — show Profile and Logout
            authNav.innerHTML = `
                <a href="/profile/" title="My Profile">My Profile</a>
                <a href="/logout/" title="Logout" style="margin-left: 15px;">Logout</a>
            `;

            const logoutLink = authNav.querySelector('a[href="/logout/"]');
            if (logoutLink) {
                logoutLink.addEventListener('click', async function(e) {
                    e.preventDefault();

                    try {
                        await fetch('http://127.0.0.1:8000/auth/token/logout/', {
                            method: 'POST',
                            headers: {
                                'Authorization': `Token ${token}`,
                                'Content-Type': 'application/json',
                                'X-CSRFToken': getCookie('csrftoken')
                            }
                        });
                    } catch (error) {
                        console.error('Logout error:', error);
                    }

                    localStorage.removeItem('authToken');
                    localStorage.removeItem('isStaff');
                    document.cookie = 'authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
                    window.location.href = '/signin/';
                });
            }

        } else if (currentLocation.includes('/signin/')) {
            // on login page — show Sign Up only
            authNav.innerHTML = `<a href="/register/" title="Create an account">Sign Up</a>`;

        } else if (currentLocation.includes('/register/')) {
            // on register page — show Sign In only
            authNav.innerHTML = `<a href="/signin/" title="Login">Sign In</a>`;

        } else {
            // not logged in, anywhere else — show both
            authNav.innerHTML = `
                <a href="/register/" title="Create an account">Sign Up</a>
                <a href="/signin/" title="Login" style="margin-left: 15px;">Sign In</a>
            `;
        }
    }

    // --- SCROLL REVEAL ---
    const sectionBoxes = document.querySelectorAll(".section-box");
    let ticking = false;

    function checkVisibility() {
        const windowHeight = window.innerHeight;
        const triggerPoint = windowHeight * 0.75;

        sectionBoxes.forEach(box => {
            const boxTop = box.getBoundingClientRect().top;
            const boxBottom = box.getBoundingClientRect().bottom;
            const isVisible = (boxTop < triggerPoint && boxBottom > 100);

            if (isVisible) {
                box.classList.add("show");
            } else {
                box.classList.remove("show");
            }
        });

        ticking = false;
    }

    window.addEventListener("scroll", function () {
        if (!ticking) {
            requestAnimationFrame(checkVisibility);
            ticking = true;
        }
    });

    checkVisibility();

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

    // --- COOKIE HELPER ---
    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

});