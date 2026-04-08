// Elevated Boutique UI Helper
const ui = {
    showToast: (message, type = 'success') => {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    getUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    updateNav: () => {
        const user = ui.getUser();
        const navLinks = document.getElementById('nav-links');
        if (!navLinks) return;

        if (user) {
            let linksHTML = `<li><a href="index.html">Collection</a></li>`;
            
            if (user.role === 'admin') {
                linksHTML += `<li><a href="admin.html" class="admin-badge">Admin</a></li>`;
            }
            
            linksHTML += `<li><a href="#" id="logout-btn">Sign Out</a></li>`;
            navLinks.innerHTML = linksHTML;

            document.getElementById('logout-btn').addEventListener('click', (e) => {
                e.preventDefault();
                api.auth.logout();
            });
        } else {
            navLinks.innerHTML = `
                <li><a href="index.html">Collection</a></li>
                <li><a href="login.html">Sign In</a></li>
            `;
        }
    },

    initLenis: () => {
        if (typeof Lenis !== 'undefined') {
            const lenis = new Lenis({
                duration: 1.5,
                smooth: true,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
            function raf(time) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    },

    initHeroGSAP: () => {
        if (typeof gsap !== 'undefined') {
            // Luxurious Glide
            gsap.fromTo('.gsap-hero', 
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1.5, stagger: 0.15, ease: "power3.out", delay: 0.1 }
            );
        }
    },

    initProductScrollTrigger: () => {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            const cards = document.querySelectorAll('.gsap-reveal');
            cards.forEach((card, i) => {
                gsap.fromTo(card, 
                    { opacity: 0, y: 40 },
                    {
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        },
                        opacity: 1,
                        y: 0,
                        duration: 1.5,
                        ease: "power2.out"
                    }
                );
            });
        }
    }
};

// Auto run
document.addEventListener('DOMContentLoaded', () => {
    ui.updateNav();
});
