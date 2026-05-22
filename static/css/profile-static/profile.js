function toggleSection(id) {
    const body = document.getElementById(id);
    const chevron = document.getElementById('chevron-' + id);
    body.classList.toggle('open');
    chevron.classList.toggle('open');
}

// Auto-open profile section if there are form errors
document.addEventListener('DOMContentLoaded', function () {
    const hasErrors = document.querySelector('.profile-form-error');
    const hasMessages = document.querySelector('.profile-alert');

    if (hasErrors || hasMessages) {
        toggleSection('section-profile');
    }
});