/* ============================================
   LUMEN DENTAL - JAVASCRIPT
   Interactive Features & Functionality
   ============================================ */

// ============================================
// MOBILE NAVIGATION
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = navMenu?.querySelectorAll('a');

function toggleMobileMenu() {
    const isActive = hamburger.classList.contains('active');
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', !isActive);
}

hamburger?.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking a link
navLinks?.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// ============================================
// STICKY NAVIGATION
// ============================================

const navbar = document.querySelector('.navbar');
const scrollThreshold = 50;

function handleNavbarScroll() {
    if (window.scrollY > scrollThreshold) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);

// ============================================
// APPOINTMENT MODAL
// ============================================

const modal = document.getElementById('appointment-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const appointmentForm = document.getElementById('appointment-form');
const formSuccess = document.getElementById('form-success');

// All CTA buttons that trigger the modal
const appointmentTriggers = [
    document.getElementById('nav-cta'),
    document.getElementById('hero-cta'),
    document.getElementById('appointment-trigger'),
    document.getElementById('contact-cta'),
    document.getElementById('final-cta'),
    document.getElementById('mobile-book-cta')
];

function openModal() {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus on first form field
    const firstInput = appointmentForm.querySelector('input, select, textarea');
    if (firstInput) {
        setTimeout(() => firstInput.focus(), 100);
    }
}

function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    
    // Reset form if showing success
    if (formSuccess.style.display !== 'none') {
        resetForm();
    }
}

// Trigger modal
appointmentTriggers.forEach(trigger => {
    trigger?.addEventListener('click', openModal);
});

// Close modal
modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', closeModal);

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ============================================
// FORM VALIDATION & SUBMISSION
// ============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^\+?[\d\s\-()]{10,}$/;
    return re.test(phone.replace(/\s/g, ''));
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(`${fieldId}-error`);
    
    if (field) {
        field.closest('.form-group')?.classList.remove('error');
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    }
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.getElementById(`${fieldId}-error`);
    
    if (field) {
        field.closest('.form-group')?.classList.add('error');
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }
}

function validateForm() {
    let isValid = true;
    
    // Clear all previous errors
    ['first-name', 'last-name', 'phone', 'email', 'preferred-date', 'preferred-time'].forEach(id => {
        clearError(id);
    });
    
    // First name
    const firstName = document.getElementById('first-name').value.trim();
    if (!firstName) {
        showError('first-name', 'First name is required');
        isValid = false;
    }
    
    // Last name
    const lastName = document.getElementById('last-name').value.trim();
    if (!lastName) {
        showError('last-name', 'Last name is required');
        isValid = false;
    }
    
    // Phone
    const phone = document.getElementById('phone').value.trim();
    if (!phone) {
        showError('phone', 'Phone number is required');
        isValid = false;
    } else if (!validatePhone(phone)) {
        showError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Email
    const email = document.getElementById('email').value.trim();
    if (!email) {
        showError('email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    return isValid;
}

function resetForm() {
    appointmentForm.reset();
    ['first-name', 'last-name', 'phone', 'email', 'preferred-date', 'preferred-time'].forEach(id => {
        clearError(id);
    });
    appointmentForm.style.display = 'block';
    formSuccess.style.display = 'none';
}

appointmentForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Hide form and show success message
        appointmentForm.style.display = 'none';
        formSuccess.style.display = 'block';
        
        // Close modal after 5 seconds
        setTimeout(() => {
            closeModal();
        }, 5000);
    }
});

// ============================================
// MOBILE CTA BAR
// ============================================

const mobileCTABar = document.querySelector('.mobile-cta-bar');
const serviceSection = document.getElementById('services');

function handleMobileCTAVisibility() {
    if (!serviceSection) return;
    
    const rect = serviceSection.getBoundingClientRect();
    const isServiceVisible = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isServiceVisible) {
        mobileCTABar.classList.add('visible');
    } else {
        mobileCTABar.classList.remove('visible');
    }
}

window.addEventListener('scroll', handleMobileCTAVisibility);
window.addEventListener('resize', handleMobileCTAVisibility);

// Initial check
handleMobileCTAVisibility();

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && href !== '#appointment-modal') {
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ============================================
// SERVICE CARD INTERACTIONS
// ============================================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.classList.toggle('active');
        }
    });
});

// ============================================
// FAQ ACCORDION
// ============================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const summary = item.querySelector('.faq-question');
    
    summary?.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Close other open items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.removeAttribute('open');
            }
        });
        
        // Toggle current item
        if (item.hasAttribute('open')) {
            item.removeAttribute('open');
        } else {
            item.setAttribute('open', '');
        }
    });
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements that should animate on scroll
document.querySelectorAll('.service-card, .team-member, .testimonial, .principle').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ============================================
// TEAM PHOTO LAZY LOADING
// ============================================

const teamPhotos = document.querySelectorAll('.team-photo svg');

teamPhotos.forEach(photo => {
    const photoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
                photoObserver.unobserve(entry.target);
            }
        });
    });
    
    photo.style.opacity = '0';
    photo.style.transform = 'scale(0.9)';
    photo.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    photoObserver.observe(photo);
});

// ============================================
// BREADCRUMB NAVIGATION
// ============================================

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--color-sage)';
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// CONTACT PHONE & MAP FUNCTIONALITY
// ============================================

const directionsBtn = document.querySelector('.contact-actions .btn-secondary:nth-of-type(2)');

directionsBtn?.addEventListener('click', () => {
    // In production, this would link to actual location
    // For now, open a maps search for Austin, Texas
    window.open('https://maps.google.com/?q=Austin+Texas+Dental+Office', '_blank');
});

