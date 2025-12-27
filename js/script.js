// ============================================
// DOM Content Loaded
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Ensure order confirmation page is hidden on initial load
    const orderConfirmationPage = document.getElementById('page-order-confirmation');
    if (orderConfirmationPage) {
        orderConfirmationPage.hidden = true;
    }
    
    initializePageNavigation();
    initializeRoomService();
    initializeFacilities();
    initializeTours();
    initializeFeedback();
    initializeEmergency();
    initializeChat();
    initializeDarkMode();
    initializeAccessibility();
    initializeDashboard();
    initializePromotions();
    updateCartBadge();
    updateOrdersBadge();
    updateBookingsBadge();
    updatePromotionsBadge();
    updateToursBadge();
    updateFeedbackBadge();
    updateEmergencyBadge();
    // Initial dashboard update
    updateDashboard();
});

// ============================================
// Card Links - Close modals on navigation
// ============================================
function initializeCardLinks() {
    const cardLinks = document.querySelectorAll('.service-card .card-link, .card-link');
    
    cardLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // If it's a hash link, close modals first
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                closeAllModals();
            }
        });
    });
}

// ============================================
// Navigation Functions
// ============================================
function initializeNavigation() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                
                // Close any open modals first
                closeAllModals();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.main-header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    if (mainNav.classList.contains('active')) {
                        mobileMenuToggle.setAttribute('aria-expanded', 'false');
                        mainNav.classList.remove('active');
                    }
                }
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth < 1024) {
            if (!mainNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                if (mainNav.classList.contains('active')) {
                    mobileMenuToggle.setAttribute('aria-expanded', 'false');
                    mainNav.classList.remove('active');
                }
            }
        }
    });
}

// ============================================
// Page Navigation System
// ============================================
function initializePageNavigation() {
    // Show dashboard by default
    showPage('dashboard');
    
    // Service card navigation
    const serviceCards = document.querySelectorAll('.service-card[data-page]');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });
    
    // Assistance card navigation
    const assistanceCards = document.querySelectorAll('.assistance-card[data-page]');
    assistanceCards.forEach(card => {
        card.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });
    
    // Back buttons
    const backButtons = document.querySelectorAll('.back-button');
    backButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-back') || 'dashboard';
            showPage(targetPage);
        });
    });
    
    // Bottom navigation
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item[data-page]');
    bottomNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });
    
    // Header navigation
    const headerNavLinks = document.querySelectorAll('.header-nav-link[data-page]');
    headerNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
                // Update active state
                headerNavLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

function showPage(pageId) {
    // Close all modals first
    closeAllModals();
    
    // Hide all pages
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
        page.classList.remove('active');
        // Hide order confirmation page when navigating away (unless it's the target)
        if (pageId !== 'order-confirmation' && page.id === 'page-order-confirmation') {
            page.hidden = true;
            page.style.display = 'none';
        }
    });
    
    // Show target page
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        targetPage.hidden = false;
        // Only set display for order confirmation page
        if (pageId === 'order-confirmation') {
            targetPage.style.display = 'flex';
        } else {
            targetPage.style.display = '';
        }
        targetPage.classList.add('active');
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Update bottom nav
        updateBottomNav(pageId);
        
        // Update dashboard if on dashboard page
        if (pageId === 'dashboard' || pageId === 'user-dashboard') {
            updateDashboard();
            // Also update promotions display on promotions page
        } else if (pageId === 'promotions') {
            updatePromotionsDisplay();
        }
    }
}

// Make showPage globally accessible
window.showPage = showPage;

