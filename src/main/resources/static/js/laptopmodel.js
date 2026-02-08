document.addEventListener("DOMContentLoaded", function() {
    // Get brand from URL
    const urlParams = new URLSearchParams(window.location.search);
    const brand = urlParams.get("brand");

    // Define models for each brand
    const smartphoneModels = {
        HP: [
            { name: "HP AMD", price: 1199, image: "/images/hp1.webp" },
            { name: "HP intel core i5", price: 899, image: "/images/hp2.webp" },
            { name: "HP pavilon", price: 699, image: "/images/hp3.webp" }
        ],
        Dell: [
            { name: "Dell i3 Core", price: 1099, image: "/images/d1.webp" },
            { name: "Dell i5", price: 1799, image: "/images/d2.webp" },
            { name: "Dell AMD", price: 449, image: "/images/d3.webp" }
        ],
        Acer: [
            { name: "Acer i3", price: 699, image: "images/oneplus_11.jpg" },
            { name: "Acer i5", price: 449, image: "images/oneplus_nord3.jpg" },
            { name: "Acer i7", price: 899, image: "images/oneplus_10pro.jpg" }
        ]
        // Add other brands here...
    };

    // Display brand name
    document.getElementById("brandTitle").innerText = brand ? brand.toUpperCase() + " Models" : "Smartphone Models";

    // Get the container
    const modelList = document.getElementById("modelList");

    // Display models for selected brand
    if (brand && smartphoneModels[brand]) {
        smartphoneModels[brand].forEach(model => {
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
        modelList.innerHTML = "<p>No models available for this brand.</p>";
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