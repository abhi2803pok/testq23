// DOM Elements (will be set on DOMContentLoaded)
let productsGrid = null;
let cartBtn = null;
let cartCount = null;
let categoryBtns = null;
let sortBy = null;
let maxPrice = null;
let searchInput = null;
let checkoutBtn = null;
let checkoutForm = null;
let loginForm = null;
let signupForm = null;
let accountBtn = null;

// State
let currentPage = 'homePage';
let selectedCategory = 'all';
let selectedSort = 'name';
let maxPriceFilter = 1000;
let searchQuery = '';
let selectedProduct = null;
let currentQuantity = 1;

// Get current user from auth service
let user = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Now set DOM elements after DOM is ready
    productsGrid = document.getElementById('productsGrid');
    cartBtn = document.getElementById('cartBtn');
    cartCount = document.getElementById('cartCount');
    categoryBtns = document.querySelectorAll('.category-btn');
    sortBy = document.getElementById('sortBy');
    maxPrice = document.getElementById('maxPrice');
    searchInput = document.getElementById('searchInput');
    checkoutBtn = document.getElementById('checkoutBtn');
    checkoutForm = document.getElementById('checkoutForm');
    loginForm = document.getElementById('loginForm');
    signupForm = document.getElementById('signupForm');
    accountBtn = document.getElementById('accountBtn');
    
    // Debug logging
    console.log('DOM initialized');
    console.log('productsGrid:', productsGrid);
    console.log('PRODUCTS length:', PRODUCTS ? PRODUCTS.length : 'NOT FOUND');
    
    // Now initialize everything
    if (productsGrid) {
        console.log('Rendering products...');
        renderProducts();
    } else {
        console.error('productsGrid not found!');
    }
    updateCartCount();
    setupEventListeners();
    loadUserProfile();
    populateDemoAccounts();
    updateUIBasedOnAuth();
});

// Update UI based on authentication status
function updateUIBasedOnAuth() {
    user = authService.getCurrentUser();
    if (user) {
        accountBtn.innerHTML = `<span class="icon">👤</span><span>${user.name}</span>`;
    } else {
        accountBtn.innerHTML = `<span class="icon">👤</span><span>Account</span>`;
    }
}

// Event Listeners
function setupEventListeners() {
    // Category buttons
    if (categoryBtns && categoryBtns.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedCategory = btn.dataset.category;
                renderProducts();
            });
        });
    }

    // Sort and filter
    if (sortBy) {
        sortBy.addEventListener('change', (e) => {
            selectedSort = e.target.value;
            renderProducts();
        });
    }

    if (maxPrice) {
        maxPrice.addEventListener('input', (e) => {
            maxPriceFilter = e.target.value || 1000;
            renderProducts();
        });
    }

    // Search
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase();
            renderProducts();
        });
    }

    // Cart button
    if (cartBtn) {
        cartBtn.addEventListener('click', () => showPage('cartPage'));
    }

    // Account button
    if (accountBtn) {
        accountBtn.addEventListener('click', () => {
            if (user) {
                showPage('profilePage');
            } else {
                showPage('loginPage');
            }
        });
    }

    // Checkout
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Cart is empty!');
                return;
            }
            renderCheckoutSummary();
            showPage('checkoutPage');
        });
    }

    // Checkout form
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }

    // Login form
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup form
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

// Product Rendering
function renderProducts() {
    if (!productsGrid) {
        console.error('productsGrid element not found');
        return;
    }
    
    if (!PRODUCTS || PRODUCTS.length === 0) {
        console.error('PRODUCTS not loaded');
        productsGrid.innerHTML = '<p>Error loading products</p>';
        return;
    }
    
    let filtered = [...PRODUCTS];

    // Category filter
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Price filter
    filtered = filtered.filter(p => p.price <= maxPriceFilter);

    // Search filter
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.description.toLowerCase().includes(searchQuery)
        );
    }

    // Sort
    switch (selectedSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        default:
            filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">No products found</p>';
        return;
    }

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
                <div class="product-price">
                    <span class="price">₹${product.price}</span>
                    <span class="original-price">₹${product.originalPrice}</span>
                    <span class="discount-badge">${product.discount}% OFF</span>
                </div>
                <div class="product-buttons">
                    <button class="btn-add-cart" onclick="addToCart(event, ${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Product Details
