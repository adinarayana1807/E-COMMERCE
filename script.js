// ========== SAMPLE PRODUCTS DATA ==========
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://via.placeholder.com/250?text=Wireless+Headphones",
        category: "electronics",
        rating: 4.5,
        reviews: 128,
        description: "Experience premium sound quality with noise cancellation technology.",
        features: ["Active Noise Cancellation", "30-hour Battery Life", "Bluetooth 5.0", "Premium Comfort Fit"]
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 199.99,
        originalPrice: 249.99,
        image: "https://via.placeholder.com/250?text=Smart+Watch",
        category: "electronics",
        rating: 4.7,
        reviews: 256,
        description: "Stay connected with our advanced smart watch featuring health tracking.",
        features: ["Heart Rate Monitor", "Sleep Tracking", "GPS", "Water Resistant"]
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 89.99,
        originalPrice: 129.99,
        image: "https://via.placeholder.com/250?text=Running+Shoes",
        category: "fashion",
        rating: 4.3,
        reviews: 89,
        description: "Comfortable and stylish running shoes for all terrains.",
        features: ["Lightweight", "Breathable Mesh", "Cushioned Sole", "Durable Rubber"]
    },
    {
        id: 4,
        name: "Premium T-Shirt",
        price: 29.99,
        originalPrice: 49.99,
        image: "https://via.placeholder.com/250?text=Premium+T-Shirt",
        category: "fashion",
        rating: 4.4,
        reviews: 156,
        description: "High-quality cotton t-shirt with comfortable fit.",
        features: ["100% Cotton", "Soft Touch", "Fade Resistant", "Available Sizes"]
    },
    {
        id: 5,
        name: "Programming Book",
        price: 39.99,
        originalPrice: 59.99,
        image: "https://via.placeholder.com/250?text=Programming+Book",
        category: "books",
        rating: 4.6,
        reviews: 67,
        description: "Learn advanced programming concepts from industry experts.",
        features: ["600+ Pages", "Code Examples", "Practical Projects", "Updated Content"]
    },
    {
        id: 6,
        name: "Coffee Maker",
        price: 119.99,
        originalPrice: 159.99,
        image: "https://via.placeholder.com/250?text=Coffee+Maker",
        category: "home",
        rating: 4.8,
        reviews: 234,
        description: "Brew perfect coffee every time with our smart coffee maker.",
        features: ["Programmable Timer", "Auto Shutoff", "Large Capacity", "Easy Cleaning"]
    },
    {
        id: 7,
        name: "Desk Lamp LED",
        price: 44.99,
        originalPrice: 69.99,
        image: "https://via.placeholder.com/250?text=Desk+Lamp",
        category: "home",
        rating: 4.5,
        reviews: 92,
        description: "Energy-efficient LED desk lamp with adjustable brightness.",
        features: ["LED Technology", "USB Charging", "Adjustable", "Eye Protection"]
    },
    {
        id: 8,
        name: "Backpack",
        price: 59.99,
        originalPrice: 89.99,
        image: "https://via.placeholder.com/250?text=Backpack",
        category: "fashion",
        rating: 4.4,
        reviews: 178,
        description: "Spacious and durable backpack perfect for travel and daily use.",
        features: ["Water Resistant", "Multiple Compartments", "Ergonomic Design", "TSA Approved"]
    }
];

// ========== STATE MANAGEMENT ==========
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentProduct = null;

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartCount();
    setupEventListeners();
    loadCartFromStorage();
});

// ========== RENDER PRODUCTS ==========
function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToRender.forEach(product => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-badge">${discount}% OFF</div>
            </div>
            <div class="product-body">
                <div class="product-category">${product.category.toUpperCase()}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
                <div class="product-prices">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <span class="product-original-price">$${product.originalPrice.toFixed(2)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" data-id="${product.id}">Add to Cart</button>
                    <button class="btn-wishlist"><i class="fas fa-heart"></i></button>
                </div>
            </div>
        `;

        // Add click event to view product details
        productCard.querySelector('.product-image-container').addEventListener('click', () => {
            showProductDetails(product);
        });

        // Add to cart event
        productCard.querySelector('.btn-add-cart').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product);
        });

        grid.appendChild(productCard);
    });
}

// ========== PRODUCT DETAILS MODAL ==========
function showProductDetails(product) {
    currentProduct = product;
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalRating').innerHTML = `<span class="stars">${stars}</span> ${product.rating} (${product.reviews} reviews)`;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalOriginalPrice').textContent = `$${product.originalPrice.toFixed(2)}`;
    document.getElementById('quantity').value = 1;

    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = '';
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    document.getElementById('productModal').classList.add('show');
}

// ========== SHOPPING CART FUNCTIONS ==========
function addToCart(product) {
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    saveCartToStorage();
    updateCartCount();
    closeModal();
    showCartNotification();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCartToStorage();
        updateCartCount();
        renderCart();
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        document.getElementById('subtotal').textContent = '$0.00';
        document.getElementById('total').textContent = '$5.00';
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="remove-item" onclick="removeFromCart(${item.id})">Remove</div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 5.00;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();
}

function showCartNotification() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: var(--secondary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 300;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = 'Product added to cart!';
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 2000);
}

// ========== SEARCH AND FILTER ==========
document.getElementById('searchInput').addEventListener('input', filterProducts);
document.getElementById('categoryFilter').addEventListener('change', filterProducts);
document.getElementById('sortFilter').addEventListener('change', filterProducts);

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('sortFilter').value;

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || product.category === category;
        return matchesSearch && matchesCategory;
    });

    // Sort
    if (sortBy === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    renderProducts(filtered);
}

// ========== CHECKOUT ==========
document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const orderNumber = '#' + Math.floor(Math.random() * 1000000);
    document.getElementById('orderNumber').textContent = `Order Number: ${orderNumber}`;

    closeModal();
    document.getElementById('successModal').classList.add('show');

    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartCount();
});

// ========== MODAL CONTROLS ==========
document.getElementById('cartIcon').addEventListener('click', (e) => {
    e.preventDefault();
    renderCart();
    document.getElementById('cartModal').classList.add('show');
});

document.getElementById('closeCart').addEventListener('click', () => {
    document.getElementById('cartModal').classList.remove('show');
});

document.getElementById('continueShopping').addEventListener('click', () => {
    document.getElementById('cartModal').classList.remove('show');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    document.getElementById('cartModal').classList.remove('show');
    document.getElementById('checkoutModal').classList.add('show');
});

document.getElementById('closeModal').addEventListener('click', () => {
    closeModal();
});

document.getElementById('closeCheckout').addEventListener('click', () => {
    closeModal();
});

document.getElementById('continueBtn').addEventListener('click', () => {
    document.getElementById('successModal').classList.remove('show');
    renderProducts(products);
});

document.getElementById('increaseQty').addEventListener('click', () => {
    const qty = document.getElementById('quantity');
    qty.value = parseInt(qty.value) + 1;
});

document.getElementById('decreaseQty').addEventListener('click', () => {
    const qty = document.getElementById('quantity');
    qty.value = Math.max(1, parseInt(qty.value) - 1);
});

document.getElementById('addToCartBtn').addEventListener('click', () => {
    if (currentProduct) {
        addToCart(currentProduct);
    }
});

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.id === 'productModal') {
        closeModal();
    }
    if (e.target.id === 'checkoutModal') {
        closeModal();
    }
});

function closeModal() {
    document.getElementById('productModal').classList.remove('show');
    document.getElementById('checkoutModal').classList.remove('show');
}