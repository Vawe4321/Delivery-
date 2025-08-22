// Global variables
let currentSlide = 1;
let isOnline = false;

// DOM elements
const statusToggle = document.getElementById('statusToggle');
const carousel = document.getElementById('carousel');
const dots = document.querySelectorAll('.dot');

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    startCarouselAutoAdvance();
});

// Initialize dashboard
function initializeDashboard() {
    // Set initial state
    updateOnlineStatus(false);
    updateStats('today');
    updateCarouselDots();
    
    // Add smooth scrolling to carousel
    carousel.style.scrollBehavior = 'smooth';
}

// Setup event listeners
function setupEventListeners() {
    // Status toggle
    statusToggle.addEventListener('click', toggleOnlineStatus);
    
    // Carousel touch/swipe support
    let startX = 0;
    let endX = 0;
    
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carousel.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                previousSlide();
            }
        }
    }
}

// Toggle online/offline status
function toggleOnlineStatus() {
    isOnline = !isOnline;
    updateOnlineStatus(isOnline);
    
    if (isOnline) {
        showNotification('You are now online! Start receiving orders.');
        // Simulate order after 3 seconds
        setTimeout(() => {
            showNotification('New order available! Bengaluru Bhavan - ₹20');
        }, 3000);
    } else {
        showNotification('You are now offline.');
    }
}

// Update online status UI
function updateOnlineStatus(online) {
    const toggleBtn = document.getElementById('statusToggle');
    const toggleText = toggleBtn.querySelector('.toggle-text');
    const toggleCircle = toggleBtn.querySelector('.toggle-circle');
    
    if (online) {
        toggleBtn.classList.remove('offline');
        toggleBtn.classList.add('online');
        toggleText.textContent = 'Online';
        toggleCircle.style.backgroundColor = '#27ae60';
    } else {
        toggleBtn.classList.remove('online');
        toggleBtn.classList.add('offline');
        toggleText.textContent = 'Offline';
        toggleCircle.style.backgroundColor = 'white';
    }
}

// Switch between Today and This Week tabs
function switchTab(tab) {
    const tabs = document.querySelectorAll('.tab');
    const stats = document.querySelectorAll('.stat-value');
    
    // Update active tab
    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update stats based on selected tab
    updateStats(tab);
}

// Update statistics based on selected tab
function updateStats(tab) {
    const earningsEl = document.querySelector('.stat-item:nth-child(1) .stat-value');
    const hoursEl = document.querySelector('.stat-item:nth-child(2) .stat-value');
    const ordersEl = document.querySelector('.stat-item:nth-child(3) .stat-value');
    
    if (tab === 'today') {
        earningsEl.textContent = '₹0';
        hoursEl.textContent = '0:00 hrs';
        ordersEl.textContent = '0';
    } else {
        earningsEl.textContent = '₹1,250';
        hoursEl.textContent = '12:30 hrs';
        ordersEl.textContent = '15';
    }
}

// Go online function
function goOnline() {
    if (!isOnline) {
        toggleOnlineStatus();
    }
    showNotification('Looking for orders in your area...');
}

// Update app function
function updateApp() {
    showNotification('Checking for updates...');
    setTimeout(() => {
        showNotification('App is up to date!');
    }, 2000);
}

// Refer friend function
function referFriend() {
    showNotification('Referral feature coming soon!');
}

// Click to refer function
function clickToRefer() {
    showNotification('Opening referral form...');
}

// Go to store function
function goToStore() {
    showNotification('Opening delivery store...');
}

// View all incentives function
function viewAllIncentives() {
    showNotification('Loading all incentives...');
}

// Switch navigation
function switchNav(nav) {
    const navItems = document.querySelectorAll('.nav-item');
    
    // Remove active class from all nav items
    navItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to clicked nav item
    event.currentTarget.classList.add('active');
    
    // Show notification for navigation
    showNotification(`Navigating to ${nav}...`);
}

// Carousel functions
function nextSlide() {
    currentSlide = currentSlide >= 2 ? 1 : currentSlide + 1;
    updateCarousel();
}

function previousSlide() {
    currentSlide = currentSlide <= 1 ? 2 : currentSlide - 1;
    updateCarousel();
}

function currentSlide(slide) {
    currentSlide = slide;
    updateCarousel();
}

function updateCarousel() {
    const slideWidth = carousel.offsetWidth;
    carousel.scrollLeft = (currentSlide - 1) * slideWidth;
    updateCarouselDots();
}

function updateCarouselDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide - 1);
    });
}

// Auto advance carousel
function startCarouselAutoAdvance() {
    setInterval(() => {
        nextSlide();
    }, 5000); // Change slide every 5 seconds
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #333;
        color: white;
        padding: 12px 16px;
        border-radius: 8px;
        z-index: 1000;
        max-width: 90%;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        animation: slideDown 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
    `;
    
    notification.querySelector('button').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        margin-left: 8px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    .notification {
        animation: slideDown 0.3s ease;
    }
`;
document.head.appendChild(style);

// Progress bar animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            const targetWidth = index === 0 ? '0%' : '0%'; // Both at 0% for demo
            bar.style.width = targetWidth;
        }, index * 500);
    });
}

// Initialize progress bars
setTimeout(animateProgressBars, 1000);

// Add hover effects for cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    });
});

// Add click effects for buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// Add navigation click effects
document.querySelectorAll('.nav-item').forEach(navItem => {
    navItem.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// Keyboard navigation for carousel
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        previousSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Touch gesture support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
});

function handleGesture() {
    const threshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > threshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }
}

// Auto-refresh stats every 30 seconds
setInterval(() => {
    // Simulate real-time updates
    const randomEarnings = Math.floor(Math.random() * 50);
    const randomHours = Math.floor(Math.random() * 2);
    const randomOrders = Math.floor(Math.random() * 3);
    
    // Only update if user is online
    if (isOnline) {
        const earningsEl = document.querySelector('.stat-item:nth-child(1) .stat-value');
        const hoursEl = document.querySelector('.stat-item:nth-child(2) .stat-value');
        const ordersEl = document.querySelector('.stat-item:nth-child(3) .stat-value');
        
        if (earningsEl.textContent === '₹0') {
            earningsEl.textContent = `₹${randomEarnings}`;
        }
        if (hoursEl.textContent === '0:00 hrs') {
            hoursEl.textContent = `${randomHours}:${String(randomOrders).padStart(2, '0')} hrs`;
        }
        if (ordersEl.textContent === '0') {
            ordersEl.textContent = randomOrders;
        }
    }
}, 30000);

// Add loading states
function showLoading(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Simulate network requests
function simulateNetworkRequest(callback, delay = 1000) {
    showLoading(document.body);
    setTimeout(() => {
        callback();
        hideLoading(document.body);
    }, delay);
}

// Export functions for global access
window.goOnline = goOnline;
window.updateApp = updateApp;
window.referFriend = referFriend;
window.clickToRefer = clickToRefer;
window.goToStore = goToStore;
window.viewAllIncentives = viewAllIncentives;
window.switchTab = switchTab;
window.switchNav = switchNav;
window.currentSlide = currentSlide; 