function showProductDetails(productId) {
    selectedProduct = PRODUCTS.find(p => p.id === productId);
    currentQuantity = 1;

    const container = document.getElementById('productDetailsContent');
    container.innerHTML = `
        <div class="product-details-image">${selectedProduct.icon}</div>
        <div class="product-details-info">
            <h1>${selectedProduct.name}</h1>
            <div class="product-details-category">${selectedProduct.category}</div>
            <div class="product-details-rating">
                <span>⭐ ${selectedProduct.rating}</span>
                <span>${selectedProduct.reviews} reviews</span>
            </div>
            <div class="product-details-price">
                <span class="price">₹${selectedProduct.price}</span>
                <span class="original-price">₹${selectedProduct.originalPrice}</span>
                <span class="discount-badge">${selectedProduct.discount}% OFF</span>
            </div>
            <p class="product-details-description">${selectedProduct.description}</p>
            
            <div class="quantity-selector">
                <button onclick="changeQuantity(-1)">-</button>
                <span>${currentQuantity}</span>
                <button onclick="changeQuantity(1)">+</button>
            </div>

            <div class="product-details-stock ${selectedProduct.stock > 10 ? 'stock-available' : (selectedProduct.stock > 0 ? 'stock-limited' : 'stock-unavailable')}">
                ${selectedProduct.stock > 0 ? `✓ ${selectedProduct.stock} in stock` : '✗ Out of stock'}
            </div>

            <button class="btn-add-to-cart-large" onclick="addToCartFromDetails()" ${selectedProduct.stock === 0 ? 'disabled' : ''}>
                ${selectedProduct.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    `;
    showPage('productDetailsPage');
}

function changeQuantity(delta) {
    const newQuantity = Math.max(1, Math.min(currentQuantity + delta, selectedProduct.stock));
    currentQuantity = newQuantity;
    
    const quantitySpan = document.querySelector('.quantity-selector span');
    if (quantitySpan) quantitySpan.textContent = currentQuantity;
}

function addToCartFromDetails() {
    addToCartHelper(selectedProduct.id, currentQuantity);
}

// Cart Management
function addToCart(event, productId) {
    event.stopPropagation();
    addToCartHelper(productId, 1);
}

function addToCartHelper(productId, quantity) {
    const product = PRODUCTS.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ id: productId, quantity });
    }

    saveCart();
    updateCartCount();
    
    // Show toast notification
    showToast(`${product.name} added to cart!`);
    
    if (currentPage === 'productDetailsPage') {
        showPage('homePage');
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            renderCart();
        }
    }
}

function updateCartCount() {
    if (!cartCount) return;
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = total;
}

// Cart Page Rendering
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotal = document.getElementById('subtotal');
    const deliveryFee = document.getElementById('deliveryFee');
    const discount = document.getElementById('discount');
    const total = document.getElementById('total');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <button class="btn btn-primary" onclick="showPage('homePage')" style="margin-top: 20px;">Continue Shopping</button>
            </div>
        `;
        cartItemsContainer.parentElement.style.gridColumn = '1 / -1';
        return;
    }

    let subtotalAmount = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        const itemTotal = product.price * item.quantity;
        subtotalAmount += itemTotal;

        return `
            <div class="cart-item">
                <div class="cart-item-image">${product.icon}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">₹${product.price} each</div>
                    <div class="cart-item-quantity">
                        <button onclick="updateCartQuantity(${product.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${product.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 600; font-size: 16px; margin-bottom: 10px;">₹${itemTotal}</div>
                    <span class="cart-item-remove" onclick="removeFromCart(${product.id})">Remove</span>
                </div>
            </div>
        `;
    }).join('');

    const deliveryFeeAmount = 50;
    const discountAmount = Math.floor(subtotalAmount * 0.05); // 5% discount
    const totalAmount = subtotalAmount + deliveryFeeAmount - discountAmount;

    subtotal.textContent = `₹${subtotalAmount}`;
    deliveryFee.textContent = `₹${deliveryFeeAmount}`;
    discount.textContent = `-₹${discountAmount}`;
    total.textContent = `₹${totalAmount}`;
}

// Checkout
function renderCheckoutSummary() {
    const summary = document.getElementById('checkoutSummary');
    let subtotalAmount = 0;
    let html = '<div>';

    cart.forEach(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        const itemTotal = product.price * item.quantity;
        subtotalAmount += itemTotal;
        html += `
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px;">
                <span>${product.name} x ${item.quantity}</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    });

    const deliveryFee = 50;
    const discount = Math.floor(subtotalAmount * 0.05);
    const total = subtotalAmount + deliveryFee - discount;

    html += `
        <div style="border-top: 1px solid #e0e0e0; margin-top: 10px; padding-top: 10px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px;">
                <span>Subtotal:</span>
                <span>₹${subtotalAmount}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px;">
                <span>Delivery:</span>
                <span>₹${deliveryFee}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px;">
                <span>Discount:</span>
                <span>-₹${discount}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 16px; border-top: 1px solid #e0e0e0; padding-top: 10px; margin-top: 10px;">
                <span>Total:</span>
                <span>₹${total}</span>
            </div>
        </div>
    `;

    html += '</div>';
    summary.innerHTML = html;
}

