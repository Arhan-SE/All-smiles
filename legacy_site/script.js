// ===================================
// SMOOTH SCROLLING & NAVIGATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });

    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
});

// ===================================
// ANIMATED COUNTERS (Statistics)
// ===================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// ===================================
// INTERSECTION OBSERVER (Scroll Animations)
// ===================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Trigger counter animation for stats
            if (entry.target.classList.contains('stat-card')) {
                const counter = entry.target.querySelector('.stat-number');
                if (counter && !counter.classList.contains('counted')) {
                    counter.classList.add('counted');
                    animateCounter(counter);
                }
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll(
        '.stat-card, .service-card, .doctor-card, .testimonial-card'
    );
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
});

// ===================================
// TESTIMONIAL SLIDER
// ===================================
class TestimonialSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.dot');
        this.autoPlayInterval = null;
        
        if (this.slides.length > 0) {
            this.init();
        }
    }
    
    init() {
        // Initially show first two testimonials
        this.showSlide(0);
        
        // Dot click events
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.showSlide(index);
                this.resetAutoPlay();
            });
        });
        
        // Auto play
        this.startAutoPlay();
    }
    
    showSlide(index) {
        this.currentSlide = index;
        
        // Update dots
        this.dots.forEach(dot => dot.classList.remove('active'));
        if (this.dots[index]) {
            this.dots[index].classList.add('active');
        }
        
        // In this simple implementation, we're showing all testimonials
        // In a more complex slider, you would show/hide based on index
    }
    
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            const nextSlide = (this.currentSlide + 1) % this.dots.length;
            this.showSlide(nextSlide);
        }, 5000); // Change every 5 seconds
    }
    
    resetAutoPlay() {
        clearInterval(this.autoPlayInterval);
        this.startAutoPlay();
    }
}

// Initialize slider when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialSlider();
});

// ===================================
// BUTTON INTERACTIONS
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button, .btn-primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Scroll to contact section
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Video call button
    const videoCallButton = document.querySelector('.btn-secondary');
    if (videoCallButton) {
        videoCallButton.addEventListener('click', (e) => {
            e.stopPropagation();
            alert('Video call booking feature coming soon! Please call us at +1 (555) 123-4567 to schedule.');
        });
    }
    
    // Service links
    const serviceLinks = document.querySelectorAll('.service-link');
    serviceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // In a real implementation, this would navigate to service detail page
            alert('Service details page coming soon!');
        });
    });
});

// ===================================
// PARALLAX EFFECT (Hero Decorations)
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const heroDecorations = document.querySelectorAll('.deco-circle');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        heroDecorations.forEach((deco, index) => {
            const speed = 0.5 + (index * 0.2);
            const yPos = -(scrolled * speed);
            deco.style.transform = `translateY(${yPos}px)`;
        });
    });
});

// ===================================
// FORM VALIDATION (if contact form exists)
// ===================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===================================
// PAGE LOAD ANIMATIONS
// ===================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Add keyboard navigation for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const link = card.querySelector('.service-link');
                if (link) {
                    link.click();
                }
            }
        });
    });
});
