document.addEventListener("DOMContentLoaded", function () {

    // --- ACTIVE NAVIGATION ---
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll(".links-wrapper a");
    navLinks.forEach(link => {
        if (currentLocation.includes(link.getAttribute("href"))) {
            link.classList.add("active");
        }
    });

    // --- SCROLL REVEAL (REVERSIBLE - NO BOUNCE) ---
    const sectionBoxes = document.querySelectorAll(".section-box");
    
    // Use a timeout to prevent rapid toggling
    let ticking = false;
    
    function checkVisibility() {
        const windowHeight = window.innerHeight;
        const triggerPoint = windowHeight * 0.75; // 75% down the screen
        
        sectionBoxes.forEach(box => {
            const boxTop = box.getBoundingClientRect().top;
            const boxBottom = box.getBoundingClientRect().bottom;
            
            // Box is visible when top is above trigger AND bottom is below 0
            const isVisible = (boxTop < triggerPoint && boxBottom > 100);
            
            if (isVisible) {
                box.classList.add("show");
            } else {
                box.classList.remove("show");
            }
        });
        
        ticking = false;
    }
    
    // Throttled scroll event
    window.addEventListener("scroll", function() {
        if (!ticking) {
            requestAnimationFrame(checkVisibility);
            ticking = true;
        }
    });
    
    // Initial check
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
    

});