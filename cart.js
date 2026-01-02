let cart = JSON.parse(localStorage.getItem('royal_cart')) || [];

function updateUI() {
    const badges = document.querySelectorAll('.cart-count');
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    badges.forEach(b => b.innerText = count);
    localStorage.setItem('royal_cart', JSON.stringify(cart));
}

function addToCart(name, price, id) {
    const qty = parseFloat(document.getElementById(id).value);
    let existing = cart.find(i => i.name === name);
    if (existing) { existing.qty += qty; } 
    else { cart.push({ name, price, qty }); }
    updateUI();
    alert("Added " + qty + "kg to cart!");
}

updateUI();
