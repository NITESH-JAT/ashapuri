document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Reveal Animations (Premium Fade-Ups)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade');
    
    const observerOptions = {
        threshold: 0.15, // Triggers when 15% of the item is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once it has animated in
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // 2. Navbar Glass Effect on Scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 3. Mobile Navbar Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navbarLinks = document.querySelector('.navbar-links');
    if (mobileMenuToggle && navbarLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            // Note: You will need a bit of CSS to show/hide .navbar-links.active for mobile devices
            navbarLinks.classList.toggle('active');
        });
    }

    // Floating Back to Top Button Logic
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});