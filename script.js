document.addEventListener('DOMContentLoaded', function() {
    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const messageDiv = document.getElementById('newsletter-message');
            
            // Simulate form submission
            messageDiv.innerHTML = '<div class="alert alert-success">Thank you for subscribing!</div>';
            this.reset();
            
            // Clear message after 5 seconds
            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 5000);
        });
    }
    
    // Recipe rating system
    const ratingStars = document.querySelectorAll('.rating-star');
    if (ratingStars.length > 0) {
        ratingStars.forEach(star => {
            star.addEventListener('click', function() {
                const recipeId = this.dataset.recipeId;
                const rating = this.dataset.rating;
                const messageDiv = document.getElementById('rating-message');
                
                // Simulate rating submission
                messageDiv.innerHTML = '<div class="alert alert-success">Thank you for rating this recipe!</div>';
                
                // Update star display
                ratingStars.forEach(s => {
                    if (s.dataset.rating <= rating) {
                        s.classList.add('text-warning');
                        s.classList.remove('text-muted');
                    } else {
                        s.classList.remove('text-warning');
                        s.classList.add('text-muted');
                    }
                });
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    messageDiv.innerHTML = '';
                }, 5000);
            });
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});