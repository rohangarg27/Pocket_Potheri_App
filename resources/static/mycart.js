document.addEventListener("DOMContentLoaded", loadCartItems);

function loadCartItems() {
    fetch('/api/cart')
        .then(response => response.json())
        .then(data => {
            const cartSection = document.getElementById("cart-items");
            cartSection.innerHTML = ''; // Clear existing items
            data.forEach(item => {
                const cartItem = document.createElement("div");
                cartItem.className = "cart-item";
                cartItem.innerHTML = `
                    <h4>${item.productName}</h4>
                    <p>Price: ₹${item.price}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <button onclick="removeItem(${item.id})">Remove</button>
                `;
                cartSection.appendChild(cartItem);
            });
        })
        .catch(error => console.error("Error loading cart items:", error));
}

function removeItem(itemId) {
    fetch(`/api/cart/${itemId}`, { method: 'DELETE' })
        .then(response => response.json())
        .then(() => {
            loadCartItems(); // Refresh the cart items
        })
        .catch(error => console.error("Error removing item:", error));
}

