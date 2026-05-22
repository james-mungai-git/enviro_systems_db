document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    // ===== ACCORDION =====
    function toggleAccordion(id) {
        const body = document.getElementById(id);
        const chevron = document.getElementById('chevron-' + id);
        body.classList.toggle('open');
        chevron.classList.toggle('open');
    }
    window.toggleAccordion = toggleAccordion;

    // ===== COPY LEGAL REFERENCES =====
    function showToast(message, type = 'info') {
        const existing = document.querySelector('.toast-notification');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i> <span>${message}</span>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2500);
    }

    document.querySelectorAll('.compliance-body strong').forEach((term) => {
        if (/EMCA|NEMA|EIA|ISO/.test(term.textContent)) {
            term.style.cursor = 'help';
            term.setAttribute('title', 'Click to copy this reference');
            term.addEventListener('click', (e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(term.textContent).then(() => {
                    showToast(`Copied: ${term.textContent}`, 'success');
                });
            });
        }
    });

    // ===== ACTIVE NAV LINK =====
    const currentPageUrl = window.location.pathname;
    document.querySelectorAll('.nav-link a').forEach((link) => {
        const linkUrl = link.getAttribute('href');
        if (
            linkUrl &&
            (currentPageUrl === linkUrl ||
                (currentPageUrl.endsWith(linkUrl) && linkUrl !== '/') ||
                (currentPageUrl.includes('compliance') && linkUrl.includes('compliance')) ||
                (currentPageUrl.includes('regulatory') && linkUrl.includes('regulatory')))
        ) {
            link.classList.add('active');
        }
    });

    // ===== DYNAMIC FOOTER YEAR =====
    const footerContent = document.querySelector('.footer-content');
    if (footerContent) {
        const year = new Date().getFullYear();
        footerContent.innerHTML = `&copy; ${year} Enviro Systems Company Limited. All Rights Reserved.`;
    }

    console.log('Compliance JS loaded.');
});