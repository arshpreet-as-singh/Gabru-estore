// Cart functionality
let cartCount = parseInt(localStorage.getItem('cartCount')) || 3;

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = cartCount;
    });
    localStorage.setItem('cartCount', cartCount);
}

function addToCart() {
    cartCount++;
    updateCartCount();
    
    // Show feedback
    showNotification('Product added to cart!');
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #FF6B35, #F77F00);
        color: white;
        padding: 1rem 2rem;
        border-radius: 15px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe fade-in elements when page loads
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in-up').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
    
    // Update cart count on page load
    updateCartCount();
});

// Search functionality
const searchInputs = document.querySelectorAll('.search-bar input');
searchInputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const searchQuery = e.target.value;
            if (searchQuery.trim()) {
                window.location.href = `products.html?search=${encodeURIComponent(searchQuery)}`;
            }
        }
    });
});

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('mobile-active');
}

// Product image gallery for detail page
function initProductGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.querySelector('.main-image');
    
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked thumbnail
            thumb.classList.add('active');
            
            // Update main image (in a real app, this would change the image source)
            mainImage.style.transform = 'scale(0.9)';
            setTimeout(() => {
                mainImage.textContent = thumb.textContent;
                mainImage.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Initialize gallery if on product detail page
if (document.querySelector('.product-gallery')) {
    initProductGallery();
}

// Filter functionality for products page
const filterInputs = document.querySelectorAll('.filter-group input[type="checkbox"]');
filterInputs.forEach(input => {
    input.addEventListener('change', () => {
        // In a real application, this would filter products
        console.log('Filter changed:', input.parentElement.textContent.trim());
    });
});

// Sort functionality
const sortSelect = document.querySelector('.sort-select');
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        // In a real application, this would sort products
        console.log('Sort by:', e.target.value);
    });
}

// Timer countdown for deals page
function initDealsTimer() {
    const timerBoxes = document.querySelectorAll('.timer-value');
    if (timerBoxes.length === 0) return;
    
    let hours = 12;
    let minutes = 34;
    let seconds = 56;
    
    setInterval(() => {
        seconds--;
        
        if (seconds < 0) {
            seconds = 59;
            minutes--;
        }
        
        if (minutes < 0) {
            minutes = 59;
            hours--;
        }
        
        if (hours < 0) {
            hours = 23;
        }
        
        timerBoxes[0].textContent = hours.toString().padStart(2, '0');
        timerBoxes[1].textContent = minutes.toString().padStart(2, '0');
        timerBoxes[2].textContent = seconds.toString().padStart(2, '0');
    }, 1000);
}

// Initialize timer if on deals page
if (document.querySelector('.deals-timer')) {
    initDealsTimer();
}

// Cart quantity controls
function setupQuantityControls() {
    const qtyControls = document.querySelectorAll('.quantity-selector');
    
    qtyControls.forEach(control => {
        const minusBtn = control.querySelector('.qty-btn:first-child');
        const plusBtn = control.querySelector('.qty-btn:last-child');
        const input = control.querySelector('input');
        
        if (minusBtn && plusBtn && input) {
            minusBtn.addEventListener('click', () => {
                let value = parseInt(input.value);
                if (value > 1) {
                    input.value = value - 1;
                }
            });
            
            plusBtn.addEventListener('click', () => {
                let value = parseInt(input.value);
                if (value < 10) {
                    input.value = value + 1;
                }
            });
        }
    });
}

// Initialize quantity controls
setupQuantityControls();

// Remove item from cart
const removeButtons = document.querySelectorAll('.remove-btn');
removeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const cartItem = e.target.closest('.cart-item');
        if (cartItem && confirm('Remove this item from cart?')) {
            cartItem.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                cartItem.remove();
                cartCount--;
                updateCartCount();
                showNotification('Item removed from cart');
            }, 300);
        }
    });
});

// Apply promo code
const applyBtn = document.querySelector('.apply-btn');
if (applyBtn) {
    applyBtn.addEventListener('click', () => {
        const promoInput = document.querySelector('.promo-input');
        const code = promoInput.value.trim().toUpperCase();
        
        if (code === 'SAVE10' || code === 'Gabru2026') {
            showNotification('Promo code applied! 10% discount added.');
        } else if (code) {
            showNotification('Invalid promo code');
        } else {
            showNotification('Please enter a promo code');
        }
    });
}

// Newsletter subscription
const newsletterBtn = document.querySelector('.newsletter-btn');
if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
        const emailInput = document.querySelector('.newsletter-form input');
        const email = emailInput.value.trim();
        
        if (email && email.includes('@')) {
            showNotification('Successfully subscribed to newsletter!');
            emailInput.value = '';
        } else {
            showNotification('Please enter a valid email address');
        }
    });
}

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '↑';
scrollBtn.className = 'scroll-to-top';
scrollBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #FF6B35, #F77F00);
    color: white;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
`;

document.body.appendChild(scrollBtn);

scrollBtn.addEventListener('click', scrollToTop);

// Show/hide scroll button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollBtn.style.opacity = '1';
        scrollBtn.style.pointerEvents = 'auto';
    } else {
        scrollBtn.style.opacity = '0';
        scrollBtn.style.pointerEvents = 'none';
    }
});

// Payment method selection
const paymentOptions = document.querySelectorAll('.payment-option');
const cardDetails = document.getElementById('cardDetails');

paymentOptions.forEach(option => {
    option.addEventListener('click', () => {
        const radio = option.querySelector('input[type="radio"]');
        radio.checked = true;
        
        // Show card details only if card payment is selected
        if (cardDetails) {
            if (option.querySelector('.option-title').textContent.includes('Card')) {
                cardDetails.style.display = 'block';
            } else {
                cardDetails.style.display = 'none';
            }
        }
    });
});

// Form validation
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#FF6B35';
        } else {
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

// Clear filter functionality
const clearFilterBtn = document.querySelector('.filter-clear');
if (clearFilterBtn) {
    clearFilterBtn.addEventListener('click', () => {
        const checkboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
        checkboxes.forEach(cb => cb.checked = false);
        showNotification('Filters cleared');
    });
}

// Add fade-out animation style
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50px);
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// Prevent default form submissions (for demo purposes)
document.addEventListener('submit', (e) => {
    // Allow specific forms that have their own handlers
    if (!e.target.hasAttribute('onsubmit')) {
        e.preventDefault();
    }
});

console.log('Gabru E-commerce site loaded successfully!');