function updateBottomNav(activePage) {
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item[data-page]');
    bottomNavItems.forEach(item => {
        const itemPage = item.getAttribute('data-page');
        if (itemPage === activePage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Update header navigation
    const headerNavLinks = document.querySelectorAll('.header-nav-link[data-page]');
    headerNavLinks.forEach(link => {
        const linkPage = link.getAttribute('data-page');
        if (linkPage === activePage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function updateChatNavState(isOpen) {
    const chatTriggerNav = document.getElementById('chatTriggerNav');
    if (chatTriggerNav) {
        if (isOpen) {
            chatTriggerNav.classList.add('active');
        } else {
            chatTriggerNav.classList.remove('active');
        }
    }
}

// Helper function to close all modals and overlays
function closeAllModals() {
    const tourModal = document.getElementById('tourModal');
    const chatWidget = document.getElementById('chatWidget');
    const itemDetailModal = document.getElementById('itemDetailModal');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartSidebarOverlay');
    const bookingModal = document.getElementById('facilityBookingModal');
    
    // Close tour modal
    if (tourModal && !tourModal.hidden) {
        tourModal.hidden = true;
    }
    
    // Close item detail modal
    if (itemDetailModal && !itemDetailModal.hidden) {
        itemDetailModal.hidden = true;
    }
    
    // Close booking modal
    if (bookingModal && !bookingModal.hidden) {
        bookingModal.hidden = true;
    }
    
    // Close cart sidebar
    if (cartSidebar && !cartSidebar.hidden) {
        closeCart();
    }
    
    // Close chat widget
    if (chatWidget && !chatWidget.hidden) {
        chatWidget.hidden = true;
    }
    
    // Reset body overflow
    document.body.style.overflow = '';
}

// ============================================
// Room Service Functions
// ============================================
// Load cart from localStorage or initialize empty array
let shoppingCart = JSON.parse(localStorage.getItem('hotelShoppingCart')) || [];
let facilityBookings = JSON.parse(localStorage.getItem('hotelFacilityBookings')) || [];
let orderHistory = JSON.parse(localStorage.getItem('hotelOrderHistory')) || [];
let claimedPromotions = JSON.parse(localStorage.getItem('hotelClaimedPromotions')) || [];

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('hotelShoppingCart', JSON.stringify(shoppingCart));
    updateCartBadge();
}

// Save bookings to localStorage
function saveBookingsToStorage() {
    localStorage.setItem('hotelFacilityBookings', JSON.stringify(facilityBookings));
    updateBookingsBadge();
}

// Save order history to localStorage
function saveOrderHistoryToStorage() {
    localStorage.setItem('hotelOrderHistory', JSON.stringify(orderHistory));
    updateOrdersBadge();
}
let currentCategory = 'food';

const menuItems = {
    food: [
        { 
            id: 'breakfast', 
            name: 'Continental Breakfast', 
            description: 'Fresh pastries, fruits & coffee',
            details: 'A delightful morning spread featuring freshly baked pastries, seasonal fruits, premium coffee, and orange juice. Perfect for starting your day right.',
            price: 18,
            image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop&q=80',
            prepTime: '15-20 min',
            calories: '450 cal'
        },
        { 
            id: 'club-sandwich', 
            name: 'Club Sandwich', 
            description: 'Triple-decker with fries',
            details: 'Classic triple-decker sandwich with roasted turkey, crispy bacon, fresh lettuce, tomato, and mayo. Served with golden fries.',
            price: 15,
            image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=300&fit=crop&q=80',
            prepTime: '20-25 min',
            calories: '680 cal'
        },
        { 
            id: 'caesar-salad', 
            name: 'Caesar Salad', 
            description: 'Fresh romaine & parmesan',
            details: 'Crisp romaine lettuce with homemade Caesar dressing, shaved parmesan, croutons, and anchovies. A fresh and healthy choice.',
            price: 12,
            image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop&q=80',
            prepTime: '10-15 min',
            calories: '320 cal'
        },
        { 
            id: 'grilled-salmon', 
            name: 'Grilled Salmon', 
            description: 'Fresh Atlantic salmon with vegetables',
            details: 'Premium Atlantic salmon grilled to perfection, served with seasonal roasted vegetables and lemon butter sauce.',
            price: 28,
            image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&q=80',
            prepTime: '25-30 min',
            calories: '520 cal'
        },
        { 
            id: 'ribeye-steak', 
            name: 'Ribeye Steak', 
            description: 'Premium cut with mashed potatoes',
            details: 'Prime ribeye steak cooked to your preference, served with creamy mashed potatoes, grilled asparagus, and red wine reduction.',
            price: 35,
            image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80',
            prepTime: '30-35 min',
            calories: '850 cal'
        },
        { 
            id: 'gourmet-burger', 
            name: 'Gourmet Burger', 
            description: 'Angus beef with special sauce',
            details: 'Premium Angus beef patty with aged cheddar, crispy bacon, caramelized onions, lettuce, tomato, and our signature sauce. Served with fries.',
            price: 16,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&q=80',
            prepTime: '20-25 min',
            calories: '720 cal'
        }
    ],
    drinks: [
        { 
            id: 'premium-coffee', 
            name: 'Premium Coffee', 
            description: 'Freshly brewed specialty coffee',
            details: 'Single-origin coffee beans, freshly ground and brewed to perfection. Available hot or iced. Served with cream and sugar on the side.',
            price: 6,
            image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop&q=80',
            prepTime: '5-10 min',
            calories: '5 cal'
        },
        { 
            id: 'herbal-tea', 
            name: 'Herbal Tea Selection', 
            description: 'Assorted premium tea blends',
            details: 'Choose from our selection of premium herbal teas: chamomile, peppermint, green tea, or our special house blend. Served with honey and lemon.',
            price: 5,
            image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&h=600&fit=crop&q=90',
            prepTime: '5-8 min',
            calories: '2 cal'
        },
        { 
            id: 'orange-juice', 
            name: 'Fresh Orange Juice', 
            description: 'Freshly squeezed orange juice',
            details: '100% fresh orange juice, squeezed daily. Rich in vitamin C and served chilled. Available in small or large size.',
            price: 4,
            image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop&q=80',
            prepTime: '5 min',
            calories: '110 cal'
        },
        { 
            id: 'house-wine', 
            name: 'House Wine', 
            description: 'Red or white wine selection',
            details: 'Premium house wine selection. Choose from our curated red or white wine options. Served at perfect temperature.',
            price: 12,
            image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop&q=80',
            prepTime: '5 min',
            calories: '125 cal'
        },
        { 
            id: 'signature-cocktail', 
            name: 'Signature Cocktail', 
            description: 'Hotel special mixed drink',
            details: 'Our bartender\'s special creation featuring premium spirits, fresh ingredients, and a unique twist. A must-try experience.',
            price: 14,
            image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop&q=80',
            prepTime: '8-10 min',
            calories: '180 cal'
        },
        { 
            id: 'bottled-water', 
            name: 'Bottled Water', 
            description: 'Premium spring water',
            details: 'Premium natural spring water, sourced from pristine mountain springs. Available in 500ml or 1L bottles.',
            price: 3,
            image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=300&fit=crop&q=80',
            prepTime: '2 min',
            calories: '0 cal'
        }
    ],
    housekeeping: [
        { 
            id: 'extra-towels', 
            name: 'Extra Towels', 
            description: 'Fresh bath towels',
            details: 'Additional plush bath towels delivered to your room. Available in various sizes. Delivered within 15 minutes.',
            price: 0,
            image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop&q=80',
            prepTime: '10-15 min',
            calories: null
        },
        { 
            id: 'extra-pillows', 
            name: 'Extra Pillows', 
            description: 'Comfortable hotel pillows',
            details: 'Additional premium pillows for enhanced comfort. Choose from soft, medium, or firm support. Delivered promptly.',
            price: 0,
            image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400&h=300&fit=crop&q=80',
            prepTime: '10-15 min',
            calories: null
        },
        { 
            id: 'extra-blanket', 
            name: 'Extra Blanket', 
            description: 'Warm cozy blanket',
            details: 'Additional warm and cozy blanket for your comfort. Perfect for cooler nights or extra warmth.',
            price: 0,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&q=80',
            prepTime: '10-15 min',
            calories: null
        },
        { 
            id: 'toiletries', 
            name: 'Toiletries', 
            description: 'Premium bathroom amenities',
            details: 'Complete set of premium bathroom amenities including shampoo, conditioner, body wash, lotion, and dental kit.',
            price: 0,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=300&fit=crop&q=80',
            prepTime: '10-15 min',
            calories: null
        },
        { 
            id: 'room-cleaning', 
            name: 'Room Cleaning', 
            description: 'Full room cleaning service',
            details: 'Comprehensive room cleaning service including bed making, bathroom refresh, trash removal, and fresh linens. Available on request.',
            price: 0,
            image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop&q=80',
            prepTime: '30-45 min',
            calories: null
        },
        { 
            id: 'turn-down', 
            name: 'Turn-Down Service', 
            description: 'Evening turn-down service',
            details: 'Evening turn-down service includes bed preparation, lighting adjustment, and a small treat. Available from 6 PM to 10 PM.',
            price: 0,
            image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop&q=80',
            prepTime: '15-20 min',
            calories: null
        }
    ]
};

let currentView = 'grid'; // 'grid' or 'list'

function initializeRoomService() {
    // Initialize tabs
    const tabs = document.querySelectorAll('.room-service-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            switchCategory(category);
            
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Initialize view toggle
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const container = document.getElementById('menuItemsContainer');
    
    if (gridViewBtn) {
        gridViewBtn.addEventListener('click', function() {
            currentView = 'grid';
            if (container) {
                container.setAttribute('data-view', 'grid');
            }
            gridViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
            // Re-render items with new view
            switchCategory(currentCategory);
        });
    }
    
    if (listViewBtn) {
        listViewBtn.addEventListener('click', function() {
            currentView = 'list';
            if (container) {
                container.setAttribute('data-view', 'list');
            }
            listViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
            // Re-render items with new view
            switchCategory(currentCategory);
        });
    }

    // Load initial category
    switchCategory('food');

    // Cart button
    const cartButton = document.getElementById('cartButton');
    if (cartButton) {
        cartButton.addEventListener('click', openCart);
    }

    // Cart modal close
    const cartModalClose = document.getElementById('cartModalClose');
    if (cartModalClose) {
        cartModalClose.addEventListener('click', closeCart);
    }

    // Place order button
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', placeOrder);
    }

    // Item detail modal
    initializeItemDetailModal();

    // Update cart badge on page load
    updateCartBadge();
}

function switchCategory(category) {
    currentCategory = category;
    const container = document.getElementById('menuItemsContainer');
    if (!container) return;

    const items = menuItems[category] || [];
    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = '<p class="no-items">No items available in this category.</p>';
        return;
    }

    items.forEach(item => {
        const card = createMenuItemCard(item);
        container.appendChild(card);
    });
}

function createMenuItemCard(item) {
    const card = document.createElement('article');
    card.className = 'menu-item-card';
    
    // Ensure image URL is properly set with fallback
    const imageUrl = item.image || 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&h=600&fit=crop&q=90';
    
    // Determine if list or grid view
    const isListView = currentView === 'list';
    
    if (isListView) {
        card.innerHTML = `
            <div class="menu-item-image-list" style="background-image: url('${imageUrl}'); background-size: cover; background-position: center; background-repeat: no-repeat;">
                <div class="menu-item-overlay"></div>
            </div>
            <div class="menu-item-content-list">
                <div class="menu-item-header-list">
                    <h3 class="menu-item-name">${item.name}</h3>
                    <span class="menu-item-price">${item.price === 0 ? 'Free' : '$' + item.price}</span>
                </div>
                <p class="menu-item-description">${item.description}</p>
                ${item.prepTime ? `<div class="menu-item-meta"><i class="fas fa-clock"></i> ${item.prepTime}</div>` : ''}
                <div class="menu-item-footer-list">
                    <button class="btn btn-view-details" data-item-id="${item.id}" aria-label="View details">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                    <button class="btn btn-add" data-item-id="${item.id}" aria-label="Add ${item.name}">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        `;
    } else {
        card.innerHTML = `
            <div class="menu-item-image" style="background-image: url('${imageUrl}'); background-size: cover; background-position: center; background-repeat: no-repeat;">
                <div class="menu-item-overlay"></div>
            </div>
            <div class="menu-item-content">
                <h3 class="menu-item-name">${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                ${item.prepTime ? `<div class="menu-item-meta"><i class="fas fa-clock"></i> ${item.prepTime}</div>` : ''}
                <div class="menu-item-footer">
                    <span class="menu-item-price">${item.price === 0 ? 'Free' : '$' + item.price}</span>
                    <button class="btn btn-add" data-item-id="${item.id}" aria-label="Add ${item.name}">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        `;
    }

    // Add click handlers
    const addBtn = card.querySelector('.btn-add');
    addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(item, 1);
        // Prevent body scroll lock
        document.body.style.overflow = '';
    });

    // View details button (if exists)
    const viewDetailsBtn = card.querySelector('.btn-view-details');
    if (viewDetailsBtn) {
        viewDetailsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showItemDetail(item);
        });
    }

    // View details on card click (for grid view)
    if (!isListView) {
        card.addEventListener('click', () => {
            showItemDetail(item);
        });
    }

    return card;
}

function addToCart(item, quantity = 1) {
    const existingItem = shoppingCart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        shoppingCart.push({
            ...item,
            quantity: quantity
        });
    }
    saveCartToStorage();

    updateCartBadge();
    showCartNotification();
    
    // Ensure body scroll is not locked after adding to cart
    setTimeout(() => {
        if (!document.getElementById('itemDetailModal')?.hidden && !document.getElementById('cartModal')?.hidden) {
            // Only lock if modal is open
        } else {
            document.body.style.overflow = '';
        }
    }, 100);
}

function removeFromCart(itemId) {
    shoppingCart = shoppingCart.filter(item => item.id !== itemId);
    saveCartToStorage();
    updateCartBadge();
    renderCart();
}

function updateCartQuantity(itemId, newQuantity) {
    const item = shoppingCart.find(cartItem => cartItem.id === itemId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = newQuantity;
            saveCartToStorage();
            renderCart();
            updateCartBadge();
        }
    }
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = shoppingCart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function showCartNotification() {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = '<i class="fas fa-check"></i> Added to cart';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function openCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartSidebarOverlay');
    if (cartSidebar && cartOverlay) {
        renderCart();
        cartSidebar.hidden = false;
        cartOverlay.hidden = false;
        // Lock scroll on mobile
        if (window.innerWidth <= 768) {
            document.body.style.overflow = 'hidden';
        }
        // Add active class for animation
        setTimeout(() => {
            cartSidebar.classList.add('active');
            cartOverlay.classList.add('active');
        }, 10);
    }
}

function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartSidebarOverlay');
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        setTimeout(() => {
            cartSidebar.hidden = true;
            cartOverlay.hidden = true;
            document.body.style.overflow = '';
        }, 300);
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const emptyCart = document.getElementById('emptyCart');

    if (!cartItems) return;

    if (shoppingCart.length === 0) {
        cartItems.innerHTML = '';
        if (emptyCart) {
            cartItems.appendChild(emptyCart);
        }
        if (cartFooter) {
            cartFooter.hidden = true;
        }
        return;
    }

    if (emptyCart) {
        emptyCart.style.display = 'none';
    }
    if (cartFooter) {
        cartFooter.hidden = false;
    }

    cartItems.innerHTML = '';
    let total = 0;

    shoppingCart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-description">${item.description}</p>
                <div class="cart-item-price">$${item.price}</div>
            </div>
            <div class="cart-item-controls">
                <div class="cart-quantity-selector">
                    <button class="cart-qty-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" aria-label="Decrease">-</button>
                    <span class="cart-qty-value">${item.quantity}</span>
                    <button class="cart-qty-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" aria-label="Increase">+</button>
                </div>
                <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                <button class="cart-remove-btn" onclick="removeFromCart('${item.id}')" aria-label="Remove">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    const cartTotal = document.getElementById('cartTotal');
    if (cartTotal) {
        cartTotal.textContent = '$' + total.toFixed(2);
    }
}

function placeOrder() {
    if (shoppingCart.length === 0) {
        // Show a better notification instead of alert
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.style.background = 'var(--color-error)';
        notification.innerHTML = '<i class="fas fa-exclamation-circle"></i> Your cart is empty!';
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2000);
        return;
    }

    // Calculate total
    const total = shoppingCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Show confirmation page
    showOrderConfirmation(shoppingCart, total);

    // Save order to history
    const orderData = {
        id: Date.now(),
        items: [...shoppingCart],
        total: total,
        date: new Date().toISOString(),
        status: 'confirmed'
    };
    orderHistory.unshift(orderData);
    saveOrderHistoryToStorage();
    
    // Clear cart
    shoppingCart = [];
    saveCartToStorage();
    updateCartBadge();
    updateDashboard();
    closeCart();
}

function showOrderConfirmation(items, total) {
    const confirmationPage = document.getElementById('page-order-confirmation');
    const confirmationDetails = document.getElementById('confirmationDetails');

    if (confirmationDetails) {
        let html = '<div class="order-summary">';
        items.forEach(item => {
            html += `
                <div class="order-item">
                    <span class="order-item-name">${item.name} x${item.quantity}</span>
                    <span class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `;
        });
        html += `
            <div class="order-total-row">
                <span class="order-total-label">Total:</span>
                <span class="order-total-amount">$${total.toFixed(2)}</span>
            </div>
        `;
        html += '</div>';
        confirmationDetails.innerHTML = html;
    }

    if (confirmationPage) {
        // Ensure confirmation page is visible
        confirmationPage.hidden = false;
        confirmationPage.style.display = 'flex';
        showPage('order-confirmation');
    }
}

function initializeItemDetailModal() {
    const modal = document.getElementById('itemDetailModal');
    const closeBtn = document.getElementById('itemModalClose');
    let currentItem = null;
    let currentQuantity = 1;

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (modal) {
                modal.hidden = true;
                document.body.style.overflow = '';
            }
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.hidden = true;
                document.body.style.overflow = '';
            }
        });

        // Quantity controls
        const decreaseBtn = document.getElementById('decreaseQty');
        const increaseBtn = document.getElementById('increaseQty');
        const qtyValue = document.getElementById('qtyValue');
        const addToCartBtn = document.getElementById('addToCartBtn');

        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', () => {
                if (currentQuantity > 1) {
                    currentQuantity--;
                    if (qtyValue) qtyValue.textContent = currentQuantity;
                }
            });
        }

        if (increaseBtn) {
            increaseBtn.addEventListener('click', () => {
                currentQuantity++;
                if (qtyValue) qtyValue.textContent = currentQuantity;
            });
        }

        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                if (currentItem) {
                    addToCart(currentItem, currentQuantity);
                    if (modal) {
                        modal.hidden = true;
                        document.body.style.overflow = '';
                    }
                }
            });
        }
    }

    window.showItemDetail = function(item) {
        currentItem = item;
        currentQuantity = 1;

        const modal = document.getElementById('itemDetailModal');
        const image = document.getElementById('itemDetailImage');
        const title = document.getElementById('itemModalTitle');
        const description = document.getElementById('itemDetailDescription');
        const price = document.getElementById('itemDetailPrice');
        const qtyValue = document.getElementById('qtyValue');

        if (image) {
            const imageUrl = item.image || 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&h=600&fit=crop&q=90';
            image.style.backgroundImage = `url('${imageUrl}')`;
            image.style.backgroundSize = 'cover';
            image.style.backgroundPosition = 'center';
            image.style.backgroundRepeat = 'no-repeat';
        }
        if (title) title.textContent = item.name;
        
        // Show full details if available
        if (description) {
            description.innerHTML = `
                <p class="item-detail-main">${item.description}</p>
                ${item.details ? `<p class="item-detail-full">${item.details}</p>` : ''}
                ${item.prepTime ? `<div class="item-detail-info"><i class="fas fa-clock"></i> <span>Prep Time: ${item.prepTime}</span></div>` : ''}
                ${item.calories ? `<div class="item-detail-info"><i class="fas fa-fire"></i> <span>Calories: ${item.calories}</span></div>` : ''}
            `;
        }
        
        if (price) price.textContent = item.price === 0 ? 'Free' : '$' + item.price;
        if (qtyValue) qtyValue.textContent = '1';

        if (modal) {
            modal.hidden = false;
            // Only lock scroll on mobile if needed
            if (window.innerWidth <= 768) {
                document.body.style.overflow = 'hidden';
            }
        }
    };
}

// Make functions globally available
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

// ============================================
// Facilities Functions (Tabs & Accordion)
// ============================================
function initializeFacilities() {
    // Facility Accordion functionality
    const facilityHeaders = document.querySelectorAll('.facility-accordion-header');

    facilityHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const content = document.getElementById(this.getAttribute('aria-controls'));
            const arrow = this.querySelector('.facility-arrow i');

            // Toggle current accordion
            this.setAttribute('aria-expanded', !isExpanded);
            if (content) {
                content.hidden = isExpanded;
            }

            // Update arrow icon
            if (arrow) {
                if (isExpanded) {
                    arrow.classList.remove('fa-chevron-up');
                    arrow.classList.add('fa-chevron-down');
                } else {
                    arrow.classList.remove('fa-chevron-down');
                    arrow.classList.add('fa-chevron-up');
                }
            }
        });

        // Keyboard support
        header.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Book Now buttons
    const bookButtons = document.querySelectorAll('.facility-book-btn, .service-book-btn');
    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const facility = this.getAttribute('data-facility');
            const service = this.getAttribute('data-service');
            openBookingModal(facility, service);
        });
    });

    // View Menu button
    const menuButton = document.querySelector('.facility-menu-btn');
    if (menuButton) {
        menuButton.addEventListener('click', function(e) {
            e.stopPropagation();
            // Could open a menu modal or navigate to room service
            showPage('room-service');
        });
    }

    // Booking modal
    initializeBookingModal();
}

