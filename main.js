// main.js

gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.getElementById('custom-cursor');
const cursorGlow = document.getElementById('custom-cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Update cursor position
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Update glow position with slight delay
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// Cursor Hover Effects
const hoverElements = document.querySelectorAll('a, button, .cursor-hover, input, textarea, select');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('scale-150', 'bg-white');
        cursor.classList.remove('bg-brand-orange');
        cursorGlow.classList.add('scale-150', 'opacity-40');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('scale-150', 'bg-white');
        cursor.classList.add('bg-brand-orange');
        cursorGlow.classList.remove('scale-150', 'opacity-40');
    });
});

// Hero Title Parallax (Kinetic Typography)
const heroTitle = document.getElementById('hero-title');
document.addEventListener('mousemove', (e) => {
    if (!heroTitle) return;
    const x = (window.innerWidth / 2 - e.clientX) / 50;
    const y = (window.innerHeight / 2 - e.clientY) / 50;
    
    gsap.to(heroTitle, {
        x: x,
        y: y,
        duration: 1,
        ease: 'power2.out'
    });
});

// Slider for Case Studies
const casesContainer = document.getElementById('cases-container');
const prevCaseBtn = document.getElementById('prev-case');
const nextCaseBtn = document.getElementById('next-case');

if (casesContainer) {
    if (prevCaseBtn && nextCaseBtn) {
        prevCaseBtn.addEventListener('click', () => {
            casesContainer.scrollBy({ left: -window.innerWidth, behavior: 'smooth' });
        });
        nextCaseBtn.addEventListener('click', () => {
            casesContainer.scrollBy({ left: window.innerWidth, behavior: 'smooth' });
        });
    }

    // Stat Counters inside Horizontal Slider
    const counters = document.querySelectorAll('.stat-counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const prefix = counter.innerText.includes('+') ? '+' : '';
        const isM = counter.innerText.includes('M') ? 'M' : ''; 
        
        ScrollTrigger.create({
            trigger: counter,
            horizontal: true,
            scroller: casesContainer,
            start: "left 80%",
            onEnter: () => {
                let obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 2,
                    ease: "power2.out",
                    onUpdate: function() {
                        const formatted = Math.floor(obj.val).toLocaleString();
                        counter.innerHTML = prefix + formatted + isM;
                    }
                });
            },
            once: true
        });
    });
}

// Checklist Stagger Animation
const checklist = document.getElementById('checklist');
if (checklist) {
    const items = document.querySelectorAll('.checklist-item');
    ScrollTrigger.create({
        trigger: checklist,
        start: "top 80%",
        onEnter: () => {
            gsap.to(items, {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.15,
                ease: "back.out(1.7)"
            });
        },
        once: true
    });
}

// Global Fade In on Scroll
const fadeElements = document.querySelectorAll('section:not(#hero) h2, section:not(#hero) p:not(.stat-counter)');
fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    
    ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        onEnter: () => {
            gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            });
        },
        once: true
    });
});

// Expertise Modal Logic
const modal = document.getElementById('expertise-modal');
const modalContent = document.getElementById('expertise-modal-content');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');

window.openExpertiseModal = (title, text) => {
    modalTitle.innerText = title;
    modalText.innerText = text;
    
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modalContent.classList.remove('translate-y-12', 'scale-95');
    modalContent.classList.add('translate-y-0', 'scale-100');
};

window.closeExpertiseModal = () => {
    modal.classList.add('opacity-0', 'pointer-events-none');
    modalContent.classList.remove('translate-y-0', 'scale-100');
    modalContent.classList.add('translate-y-12', 'scale-95');
};

// Mobile Menu Logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const mobileLinks = document.querySelectorAll('.mobile-link');
let isMenuOpen = false;

if (mobileMenuBtn && mobileMenu) {
    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('opacity-0', 'pointer-events-none', 'scale-95');
            menuIcon.setAttribute('data-lucide', 'x');
            lucide.createIcons(); // refresh icon
        } else {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none', 'scale-95');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons(); // refresh icon
        }
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });
}
