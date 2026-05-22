// About Page Interactions for Rockside Ventures

document.addEventListener('DOMContentLoaded', function () {

    // 1. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // 2. Animated Counters (FIXED)
    function animateCounters() {
        const counters = document.querySelectorAll('.trust-number');

        counters.forEach(counter => {
            const originalText = counter.innerText.trim();

            // Extract numeric + suffix
            const target = parseInt(originalText);
            const suffix = originalText.replace(target, '');

            counter.innerText = '0';

            const updateCount = () => {
                let count = parseInt(counter.innerText) || 0;

                if (count < target) {
                    const increment = Math.ceil(target / 20);

                    count = Math.min(count + increment, target);
                    counter.innerText = count + suffix;

                    requestAnimationFrame(updateCount);
                }
            };

            // Trigger only when visible
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCount();
                        observer.unobserve(counter);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(counter);
        });
    }


    // 3. Fade-in Animation on Scroll
    function fadeInOnScroll() {
        const elements = document.querySelectorAll(
            '.client-card, .service-item, .trust-item, .statement-section'
        );

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => {
            el.classList.add('fade-out');
            observer.observe(el);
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

    // 5. Service Hover Effects (cleaned)
    function enhanceServiceHover() {
        const serviceItems = document.querySelectorAll('.service-item');

        serviceItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-5px)';
                item.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            });

            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0)';
                item.style.boxShadow = 'none';
            });
        });
    }


    // 6. Read More Toggle
    function addReadMore() {
        const statement = document.querySelector('.statement-section p');

        if (statement && statement.textContent.length > 300) {
            const fullText = statement.textContent;
            const shortText = fullText.substring(0, 300) + '...';

            statement.textContent = shortText;

            const btn = document.createElement('button');
            btn.textContent = 'Read More';
            btn.classList.add('read-more-btn');

            btn.addEventListener('click', function () {
                if (statement.textContent === shortText) {
                    statement.textContent = fullText;
                    btn.textContent = 'Read Less';
                } else {
                    statement.textContent = shortText;
                    btn.textContent = 'Read More';
                }
            });

            statement.parentNode.appendChild(btn);
        }
    }


    // 7. Auto-assign section IDs (safer)
    function assignSectionIDs() {
        const sections = {
            '.statement-section': 'statement',
            '.target-clients-section': 'clients',
            '.service-section': 'services',
            '.trust-section': 'trust',
            '.cta-section': 'cta'
        };

        Object.entries(sections).forEach(([selector, id]) => {
            const el = document.querySelector(selector);
            if (el && !el.id) el.id = id;
        });
    }


    // INIT EVERYTHING
    animateCounters();
    fadeInOnScroll();
    highlightActiveNav();
    enhanceServiceHover();
    assignSectionIDs();
    // addReadMore(); // optional


    // 8. Inject Animation Styles (unchanged but cleaned)
    const style = document.createElement('style');
    style.textContent = `
        .fade-out {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .fade-in {
            opacity: 1;
            transform: translateY(0);
        }

        .read-more-btn {
            background: transparent;
            color: rgb(1, 42, 1);
            border: 2px solid rgb(1, 42, 1);
            padding: 8px 20px;
            margin-top: 15px;
            cursor: pointer;
            border-radius: 5px;
            transition: all 0.3s;
        }

        .read-more-btn:hover {
            background: rgb(1, 42, 1);
            color: white;
        }

        .service-item {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);

});