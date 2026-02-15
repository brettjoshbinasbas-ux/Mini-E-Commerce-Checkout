// ==========================================
// STEP 1: PRODUCT DATA
// ==========================================

// This array holds all our products
// Think of it as your store's inventory database
const products = [
    {
        id: 1,
        name: "Wireless Mouse",
        price: 450,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1660491083562-d91a64d6ea9c?q=80&w=881&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 2,
        name: "Notebook Set",
        price: 120,
        category: "School Supplies",
        image: "https://www.gouletpens.com/cdn/shop/files/Notebook-Sampler-PackageSet-2025-2_1500x.jpg?v=1760622089"
    },
    {
        id: 3,
        name: "USB Cable",
        price: 150,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1595756630452-736bc8ef3693?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 4,
        name: "Ballpen Pack",
        price: 85,
        category: "School Supplies",
        image: "https://mrpen.com/cdn/shop/files/71OUqLH62iL._AC_SL1500.jpg?v=1756122458&width=600"
    },
    {
        id: 5,
        name: "Phone Stand",
        price: 250,
        category: "Electronics",
        image: "https://target.scene7.com/is/image/Target/GUEST_2f64efbf-9a91-4de7-bed4-ebf7e1597188?wid=1200&hei=1200&qlt=80"
    },
    {
        id: 6,
        name: "Highlighter Set",
        price: 95,
        category: "School Supplies",
        image: "https://baddiesandbudgets.com/cdn/shop/files/HighlightersMainPhoto.png?v=1739252823&width=5000"
    }
];

// ==========================================
// STEP 2: CART STATE (Your Shopping Cart Data)
// ==========================================

// This array will store items the user adds to cart
// Each item will look like: {id: 1, name: "Mouse", price: 450, qty: 2}
let cart = [];

// ==========================================
// STEP 3: RENDER PRODUCTS (Display Products on Page)
// ==========================================

