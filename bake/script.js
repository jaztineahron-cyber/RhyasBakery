// ===========================
// PRODUCT DATABASE (Pinoy Breads Only)
// ===========================
const products = [
    {id: 1, name: "Pandesal", price: 5, stock: 100},
    {id: 2, name: "Ensaymada", price: 25, stock: 50},
    {id: 3, name: "Spanish Bread", price: 20, stock: 60},
    {id: 4, name: "Pan de Coco", price: 15, stock: 70},
    {id: 5, name: "Monay", price: 10, stock: 80},
    {id: 6, name: "Kabayan", price: 18, stock: 40}
];

let cart = [];
let orders = [];

// ===========================
// LOAD PRODUCTS
// ===========================
function loadProducts() {
    const productList = document.getElementById("product-list");
    products.forEach(product => {
        productList.innerHTML += `
            <div class="card">
                <h3>${product.name}</h3>
                <p>Price: ₱${product.price}</p>
                <p>Stock: ${product.stock}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

// ===========================
// ADD TO CART
// ===========================
function addToCart(id) {
    const product = products.find(p => p.id === id);

    // Inventory Check
    if(product.stock <= 0){
        alert("Out of stock!");
        return;
    }

    cart.push(product);
    product.stock--;
    updateCart();
}

// ===========================
// UPDATE CART
// ===========================
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        cartItems.innerHTML += `<p>${item.name} - ₱${item.price}</p>`;
        total += item.price;
    });

    totalElement.textContent = total;
    cartCount.textContent = cart.length;
}

// ===========================
// TOGGLE CART
// ===========================
function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
}

// ===========================
// APPLICATION LAYER
// ===========================

// Order Validation
function validateOrder() {
    if(cart.length === 0){
        alert("Cart is empty!");
        return false;
    }
    return true;
}

// Order Processing
function processOrder() {
    const orderTotal = cart.reduce((sum, item) => sum + item.price, 0);

    const order = {
        id: Date.now(),
        items: [...cart],
        total: orderTotal,
        date: new Date().toLocaleString()
    };

    orders.push(order);
}

// Place Order (Business Logic Controller)
function placeOrder() {

    if(!validateOrder()) return;

    processOrder();
    cart = [];
    updateCart();
    displayOrders();

    alert("Order placed successfully!");
}

// ===========================
// CUSTOMER DASHBOARD
// ===========================
function displayOrders() {
    const history = document.getElementById("order-history");
    history.innerHTML = "";

    orders.forEach(order => {
        history.innerHTML += `
            <div class="card">
                <h4>Order #${order.id}</h4>
                <p>Date: ${order.date}</p>
                <p>Total: ₱${order.total}</p>
            </div>
        `;
    });
}

// ===========================
// INIT
// ===========================
loadProducts();