function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const order = {
        id: 'ORD-' + Date.now(),
        items: cart.map(item => ({
            product: PRODUCTS.find(p => p.id === item.id),
            quantity: item.quantity
        })),
        total: calculateTotal(),
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 10 * 60000).toLocaleString(),
        customerDetails: Object.fromEntries(formData)
    };

    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    cart = [];
    saveCart();
    updateCartCount();
    
    showToast('Order placed successfully! 🎉');
    setTimeout(() => {
        showPage('ordersPage');
        renderOrders();
    }, 1500);
    
    e.target.reset();
}

function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => {
        const product = PRODUCTS.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    const discount = Math.floor(subtotal * 0.05);
    return subtotal + 50 - discount;
}

// Orders
function renderOrders() {
    const ordersList = document.getElementById('ordersList');
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <p style="font-size: 18px; margin-bottom: 20px;">No orders yet</p>
                <button class="btn btn-primary" onclick="showPage('homePage')">Start Shopping</button>
            </div>
        `;
        return;
    }

    ordersList.innerHTML = orders.reverse().map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-id">Order ${order.id}</div>
                    <div class="order-details">${new Date(order.createdAt).toLocaleDateString()}</div>
                </div>
                <span class="order-status ${order.status}">${order.status.replace('_', ' ').toUpperCase()}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `<span class="order-item-tag">${item.product.name} x ${item.quantity}</span>`).join('')}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div class="order-total">Total: ₹${order.total}</div>
                <div style="font-size: 14px; color: #666;">Est. Delivery: ${order.estimatedDelivery}</div>
            </div>
        </div>
    `).join('');
}

// Profile
function loadUserProfile() {
    if (user) {
        const profileName = document.getElementById('profileName');
        const profileEmail = document.getElementById('profileEmail');
        const profilePhone = document.getElementById('profilePhone');
        
        if (profileName) profileName.value = user.name || '';
        if (profileEmail) profileEmail.value = user.email || '';
        if (profilePhone) profilePhone.value = user.phone || '';
    }
}

function saveProfile() {
    if (!user) {
        alert('Please login first');
        return;
    }

    user.name = document.getElementById('profileName').value;
    user.email = document.getElementById('profileEmail').value;
    user.phone = document.getElementById('profilePhone').value;

    localStorage.setItem('user', JSON.stringify(user));
    showToast('Profile updated successfully! ✓');
}

function addNewAddress() {
    alert('Add new address functionality would be implemented here');
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    
    showToast('Logging in...', 'loading');
    
    authService.login(email, password)
        .then(response => {
            user = response.user;
            showToast(response.message + ' ✓');
            updateUIBasedOnAuth();
            setTimeout(() => {
                showPage('homePage');
            }, 1500);
            form.reset();
        })
        .catch(error => {
            showToast(error.message, 'error');
        });
}

function handleSignup(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = form.querySelectorAll('input[type="password"]')[1].value;

    showToast('Creating account...', 'loading');

    authService.signup(name, email, password, confirmPassword)
        .then(response => {
            user = response.user;
            showToast(response.message + ' ✓');
            updateUIBasedOnAuth();
            setTimeout(() => {
                showPage('homePage');
            }, 1500);
            form.reset();
        })
        .catch(error => {
            showToast(error.message, 'error');
        });
}

// Populate demo accounts in login page
function populateDemoAccounts() {
    const demoContainer = document.getElementById('demoAccounts');
    if (!demoContainer) return;

    const credentials = authService.getDemoCredentials();
    demoContainer.innerHTML = credentials.map((cred, index) => `
        <div class="demo-account" onclick="autofillLoginForm('${cred.email}', '${cred.password}')">
            <div class="demo-account-email">📧 ${cred.email}</div>
            <div class="demo-account-pass">pass: ${cred.password}</div>
        </div>
    `).join('');
}

// Auto-fill login form with demo credentials
function autofillLoginForm(email, password) {
    const loginForm = document.getElementById('loginForm');
    loginForm.querySelector('input[type="email"]').value = email;
    loginForm.querySelector('input[type="password"]').value = password;
    showToast('Demo credentials filled! Click Login to continue.');
}

// Utility Functions
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    currentPage = pageId;

    // Render content based on page
    if (pageId === 'cartPage') {
        renderCart();
    } else if (pageId === 'ordersPage') {
        renderOrders();
    }

    window.scrollTo(0, 0);
}

function goBack() {
    showPage('homePage');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    
    let background = '#333';
    let icon = '✓';
    
    if (type === 'error') {
        background = '#ff4444';
        icon = '✕';
    } else if (type === 'loading') {
        background = '#FF5722';
        icon = '⏳';
    } else if (type === 'info') {
        background = '#0066cc';
        icon = 'ℹ';
    }
    
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${background};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    `;
    toast.textContent = `${icon} ${message}`;
    document.body.appendChild(toast);

    if (type !== 'loading') {
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    } else {
        toast.dataset.toastId = Date.now();
    }
}

// Animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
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