function renderProducts() {
    // Get the container where products will go
    const productList = document.getElementById('productList');
    
    // Clear any existing content
    productList.innerHTML = '';
    
    // Loop through each product and create a card
    products.forEach(product => {
        // Create HTML for each product card
        const productCard = `
            <div class="col">
                <div class="card">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text">
                            <span class="badge bg-secondary">${product.category}</span>
                        </p>
                        <p class="card-text fs-5 fw-bold text-primary">₱${product.price.toFixed(2)}</p>
                        <button class="btn btn-success w-100" onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add this card to the product list
        productList.innerHTML += productCard;
    });
}

// ==========================================
// STEP 4: ADD TO CART FUNCTION
// ==========================================

function addToCart(productId) {
    // Find the product in our products array
    const product = products.find(p => p.id === productId);
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        // Product exists, just increase quantity
        existingItem.qty += 1;
    } else {
        // Product doesn't exist, add it as new item
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            qty: 1
        });
    }
    
    // Update the cart display
    renderCart();
    
    // Update totals
    computeTotals();
}

// ==========================================
// STEP 5: RENDER CART (Display Cart Items)
// ==========================================

function renderCart() {
    const cartBody = document.getElementById('cartTableBody');
    
    // If cart is empty, show message
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted">Cart is empty</td>
            </tr>
        `;
        return;
    }
    
    // Clear existing rows
    cartBody.innerHTML = '';
    
    // Loop through cart items and create rows
    cart.forEach(item => {
        const lineTotal = item.price * item.qty;
        
        const row = `
            <tr>
                <td>${item.name}</td>
                <td>₱${item.price.toFixed(2)}</td>
                <td>
                    <div class="qty-controls">
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateQty(${item.id}, ${item.qty - 1})">−</button>
                        <input type="number" class="form-control form-control-sm" value="${item.qty}" 
                               onchange="updateQty(${item.id}, parseInt(this.value))" min="1">
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateQty(${item.id}, ${item.qty + 1})">+</button>
                    </div>
                </td>
                <td>₱${lineTotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="removeItem(${item.id})">×</button>
                </td>
            </tr>
        `;
        
        cartBody.innerHTML += row;
    });
}

// ==========================================
// STEP 6: UPDATE QUANTITY
// ==========================================

function updateQty(productId, newQty) {
    // Validate: quantity must be at least 1
    if (newQty < 1) {
        alert("Quantity must be at least 1");
        return;
    }
    
    // Find the item in cart
    const item = cart.find(i => i.id === productId);
    
    if (item) {
        // Update its quantity
        item.qty = newQty;
        
        // Re-render cart and recalculate totals
        renderCart();
        computeTotals();
    }
}

// ==========================================
// STEP 7: REMOVE ITEM FROM CART
// ==========================================

function removeItem(productId) {
    // Filter out the item with this ID
    // This creates a new array WITHOUT the removed item
    cart = cart.filter(item => item.id !== productId);
    
    // Update display
    renderCart();
    computeTotals();
}

// ==========================================
// STEP 8: CLEAR ENTIRE CART
// ==========================================

function clearCart() {
    // Ask for confirmation
    if (confirm("Are you sure you want to clear the cart?")) {
        // Empty the cart array
        cart = [];
        
        // Update display
        renderCart();
        computeTotals();
    }
}

// ==========================================
// STEP 9: COMPUTE TOTALS (The Transactional Logic!)
// ==========================================

function computeTotals() {
    // SUBTOTAL: Sum of all (price × qty)
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.qty;
    });
    
    // DISCOUNT RULE: 10% off if subtotal >= ₱1000
    let discount = 0;
    if (subtotal >= 1000) {
        discount = subtotal * 0.10; // 10% discount
    }
    
    // TAX: 12% of (subtotal - discount)
    const taxableAmount = subtotal - discount;
    const tax = taxableAmount * 0.12;
    
    // SHIPPING RULE
    let shipping = 0;
    if (subtotal < 500) {
        shipping = 80;
    } else {
        shipping = 0; // Free shipping
    }
    
    // GRAND TOTAL
    const grandTotal = subtotal - discount + tax + shipping;
    
    // UPDATE THE DISPLAY
    document.getElementById('subtotalDisplay').textContent = `₱${subtotal.toFixed(2)}`;
    document.getElementById('discountDisplay').textContent = `-₱${discount.toFixed(2)}`;
    document.getElementById('taxDisplay').textContent = `₱${tax.toFixed(2)}`;
    document.getElementById('shippingDisplay').textContent = `₱${shipping.toFixed(2)}`;
    document.getElementById('grandTotalDisplay').textContent = `₱${grandTotal.toFixed(2)}`;
    
    // Store these values for later use (receipt generation)
    window.orderTotals = { subtotal, discount, tax, shipping, grandTotal };
}

// ==========================================
// STEP 10: TOGGLE ADDRESS FIELD
// ==========================================

function toggleAddressField() {
    const deliveryOption = document.getElementById('deliveryOption').value;
    const addressGroup = document.getElementById('addressGroup');
    const addressField = document.getElementById('customerAddress');
    
    if (deliveryOption === 'Delivery') {
        // Show address field and make it required
        addressGroup.style.display = 'block';
        addressField.required = true;
    } else {
        // Hide address field and remove requirement
        addressGroup.style.display = 'none';
        addressField.required = false;
    }
}

// ==========================================
// STEP 11: FORM VALIDATION & CHECKOUT
// ==========================================

// Get the form element
const checkoutForm = document.getElementById('checkoutForm');

// Listen for form submission
checkoutForm.addEventListener('submit', function(event) {
    // Prevent default form submission
    event.preventDefault();
    event.stopPropagation();
    
    // Check if cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty! Add items before checkout.");
        return;
    }
    
    // Bootstrap validation
    if (!checkoutForm.checkValidity()) {
        // Form is invalid, show validation messages
        checkoutForm.classList.add('was-validated');
        return;
    }
    
    // Form is valid! Proceed with order
    generateReceipt();
});