function openBookingModal(facility, service = '') {
    const modal = document.getElementById('facilityBookingModal');
    const facilityInput = document.getElementById('bookingFacility');
    const serviceInput = document.getElementById('bookingService');
    const title = document.getElementById('bookingModalTitle');
    const subtitle = document.getElementById('bookingSubtitle');
    const icon = document.getElementById('bookingIcon');

    if (!modal) return;

    // Set facility name
    const facilityNames = {
        'restaurant': 'Restaurant',
        'spa': 'Spa & Wellness',
        'pool': 'Swimming Pool',
        'fitness': 'Fitness Center',
        'business': 'Business Center',
        'conference': 'Conference Room',
        'laundry': 'Laundry Service'
    };

    const facilityName = facilityNames[facility] || facility;
    if (facilityInput) facilityInput.value = facilityName;
    if (serviceInput) serviceInput.value = service || '';
    if (title) title.textContent = `Book ${facilityName}`;
    if (subtitle) subtitle.textContent = service ? `Reserve: ${service}` : 'Reserve your preferred time slot';

    // Update icon based on facility
    if (icon) {
        const icons = {
            'restaurant': 'fa-utensils',
            'spa': 'fa-spa',
            'pool': 'fa-swimming-pool',
            'fitness': 'fa-dumbbell',
            'business': 'fa-briefcase',
            'conference': 'fa-users',
            'laundry': 'fa-tshirt'
        };
        icon.className = `fas ${icons[facility] || 'fa-calendar-check'}`;
    }

    // Set minimum date to today
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Ensure form is visible and success message is hidden
    const form = document.getElementById('facilityBookingForm');
    const successMsg = document.getElementById('bookingSuccess');
    
    if (form) {
        form.style.display = 'block';
        form.reset();
    }
    if (successMsg) {
        successMsg.hidden = true;
    }
    
    modal.hidden = false;
    if (window.innerWidth <= 768) {
        document.body.style.overflow = 'hidden';
    }
    
    // Focus on first input field
    setTimeout(() => {
        if (dateInput) {
            dateInput.focus();
        }
    }, 100);
}

function initializeBookingModal() {
    const modal = document.getElementById('facilityBookingModal');
    const closeBtn = document.getElementById('bookingModalClose');
    const form = document.getElementById('facilityBookingForm');
    const successMsg = document.getElementById('bookingSuccess');

    if (!modal || !form) {
        console.error('Booking modal or form not found');
        return;
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (modal) {
                modal.hidden = true;
                document.body.style.overflow = '';
                // Reset form when closing
                form.reset();
                form.style.display = 'block';
                if (successMsg) {
                    successMsg.hidden = true;
                }
            }
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.hidden = true;
                document.body.style.overflow = '';
                // Reset form when closing
                form.reset();
                form.style.display = 'block';
                if (successMsg) {
                    successMsg.hidden = true;
                }
            }
        });
    }

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();

        // Validate required fields manually
        const facilityInput = form.querySelector('#bookingFacility');
        const facility = facilityInput ? facilityInput.value.trim() : '';
        const date = form.querySelector('#bookingDate').value;
        const time = form.querySelector('#bookingTime').value;
        const guests = form.querySelector('#bookingGuests').value;

        if (!facility) {
            alert('Facility information is missing. Please try booking again.');
            return;
        }

        if (!date) {
            alert('Please select a date');
            form.querySelector('#bookingDate').focus();
            return;
        }

        if (!time) {
            alert('Please select a time');
            form.querySelector('#bookingTime').focus();
            return;
        }

        if (!guests || parseInt(guests) < 1) {
            alert('Please enter number of guests (minimum 1)');
            form.querySelector('#bookingGuests').focus();
            return;
        }

        // Get form data
        const formData = new FormData(form);
        const bookingData = {
            facility: formData.get('facility') || '',
            service: formData.get('service') || '',
            date: formData.get('date') || '',
            time: formData.get('time') || '',
            guests: formData.get('guests') || '1',
            notes: formData.get('notes') || ''
        };

        // Validate data
        if (!bookingData.facility || !bookingData.date || !bookingData.time) {
            alert('Please fill in all required fields');
            return;
        }

        // Save booking to localStorage
        bookingData.id = Date.now();
        bookingData.status = 'confirmed';
        bookingData.createdAt = new Date().toISOString();
        facilityBookings.unshift(bookingData);
        saveBookingsToStorage();
        updateDashboard();

        // Hide form and show success
        form.style.display = 'none';
        if (successMsg) {
            successMsg.hidden = false;
        }

        // Reset after 3 seconds
        setTimeout(() => {
            form.reset();
            form.style.display = 'block';
            if (successMsg) {
                successMsg.hidden = true;
            }
            if (modal) {
                modal.hidden = true;
                document.body.style.overflow = '';
            }
        }, 3000);
    });
}

// ============================================
// Tours Functions
// ============================================
let tourInquiries = JSON.parse(localStorage.getItem('hotelTourInquiries')) || [];
let toursCurrentView = localStorage.getItem('hotelToursView') || 'grid'; // 'grid' or 'list'

function saveTourInquiriesToStorage() {
    localStorage.setItem('hotelTourInquiries', JSON.stringify(tourInquiries));
    updateToursBadge();
}

function initializeTours() {
    // Initialize view toggle
    const toursGridViewBtn = document.getElementById('toursGridViewBtn');
    const toursListViewBtn = document.getElementById('toursListViewBtn');
    const toursContainer = document.getElementById('toursContainer');
    
    // Load saved view preference
    if (toursContainer) {
        toursContainer.setAttribute('data-view', toursCurrentView);
    }
    
    if (toursGridViewBtn && toursListViewBtn) {
        // Set initial active state
        if (toursCurrentView === 'grid') {
            toursGridViewBtn.classList.add('active');
            toursListViewBtn.classList.remove('active');
        } else {
            toursListViewBtn.classList.add('active');
            toursGridViewBtn.classList.remove('active');
        }
        
        toursGridViewBtn.addEventListener('click', function() {
            toursCurrentView = 'grid';
            localStorage.setItem('hotelToursView', 'grid');
            if (toursContainer) {
                toursContainer.setAttribute('data-view', 'grid');
            }
            toursGridViewBtn.classList.add('active');
            toursListViewBtn.classList.remove('active');
        });
        
        toursListViewBtn.addEventListener('click', function() {
            toursCurrentView = 'list';
            localStorage.setItem('hotelToursView', 'list');
            if (toursContainer) {
                toursContainer.setAttribute('data-view', 'list');
            }
            toursListViewBtn.classList.add('active');
            toursGridViewBtn.classList.remove('active');
        });
    }
    
    const tourInquireButtons = document.querySelectorAll('.tour-inquire-btn, .tour-inquire');
    const tourModal = document.getElementById('tourModal');
    const modalClose = document.getElementById('modalClose');
    const tourInquiryForm = document.getElementById('tourInquiryForm');
    const tourNameInput = document.getElementById('tourName');
    const tourPriceInput = document.getElementById('tourPrice');
    const tourDurationInput = document.getElementById('tourDuration');
    const tourMaxGuestsInput = document.getElementById('tourMaxGuests');
    const tourInquirySubtitle = document.getElementById('tourInquirySubtitle');
    const estimatedPriceElement = document.getElementById('estimatedPrice');
    const tourInquiryCancel = document.getElementById('tourInquiryCancel');
    const tourInquirySuccess = document.getElementById('tourInquirySuccess');

    // Open modal when inquire button is clicked
    tourInquireButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Close chat if open
            const chatWidget = document.getElementById('chatWidget');
            if (chatWidget && !chatWidget.hidden) {
                chatWidget.hidden = true;
                const chatButton = document.getElementById('chatButton');
                if (chatButton) {
                    chatButton.style.display = 'flex';
                }
            }
            
            const tourName = this.getAttribute('data-tour');
            const tourPrice = this.getAttribute('data-tour-price') || '95';
            const tourDuration = this.getAttribute('data-tour-duration') || '8 hours';
            const tourMaxGuests = this.getAttribute('data-tour-guests') || '10';
            
            if (tourNameInput) tourNameInput.value = tourName;
            if (tourPriceInput) tourPriceInput.value = tourPrice;
            if (tourDurationInput) tourDurationInput.value = tourDuration;
            if (tourMaxGuestsInput) tourMaxGuestsInput.value = tourMaxGuests;
            if (tourInquirySubtitle) tourInquirySubtitle.textContent = tourName;
            if (estimatedPriceElement) estimatedPriceElement.textContent = `$${tourPrice} per person`;
            
            // Reset form
            if (tourInquiryForm) {
                tourInquiryForm.reset();
                tourInquiryForm.style.display = 'block';
                const guestsInput = document.getElementById('inquiryGuests');
                if (guestsInput) guestsInput.value = '2';
                // Update estimated price when guests change
                if (guestsInput) {
                    guestsInput.addEventListener('input', function() {
                        const guests = parseInt(this.value) || 2;
                        const price = parseFloat(tourPrice) || 95;
                        const total = price * guests;
                        if (estimatedPriceElement) {
                            estimatedPriceElement.textContent = `$${total.toFixed(0)} total ($${price} per person)`;
                        }
                    });
                }
            }
            if (tourInquirySuccess) tourInquirySuccess.hidden = true;
            
            if (tourModal) {
                tourModal.hidden = false;
                document.body.style.overflow = 'hidden';
                // Focus on first input
                const firstInput = tourInquiryForm?.querySelector('input[type="text"]');
                if (firstInput) {
                    setTimeout(() => firstInput.focus(), 100);
                }
            }
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeTourModal);
    }
    
    if (tourInquiryCancel) {
        tourInquiryCancel.addEventListener('click', closeTourModal);
    }

    if (tourModal) {
        // Close on overlay click
        tourModal.addEventListener('click', function(e) {
            if (e.target === tourModal) {
                closeTourModal();
            }
        });

        // Close on Escape key (handled globally in chat function to avoid conflicts)
    }

    function closeTourModal() {
        if (tourModal) {
            tourModal.hidden = true;
            document.body.style.overflow = '';
            // Reset form if needed
            if (tourInquiryForm) {
                const successMsg = document.getElementById('tourInquirySuccess');
                if (successMsg && !successMsg.hidden) {
                    tourInquiryForm.style.display = 'block';
                    successMsg.hidden = true;
                }
            }
        }
    }
    
    // Make closeTourModal available globally
    window.closeTourModal = closeTourModal;
    
    // Close chat when modal opens (handled in open modal function)
    // Close modal when chat opens (handled in openChat function)

    // Form submission
    if (tourInquiryForm) {
        tourInquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!this.checkValidity()) {
                this.reportValidity();
                return;
            }

            const formData = new FormData(this);
            const inquiryData = {
                id: Date.now(),
                tourName: formData.get('tourName'),
                tourPrice: formData.get('tourPrice'),
                tourDuration: formData.get('tourDuration'),
                tourMaxGuests: formData.get('tourMaxGuests'),
                name: formData.get('name'),
                phone: formData.get('phone'),
                date: formData.get('date'),
                guests: parseInt(formData.get('guests')) || 2,
                message: formData.get('message') || '',
                status: 'pending',
                createdAt: new Date().toISOString()
            };
            
            // Calculate total price
            const pricePerPerson = parseFloat(inquiryData.tourPrice) || 95;
            inquiryData.totalPrice = pricePerPerson * inquiryData.guests;

            // Save to localStorage
            tourInquiries.unshift(inquiryData);
            saveTourInquiriesToStorage();
            updateDashboard();

            // Hide form and show success message
            this.style.display = 'none';
            if (tourInquirySuccess) {
                tourInquirySuccess.hidden = false;
                tourInquirySuccess.focus();
            }

            // Close modal after 3 seconds
            setTimeout(() => {
                if (tourModal && !tourModal.hidden) {
                    closeTourModal();
                    this.reset();
                    this.style.display = 'block';
                    if (tourInquirySuccess) {
                        tourInquirySuccess.hidden = true;
                    }
                }
            }, 3000);
        });
    }
}

