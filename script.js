let cart = [];

function addToCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ₹${item.price}
            x ${item.quantity}
            <button onclick="removeItem(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(li);

        total += item.price * item.quantity;

    });

    document.getElementById("total").innerText = total;
}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

function placeOrder() {

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];

    displayCart();
}