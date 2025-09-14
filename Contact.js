// Navbar scroll functionality
function initializeNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) {
        console.error("Navbar element not found");
        return;
    }

    let lastScrollTop = 0;
    let scrollTimeout = null;
    let ticking = false;
    const scrollThreshold = 100;
    const scrollSpeed = 5; // Lowered for better responsiveness

    function updateNavbar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollDelta = Math.abs(scrollTop - lastScrollTop);

        if (scrollTop <= 10) {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        } else if (scrollTop > lastScrollTop && scrollDelta > scrollSpeed && scrollTop > scrollThreshold) {
            navbar.classList.add('navbar-hidden');
            navbar.classList.remove('navbar-visible');
        } else if (scrollTop < lastScrollTop && scrollDelta > scrollSpeed) {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }

        lastScrollTop = scrollTop;
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }

        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }

        scrollTimeout = setTimeout(() => {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }, 2000);
    }

    navbar.classList.add('navbar-visible');
    window.addEventListener('scroll', onScroll, { passive: true });

    document.addEventListener('mousemove', function(e) {
        if (e.clientY <= 100) {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }
    });

    document.addEventListener('touchstart', function(e) {
        const touch = e.touches[0];
        if (touch.clientY <= 100) {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }
    }, { passive: true });
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const errorMessage = document.getElementById("errorMessage");
            const successMessage = document.getElementById("successMessage");

            if (errorMessage) errorMessage.style.display = "none";
            if (successMessage) successMessage.style.display = "block";

            contactForm.reset();
        });
    }
}

// Initialize functionalities
document.addEventListener('DOMContentLoaded', function() {
    initializeNavbar();
    initializeContactForm();
});