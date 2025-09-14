// Auto-hide navbar on scroll
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    let scrollTimeout = null;
    let ticking = false;
    
    // Configuration
    const scrollThreshold = 100; // Minimum scroll distance to trigger hide/show
    const scrollSpeed = 10; // Minimum scroll speed to trigger hide/show
    
    function updateNavbar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollDelta = Math.abs(scrollTop - lastScrollTop);
        
        // Don't hide navbar if we're at the very top
        if (scrollTop <= 10) {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }
        // Hide navbar when scrolling down
        else if (scrollTop > lastScrollTop && scrollDelta > scrollSpeed && scrollTop > scrollThreshold) {
            navbar.classList.add('navbar-hidden');
            navbar.classList.remove('navbar-visible');
        }
        // Show navbar when scrolling up
        else if (scrollTop < lastScrollTop && scrollDelta > scrollSpeed) {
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
        
        // Clear any existing timeout
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        // Show navbar after user stops scrolling for 2 seconds
        scrollTimeout = setTimeout(() => {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }, 2000);
    }
    
    // Initial state
    navbar.classList.add('navbar-visible');
    
    // Add scroll listener with passive for better performance
    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Optional: Show navbar when user moves mouse to top of screen
    document.addEventListener('mousemove', function(e) {
        if (e.clientY <= 100) { // Within 100px of top
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }
    });
    
    // Handle touch devices - show navbar on touch near top
    document.addEventListener('touchstart', function(e) {
        const touch = e.touches[0];
        if (touch.clientY <= 100) {
            navbar.classList.remove('navbar-hidden');
            navbar.classList.add('navbar-visible');
        }
    }, { passive: true });
});

// Optional: Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});