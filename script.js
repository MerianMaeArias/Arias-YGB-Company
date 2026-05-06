const products = [
    // SKINCARE PRODUCTS
    { id: 1, name: 'MOISTURIZER CREAM', price: 380, originalPrice: 450, img: 'https://i.pinimg.com/736x/5f/e3/52/5fe3522fe48ed25387c562231641cdb2.jpg', category: 'skincare', variant: '50ml' },
    { id: 2, name: 'VITAMIN C SERUM', price: 550, originalPrice: 650, img: 'https://i.pinimg.com/1200x/b2/99/0a/b2990a6f33e86bdeb75e8842a12bca03.jpg', category: 'skincare', variant: '30ml' },
    { id: 4, name: 'SUNSCREEN SPF50', price: 420, originalPrice: 500, img: 'https://i.pinimg.com/736x/3e/af/42/3eaf426483a55f98bb7ff88a3d5d555d.jpg', category: 'skincare', variant: '50ml' },

    // MAKEUPS
    { id: 5, name: 'MATTE LIPSTICK RED', price: 299, originalPrice: 350, img: 'https://i.pinimg.com/736x/06/0c/bd/060cbd2f2d8ea064f93e222e0f4d9d39.jpg', category: 'makeup', variant: 'Red' },
    { id: 6, name: 'LIQUID FOUNDATION', price: 450, originalPrice: 520, img: 'https://i.pinimg.com/736x/4a/47/cc/4a47ccfa3d3d4f14a0f4032f76f8e251.jpg', category: 'makeup', variant: 'Natural' },
    { id: 7, name: 'EYESHADOW PALETTE', price: 620, originalPrice: 750, img: 'https://i.pinimg.com/736x/15/11/ca/1511cae531993f9fd8fa7906fdb1b237.jpg', category: 'makeup', variant: '12 Colors' }
];

let cart = [];
const skincareContainer = document.getElementById('skincare-products');
const makeupContainer = document.getElementById('makeup-products');

document.querySelector('.cart').innerHTML = `
    <div class="cart-header">
        <h2>🛒 Shopping Cart (<span id="cart-count">0</span>)</h2>
    </div>
    <div class="cart-items" id="cart-items">
        <div class="empty-cart">Cart is empty</div>
    </div>
    <div class="cart-footer">
        <div class="cart-footer-top">
            <input type="checkbox" id="select-all" onchange="toggleAllCheck()">
            <label for="select-all">All</label>
        </div>
        <div class="cart-total">Total: ₱<span id="cart-total">0</span></div>
        <button class="checkout-btn" onclick="checkout()">Check Out</button>
    </div>
`;

const cartItemsDiv = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');

products.forEach(product => {
    const productHTML = `
        <div class="product-item">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₱${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;

    if (product.category === 'skincare') {
        skincareContainer.innerHTML += productHTML;
    } else {
        makeupContainer.innerHTML += productHTML;
    }
});

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1, checked: true });
    }
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function toggleCheck(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.checked = !item.checked;
        updateCart();
    }
}

function toggleAllCheck() {
    const allChecked = cart.every(item => item.checked);
    cart.forEach(item => item.checked = !allChecked);
    updateCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateCart() {
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div class="empty-cart">Cart is empty</div>';
        cartCountSpan.textContent = 0;
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div class="cart-item-row">
                <input type="checkbox" ${item.checked ? 'checked' : ''} onchange="toggleCheck(${item.id})">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-variant">${item.variant}</div>
                    <div>
                        <span class="cart-item-price">₱${item.price}</span>
                        <span class="cart-item-original-price">₱${item.originalPrice}</span>
                    </div>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('');

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpan.textContent = totalItems;
    }

    const total = cart.reduce((sum, item) => item.checked ? sum + (item.price * item.quantity) : sum, 0);
    cartTotalSpan.textContent = total.toFixed(2);
    
    const allChecked = cart.length > 0 && cart.every(item => item.checked);
    const selectAllCheckbox = document.getElementById('select-all');
    if (selectAllCheckbox) selectAllCheckbox.checked = allChecked;
}

function checkout() {
    const checkedItems = cart.filter(item => item.checked);
    if(checkedItems.length === 0) {
        alert('Select items to checkout!');
    } else {
        let receipt = 'Order Summary:\n\n';
        checkedItems.forEach(item => {
            receipt += `${item.name} x${item.quantity} = ₱${item.price * item.quantity}\n`;
        });
        receipt += `\nTotal: ₱${checkedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)}`;
        receipt += '\n\nThank you for shopping!';
        alert(receipt);
        cart = cart.filter(item => !item.checked);
        updateCart();
    }
}

updateCart();