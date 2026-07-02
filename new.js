/* ================================================================
   script.js – SmileCare Dental Hospital (Full Updated)
   ================================================================ */

document.addEventListener('DOMContentLoaded', function () {

    // --------------------------------------------------------------
    // 1. STICKY NAVIGATION
    // --------------------------------------------------------------
    const header = document.getElementById('siteHeader');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 80) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --------------------------------------------------------------
    // 2. MOBILE HAMBURGER MENU
    // --------------------------------------------------------------
    const hamburger = document.getElementById('hamburgerBtn');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && mainNav) {
        function toggleMenu() {
            const isOpen = mainNav.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', isOpen);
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

        navLinks.forEach(link => {
            link.addEventListener('click', function (e) {
                if (mainNav.classList.contains('open')) {
                    toggleMenu();
                }
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });

        document.addEventListener('click', function (e) {
            if (mainNav.classList.contains('open') &&
                !mainNav.contains(e.target) &&
                !hamburger.contains(e.target)) {
                toggleMenu();
            }
        });
    }

    // --------------------------------------------------------------
    // 3. SCROLL REVEAL (Intersection Observer)
    // --------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });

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
                const increment = target / 60;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target + (target === 98 ? '%' : '+');
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current) + (target === 98 ? '%' : '');
                    }
                }, 16);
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

    const searchData = [
        { title: 'General Dentistry', category: 'Service', desc: 'Routine checkups and cleanings' },
        { title: 'Teeth Cleaning', category: 'Service', desc: 'Professional scaling and polishing' },
        { title: 'Root Canal Treatment', category: 'Service', desc: 'Pain-free root canal therapy' },
        { title: 'Dental Implants', category: 'Service', desc: 'Permanent tooth replacement' },
        { title: 'Braces & Orthodontics', category: 'Service', desc: 'Straighten your teeth' },
        { title: 'Teeth Whitening', category: 'Service', desc: 'Brighten your smile' },
        { title: 'Pediatric Dentistry', category: 'Service', desc: 'Kid-friendly dental care' },
        { title: 'Cosmetic Dentistry', category: 'Service', desc: 'Smile makeovers' },
        { title: 'Emergency Dental Care', category: 'Service', desc: '24/7 urgent care' },
        { title: 'Dr. Sarah Johnson', category: 'Dentist', desc: 'Lead Dentist & Implantologist' },
        { title: 'Dr. Michael Chen', category: 'Dentist', desc: 'Orthodontist' },
        { title: 'Dr. Emily Rodriguez', category: 'Dentist', desc: 'Pediatric Dentist' },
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

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function () { performSearch(searchInput.value); });
        searchInput.addEventListener('keyup', function (e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            } else {
                performSearch(this.value);
            }
        });
    }

    searchTags.forEach(tag => {
        tag.addEventListener('click', function () {
            const query = this.getAttribute('data-query');
            if (searchInput) {
                searchInput.value = query;
                performSearch(query);
            }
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
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                    other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });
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
    // 7. CONTACT FORM (Inquiry)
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
    // 8. BOOKING FORM (on booking.html)
    // --------------------------------------------------------------
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            // Simple validation
            const name = document.getElementById('bookName').value.trim();
            const email = document.getElementById('bookEmail').value.trim();
            const phone = document.getElementById('bookPhone').value.trim();
            const date = document.getElementById('bookDate').value;
            const time = document.getElementById('bookTime').value;
            const service = document.getElementById('bookService').value;

            if (!name || !email || !phone || !date || !time || !service) {
                alert('Please fill in all required fields.');
                return;
            }
            if (!email.includes('@') || !email.includes('.')) {
                alert('Please enter a valid email address.');
                return;
            }
            alert('Appointment request submitted! We will confirm your slot within 24 hours.');
            this.reset();
        });
    }

    // --------------------------------------------------------------
    // 9. ACTIVE NAV LINK ON SCROLL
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
    updateActiveLink();

    // --------------------------------------------------------------
    // 10. SWIPER GALLERY INITIALIZATION
    // --------------------------------------------------------------
    if (document.querySelector('.gallerySwiper')) {
        new Swiper('.gallerySwiper', {
            loop: true,
            spaceBetween: 0,
            centeredSlides: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 1,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
            }
        });
    }

});

    // --------------------------------------------------------------
    // 11. BACK TO TOP BUTTON
    // --------------------------------------------------------------
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        // Show/hide based on scroll position
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // Scroll to top on click
        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }