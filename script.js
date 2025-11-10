// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Check if sidebar exists
    const sidebar = document.querySelector('.floating-sidebar');
    if (sidebar) {
        console.log('Floating sidebar initialized');
        // Ensure sidebar is visible on load
        sidebar.style.opacity = '1';
        sidebar.style.transform = 'translateY(-50%) translateX(0)';
    }
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Floating Sidebar menu interaction
    const floatingSidebar = document.querySelector('.floating-sidebar');
    const sidebarItems = document.querySelectorAll('.floating-sidebar .sidebar-menu li');

    // Don't set any menu item as active by default
    // The "About Reflexlabs" label will be active on hero section

    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            sidebarItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');

            // Scroll to corresponding section
            const sectionId = this.getAttribute('data-section');
            let targetSection;

            switch(sectionId) {
                case 'mission':
                    targetSection = document.querySelector('#mission');
                    break;
                case 'name':
                    targetSection = document.querySelector('#name');
                    break;
                case 'promises':
                    targetSection = document.querySelector('#promises');
                    break;
                case 'team':
                    targetSection = document.querySelector('#team');
                    break;
                case 'contact':
                    targetSection = document.querySelector('#contact');
                    break;
            }

            if (targetSection) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update sidebar active state on scroll
    function updateSidebarOnScroll() {
        const sections = [
            { id: 'mission', element: document.querySelector('#mission') },
            { id: 'name', element: document.querySelector('#name') },
            { id: 'promises', element: document.querySelector('#promises') },
            { id: 'team', element: document.querySelector('#team') },
            { id: 'contact', element: document.querySelector('#contact') }
        ];

        const scrollPosition = window.scrollY + window.innerHeight / 2;
        const teamSection = document.querySelector('.team-section');
        const footerSection = document.querySelector('.footer-section');
        const heroSection = document.querySelector('.hero-section');
        const sidebarLabel = document.querySelector('.sidebar-label');

        // Keep sidebar visible at all times - no hiding logic

        // Check if we're in the hero section (landing page)
        if (heroSection && scrollPosition < heroSection.offsetHeight) {
            // On landing page - show underline on "About Reflexlabs"
            sidebarLabel.classList.add('active');
            sidebarItems.forEach(item => item.classList.remove('active'));
        } else {
            // Not on landing page - remove underline from "About Reflexlabs"
            sidebarLabel.classList.remove('active');

            sections.forEach(section => {
                if (section.element) {
                    const sectionTop = section.element.offsetTop;
                    const sectionBottom = sectionTop + section.element.offsetHeight;

                    if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
                        // Update sidebar menu items
                        sidebarItems.forEach(item => {
                            if (item.getAttribute('data-section') === section.id) {
                                item.classList.add('active');
                            } else {
                                item.classList.remove('active');
                            }
                        });
                    }
                }
            });
        }

        // Toggle dark mode for sidebar when in team section
        if (teamSection) {
            const teamTop = teamSection.offsetTop;
            const teamBottom = teamTop + teamSection.offsetHeight;

            if (scrollPosition >= teamTop && scrollPosition <= teamBottom) {
                floatingSidebar.classList.add('dark-mode');
            } else {
                floatingSidebar.classList.remove('dark-mode');
            }
        }

        // If at the top of the page, set "About Reflexlabs" as active
        if (window.scrollY < 100) {
            sidebarLabel.classList.add('active');
            sidebarItems.forEach(item => item.classList.remove('active'));
        }
    }

    // Throttle scroll event
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(function() {
            updateSidebarOnScroll();
        });
    });

    // Parallax effect for gradient backgrounds
    const gradientLeft = document.querySelector('.gradient-bg-left');
    const gradientRight = document.querySelector('.gradient-bg-right');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;

        if (gradientLeft) {
            gradientLeft.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
        if (gradientRight) {
            gradientRight.style.transform = `translateY(${scrolled * -parallaxSpeed}px)`;
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.mission-statement, .team-member, .why-description, .footer-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });

    // Add animate-in class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Header scroll effect
    const header = document.querySelector('.main-header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            header.style.background = 'rgba(248, 247, 244, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.boxShadow = 'none';
            header.style.background = 'var(--background)';
            header.style.backdropFilter = 'none';
        }

        lastScrollTop = scrollTop;
    });

    // Mobile menu toggle (for future implementation)
    function createMobileMenu() {
        const navigation = document.querySelector('.navigation');
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-toggle';
        menuButton.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        // Only add mobile menu on small screens
        if (window.innerWidth <= 768) {
            navigation.appendChild(menuButton);

            menuButton.addEventListener('click', function() {
                const navMenu = document.querySelector('.nav-menu');
                navMenu.classList.toggle('mobile-active');
                menuButton.classList.toggle('active');
            });
        }
    }

    // Add mobile menu styles
    const mobileStyles = document.createElement('style');
    mobileStyles.textContent = `
        .mobile-menu-toggle {
            display: none;
            flex-direction: column;
            gap: 4px;
            background: none;
            border: none;
            cursor: pointer;
            padding: 5px;
        }

        .mobile-menu-toggle span {
            width: 25px;
            height: 2px;
            background: var(--text-dark);
            transition: all 0.3s;
        }

        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translateY(8px);
        }

        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }

        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translateY(-8px);
        }

        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: flex;
            }

            .nav-menu {
                position: fixed;
                top: 70px;
                right: -100%;
                width: 250px;
                height: calc(100vh - 70px);
                background: var(--background);
                flex-direction: column;
                padding: 40px;
                box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
                transition: right 0.3s ease;
            }

            .nav-menu.mobile-active {
                right: 0;
            }
        }
    `;
    document.head.appendChild(mobileStyles);

    // Initialize mobile menu
    createMobileMenu();

    // Recreate mobile menu on window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            const existingButton = document.querySelector('.mobile-menu-toggle');
            if (existingButton) {
                existingButton.remove();
            }
            createMobileMenu();
        }, 250);
    });

    // Add hover effects for team member cards
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.transition = 'transform 0.3s ease';
        });

        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Contact form submission (placeholder)
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Add contact form modal or redirect to contact page
            console.log('Contact button clicked');
            // You can implement a modal or redirect here
        });
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');

    // Add loaded class styles
    const loadStyles = document.createElement('style');
    loadStyles.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }

        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(loadStyles);
});