/* ================================================================
   script.js – SmileCare Dental Hospital
   All interactive features, animations, and logic
   ================================================================ */

// ---------- DOM Ready ----------
document.addEventListener('DOMContentLoaded', function () {

    // --------------------------------------------------------------
    // 1. STICKY NAVIGATION
    // --------------------------------------------------------------
    const header = document.getElementById('siteHeader');
    let lastScrollY = 0;

    window.addEventListener('scroll', function () {
        const currentScrollY = window.scrollY;
        if (currentScrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScrollY = currentScrollY;
    });

    // --------------------------------------------------------------
    // 2. MOBILE HAMBURGER MENU
    // --------------------------------------------------------------
    const hamburger = document.getElementById('hamburgerBtn');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    function toggleMenu() {
        const isOpen = mainNav.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
        // Animate hamburger lines (optional)
        const lines = hamburger.querySelectorAll('.hamburger-line');
        if (isOpen) {
            lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        }
    }

    hamburger.addEventListener('click', toggleMenu);

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (mainNav.classList.contains('open')) {
                toggleMenu();
            }
            // Highlight active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
        if (mainNav.classList.contains('open') &&
            !mainNav.contains(e.target) &&
            !hamburger.contains(e.target)) {
            toggleMenu();
        }
    });

    // --------------------------------------------------------------
    // 3. SCROLL REVEAL (Intersection Observer)
    // --------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after reveal to improve performance
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --------------------------------------------------------------
    // 4. ANIMATED COUNTERS
    // --------------------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'), 10);
                if (isNaN(target)) return;
                let current = 0;
                const increment = target / 60; // 60 frames ~ 1s
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target + (target === 98 ? '%' : '+');
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current) + (target === 98 ? '%' : '');
                    }
                }, 16); // ~60fps
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // --------------------------------------------------------------
    // 5. SEARCH FUNCTIONALITY
    // --------------------------------------------------------------
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const searchResults = document.getElementById('searchResults');
    const searchTags = document.querySelectorAll('.search-tag');

    // Sample data (services, dentists, articles)
    const searchData = [
        // Services
        { title: 'General Dentistry', category: 'Service', desc: 'Routine checkups and cleanings' },
        { title: 'Teeth Cleaning', category: 'Service', desc: 'Professional scaling and polishing' },
        { title: 'Root Canal Treatment', category: 'Service', desc: 'Pain-free root canal therapy' },
        { title: 'Dental Implants', category: 'Service', desc: 'Permanent tooth replacement' },
        { title: 'Braces & Orthodontics', category: 'Service', desc: 'Straighten your teeth' },
        { title: 'Teeth Whitening', category: 'Service', desc: 'Brighten your smile' },
        { title: 'Pediatric Dentistry', category: 'Service', desc: 'Kid-friendly dental care' },
        { title: 'Cosmetic Dentistry', category: 'Service', desc: 'Smile makeovers' },
        { title: 'Emergency Dental Care', category: 'Service', desc: '24/7 urgent care' },
        // Dentists
        { title: 'Dr. Sarah Johnson', category: 'Dentist', desc: 'Lead Dentist & Implantologist' },
        { title: 'Dr. Michael Chen', category: 'Dentist', desc: 'Orthodontist' },
        { title: 'Dr. Emily Rodriguez', category: 'Dentist', desc: 'Pediatric Dentist' },
        // Articles
        { title: '5 Essential Tips for Healthy Teeth', category: 'Article', desc: 'Oral health advice' },
        { title: 'Dental Implants: What You Need to Know', category: 'Article', desc: 'Procedure overview' },
        { title: 'Making Kids\' Dental Visits Fun & Safe', category: 'Article', desc: 'Pediatric tips' },
    ];

    function performSearch(query) {
        if (!query.trim()) {
            searchResults.classList.remove('active');
            searchResults.innerHTML = '';
            return;
        }
        const lower = query.toLowerCase();
        const results = searchData.filter(item =>
            item.title.toLowerCase().includes(lower) ||
            item.desc.toLowerCase().includes(lower) ||
            item.category.toLowerCase().includes(lower)
        );

        if (results.length === 0) {
            searchResults.innerHTML = `<div class="search-result-item">No results found for "<strong>${query}</strong>"</div>`;
        } else {
            let html = '';
            results.forEach(item => {
                html += `
                    <div class="search-result-item">
                        <strong>${item.title}</strong>
                        <small>${item.category} — ${item.desc}</small>
                    </div>
                `;
            });
            searchResults.innerHTML = html;
        }
        searchResults.classList.add('active');
    }

    function handleSearch() {
        const query = searchInput.value;
        performSearch(query);
    }

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', function (e) {
        if (e.key === 'Enter') {
            handleSearch();
        } else {
            // Live search (optional)
            performSearch(this.value);
        }
    });

    // Click on tag
    searchTags.forEach(tag => {
        tag.addEventListener('click', function () {
            const query = this.getAttribute('data-query');
            searchInput.value = query;
            performSearch(query);
        });
    });

    // --------------------------------------------------------------
    // 6. FAQ ACCORDION
    // --------------------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function () {
            const isOpen = this.getAttribute('aria-expanded') === 'true';
            // Close all others (optional)
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                    other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });
            // Toggle current
            if (isOpen) {
                item.classList.remove('active');
                this.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // --------------------------------------------------------------
    // 7. SMOOTH SCROLLING FOR NAV LINKS (already handled by CSS scroll-behavior)
    // But we also want to close mobile menu and update active class
    // Already handled above.

    // --------------------------------------------------------------
    // 8. CONTACT FORM – basic validation & feedback
    // --------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !email || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            if (!email.includes('@') || !email.includes('.')) {
                alert('Please enter a valid email address.');
                return;
            }
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    // --------------------------------------------------------------
    // 9. ACTIVE NAV LINK ON SCROLL (highlight current section)
    // --------------------------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinksAll.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // --------------------------------------------------------------
    // 10. INITIAL ACTIVE LINK ON LOAD
    // --------------------------------------------------------------
    updateActiveLink();

}); // end DOMContentLoaded