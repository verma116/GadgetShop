document.addEventListener("DOMContentLoaded", function() {
    // Get brand from URL
    const urlParams = new URLSearchParams(window.location.search);
    const brand = urlParams.get("brand");

    // Define models for each brand
    const accessoriesModels = {
        headphones: [
            { name: "Sony WH-1000XM4", price: 349, image: "/images/h1.webp" },
            { name: "Bose QuietComfort 45", price: 329, image: "/images/h2.webp" },
            { name: "Apple AirPods Max", price: 549, image: "/images/h3.webp" }
        ],
        keyboards: [
            { name: "Logitech MX Keys", price: 99, image: "/images/k1.webp" },
            { name: "Razer Huntsman Mini", price: 129, image: "/images/k2.webp" },
            { name: "Corsair K95 RGB", price: 199, image: "/images/k3.webp" }
        ],
        mice: [
            { name: "Logitech G Pro X", price: 129, image: "logitech_g_pro_x.webp" },
            { name: "Razer DeathAdder V2", price: 69, image: "razer_deathadder_v2.webp" },
            { name: "SteelSeries Rival 600", price: 79, image: "steelseries_rival_600.webp" }
        ]
    };

    // Display brand name
    document.getElementById("brandTitle").innerText = brand ? brand.toUpperCase() + " Models" : "Accessories Models";

    // Get the container
    const modelList = document.getElementById("modelList");

    // Display models for selected brand
    if (brand && accessoriesModels[brand]) {
        accessoriesModels[brand].forEach(model => {
            const modelDiv = document.createElement("div");
            modelDiv.classList.add("model");

            modelDiv.innerHTML = `
                <img src="${model.image}" alt="${model.name}">
                <div class="model-details">
                    <p>${model.name}</p>
                    <p class="price">$${model.price}</p>
                    <div class="buttons">
                        <button onclick="addToCart('${model.name}', ${model.price}, '${model.image}')">Add to Cart</button>
                        <button onclick="buyNow('${model.name}', ${model.price}, '${model.image}')">Buy Now</button>
                    </div>
                </div>
            `;

            modelList.appendChild(modelDiv);
        });
    } else {
        modelList.innerHTML = "<p>No models available for this category.</p>";
    }
});

// Function to add items to cart (with image)
function addToCart(model, price, image) {
    // Ensure cart is an array
    let cart = JSON.parse(localStorage.getItem("cart"));
    
    if (!Array.isArray(cart)) {
        cart = []; // If not an array, reset to empty
    }

    // Check if the item already exists in the cart
    let existingItem = cart.find(item => item.name === model);

    if (existingItem) {
        existingItem.quantity += 1; // Increase quantity if already in cart
    } else {
        cart.push({ name: model, price: price, image: image, quantity: 1 });
    }

    // Save updated cart data back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${model} added to cart!`);
}



// Function for Buy Now (redirects to checkout)
function buyNow(productName, price) {
        localStorage.setItem("selectedProduct", JSON.stringify({ name: productName, price: price }));
        window.location.href = "/payment"; // Redirect to the payment page
    }