// ==========================================
// STEP 12: GENERATE RECEIPT
// ==========================================

function generateReceipt() {
    // Generate unique Order ID
    const orderId = `ORD-2026-${String(Math.floor(Math.random() * 999999)).padStart(6, '0')}`;
    
    // Get current date and time
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-PH');
    const timeStr = now.toLocaleTimeString('en-PH');
    
    // Get customer info from form
    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const paymentMethod = document.getElementById('paymentMethod').value;
    const deliveryOption = document.getElementById('deliveryOption').value;
    const customerAddress = document.getElementById('customerAddress').value;
    
    // Build items HTML
    let itemsHTML = '';
    cart.forEach(item => {
        const lineTotal = item.price * item.qty;
        itemsHTML += `
            <tr>
                <td>${item.name}</td>
                <td class="text-center">${item.qty}</td>
                <td class="text-end">₱${item.price.toFixed(2)}</td>
                <td class="text-end">₱${lineTotal.toFixed(2)}</td>
            </tr>
        `;
    });
    
    // Get totals from computed values
    const { subtotal, discount, tax, shipping, grandTotal } = window.orderTotals;
    
    // Build receipt HTML
    const receiptHTML = `
        <div class="receipt-header">
            <h2>🛒 Mini Checkout System</h2>
            <p class="mb-0"><strong>Order ID:</strong> ${orderId}</p>
            <p><small>${dateStr} ${timeStr}</small></p>
        </div>
        
        <div class="receipt-line"></div>
        
        <h5>Customer Information</h5>
        <p class="mb-1"><strong>Name:</strong> ${customerName}</p>
        <p class="mb-1"><strong>Email:</strong> ${customerEmail}</p>
        <p class="mb-1"><strong>Payment:</strong> ${paymentMethod}</p>
        <p class="mb-1"><strong>Delivery:</strong> ${deliveryOption}</p>
        ${deliveryOption === 'Delivery' ? `<p class="mb-1"><strong>Address:</strong> ${customerAddress}</p>` : ''}
        
        <div class="receipt-line"></div>
        
        <h5>Order Items</h5>
        <table class="table table-sm">
            <thead>
                <tr>
                    <th>Item</th>
                    <th class="text-center">Qty</th>
                    <th class="text-end">Price</th>
                    <th class="text-end">Total</th>
                </tr>
            </thead>
            <tbody>
                ${itemsHTML}
            </tbody>
        </table>
        
        <div class="receipt-line"></div>
        
        <table class="table table-sm table-borderless">
            <tr>
                <td><strong>Subtotal:</strong></td>
                <td class="text-end">₱${subtotal.toFixed(2)}</td>
            </tr>
            <tr class="text-success">
                <td><strong>Discount:</strong></td>
                <td class="text-end">-₱${discount.toFixed(2)}</td>
            </tr>
            <tr>
                <td><strong>Tax (12%):</strong></td>
                <td class="text-end">₱${tax.toFixed(2)}</td>
            </tr>
            <tr>
                <td><strong>Shipping:</strong></td>
                <td class="text-end">₱${shipping.toFixed(2)}</td>
            </tr>
            <tr class="fs-5 fw-bold border-top">
                <td><strong>Grand Total:</strong></td>
                <td class="text-end">₱${grandTotal.toFixed(2)}</td>
            </tr>
        </table>
        
        <div class="text-center mt-4">
            <p class="text-muted">Thank you for your purchase!</p>
        </div>
    `;
    
    // Insert receipt into modal
    document.getElementById('receiptContent').innerHTML = receiptHTML;
    
    // Show the modal
    const modal = new bootstrap.Modal(document.getElementById('receiptModal'));
    modal.show();
    
    // Reset form and cart after successful order
    checkoutForm.reset();
    checkoutForm.classList.remove('was-validated');
    cart = [];
    renderCart();
    computeTotals();
}

// ==========================================
// STEP 13: INITIALIZE APP ON PAGE LOAD
// ==========================================

// When the page loads, display all products
window.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    computeTotals();
});