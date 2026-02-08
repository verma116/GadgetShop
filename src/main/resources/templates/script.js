// Search Products
function searchProducts() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.querySelectorAll(".product");

    products.forEach(product => {
        let name = product.getElementsByTagName("h3")[0].innerText.toLowerCase();
        if (name.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

// Filter Categories
function filterCategory(category) {
    let products = document.querySelectorAll(".product");

    products.forEach(product => {
        if (category === "all" || product.getAttribute("data-category") === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

// View Product Details
function viewProduct(name, color, price, description) {
    let productDetails = `
        <h2>${name}</h2>
        <p>Color: ${color}</p>
        <p>Price: $${price}</p>
        <p>Description: ${description}</p>
        <button onclick="addToCart('${name}', '${color}', ${price})">Add to Cart</button>
        <button onclick="proceedToPayment()">Buy Now</button>
    `;
    document.body.innerHTML = productDetails;
}

// Add to Cart
function addToCart(name, color, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, color, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart!");
}

// Load Cart Items
window.onload = function () {
    let cartItems = document.getElementById("cartItems");
    if (cartItems) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <p>${item.name} - ${item.color} - $${item.price}</p>
            </div>
        `).join("");
    }
};

// Proceed to Payment
function proceedToPayment() {
    alert("Redirecting to Payment Page...");
    window.location.href = "/payment";
}
