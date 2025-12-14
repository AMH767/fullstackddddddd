
// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('custom-navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Form validation
const validateForm = (form) => {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('border-red-500');
            isValid = false;
        } else {
            field.classList.remove('border-red-500');
        }
    });
    
    return isValid;
};

// Initialize animations on scroll
const initScrollAnimations = () => {
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.fade-in');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load
};
// Initialize testimonials modal
const initTestimonialModal = () => {
    const modal = document.getElementById('testimonial-modal');
    const modalContent = document.getElementById('modal-content');
    const closeBtn = document.getElementById('close-modal');
    
    if (!modal) return;
    
    document.querySelectorAll('.testimonial-card').forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img')?.src || '';
            const text = card.querySelector('p')?.innerHTML || '';
            
            modalContent.innerHTML = `
                ${img ? `<img src="${img}" class="w-full h-auto max-h-[50vh] object-contain rounded-lg">` : ''}
                ${text ? `<div class="text-lg text-gray-700">${text}</div>` : ''}
            `;
            
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            feather.replace();
        });
    });
    
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
};

// Initialize image modal
const initImageModal = () => {
const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        z-index: 2000;
        justify-content: center;
        align-items: center;
        cursor: zoom-out;
    `;
    
    const modalImg = document.createElement('img');
    modalImg.style.maxHeight = '90vh';
    modalImg.style.maxWidth = '90vw';
    modalImg.style.objectFit = 'contain';
    
    modal.appendChild(modalImg);
    document.body.appendChild(modal);

    // Add click handlers for all images in cards
    document.querySelectorAll('.card img, .card [style*="background-image"]').forEach(img => {
        const container = img.closest('.card');
        if (container) {
            container.style.cursor = 'zoom-in';
            container.addEventListener('click', (e) => {
                if (e.target.tagName !== 'A') {
                    const imgUrl = img.src || img.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1');
                    modalImg.src = imgUrl;
                    modal.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                }
            });
        }
    });

    // Close modal
    modal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
};

// Initialize tooltips if needed
const initTooltips = () => {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
};

// Initialize feather icons
const initFeatherIcons = () => {
    feather.replace();
};
document.addEventListener('DOMContentLoaded', function() {
    // Set initial active tab
    document.getElementById('show-masterclasses').classList.add('bg-clay-600', 'text-white');
    document.getElementById('show-masterclasses').classList.remove('bg-white', 'text-clay-700', 'border-clay-300');
    
    initScrollAnimations();
initImageModal();
    initTestimonialModal();
    initTooltips();
    initFeatherIcons();
    // Toggle between master classes and courses
    const masterClassesBtn = document.getElementById('show-masterclasses');
    const coursesBtn = document.getElementById('show-courses');
    const coursesSection = document.getElementById('courses-section');
    const masterClassesSection = document.getElementById('masterclasses-section');
    
    if (masterClassesBtn && coursesBtn && coursesSection && masterClassesSection) {
        masterClassesBtn.addEventListener('click', () => {
            coursesSection.classList.add('hidden');
            masterClassesSection.classList.remove('hidden');
            masterClassesBtn.classList.remove('bg-white', 'text-clay-700', 'border-clay-300');
            masterClassesBtn.classList.add('bg-clay-600', 'text-white');
            coursesBtn.classList.remove('bg-clay-600', 'text-white');
            coursesBtn.classList.add('bg-white', 'text-clay-700', 'border-clay-300');
            feather.replace();
        });

        coursesBtn.addEventListener('click', () => {
            masterClassesSection.classList.add('hidden');
            coursesSection.classList.remove('hidden');
            coursesBtn.classList.remove('bg-white', 'text-clay-700', 'border-clay-300');
            coursesBtn.classList.add('bg-clay-600', 'text-white');
            masterClassesBtn.classList.remove('bg-clay-600', 'text-white');
            masterClassesBtn.classList.add('bg-white', 'text-clay-700', 'border-clay-300');
            feather.replace();
        });
    }

    // Add testimonial-card class to all testimonials
document.querySelectorAll('#testimonials .card').forEach(card => {
        card.classList.add('testimonial-card');
        card.style.cursor = 'pointer';
    });

    // Update section title when toggling
    const sectionTitle = document.getElementById('section-title');
    const toggleBtn = document.getElementById('toggle-courses');
    
    if (toggleBtn && sectionTitle) {
        toggleBtn.addEventListener('click', () => {
            if (sectionTitle.textContent === 'Мастер-классы') {
                sectionTitle.textContent = 'Курсы';
            } else {
                sectionTitle.textContent = 'Мастер-классы';
            }
        });
    }
});
