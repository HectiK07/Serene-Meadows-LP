// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Hero slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (index >= slides.length) currentSlide = 0;
    if (index < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    currentSlide += direction;
    showSlide(currentSlide);
}

function currentSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Auto-advance slider
setInterval(() => {
    currentSlide++;
    showSlide(currentSlide);
}, 5000);

// Contact Modal
function openContactModal() {
    document.getElementById('contactModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeContactModal() {
    document.getElementById('contactModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
window.addEventListener('click', (e) => {
    const modal = document.getElementById('contactModal');
    if (e.target === modal) {
        closeContactModal();
    }
});

// Add click handlers to ALL CTA buttons to open modal
document.addEventListener('DOMContentLoaded', () => {
    // Select all CTA buttons across the page
    const allCTAButtons = document.querySelectorAll('.cta-btn, .cta-primary, .cta-secondary, .cta-outline');
    
    allCTAButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Don't prevent default for form submit buttons
            if (button.type !== 'submit') {
                e.preventDefault();
                openContactModal();
            }
        });
    });
    
    console.log(`✓ ${allCTAButtons.length} CTA buttons configured to open enquiry form`);
});

// Gallery Modal
const galleryImages = [
    'https://images.unsplash.com/photo-1738168251394-9241984c8292',
    'https://images.unsplash.com/photo-1738168246881-40f35f8aba0a',
    'https://images.unsplash.com/photo-1668089677938-b52086753f77',
    'https://images.unsplash.com/photo-1600489000125-0345b89df4a6',
    'https://images.unsplash.com/photo-1738168273959-952fdc961991',
    'https://images.unsplash.com/photo-1738168279272-c08d6dd22002'
];

let currentGalleryIndex = 0;

function openGallery(index) {
    currentGalleryIndex = index;
    const modal = document.getElementById('galleryModal');
    const img = document.getElementById('galleryModalImg');
    img.src = galleryImages[index];
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    document.getElementById('galleryModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function navigateGallery(direction) {
    currentGalleryIndex += direction;
    if (currentGalleryIndex >= galleryImages.length) currentGalleryIndex = 0;
    if (currentGalleryIndex < 0) currentGalleryIndex = galleryImages.length - 1;
    document.getElementById('galleryModalImg').src = galleryImages[currentGalleryIndex];
}

// Close gallery modal on outside click
window.addEventListener('click', (e) => {
    const modal = document.getElementById('galleryModal');
    if (e.target === modal) {
        closeGalleryModal();
    }
});

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    console.log('Form submitted:', data);
    
    // Show success message
    alert('Thank you for your interest! Our team will contact you within 24 hours.');
    
    // Reset form
    e.target.reset();
});

// Modal Form Submission
document.getElementById('modalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    console.log('Visit scheduled:', data);
    
    // Show success message
    alert('Your visit has been scheduled! We will call you to confirm the details.');
    
    // Close modal and reset form
    closeContactModal();
    e.target.reset();
});

// Download Brochure
function downloadBrochure() {
    alert('Brochure download will start shortly. Thank you for your interest!');
    console.log('Brochure download requested');
}

// View Floor Plan
function viewFloorPlan(type) {
    alert(`Viewing ${type.toUpperCase()} floor plan. In production, this would open a PDF or image.`);
    console.log('Floor plan requested:', type);
}

// View Map
function viewMap() {
    alert('Opening map in new window. In production, this would integrate with Google Maps.');
    console.log('Map view requested');
}

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const nav = document.getElementById('nav');

mobileMenuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.highlight-card, .config-card, .amenity-item, .gallery-item, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Add active state to current navigation
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialize
console.log('Serene Meadows Estate - Landing Page Loaded');