function updateToursBadge() {
    const badge = document.getElementById('toursBadge');
    if (badge) {
        badge.textContent = tourInquiries.length;
        badge.hidden = tourInquiries.length === 0;
    }
}

function updateToursDisplayInDashboard() {
    const toursList = document.getElementById('toursList');
    const toursEmpty = document.getElementById('toursEmpty');

    if (!toursList || !toursEmpty) return;

    if (tourInquiries.length === 0) {
        toursList.innerHTML = '';
        toursEmpty.hidden = false;
        return;
    }

    toursEmpty.hidden = true;
    toursList.innerHTML = tourInquiries.map(inquiry => `
        <div class="dashboard-item-card">
            <div class="dashboard-item-header">
                <div class="dashboard-item-icon" style="background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%);">
                    <i class="fas fa-map-marked-alt"></i>
                </div>
                <div class="dashboard-item-info">
                    <h4>${inquiry.tourName}</h4>
                    <p class="dashboard-item-date">Inquired: ${formatDate(inquiry.createdAt)}</p>
                </div>
                <div class="dashboard-item-status">
                    <span class="status-badge status-pending">${inquiry.status}</span>
                </div>
            </div>
            <div class="dashboard-item-content">
                <div class="dashboard-item-details">
                    <div class="detail-row">
                        <i class="fas fa-user"></i>
                        <span><strong>Guest:</strong> ${inquiry.name}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-phone"></i>
                        <span><strong>Phone:</strong> ${inquiry.phone}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-calendar"></i>
                        <span><strong>Date:</strong> ${formatDateOnly(inquiry.date)}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-users"></i>
                        <span><strong>Guests:</strong> ${inquiry.guests} people</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-clock"></i>
                        <span><strong>Duration:</strong> ${inquiry.tourDuration}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-dollar-sign"></i>
                        <span><strong>Total Price:</strong> $${inquiry.totalPrice.toFixed(0)} ($${inquiry.tourPrice} per person)</span>
                    </div>
                    ${inquiry.message ? `<div class="detail-row"><i class="fas fa-comment"></i><span><strong>Special Requests:</strong> ${inquiry.message}</span></div>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// Feedback Functions
// ============================================
let feedbackSubmissions = JSON.parse(localStorage.getItem('hotelFeedbackSubmissions')) || [];

function saveFeedbackToStorage() {
    localStorage.setItem('hotelFeedbackSubmissions', JSON.stringify(feedbackSubmissions));
    updateFeedbackBadge();
}

function initializeFeedback() {
    const feedbackForm = document.getElementById('feedbackForm');
    const ratingInputs = document.querySelectorAll('.rating-input');
    const ratingStars = document.querySelectorAll('.rating-star');
    const feedbackSuccess = document.getElementById('feedbackSuccess');

    // Star rating interaction
    ratingStars.forEach((star, index) => {
        star.addEventListener('click', function() {
            const ratingValue = 5 - index;
            const correspondingInput = document.getElementById(`rating${ratingValue}`);
            if (correspondingInput) {
                correspondingInput.checked = true;
            }
        });

        star.addEventListener('mouseenter', function() {
            const ratingValue = 5 - index;
            highlightStars(ratingValue);
        });
    });

    // Reset stars on mouse leave
    const ratingContainer = document.querySelector('.rating-container');
    if (ratingContainer) {
        ratingContainer.addEventListener('mouseleave', function() {
            const checkedInput = document.querySelector('.rating-input:checked');
            if (checkedInput) {
                highlightStars(parseInt(checkedInput.value));
            } else {
                resetStars();
            }
        });
    }

    function highlightStars(value) {
        ratingStars.forEach((star, index) => {
            if (5 - index <= value) {
                star.style.color = 'var(--color-accent)';
            } else {
                star.style.color = 'var(--color-border)';
            }
        });
    }

    function resetStars() {
        ratingStars.forEach(star => {
            star.style.color = 'var(--color-border)';
        });
    }

    // Form submission
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!this.checkValidity()) {
                this.reportValidity();
                return;
            }

            const formData = new FormData(this);
            const feedbackData = {
                id: Date.now(),
                category: formData.get('category'),
                rating: parseInt(formData.get('rating')),
                message: formData.get('message'),
                createdAt: new Date().toISOString(),
                status: 'submitted'
            };

            // Save to localStorage
            feedbackSubmissions.unshift(feedbackData);
            saveFeedbackToStorage();
            updateDashboard();

            // Hide form and show success message
            this.style.display = 'none';
            if (feedbackSuccess) {
                feedbackSuccess.hidden = false;
                feedbackSuccess.focus();
            }

            // Reset form after 5 seconds
            setTimeout(() => {
                this.reset();
                this.style.display = 'block';
                if (feedbackSuccess) {
                    feedbackSuccess.hidden = true;
                }
                resetStars();
            }, 5000);
        });
    }
}

function updateFeedbackBadge() {
    const badge = document.getElementById('feedbackBadge');
    if (badge) {
        badge.textContent = feedbackSubmissions.length;
        badge.hidden = feedbackSubmissions.length === 0;
    }
}

