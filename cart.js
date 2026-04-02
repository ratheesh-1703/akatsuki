// ⭐ Add to Cart
function addToCart(product) {
    const email = localStorage.getItem("email");

    if (!email) {
        alert("Please login!");
        return;
    }

    fetch("http://localhost:3000/api/cart", {   // ✅ FIXED
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email,
            product_name: product.name,
            product_price: product.price,
            product_image: product.image,
            quantity: 1
        })
    })
    .then(res => res.text())
    .then(msg => {
        alert("Added to cart!");
        loadCart();
    })
    .catch(err => console.error(err));
}

// ⭐ Load Cart Items
function loadCart() {
    const email = localStorage.getItem("email");

    fetch(`http://localhost:3000/api/cart?email=${email}`)   // ✅ FIXED
        .then(res => res.json())
        .then(items => {
            let container = document.querySelector(".cart-items");
            container.innerHTML = "";

            items.forEach(item => {
                container.innerHTML += `
                    <div class="cart-item">
                        <img src="${item.product_image}" />
                        <div>
                            <h3>${item.product_name}</h3>
                            <p>₹${item.product_price}</p>

                            <div class="qty-box">
                                <button onclick="updateQty(${item.id}, ${item.quantity - 1})">-</button>
                                <span>${item.quantity}</span>
                                <button onclick="updateQty(${item.id}, ${item.quantity + 1})">+</button>
                            </div>

                            <button onclick="removeItem(${item.id})" class="remove-btn">
                                Remove
                            </button>
                        </div>
                    </div>
                `;
            });
        })
        .catch(err => console.log(err));
}

// ⭐ Update Quantity
function updateQty(id, qty) {
    if (qty < 1) return;

    fetch(`http://localhost:3000/api/cart/${id}`, {   // ✅ FIXED
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: qty })
    })
    .then(res => res.text())
    .then(() => loadCart());
}

// ⭐ Remove Item
function removeItem(id) {
    fetch(`http://localhost:3000/api/cart/${id}`, {   // ✅ FIXED
        method: "DELETE"
    })
    .then(res => res.text())
    .then(() => loadCart());
}

// Load cart on page load
window.onload = loadCart;
