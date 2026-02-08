document.addEventListener("DOMContentLoaded", function() {
    // Get brand from URL
    const urlParams = new URLSearchParams(window.location.search);
    const brand = urlParams.get("brand");

    // Define models for each brand
    const smartphoneModels = {
        apple: [
            { name: "iPhone 15 Pro", price: 1199, image: "/images/iphone15.jpeg" },
            { name: "iPhone 14", price: 899, image: "/images/iphone14.jpeg" },
            { name: "iPhone 13 Mini", price: 699, image: "/images/iphone13.jpeg" }
        ],
        samsung: [
            { name: "Galaxy S24 Ultra", price: 1099, image: "/images/s1.webp" },
            { name: "Galaxy Z Fold 5", price: 1799, image: "/images/s2.webp" },
            { name: "Galaxy A54", price: 449, image: "/images/s3.webp" }
        ],
        oneplus: [
            { name: "OnePlus 11", price: 699, image: "images/oneplus_11.jpg" },
            { name: "OnePlus Nord 3", price: 449, image: "images/oneplus_nord3.jpg" },
            { name: "OnePlus 10 Pro", price: 899, image: "images/oneplus_10pro.jpg" }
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