// ============================================
// FORM INPUT FORMATTING
// ============================================

const phoneInput = document.getElementById('phone');

phoneInput?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 6) {
            value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        } else {
            value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
        }
    }
    
    e.target.value = value;
});

// ============================================
// SCROLL TO TOP FUNCTIONALITY
// ============================================

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show scroll to top button when scrolled down
window.addEventListener('scroll', () => {
    const scrollButton = document.getElementById('scroll-to-top');
    if (window.scrollY > 500 && scrollButton) {
        scrollButton.style.display = 'block';
    } else if (scrollButton) {
        scrollButton.style.display = 'none';
    }
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add keyboard navigation for buttons
document.querySelectorAll('.btn, button').forEach(btn => {
    btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
        }
    });
});

// Add focus visible support for older browsers
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============================================
// PERFORMANCE: LAZY LOAD IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// PRINT FRIENDLY FUNCTIONALITY
// ============================================

function printPage() {
    window.print();
}

// ============================================
// ERROR HANDLING & LOGGING
// ============================================

window.addEventListener('error', (e) => {
    console.error('Runtime error:', e.error);
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Lumen Dental website loaded successfully');
    
    // Initialize all interactive components
    handleMobileCTAVisibility();
    updateActiveNavLink();
    
    // Verify all required elements are present
    const requiredElements = [
        'navbar',
        'appointment-modal',
        'appointment-form',
        'services',
        'faq'
    ];
    
    requiredElements.forEach(id => {
        if (!document.getElementById(id)) {
            console.warn(`Element with ID "${id}" not found`);
        }
    });
});

// ============================================
// MOBILE VIEWPORT OPTIMIZATION
// ============================================

// Prevent zoom on input focus on iOS
document.addEventListener('touchstart', function() {});

// Handle orientation change
window.addEventListener('orientationchange', () => {
    // Close mobile menu on orientation change
    if (hamburger?.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu?.classList.remove('active');
    }
});

// ============================================
// PERFORMANCE MONITORING
// ============================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    });
}


// ============================================
// ENHANCED FEATURES: BEFORE/AFTER SLIDER
// ============================================

const beforeAfterSlider = document.querySelector('.before-after-slider');
const beforeAfterDivider = document.getElementById('before-after-divider');

if (beforeAfterSlider && beforeAfterDivider) {
    let isSliding = false;
    
    function handleSlide(e) {
        if (!isSliding) return;
        
        const rect = beforeAfterSlider.getBoundingClientRect();
        let x = (e.type.includes('touch') ? e.touches[0].clientX : e.clientX) - rect.left;
        
        // Clamp x between 0 and width
        x = Math.max(0, Math.min(x, rect.width));
        const percentage = (x / rect.width) * 100;
        
        const beforeImage = beforeAfterSlider.querySelector('.before-after-image.before');
        if (beforeImage) {
            beforeImage.style.clip = ect(0, ${x}px, ${rect.height}px, 0);
        }
        
        beforeAfterDivider.style.left = percentage + '%';
    }
    
    function startSliding() {
        isSliding = true;
    }
    
    function stopSliding() {
        isSliding = false;
    }
    
    beforeAfterSlider.addEventListener('mousedown', startSliding);
    beforeAfterSlider.addEventListener('touchstart', startSliding);
    
    document.addEventListener('mousemove', handleSlide);
    document.addEventListener('touchmove', handleSlide);
    
    document.addEventListener('mouseup', stopSliding);
    document.addEventListener('touchend', stopSliding);
    
    // Initialize
    const rect = beforeAfterSlider.getBoundingClientRect();
    const beforeImage = beforeAfterSlider.querySelector('.before-after-image.before');
    if (beforeImage && rect.width > 0) {
        beforeImage.style.clip = ect(0, ${rect.width / 2}px, ${rect.height}px, 0);
        beforeAfterDivider.style.left = '50%';
    }
}

// ============================================
// ENHANCED FEATURES: ANIMATED COUNTERS
// ============================================

const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const startTime = Date.now();
        const start = 0;
        
        const updateCounter = () => {
            const now = Date.now();
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out-cubic)
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeProgress);
            
            counter.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        updateCounter();
    });
};

// Trigger counter animation when stats section is visible
if ('IntersectionObserver' in window) {
    const statsSection = document.querySelector('.statistics');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        statsObserver.observe(statsSection);
    }
}

// ============================================
// ENHANCED FEATURES: TESTIMONIAL CAROUSEL
// ============================================

const carousel = document.querySelector('.testimonials-carousel');

if (carousel) {
    let currentIndex = 0;
    const items = carousel.querySelectorAll('.carousel-item');
    const dots = carousel.querySelectorAll('.dot');
    const totalItems = items.length;
    let carouselInterval;
    
    function showSlide(index) {
        // Remove active class from all items and dots
        items.forEach(item => item.classList.remove('active', 'prev'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current item and dot
        items[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentIndex = index;
    }
    
    function nextSlide() {
        showSlide((currentIndex + 1) % totalItems);
    }
    
    function prevSlide() {
        showSlide((currentIndex - 1 + totalItems) % totalItems);
    }
    
    function startAutoRotate() {
        carouselInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoRotate() {
        clearInterval(carouselInterval);
    }
    
    // Add click listeners to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopAutoRotate();
            startAutoRotate();
        });
    });
    
    // Pause on hover, resume on leave
    carousel.addEventListener('mouseenter', stopAutoRotate);
    carousel.addEventListener('mouseleave', startAutoRotate);
    
    // Start auto rotation
    startAutoRotate();
    
    // Show first slide
    showSlide(0);
}
