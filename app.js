// ============================================
// PRODUCTS DATA
// ============================================
const PRODUCTS = [
    { id: 1, name: "Fresh Milk", category: "dairy", price: 60, originalPrice: 75, icon: "🥛", rating: 4.5, reviews: 324, stock: 50, description: "Pure milk", discount: 20 },
    { id: 2, name: "Yogurt", category: "dairy", price: 40, originalPrice: 50, icon: "🥄", rating: 4.3, reviews: 215, stock: 40, description: "Creamy yogurt", discount: 20 },
    { id: 3, name: "Cheese", category: "dairy", price: 150, originalPrice: 180, icon: "🧀", rating: 4.6, reviews: 186, stock: 25, description: "Cheese slices", discount: 17 },
    { id: 4, name: "Butter", category: "dairy", price: 280, originalPrice: 350, icon: "🧈", rating: 4.4, reviews: 412, stock: 30, description: "Pure butter", discount: 20 },
    { id: 5, name: "Bread", category: "bakery", price: 50, originalPrice: 60, icon: "🥐", rating: 4.2, reviews: 298, stock: 60, description: "Fresh bread", discount: 17 },
    { id: 6, name: "Croissant", category: "bakery", price: 80, originalPrice: 100, icon: "🥐", rating: 4.4, reviews: 156, stock: 35, description: "Butter croissant", discount: 20 },
    { id: 7, name: "Cake", category: "bakery", price: 200, originalPrice: 250, icon: "🎂", rating: 4.5, reviews: 342, stock: 20, description: "Chocolate cake", discount: 20 },
    { id: 8, name: "Cookies", category: "bakery", price: 120, originalPrice: 150, icon: "🍪", rating: 4.3, reviews: 278, stock: 45, description: "Chocolate cookies", discount: 20 },
    { id: 9, name: "Tomato", category: "vegetables", price: 30, originalPrice: 40, icon: "🍅", rating: 4.1, reviews: 487, stock: 100, description: "Fresh tomato", discount: 25 },
    { id: 10, name: "Lettuce", category: "vegetables", price: 25, originalPrice: 35, icon: "🥬", rating: 4.0, reviews: 234, stock: 60, description: "Green lettuce", discount: 29 },
    { id: 11, name: "Carrot", category: "vegetables", price: 35, originalPrice: 50, icon: "🥕", rating: 4.2, reviews: 412, stock: 80, description: "Fresh carrot", discount: 30 },
    { id: 12, name: "Cucumber", category: "vegetables", price: 20, originalPrice: 30, icon: "🥒", rating: 3.9, reviews: 198, stock: 70, description: "Fresh cucumber", discount: 33 },
    { id: 13, name: "Apple", category: "fruits", price: 80, originalPrice: 100, icon: "🍎", rating: 4.4, reviews: 567, stock: 50, description: "Red apple", discount: 20 },
    { id: 14, name: "Banana", category: "fruits", price: 40, originalPrice: 60, icon: "🍌", rating: 4.2, reviews: 432, stock: 100, description: "Yellow banana", discount: 33 },
    { id: 15, name: "Orange", category: "fruits", price: 60, originalPrice: 80, icon: "🍊", rating: 4.3, reviews: 289, stock: 45, description: "Juicy orange", discount: 25 },
    { id: 16, name: "Strawberry", category: "fruits", price: 150, originalPrice: 200, icon: "🍓", rating: 4.5, reviews: 198, stock: 30, description: "Fresh strawberry", discount: 25 },
    { id: 17, name: "Chips", category: "snacks", price: 30, originalPrice: 40, icon: "🍟", rating: 4.0, reviews: 634, stock: 200, description: "Potato chips", discount: 25 },
    { id: 18, name: "Popcorn", category: "snacks", price: 25, originalPrice: 35, icon: "🍿", rating: 4.1, reviews: 321, stock: 150, description: "Buttery popcorn", discount: 29 },
    { id: 19, name: "Nuts Mix", category: "snacks", price: 180, originalPrice: 250, icon: "🥜", rating: 4.4, reviews: 287, stock: 60, description: "Mixed nuts", discount: 28 },
    { id: 20, name: "Granola Bar", category: "snacks", price: 50, originalPrice: 70, icon: "🍫", rating: 4.2, reviews: 234, stock: 100, description: "Granola bar", discount: 29 },
    { id: 21, name: "Coffee", category: "beverages", price: 200, originalPrice: 280, icon: "☕", rating: 4.3, reviews: 412, stock: 40, description: "Ground coffee", discount: 29 },
    { id: 22, name: "Tea", category: "beverages", price: 120, originalPrice: 160, icon: "🫖", rating: 4.1, reviews: 298, stock: 50, description: "Loose leaf tea", discount: 25 },
    { id: 23, name: "Juice", category: "beverages", price: 100, originalPrice: 150, icon: "🧃", rating: 4.0, reviews: 234, stock: 60, description: "Orange juice", discount: 33 },
    { id: 24, name: "Energy Drink", category: "beverages", price: 80, originalPrice: 120, icon: "⚡", rating: 3.8, reviews: 178, stock: 70, description: "Energy drink", discount: 33 },
    { id: 25, name: "Chicken", category: "meat", price: 250, originalPrice: 350, icon: "🍗", rating: 4.4, reviews: 456, stock: 35, description: "Chicken breast", discount: 29 },
    { id: 26, name: "Fish", category: "meat", price: 300, originalPrice: 400, icon: "🐟", rating: 4.3, reviews: 234, stock: 25, description: "Fish fillets", discount: 25 },
    { id: 27, name: "Mutton", category: "meat", price: 400, originalPrice: 550, icon: "🥩", rating: 4.2, reviews: 189, stock: 20, description: "Mutton cut", discount: 27 },
    { id: 28, name: "Eggs", category: "meat", price: 60, originalPrice: 80, icon: "🥚", rating: 4.5, reviews: 678, stock: 100, description: "Fresh eggs", discount: 25 },
    { id: 29, name: "Turmeric", category: "spices", price: 80, originalPrice: 120, icon: "🌶️", rating: 4.3, reviews: 234, stock: 50, description: "Turmeric powder", discount: 33 },
    { id: 30, name: "Chili Powder", category: "spices", price: 100, originalPrice: 150, icon: "🌶️", rating: 4.2, reviews: 187, stock: 40, description: "Chili powder", discount: 33 },
    { id: 31, name: "Cumin", category: "spices", price: 120, originalPrice: 180, icon: "🌾", rating: 4.1, reviews: 145, stock: 35, description: "Cumin seeds", discount: 33 },
    { id: 32, name: "Coriander", category: "spices", price: 90, originalPrice: 130, icon: "🌿", rating: 4.2, reviews: 156, stock: 45, description: "Coriander", discount: 31 }
];

