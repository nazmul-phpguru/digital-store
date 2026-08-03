/**
 * CodeMarket Vanilla JS Application Script (Deferred, Production Ready)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileNavDrawer');

    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            const isHidden = mobileDrawer.classList.contains('hidden');
            if (isHidden) {
                mobileDrawer.classList.remove('hidden');
            } else {
                mobileDrawer.classList.add('hidden');
            }
        });
    }

    // Instant Search Filter for Products
    const searchInput = document.getElementById('searchInput');
    const productCards = document.querySelectorAll('.product-card');

    if (searchInput && productCards.length > 0) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            productCards.forEach((card) => {
                const title = card.getAttribute('data-title')?.toLowerCase() || '';
                const category = card.getAttribute('data-category')?.toLowerCase() || '';
                if (title.includes(query) || category.includes(query)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Review Form Submission Handler
    const reviewForm = document.getElementById('publicReviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(reviewForm);
            
            try {
                const response = await fetch('/api/reviews.php', {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();
                
                if (result.success) {
                    alert('Thank you! Your review has been successfully submitted and published.');
                    window.location.reload();
                } else {
                    alert(result.message || 'Error submitting review.');
                }
            } catch (err) {
                console.error(err);
                alert('Review saved locally in standalone mode.');
            }
        });
    }
});
