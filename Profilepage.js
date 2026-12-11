document.addEventListener('DOMContentLoaded', () => {
    // Animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    document.querySelectorAll('.about, .projects, .skills, .contact').forEach(el => {
        observer.observe(el);
    });

    // Form submission helper for Bootstrap form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission
            
            // Get form data
            const formData = new FormData(contactForm);
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
            submitBtn.disabled = true;
            
            // Send form data using fetch API
            fetch('contact.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Show result message
                const alertDiv = document.createElement('div');
                alertDiv.className = `alert ${data.status === 'success' ? 'alert-success' : 'alert-danger'} mt-3`;
                alertDiv.setAttribute('role', 'alert');
                alertDiv.textContent = data.message;
                
                // Insert after the form
                contactForm.parentNode.insertBefore(alertDiv, contactForm.nextSibling);
                
                // Scroll to message
                alertDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Clear form if successful
                if (data.status === 'success') {
                    contactForm.reset();
                }
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    alertDiv.remove();
                }, 5000);
            })
            .catch(error => {
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Show error message
                const alertDiv = document.createElement('div');
                alertDiv.className = 'alert alert-danger mt-3';
                alertDiv.setAttribute('role', 'alert');
                alertDiv.textContent = 'There was an error sending your message. Please try again.';
                
                contactForm.parentNode.insertBefore(alertDiv, contactForm.nextSibling);
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    alertDiv.remove();
                }, 5000);
            });
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add scroll event listener to change header style on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    console.log('Portfolio website loaded successfully.');
});
