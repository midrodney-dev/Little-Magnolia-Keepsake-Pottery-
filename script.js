document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Background Change ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.padding = '0.8rem 5%';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.padding = '1.2rem 5%';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Button Navigation triggers ---
    const exploreBtn = document.getElementById('explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            document.querySelector('#keepsakes').scrollIntoView({ behavior: 'smooth' });
        });
    }

    const bookBtns = document.querySelectorAll('#book-btn, .btn-white');
    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // --- Toast Notification ---
    const inquireBtns = document.querySelectorAll('.add-to-cart');
    const toast = document.getElementById('cart-toast');
    let toastTimeout;

    inquireBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            clearTimeout(toastTimeout);
            toast.classList.add('show');
            toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    });

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal class and observe
    const revealTargets = document.querySelectorAll('.product-card, .step, .feature, .section-header');

    revealTargets.forEach(target => {
        target.style.opacity = '0';
        target.style.transform = 'translateY(30px)';
        target.style.transition = 'all 0.8s ease-out';
        observer.observe(target);
    });

    // Handle intersection by modifying styles directly for simplicity in this demo
    const handleReveal = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    };

    const revealObserver = new IntersectionObserver(handleReveal, observerOptions);
    revealTargets.forEach(t => revealObserver.observe(t));
});
