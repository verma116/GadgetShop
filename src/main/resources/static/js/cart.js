document.addEventListener("DOMContentLoaded", function() {
    loadCartItems();

    // Attach event listener to clear cart button
    document.getElementById("clearCartBtn").addEventListener("click", clearCart);

    // Attach event listener to checkout button
    document.getElementById("checkoutBtn").addEventListener("click", function() {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        if (cart.length === 0) {
            alert("Your cart is empty. Please add items before checking out.");
        } else {
            window.location.href = "/payment"; // Redirect to payment page
        }
    });
});

// Function to load cart items
function loadCartItems() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartContainer = document.getElementById("cartItems");
    cartContainer.innerHTML = ""; // Clear old content
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cart.forEach((item, index) => {
            const cartItem = document.createElement("div");
            cartItem.classList.add("cart-item");

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="details">
                    <p><strong>${item.name}</strong></p>
                    <p class="price">$${item.price} x ${item.quantity}</p>
                </div>
                <button onclick="removeFromCart(${index})">Remove</button>
            `;

            cartContainer.appendChild(cartItem);
            total += item.price * item.quantity;
        });
    }

    document.getElementById("cartTotal").innerText = `$${total.toFixed(2)}`;
}

// Function to remove an item from cart
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1); // Remove item
    localStorage.setItem("cart", JSON.stringify(cart)); // Update storage
    loadCartItems(); // Reload
}


// Function to remove an item from cart
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1); // Remove item
    localStorage.setItem("cart", JSON.stringify(cart)); // Update storage
    loadCartItems(); // Reload
}

// Function to clear entire cart
function clearCart() {
    localStorage.removeItem("cart");
    loadCartItems();
    alert("Cart has been cleared.");
}
