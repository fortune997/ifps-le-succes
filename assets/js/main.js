// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    if (!menuBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
        mobileMenu.classList.add('hidden');
    }
});

// Simple image gallery (to be enhanced)
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // For now, just log - can be extended to open a modal
            console.log('Image clicked:', this.src);
        });
    });
}

// Form validation for contact page
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        if (!name) {
            showError('name', 'Le nom est requis');
            isValid = false;
        }
        
        if (!phone) {
            showError('phone', 'Le téléphone est requis');
            isValid = false;
        }
        
        if (!email) {
            showError('email', 'L\'email est requis');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Email invalide');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            alert('Formulaire envoyé avec succès ! Nous vous contacterons bientôt.');
            contactForm.reset();
            
            // In real implementation, send to backend
            // fetch('/api/contact', { method: 'POST', body: new FormData(contactForm) })
        }
    });
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.createElement('p');
    error.className = 'error-message text-red-600 text-sm mt-1';
    error.textContent = message;
    field.parentNode.appendChild(error);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// WhatsApp integration
function initWhatsAppButtons() {
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const phone = this.getAttribute('data-phone') || '+237679409853';
            const text = encodeURIComponent("Bonjour, je suis intéressé par une formation à l'IFPS Le Succès");
            window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initGallery();
    initFormValidation();
    initWhatsAppButtons();
    
    // Add current year to footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});