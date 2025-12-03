let cart = [];

function addToCart(item, price) {
    cart.push({ item, price });
    updateCart();
}

function updateCart() {
    const cartList = document.getElementById('cart-list');
    const total = document.getElementById('total');
    cartList.innerHTML = '';
    let sum = 0;
    cart.forEach((item, index) => {
        sum += item.price;
        cartList.innerHTML += `<li class="cart-item">${item.item} - $${item.price} <button onclick="removeFromCart(${index})">Remove</button></li>`;
    });
    total.textContent = `Total: $${sum}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function placeOrder() {
    alert('Order placed! (In a real app, this would send data to server)');
    cart = [];
    updateCart();
}