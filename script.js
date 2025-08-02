// Animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                
                // Animate child elements with delay
                const cards = entry.target.querySelectorAll('.service-card, .feature, .testimonial-card, .stat');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('show');
                    }, index * 100);
                });
            }
        });
    }, {
        threshold: 0.1
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });

    // Contact Form Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    const contactBtn = document.getElementById('contact-btn');
    const contactForm = document.getElementById('contact-form');
    const closeModal = document.querySelector('.close-modal');
    
    if (contactBtn && contactForm) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            contactForm.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            contactForm.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === contactForm) {
            contactForm.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});

// Form submission handling for contact page
document.addEventListener('DOMContentLoaded', function() {
    const contactPageForm = document.getElementById('contactPageForm');
    
    if (contactPageForm) {
        contactPageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would normally send the form data to your server
            // For demo purposes, we'll just show an alert
            alert('Thank you for your message! We will contact you soon.');
            contactPageForm.reset();
            
            // In a real implementation, you would use fetch() or AJAX to submit the form
            /*
            const formData = new FormData(contactPageForm);
            fetch('/submit-contact', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                contactPageForm.reset();
            })
            .catch(error => {
                console.error('Error:', error);
                alert('There was an error submitting your form. Please try again.');
            });
            */
        });
    }
  
});
});