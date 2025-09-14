let lastScrollTop = 0;

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Hide navbar when scrolling down past 100px
    if (currentScrollTop > lastScrollTop && currentScrollTop > 100) {
        navbar.classList.remove('navbar-visible');
        navbar.classList.add('navbar-hidden');
    }
    // Show navbar when scrolling up
    else if (currentScrollTop < lastScrollTop) {
        navbar.classList.remove('navbar-hidden');
        navbar.classList.add('navbar-visible');
    }

    lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop; // Prevent negative scroll values
});