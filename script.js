// ===== Smooth Scroll Animation Observer =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== Mobile Navigation Toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ===== Smooth Scrolling for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        date: document.getElementById('date').value,
        guests: document.getElementById('guests').value,
        message: document.getElementById('message').value
    };

    // Show success message
    showNotification('Дякуємо! Ми зв\'яжемося з вами найближчим часом для підтвердження бронювання! 🍽️', 'success');

    // Reset form
    contactForm.reset();
});

// ===== Notification System =====
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #D4AF37 0%, #FFD700 100%)' : 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)'};
        color: ${type === 'success' ? '#1A1A1A' : 'white'};
        padding: 24px 32px;
        border-radius: 20px;
        box-shadow: 0 12px 40px rgba(212, 175, 55, 0.5);
        z-index: 10000;
        animation: slideIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        max-width: 450px;
        border: 1px solid rgba(212, 175, 55, 0.3);
    `;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 6 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 6000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(500px) scale(0.8);
            opacity: 0;
        }
        to {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
        to {
            transform: translateX(500px) scale(0.8);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 16px;
    }
    
    .notification-icon {
        font-size: 28px;
        font-weight: bold;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.15);
        border-radius: 50%;
        flex-shrink: 0;
    }
    
    .notification-message {
        font-size: 16px;
        line-height: 1.6;
        flex: 1;
        font-weight: 500;
    }
    
    .notification-close {
        background: transparent;
        border: none;
        color: inherit;
        font-size: 32px;
        cursor: pointer;
        padding: 0;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background 0.3s;
        flex-shrink: 0;
    }
    
    .notification-close:hover {
        background: rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);

// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        const displayValue = Math.floor(current);
        const originalText = element.textContent;

        if (current >= target) {
            element.textContent = originalText.replace(/\d+/, target);
            clearInterval(timer);
        } else {
            element.textContent = originalText.replace(/\d+/, displayValue);
        }
    }, 16);
}

// Observe stats section and animate when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const targetText = stat.textContent;
                const target = parseInt(targetText.replace(/\D/g, ''));
                if (!isNaN(target)) {
                    animateCounter(stat, target);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===== Feature Cards Hover Effect =====
const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = '';
    });
});

// ===== Program Cards Interaction =====
const programCards = document.querySelectorAll('.program-card');

programCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        if (!this.classList.contains('program-featured')) {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        }
    });

    card.addEventListener('mouseleave', function () {
        if (!this.classList.contains('program-featured')) {
            this.style.transform = '';
        }
    });
});

// ===== Trainer Cards Interaction =====
const trainerCards = document.querySelectorAll('.trainer-card');

trainerCards.forEach(card => {
    card.addEventListener('click', function () {
        // Add a subtle scale animation on click
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// ===== Parallax Effect for Hero Background and Images =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Hero background parallax
    const heroBgImage = document.querySelector('.hero-bg-image');
    if (heroBgImage && scrolled < window.innerHeight) {
        heroBgImage.style.transform = `translateY(${scrolled * 0.5}px) scale(1.1)`;
    }

    // Particles parallax
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const speed = 0.1 + (index * 0.05);
        particle.style.transform = `translate(${scrolled * speed}px, ${scrolled * speed * 0.7}px)`;
    });

    // Visual cards parallax in About section
    const visualImages = document.querySelectorAll('.visual-image');
    visualImages.forEach((img, index) => {
        const rect = img.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible) {
            const speed = 0.05 + (index * 0.02);
            const yPos = (window.innerHeight - rect.top) * speed;
            img.style.transform = `translateY(${yPos}px) scale(1.05)`;
        }
    });
});

// ===== Lazy Loading Images with Fade-in Effect =====
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.6s ease-in-out';

                // Wait for image to load
                if (img.complete) {
                    img.style.opacity = '1';
                } else {
                    img.addEventListener('load', () => {
                        img.style.opacity = '1';
                    });
                }

                imageObserver.unobserve(img);
            }
        });
    }, { threshold: 0.1 });

    images.forEach(img => imageObserver.observe(img));
});

// ===== 3D Tilt Effect for Menu Cards =====
const menuCards = document.querySelectorAll('.menu-card');

menuCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== Gallery Image Zoom Effect =====
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    const img = item.querySelector('.gallery-image');

    item.addEventListener('mouseenter', () => {
        if (img) {
            img.style.transform = 'scale(1.15) rotate(2deg)';
        }
    });

    item.addEventListener('mouseleave', () => {
        if (img) {
            img.style.transform = 'scale(1)';
        }
    });
});

// ===== Add Active State to Navigation Links =====
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===== Floating Cards Animation =====
const floatingCards = document.querySelectorAll('.floating-card');

floatingCards.forEach((card, index) => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1) translateY(-10px)';
        this.style.zIndex = '10';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = '';
        this.style.zIndex = '';
    });
});

// ===== Form Enhancement =====
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');

formInputs.forEach(input => {
    // Add focus class to parent
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
    });
});

// ===== Performance: Debounce Scroll Events =====
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(highlightNavigation, 10));

// ===== Loading Animation =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Trigger initial animations
    const heroElements = document.querySelectorAll('.hero [data-aos]');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('aos-animate');
        }, index * 150);
    });
});

// ===== Elegant Quotes Rotation (Optional Enhancement) =====
const elegantQuotes = [
    "Смак, що захоплює 🍽️",
    "Кулінарне мистецтво у кожній страві ✨",
    "Де розкіш зустрічається зі смаком 🌟",
    "Вишукана кухня для справжніх гурманів 🥂",
    "Незабутні враження від кожного візиту 🏆"
];

// ===== Console Welcome Message =====
console.log('%c🍽️ Золота Ложка', 'font-size: 28px; font-weight: bold; background: linear-gradient(135deg, #D4AF37 0%, #FFD700 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; padding: 10px;');
console.log('%cВітаємо у ресторані "Золота Ложка"! Смак, що захоплює! ✨', 'font-size: 16px; color: #D4AF37; font-weight: 600;');
console.log('%cГотові до незабутнього вечора? Зв\'яжіться з нами: +380 44 123 4567', 'font-size: 14px; color: #FFD700;');

// Random elegant quote in console
const randomQuote = elegantQuotes[Math.floor(Math.random() * elegantQuotes.length)];
console.log(`%c${randomQuote}`, 'font-size: 14px; color: #8B4513; font-style: italic; margin-top: 10px;');