function updateFeedbackDisplayInDashboard() {
    const feedbackList = document.getElementById('feedbackList');
    const feedbackEmpty = document.getElementById('feedbackEmpty');

    if (!feedbackList || !feedbackEmpty) return;

    if (feedbackSubmissions.length === 0) {
        feedbackList.innerHTML = '';
        feedbackEmpty.hidden = false;
        return;
    }

    feedbackEmpty.hidden = true;
    feedbackList.innerHTML = feedbackSubmissions.map(feedback => {
        const stars = '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating);
        const categoryLabels = {
            'service': 'Service Quality',
            'facilities': 'Facilities',
            'dining': 'Dining Experience',
            'room': 'Room & Accommodation',
            'other': 'Other'
        };
        return `
            <div class="dashboard-item-card">
                <div class="dashboard-item-header">
                    <div class="dashboard-item-icon" style="background: linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%);">
                        <i class="fas fa-comment-dots"></i>
                    </div>
                    <div class="dashboard-item-info">
                        <h4>${categoryLabels[feedback.category] || feedback.category}</h4>
                        <p class="dashboard-item-date">Submitted: ${formatDate(feedback.createdAt)}</p>
                    </div>
                    <div class="dashboard-item-status">
                        <span class="status-badge status-confirmed">${feedback.status}</span>
                    </div>
                </div>
                <div class="dashboard-item-content">
                    <div class="dashboard-item-details">
                        <div class="detail-row">
                            <i class="fas fa-star"></i>
                            <span><strong>Rating:</strong> ${stars}</span>
                        </div>
                        <div class="detail-row">
                            <i class="fas fa-comment"></i>
                            <span>${feedback.message}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ============================================
// Emergency Functions
// ============================================
let emergencySubmissions = JSON.parse(localStorage.getItem('hotelEmergencySubmissions')) || [];

function saveEmergencyToStorage() {
    localStorage.setItem('hotelEmergencySubmissions', JSON.stringify(emergencySubmissions));
    updateEmergencyBadge();
}

function initializeEmergency() {
    const emergencyServiceButtons = document.querySelectorAll('.emergency-service-btn');
    const emergencyModal = document.getElementById('emergencyModal');
    const emergencyModalClose = document.getElementById('emergencyModalClose');
    const emergencyFormCancel = document.getElementById('emergencyFormCancel');
    const emergencySubmissionForm = document.getElementById('emergencySubmissionForm');
    const emergencySubmissionSuccess = document.getElementById('emergencySubmissionSuccess');
    const emergencyTypeInput = document.getElementById('emergencyType');
    const emergencyModalTitle = document.getElementById('emergencyModalTitle');
    const emergencyModalIcon = document.getElementById('emergencyModalIcon');

    // Emergency type configurations
    const emergencyTypes = {
        'medical': {
            title: 'Medical Emergency',
            icon: 'fa-heartbeat',
            color: '#DC3545'
        },
        'security': {
            title: 'Security',
            icon: 'fa-shield-alt',
            color: '#FF6B35'
        },
        'fire': {
            title: 'Fire Safety',
            icon: 'fa-fire',
            color: '#DC3545'
        }
    };

    // Open emergency modal when service button is clicked
    emergencyServiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const emergencyType = this.getAttribute('data-emergency-type');
            const config = emergencyTypes[emergencyType];

            if (config && emergencyModal) {
                // Set modal content
                if (emergencyTypeInput) emergencyTypeInput.value = emergencyType;
                if (emergencyModalTitle) emergencyModalTitle.textContent = config.title;
                if (emergencyModalIcon) {
                    emergencyModalIcon.innerHTML = `<i class="fas ${config.icon}"></i>`;
                    emergencyModalIcon.style.background = `linear-gradient(135deg, ${config.color} 0%, ${config.color}dd 100%)`;
                }

                // Reset form
                if (emergencySubmissionForm) {
                    emergencySubmissionForm.reset();
                    emergencySubmissionForm.style.display = 'block';
                }
                if (emergencySubmissionSuccess) emergencySubmissionSuccess.hidden = true;

                // Show modal
                emergencyModal.hidden = false;
                document.body.style.overflow = 'hidden';

                // Focus on first input
                const firstInput = emergencySubmissionForm?.querySelector('input[type="text"]');
                if (firstInput) {
                    setTimeout(() => firstInput.focus(), 100);
                }
            }
        });
    });

    // Close modal
    function closeEmergencyModal() {
        if (emergencyModal) {
            emergencyModal.hidden = true;
            document.body.style.overflow = '';
            if (emergencySubmissionForm) {
                const successMsg = document.getElementById('emergencySubmissionSuccess');
                if (successMsg && !successMsg.hidden) {
                    emergencySubmissionForm.style.display = 'block';
                    successMsg.hidden = true;
                }
            }
        }
    }

    if (emergencyModalClose) {
        emergencyModalClose.addEventListener('click', closeEmergencyModal);
    }

    if (emergencyFormCancel) {
        emergencyFormCancel.addEventListener('click', closeEmergencyModal);
    }

    if (emergencyModal) {
        emergencyModal.addEventListener('click', function(e) {
            if (e.target === emergencyModal) {
                closeEmergencyModal();
            }
        });
    }

    // Form submission
    if (emergencySubmissionForm) {
        emergencySubmissionForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!this.checkValidity()) {
                this.reportValidity();
                return;
            }

            const formData = new FormData(this);
            const emergencyData = {
                id: Date.now(),
                type: formData.get('emergencyType'),
                name: formData.get('name'),
                room: formData.get('room'),
                phone: formData.get('phone'),
                details: formData.get('details'),
                status: 'pending',
                createdAt: new Date().toISOString()
            };

            // Save to localStorage
            emergencySubmissions.unshift(emergencyData);
            saveEmergencyToStorage();
            updateDashboard();

            // Hide form and show success message
            this.style.display = 'none';
            if (emergencySubmissionSuccess) {
                emergencySubmissionSuccess.hidden = false;
                emergencySubmissionSuccess.focus();
            }

            // Close modal after 5 seconds
            setTimeout(() => {
                closeEmergencyModal();
                this.reset();
                this.style.display = 'block';
                if (emergencySubmissionSuccess) {
                    emergencySubmissionSuccess.hidden = true;
                }
            }, 5000);
        });
    }
}

function updateEmergencyBadge() {
    const badge = document.getElementById('emergencyBadge');
    if (badge) {
        badge.textContent = emergencySubmissions.length;
        badge.hidden = emergencySubmissions.length === 0;
    }
}

function updateEmergencyDisplayInDashboard() {
    const emergencyList = document.getElementById('emergencyList');
    const emergencyEmpty = document.getElementById('emergencyEmpty');

    if (!emergencyList || !emergencyEmpty) return;

    if (emergencySubmissions.length === 0) {
        emergencyList.innerHTML = '';
        emergencyEmpty.hidden = false;
        return;
    }

    const typeLabels = {
        'medical': 'Medical Emergency',
        'security': 'Security',
        'fire': 'Fire Safety'
    };

    const typeIcons = {
        'medical': 'fa-heartbeat',
        'security': 'fa-shield-alt',
        'fire': 'fa-fire'
    };

    const typeColors = {
        'medical': 'linear-gradient(135deg, #DC3545 0%, #C82333 100%)',
        'security': 'linear-gradient(135deg, #FF6B35 0%, #E65100 100%)',
        'fire': 'linear-gradient(135deg, #DC3545 0%, #C82333 100%)'
    };

    emergencyEmpty.hidden = true;
    emergencyList.innerHTML = emergencySubmissions.map(emergency => `
        <div class="dashboard-item-card">
            <div class="dashboard-item-header">
                <div class="dashboard-item-icon" style="background: ${typeColors[emergency.type] || typeColors.medical};">
                    <i class="fas ${typeIcons[emergency.type] || typeIcons.medical}"></i>
                </div>
                <div class="dashboard-item-info">
                    <h4>${typeLabels[emergency.type] || emergency.type}</h4>
                    <p class="dashboard-item-date">Requested: ${formatDate(emergency.createdAt)}</p>
                </div>
                <div class="dashboard-item-status">
                    <span class="status-badge status-pending">${emergency.status}</span>
                </div>
            </div>
            <div class="dashboard-item-content">
                <div class="dashboard-item-details">
                    <div class="detail-row">
                        <i class="fas fa-user"></i>
                        <span><strong>Name:</strong> ${emergency.name}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-door-open"></i>
                        <span><strong>Room:</strong> ${emergency.room}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-phone"></i>
                        <span><strong>Phone:</strong> ${emergency.phone}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-exclamation-circle"></i>
                        <span><strong>Details:</strong> ${emergency.details}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// Chat Functions
// ============================================
function initializeChat() {
    const chatButton = document.getElementById('chatButton');
    const chatWidget = document.getElementById('chatWidget');
    const chatClose = document.getElementById('chatClose');
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const chatTrigger = document.getElementById('chatTrigger');

    // Predefined bot responses
    const botResponses = [
        "I'd be happy to help you with that!",
        "Let me check that for you right away.",
        "That's a great question! Here's what I can tell you...",
        "I understand your concern. Let me assist you with that.",
        "Thank you for contacting us. I'll make sure to pass this along to our team.",
        "Is there anything else I can help you with today?",
        "I can help you with room service, facilities information, or any other hotel services.",
        "Our restaurant is open from 6 AM to 11 PM. Would you like to make a reservation?",
        "The spa is open daily from 9 AM to 9 PM. We have several packages available!",
        "For immediate assistance, please call reception at extension 1000."
    ];

    // Open chat
    function openChat() {
        // Close any open modals first
        closeAllModals();
        
        if (chatWidget) {
            chatWidget.hidden = false;
            if (chatInput) {
                setTimeout(() => chatInput.focus(), 100);
            }
            updateChatNavState(true);
        }
    }

    // Close chat
    function closeChat() {
        if (chatWidget) {
            chatWidget.hidden = true;
            updateChatNavState(false);
        }
    }
    
    // Make closeChat available globally
    window.closeChat = closeChat;

    // Add message to chat
    function addMessage(text, isUser = false) {
        if (!chatMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${isUser ? 'user-message' : 'bot-message'}`;
        messageDiv.setAttribute('role', 'log');
        
        const messageText = document.createElement('p');
        messageText.textContent = text;
        messageDiv.appendChild(messageText);
        
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Return message element for potential removal
        return messageDiv;
    }

    // Get bot response
    function getBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Keyword-based responses
        if (lowerMessage.includes('room service') || lowerMessage.includes('food') || lowerMessage.includes('order')) {
            return "I can help you with room service! You can place an order through the Room Service section. What would you like to order?";
        } else if (lowerMessage.includes('spa') || lowerMessage.includes('massage')) {
            return "Our spa offers various treatments including Swedish massage, deep tissue massage, and facials. Check the Facilities section for details!";
        } else if (lowerMessage.includes('restaurant') || lowerMessage.includes('dining') || lowerMessage.includes('menu')) {
            return "We have three dining options: Fine Dining Restaurant, Casual Bistro, and Rooftop Bar. All menus are available in the Facilities section.";
        } else if (lowerMessage.includes('wifi') || lowerMessage.includes('internet')) {
            return "Wi-Fi Network: Hotel_Guest | Password: Welcome2025. For technical support, dial extension 1000.";
        } else if (lowerMessage.includes('checkout') || lowerMessage.includes('check-out')) {
            return "Standard check-out time is 11:00 AM. Late check-out is available upon request. You can also use express check-out!";
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return "Hello! I'm your digital concierge. How can I assist you today?";
        } else if (lowerMessage.includes('help')) {
            return "I can help you with room service, hotel facilities, promotions, tours, and more. What do you need?";
        } else {
            // Random response from predefined list
            return botResponses[Math.floor(Math.random() * botResponses.length)];
        }
    }

    // Event listeners
    if (chatTrigger) {
        chatTrigger.addEventListener('click', function(e) {
            e.preventDefault();
            openChat();
        });
    }
    
    // Chat trigger from assistance card
    const chatTriggerCard = document.getElementById('chatTriggerCard');
    if (chatTriggerCard) {
        chatTriggerCard.addEventListener('click', function(e) {
            e.preventDefault();
            openChat();
        });
    }
    
    // Chat trigger from bottom nav
    const chatTriggerNav = document.getElementById('chatTriggerNav');
    if (chatTriggerNav) {
        chatTriggerNav.addEventListener('click', function(e) {
            e.preventDefault();
            openChat();
        });
    }

    if (chatClose) {
        chatClose.addEventListener('click', closeChat);
    }

    // Form submission
    if (chatForm) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const message = chatInput.value.trim();
            if (!message) return;

            // Add user message
            addMessage(message, true);
            chatInput.value = '';

            // Simulate bot thinking
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse, false);
            }, 1000);
        });
    }

    // Close chat on Escape key (only if no modal is open)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const tourModal = document.getElementById('tourModal');
            const itemDetailModal = document.getElementById('itemDetailModal');
            const bookingModal = document.getElementById('facilityBookingModal');
            const cartSidebar = document.getElementById('cartSidebar');
            
            // Close modals in priority order
            if (tourModal && !tourModal.hidden) {
                closeTourModal();
            } else if (itemDetailModal && !itemDetailModal.hidden) {
                itemDetailModal.hidden = true;
                document.body.style.overflow = '';
            } else if (bookingModal && !bookingModal.hidden) {
                bookingModal.hidden = true;
                document.body.style.overflow = '';
            } else if (cartSidebar && !cartSidebar.hidden) {
                closeCart();
            } else if (chatWidget && !chatWidget.hidden) {
                closeChat();
            }
        }
    });
}

// ============================================
// Dark Mode Functions
// ============================================
function initializeDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    // Get saved theme or default to light
    let savedTheme = localStorage.getItem('theme') || 'light';
    
    // Ensure valid theme
    if (savedTheme !== 'dark' && savedTheme !== 'light') {
        savedTheme = 'light';
    }
    
    // Apply theme immediately
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Apply new theme
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
            
            console.log('Theme changed to:', newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (themeIcon) {
            // Remove both classes first
            themeIcon.classList.remove('fa-moon', 'fa-sun');
            // Add the appropriate class
            if (theme === 'dark') {
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.add('fa-moon');
            }
        }
    }
}

// ============================================
// Accessibility Functions
// ============================================
function initializeAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#dashboard';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Ensure all interactive elements are keyboard accessible
    const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');
    interactiveElements.forEach(element => {
        if (!element.hasAttribute('tabindex') && element.getAttribute('tabindex') !== '-1') {
            // Ensure focusable elements are in tab order
            if (element.disabled) {
                element.setAttribute('tabindex', '-1');
            }
        }
    });

    // Announce dynamic content changes to screen readers
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'hidden') {
                const target = mutation.target;
                if (!target.hidden && target.hasAttribute('role') && target.getAttribute('role') === 'alert') {
                    // Content is now visible and is an alert
                    target.setAttribute('aria-live', 'polite');
                }
            }
        });
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['hidden'],
        subtree: true
    });
}

// ============================================
// Utility Functions
// ============================================

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/cferdinandi/smooth-scroll@15/dist/smooth-scroll.polyfills.min.js';
    document.head.appendChild(script);
}

// ============================================
// Dashboard Functions
// ============================================
function initializeDashboard() {
    // Dashboard tabs (for old layout)
    const dashboardTabs = document.querySelectorAll('.dashboard-tab');
    const dashboardPanels = document.querySelectorAll('.dashboard-tab-panel');

    dashboardTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all tabs and panels
            dashboardTabs.forEach(t => t.classList.remove('active'));
            dashboardPanels.forEach(p => {
                p.classList.remove('active');
                p.hidden = true;
            });

            // Add active class to clicked tab and corresponding panel
            this.classList.add('active');
            const targetPanel = document.getElementById(`${targetTab}Panel`);
            if (targetPanel) {
                targetPanel.classList.add('active');
                targetPanel.hidden = false;
            }
        });
    });

    // Dashboard sidebar items (for new layout)
    const dashboardSidebarItems = document.querySelectorAll('.dashboard-sidebar-item');
    
    dashboardSidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all sidebar items and panels
            dashboardSidebarItems.forEach(i => i.classList.remove('active'));
            dashboardPanels.forEach(p => {
                p.classList.remove('active');
                p.hidden = true;
            });

            // Add active class to clicked sidebar item and corresponding panel
            this.classList.add('active');
            const targetPanel = document.getElementById(`${targetTab}Panel`);
            if (targetPanel) {
                targetPanel.classList.add('active');
                targetPanel.hidden = false;
            }
        });
    });

    // Initial dashboard update
    updateDashboard();
}

function updateDashboard() {
    updateOrdersDisplay();
    updateBookingsDisplay();
    updatePromotionsDisplayInDashboard();
    updateToursDisplayInDashboard();
    updateFeedbackDisplayInDashboard();
    updateEmergencyDisplayInDashboard();
}

function updateOrdersDisplay() {
    const ordersList = document.getElementById('ordersList');
    const ordersEmpty = document.getElementById('ordersEmpty');

    if (!ordersList || !ordersEmpty) return;

    if (orderHistory.length === 0) {
        ordersList.innerHTML = '';
        ordersEmpty.hidden = false;
        return;
    }

    ordersEmpty.hidden = true;
    ordersList.innerHTML = orderHistory.map(order => `
        <div class="dashboard-item-card">
            <div class="dashboard-item-header">
                <div class="dashboard-item-icon">
                    <i class="fas fa-shopping-cart"></i>
                </div>
                <div class="dashboard-item-info">
                    <h4>Order #${order.id}</h4>
                    <p class="dashboard-item-date">${formatDate(order.date)}</p>
                </div>
                <div class="dashboard-item-status">
                    <span class="status-badge status-confirmed">${order.status}</span>
                </div>
            </div>
            <div class="dashboard-item-content">
                <div class="dashboard-item-items">
                    ${order.items.map(item => `
                        <div class="dashboard-item-row">
                            <span class="item-name">${item.name}</span>
                            <span class="item-quantity">x${item.quantity}</span>
                            <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="dashboard-item-footer">
                    <span class="total-label">Total:</span>
                    <span class="total-amount">$${order.total.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function updateBookingsDisplay() {
    const bookingsList = document.getElementById('bookingsList');
    const bookingsEmpty = document.getElementById('bookingsEmpty');

    if (!bookingsList || !bookingsEmpty) return;

    if (facilityBookings.length === 0) {
        bookingsList.innerHTML = '';
        bookingsEmpty.hidden = false;
        return;
    }

    bookingsEmpty.hidden = true;
    bookingsList.innerHTML = facilityBookings.map(booking => {
        const facilityIcons = {
            'restaurant': 'fa-utensils',
            'spa': 'fa-spa',
            'pool': 'fa-swimming-pool',
            'fitness': 'fa-dumbbell',
            'business': 'fa-briefcase',
            'conference': 'fa-users',
            'laundry': 'fa-tshirt'
        };
        const icon = facilityIcons[booking.facility] || 'fa-calendar-check';
        const facilityNames = {
            'restaurant': 'Restaurant',
            'spa': 'Spa & Wellness',
            'pool': 'Swimming Pool',
            'fitness': 'Fitness Center',
            'business': 'Business Center',
            'conference': 'Conference Room',
            'laundry': 'Laundry Service'
        };
        const facilityName = facilityNames[booking.facility] || booking.facility.charAt(0).toUpperCase() + booking.facility.slice(1);
        
        return `
        <div class="dashboard-item-card">
            <div class="dashboard-item-header">
                <div class="dashboard-item-icon">
                    <i class="fas ${icon}"></i>
                </div>
                <div class="dashboard-item-info">
                    <h4>${facilityName}${booking.service ? ` - ${booking.service}` : ''}</h4>
                    <p class="dashboard-item-date">${formatBookingDate(booking.date, booking.time)}</p>
                </div>
                <div class="dashboard-item-status">
                    <span class="status-badge status-confirmed">${booking.status || 'confirmed'}</span>
                </div>
            </div>
            <div class="dashboard-item-content">
                <div class="dashboard-item-details">
                    <div class="detail-row">
                        <i class="fas fa-calendar"></i>
                        <span><strong>Date:</strong> ${formatDateOnly(booking.date)}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-clock"></i>
                        <span><strong>Time:</strong> ${formatTime(booking.time)}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-users"></i>
                        <span><strong>Guests:</strong> ${booking.guests} ${booking.guests === 1 ? 'Guest' : 'Guests'}</span>
                    </div>
                    ${booking.service ? `
                    <div class="detail-row">
                        <i class="fas fa-star"></i>
                        <span><strong>Service:</strong> ${booking.service}</span>
                    </div>
                    ` : ''}
                    ${booking.notes ? `
                    <div class="detail-row">
                        <i class="fas fa-sticky-note"></i>
                        <span><strong>Notes:</strong> ${booking.notes}</span>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
    }).join('');
}

function updateOrdersBadge() {
    const badge = document.getElementById('ordersBadge');
    if (badge) {
        badge.textContent = orderHistory.length;
        badge.hidden = orderHistory.length === 0;
    }
}

function updateBookingsBadge() {
    const badge = document.getElementById('bookingsBadge');
    if (badge) {
        badge.textContent = facilityBookings.length;
        badge.hidden = facilityBookings.length === 0;
    }
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (e) {
        return dateString;
    }
}

function formatDateOnly(dateString) {
    if (!dateString) return 'N/A';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric'
        });
    } catch (e) {
        return dateString;
    }
}

function formatTime(timeString) {
    if (!timeString) return 'N/A';
    try {
        // Handle both HH:MM and HH:MM:SS formats
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    } catch (e) {
        return timeString;
    }
}

function formatBookingDate(dateString, timeString) {
    if (!dateString) return 'N/A';
    const date = formatDateOnly(dateString);
    const time = formatTime(timeString);
    return `${date} at ${time}`;
}

// ============================================
// Promotions Functions
// ============================================
function initializePromotions() {
    const claimButtons = document.querySelectorAll('.promotion-claim-btn');
    
    claimButtons.forEach(button => {
        button.addEventListener('click', function() {
            const promoId = this.getAttribute('data-promo-id');
            claimPromotion(promoId, this);
        });
    });
    
    // Update claimed promotions display
    updatePromotionsDisplay();
}

function claimPromotion(promoId, buttonElement) {
    // Check if already claimed
    if (claimedPromotions.some(p => p.id === promoId)) {
        showPromotionNotification('This offer has already been claimed!', 'info');
        return;
    }
    
    // Get promotion details
    const promotionCard = document.querySelector(`[data-promo-id="${promoId}"]`);
    if (!promotionCard) return;
    
    const title = promotionCard.querySelector('.promotion-title')?.textContent || '';
    const description = promotionCard.querySelector('.promotion-description')?.textContent || '';
    const validity = promotionCard.querySelector('.promotion-validity span')?.textContent || '';
    
    // Create promotion object
    const promotion = {
        id: promoId,
        title: title,
        description: description,
        validity: validity,
        claimedAt: new Date().toISOString(),
        status: 'claimed'
    };
    
    // Add to claimed promotions
    claimedPromotions.unshift(promotion);
    savePromotionsToStorage();
    
    // Update button state
    buttonElement.innerHTML = '<i class="fas fa-check"></i> Claimed';
    buttonElement.classList.add('claimed');
    buttonElement.disabled = true;
    
    // Show success notification
    showPromotionNotification('Offer claimed successfully! Check your dashboard.', 'success');
    
    // Update dashboard
    updateDashboard();
}

function savePromotionsToStorage() {
    localStorage.setItem('hotelClaimedPromotions', JSON.stringify(claimedPromotions));
    updatePromotionsBadge();
}

function updatePromotionsDisplay() {
    const promotionCards = document.querySelectorAll('.promotion-card');
    
    promotionCards.forEach(card => {
        const promoId = card.getAttribute('data-promo-id');
        const claimButton = card.querySelector('.promotion-claim-btn');
        
        if (claimedPromotions.some(p => p.id === promoId)) {
            if (claimButton) {
                claimButton.innerHTML = '<i class="fas fa-check"></i> Claimed';
                claimButton.classList.add('claimed');
                claimButton.disabled = true;
            }
            card.classList.add('promotion-claimed');
        }
    });
}

function updatePromotionsBadge() {
    const badge = document.getElementById('promotionsBadge');
    if (badge) {
        badge.textContent = claimedPromotions.length;
        badge.hidden = claimedPromotions.length === 0;
    }
}

function showPromotionNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `promotion-notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function updatePromotionsDisplayInDashboard() {
    const promotionsList = document.getElementById('promotionsList');
    const promotionsEmpty = document.getElementById('promotionsEmpty');

    if (!promotionsList || !promotionsEmpty) return;

    if (claimedPromotions.length === 0) {
        promotionsList.innerHTML = '';
        promotionsEmpty.hidden = false;
        return;
    }

    promotionsEmpty.hidden = true;
    promotionsList.innerHTML = claimedPromotions.map(promo => `
        <div class="dashboard-item-card">
            <div class="dashboard-item-header">
                <div class="dashboard-item-icon" style="background: linear-gradient(135deg, #FF6B35 0%, #E65100 100%);">
                    <i class="fas fa-tag"></i>
                </div>
                <div class="dashboard-item-info">
                    <h4>${promo.title}</h4>
                    <p class="dashboard-item-date">Claimed: ${formatDate(promo.claimedAt)}</p>
                </div>
                <div class="dashboard-item-status">
                    <span class="status-badge status-confirmed">${promo.status}</span>
                </div>
            </div>
            <div class="dashboard-item-content">
                <div class="dashboard-item-details">
                    <div class="detail-row">
                        <i class="fas fa-info-circle"></i>
                        <span>${promo.description}</span>
                    </div>
                    <div class="detail-row">
                        <i class="fas fa-clock"></i>
                        <span><strong>Valid:</strong> ${promo.validity}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}


