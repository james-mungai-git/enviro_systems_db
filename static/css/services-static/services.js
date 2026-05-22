// Services Page Interactions for Rockside Ventures

document.addEventListener('DOMContentLoaded', function() {
    
    // Fix tel: links
    function fixTelLinks() {
        document.querySelectorAll('a[href^="tel="]').forEach(link => {
            const oldHref = link.getAttribute('href');
            const newHref = oldHref.replace('tel=', 'tel:');
            link.setAttribute('href', newHref);
        });
    }
    
    // 1. Fade In Animation on Scroll
    function fadeInOnScroll() {
        const sections = document.querySelectorAll('.service-section, h1, .btn');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        sections.forEach(section => {
            section.classList.add('fade-out');
            observer.observe(section);
        });
    }
    
    // --- ACTIVE NAVIGATION ---
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll(".links-wrapper a");

    navLinks.forEach(link => {
        const href = link.getAttribute("href");

        if (href === '/' && currentLocation === '/') {
            link.classList.add("active");
        } else if (href !== '/' && currentLocation.startsWith(href)) {
            link.classList.add("active");
        }
    });
    
    // 3. Copy Contact Info
    function setupCopyButtons() {
        const phoneNumbers = document.querySelectorAll('.header-phone-number a[href^="tel:"]');
        const emails = document.querySelectorAll('.header-email a[href^="mailto:"]');
        
        function addCopyFeature(element, type) {
            element.addEventListener('click', (e) => {
                if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent)) {
                    e.preventDefault();
                    const text = element.textContent.trim();
                    
                    const tooltip = document.createElement('div');
                    tooltip.className = 'copy-tooltip';
                    tooltip.textContent = `📋 ${type} copied!`;
                    document.body.appendChild(tooltip);
                    
                    navigator.clipboard.writeText(text).then(() => {
                        setTimeout(() => {
                            tooltip.remove();
                        }, 2000);
                    });
                }
            });
        }
        
        phoneNumbers.forEach(phone => addCopyFeature(phone, 'Phone number'));
        emails.forEach(email => addCopyFeature(email, 'Email address'));
    }
    
    
    // Initialize all functions
    fixTelLinks();
    fadeInOnScroll();
    highlightActiveNav();
    setupCopyButtons();
});