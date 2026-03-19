/**
 * Keev Homes & Apartments
 * Main Interactive Logic
 * ─────────────────────────────────────────────
 * Fixes applied:
 *  1. lucide.createIcons() moved inside DOMContentLoaded
 *  2. Search bar WhatsApp booking with full validation
 *  3. "Book Direct" apartment card WhatsApp redirects
 *  4. "Book Now" nav button WhatsApp redirect
 * ─────────────────────────────────────────────
 */

const WHATSAPP_NUMBER = '2348036676293';

/**
 * Redirects the user to WhatsApp with a pre-encoded message.
 * @param {string} message - Plain text message to pre-fill.
 */
function redirectToWhatsApp(message) {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
}

/**
 * Formats a date string (YYYY-MM-DD) into a human-readable format.
 * @param {string} dateStr - The date string from an <input type="date">.
 * @returns {string} - E.g. "25 July 2025"
 */
function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ─────────────────────────────────────────────
// Scroll Reveal (Intersection Observer)
// ─────────────────────────────────────────────
const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

document.querySelectorAll('.reveal').forEach(el => {
    revealOnScroll.observe(el);
});

// ─────────────────────────────────────────────
// Magnetic Button Hover Effect
// ─────────────────────────────────────────────
const setupMagneticButtons = () => {
    const magnets = document.querySelectorAll('.magnetic');

    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', (e) => {
            const position = magnet.getBoundingClientRect();
            const x = e.pageX - position.left - window.scrollX;
            const y = e.pageY - position.top - window.scrollY;

            const centerX = position.width / 2;
            const centerY = position.height / 2;

            const deltaX = (x - centerX) * 0.3;
            const deltaY = (y - centerY) * 0.3;

            gsap.to(magnet, {
                x: deltaX,
                y: deltaY,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        magnet.addEventListener('mouseleave', () => {
            gsap.to(magnet, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });
};

// ─────────────────────────────────────────────
// Header Scroll Behaviour
// ─────────────────────────────────────────────
const handleHeader = () => {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('bg-black/80');
            header.classList.remove('bg-black/40');
            header.style.padding = '0.75rem 0';
        } else {
            header.classList.remove('bg-black/80');
            header.classList.add('bg-black/40');
            header.style.padding = '1rem 0';
        }
    });
};

// ─────────────────────────────────────────────
// Hero Parallax
// ─────────────────────────────────────────────
const setupHeroParallax = () => {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImg = document.querySelector('#home img');
        if (heroImg) {
            heroImg.style.transform = `translateY(${scrolled * 0.4}px) scale(${1 + scrolled * 0.0005})`;
        }
    });
};

// ─────────────────────────────────────────────
// Search Bar — Validation & WhatsApp Redirect
// ─────────────────────────────────────────────
const setupSearchBar = () => {
    const searchBtn   = document.getElementById('searchBtn');
    const checkInEl   = document.getElementById('checkIn');
    const checkOutEl  = document.getElementById('checkOut');
    const guestsEl    = document.getElementById('guests');
    const locationEl  = document.getElementById('location');
    const errorEl     = document.getElementById('searchError');

    if (!searchBtn) return;

    /**
     * Shows an error message below the search widget and
     * automatically clears it after 4 seconds.
     */
    const showError = (msg) => {
        errorEl.textContent = msg;
        errorEl.classList.remove('hidden');
        setTimeout(() => errorEl.classList.add('hidden'), 4000);
    };

    searchBtn.addEventListener('click', () => {
        const checkIn  = checkInEl.value;
        const checkOut = checkOutEl.value;
        const guests   = guestsEl.value;
        const location = locationEl.value;

        // — Validation —
        if (!location) {
            showError('Please select a location.');
            locationEl.focus();
            return;
        }
        if (!checkIn) {
            showError('Please select a check-in date.');
            checkInEl.focus();
            return;
        }
        if (!checkOut) {
            showError('Please select a check-out date.');
            checkOutEl.focus();
            return;
        }

        const checkInDate  = new Date(checkIn);
        const checkOutDate = new Date(checkOut);

        if (checkOutDate <= checkInDate) {
            showError('Check-out date must be after check-in date.');
            checkOutEl.focus();
            return;
        }

        // — Build pre-filled WhatsApp message —
        const message =
            `Hello Keev Homes, I want to book an apartment in ${location} ` +
            `for ${guests}, from ${formatDate(checkIn)} to ${formatDate(checkOut)}. ` +
            `Please let me know what is available.`;

        redirectToWhatsApp(message);
    });
};

// ─────────────────────────────────────────────
// "Book Direct" — Apartment Card Buttons
// ─────────────────────────────────────────────
const setupBookDirectButtons = () => {
    const bookBtns = document.querySelectorAll('.book-direct-btn');

    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const apartmentName = btn.getAttribute('data-apartment');
            const message =
                `Hello, I am interested in booking the ${apartmentName} at Keev Homes. ` +
                `Please let me know the availability.`;
            redirectToWhatsApp(message);
        });
    });
};

// ─────────────────────────────────────────────
// "Book Now" — Nav Button
// ─────────────────────────────────────────────
const setupNavBookNow = () => {
    const navBtn = document.getElementById('navBookNow');
    if (!navBtn) return;

    navBtn.addEventListener('click', () => {
        const message =
            `Hello Keev Homes, I would like to book a stay. ` +
            `Could you please share availability and pricing for your apartments?`;
        redirectToWhatsApp(message);
    });
};

// ─────────────────────────────────────────────
// DOMContentLoaded — Bootstrap Everything
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // FIX: lucide.createIcons() is now inside DOMContentLoaded
    // to ensure all HTML elements are present before SVG injection.
    lucide.createIcons();

    setupMagneticButtons();
    handleHeader();
    setupHeroParallax();
    setupSearchBar();
    setupBookDirectButtons();
    setupNavBookNow();

    // Hero entrance animation
    gsap.from('h1', {
        duration: 1.5,
        y: 60,
        opacity: 0,
        ease: 'expo.out',
        delay: 0.5
    });
});
