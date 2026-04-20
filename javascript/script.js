/**
 * Imole Portfolio - Premium Interaction Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navbar Scroll Dynamics ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-bg-primary/95', 'py-4', 'shadow-2xl');
            navbar.classList.remove('bg-bg-primary/70', 'py-5');
        } else {
            navbar.classList.add('bg-bg-primary/70', 'py-5');
            navbar.classList.remove('bg-bg-primary/95', 'py-4', 'shadow-2xl');
        }
    }, { passive: true });


    // --- 2. Mobile Menu Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const line1 = document.getElementById('line1');
    const line2 = document.getElementById('line2');
    const line3 = document.getElementById('line3');

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            
            if (isHidden) {
                // Open
                mobileMenu.classList.remove('hidden');
                setTimeout(() => {
                    mobileMenu.classList.add('opacity-100');
                    mobileMenu.classList.remove('pointer-events-none');
                    line1.classList.add('translate-y-2', 'rotate-45');
                    line2.classList.add('opacity-0');
                    line3.classList.add('-translate-y-2', '-rotate-45');
                }, 10);
                document.body.style.overflow = 'hidden';
            } else {
                // Close
                mobileMenu.classList.remove('opacity-100');
                mobileMenu.classList.add('pointer-events-none');
                line1.classList.remove('translate-y-2', 'rotate-45');
                line2.classList.remove('opacity-0');
                line3.classList.remove('-translate-y-2', '-rotate-45');
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 500);
                document.body.style.overflow = '';
            }
        });
    }

    // Close menu on link clicks
    mobileMenu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('opacity-100');
            mobileMenu.classList.add('pointer-events-none');
            line1.classList.remove('translate-y-2', 'rotate-45');
            line2.classList.remove('opacity-0');
            line3.classList.remove('-translate-y-2', '-rotate-45');
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 500);
            document.body.style.overflow = '';
        });
    });


    // --- 3. Intersection Observer for Scroll Reveal ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


    // --- 4. Counter Animation ---
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50; 
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        el.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.innerText = target;
                    }
                };
                updateCounter();
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 1 });

    document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

});