// ============================================
// STATE
// ============================================
let cart = [];
let currentUser = null;
let currentPage = 'home';
let selectedCategory = 'all';
let selectedSort = 'name';
let maxPriceFilter = 1000;
let searchQuery = '';

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('App loaded');
    console.log('PRODUCTS count:', PRODUCTS.length);
    renderProducts();
    setupEventListeners();
});

// ============================================
// RENDER PRODUCTS
// ============================================
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    console.log('Rendering products, grid element:', !!grid);
    
    if (!grid) {
        console.error('Products grid not found!');
        return;
    }

    let filtered = PRODUCTS.filter(p => {
        const categoryMatch = selectedCategory === 'all' || p.category === selectedCategory;
        const priceMatch = p.price <= maxPriceFilter;
        const searchMatch = p.name.toLowerCase().includes(searchQuery) || p.description.toLowerCase().includes(searchQuery);
        return categoryMatch && priceMatch && searchMatch;
    });

    // Sort
    if (selectedSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    console.log('Filtered products count:', filtered.length);

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="product-image">${p.icon}</div>
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-category">${p.category}</div>
                <div class="product-rating">⭐ ${p.rating}</div>
                <div class="product-price">
                    <span class="price">₹${p.price}</span>
                    <span class="original-price">₹${p.originalPrice}</span>
                    <span class="discount-badge">${p.discount}% OFF</span>
                </div>
                <button class="btn-add-cart" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// ============================================
// CART FUNCTIONS
// ============================================
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) cartCountEl.textContent = count;
}

function showCart() {
    const cartContainer = document.getElementById('cartItems');
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; padding: 20px;">Cart is empty</p>';
        return;
    }
    
    let total = 0;
    cartContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item">
                <div>${item.icon} ${item.name}</div>
                <div>₹${item.price} x ${item.quantity} = ₹${itemTotal}</div>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    }).join('');
    
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `₹${total}`;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    showCart();
}

// ============================================
// PAGE NAVIGATION
// ============================================
function showPage(page) {
    document.querySelectorAll('[data-page]').forEach(el => el.style.display = 'none');
    const pageEl = document.querySelector(`[data-page="${page}"]`);
    if (pageEl) pageEl.style.display = 'block';
    currentPage = page;
    
    if (page === 'cart') {
        showCart();
    }
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedCategory = btn.dataset.category;
            renderProducts();
        });
    });

    // Sort
    const sortSelect = document.getElementById('sortBy');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            selectedSort = e.target.value;
            renderProducts();
        });
    }

    // Price filter
    const priceInput = document.getElementById('maxPrice');
    if (priceInput) {
        priceInput.addEventListener('input', (e) => {
            maxPriceFilter = e.target.value || 1000;
            renderProducts();
        });
    }

    // Search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase();
            renderProducts();
        });
    }

    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => showPage('cart'));
    }

    // Home button (logo)
    document.querySelector('.logo')?.addEventListener('click', () => showPage('home'));
}

// ============================================
// UTILITIES
// ============================================
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #FF5722;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = `✓ ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
