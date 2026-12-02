// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', function () {

    // Accent Color Switcher
    // Lets viewers pick an accent color; the choice is remembered between visits.
    const root = document.documentElement;

    function setAccent(color) {
        root.style.setProperty('--accent', color);
        localStorage.setItem('accent', color);
    }

    const savedAccent = localStorage.getItem('accent');
    if (savedAccent) {
        root.style.setProperty('--accent', savedAccent);
    }

    document.querySelectorAll('.theme-btn').forEach(function (button) {
        button.addEventListener('click', function () {
            setAccent(button.dataset.color);
        });
    });
});
