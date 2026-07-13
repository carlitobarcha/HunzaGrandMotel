document.addEventListener('DOMContentLoaded', () => {

    // 1. STICKY NAVIGATION CONTROLS
    const navbar = document.getElementById('main-nav');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting on Scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 2. MOBILE HAMBURGER NAVIGATION MECHANISM
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    const toggleMenu = () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    // Close mobile menu immediately upon selecting any anchor node link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER MATRIX)
    const revealItems = document.querySelectorAll('.reveal-item');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Optimize DOM resources post-trigger
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });

    // Initialize Hero elements quickly with a subtle delayed sequential execution loop
    const heroItems = document.querySelectorAll('.hero-content .reveal-item');
    heroItems.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('revealed');
        }, 200 * (index + 1));
    });

    // 4. BACK TO TOP SCROLL VISIBILITY RUNTIME CONTROLS
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 5. DEMO FORM TRANSACTIONAL LOGGING EMULATION
    const inquiryForm = document.getElementById('demo-inquiry-form');
    const successAlert = document.getElementById('form-success-msg');

    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Emulate transmission processing state
        const submitBtn = inquiryForm.querySelector('button[type="submit"]');
        const standardBtnText = submitBtn.innerText;
        submitBtn.disabled = true;
        submitBtn.innerText = 'Transmitting Allocation Request...';

        setTimeout(() => {
            inquiryForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerText = standardBtnText;
            
            // Render premium notification confirmation window
            successAlert.classList.remove('hidden');
            successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Automatically clear notification layout after fixed interval
            setTimeout(() => {
                successAlert.classList.add('hidden');
            }, 8000);

        }, 1500);
    });
});