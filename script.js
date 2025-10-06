/**
 * ============================================
 * JONNALAGADDA SUNAYANA PORTFOLIO SCRIPTS
 * ============================================
 * This file contains JavaScript logic for interactive elements,
 * such as the mobile navigation menu toggle.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle Logic
    const menuButton = document.getElementById('mobile-menu-button');
    const navLinks = document.getElementById('mobile-nav-links');

    if (menuButton && navLinks) {
        // Event listener to toggle visibility of the mobile menu links
        menuButton.addEventListener('click', () => {
            // Toggle the 'hidden' Tailwind class on the navigation links div
            // This is what makes the menu appear and disappear.
            navLinks.classList.toggle('hidden');
        });

        // 2. Auto-close menu when a link is clicked
        // This is good for user experience on single-page applications.
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                // Hide the menu after the user clicks a link
                navLinks.classList.add('hidden');
            });
        });
    }

    // You can add other interactive logic here (e.g., dynamic content, scroll-based animations)
});
