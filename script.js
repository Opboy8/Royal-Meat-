// Product Database
const productsData = [
    { id: 1, name: 'Premium Mutton (Curry Cut)', price: 700, img: 'mutton.jpg', note: 'Includes free Liver & Kidney' }
];

// Initialize Cart
let cart = JSON.parse(localStorage.getItem('royal_cart')) || [];

function updateCartUI() {
    const counts = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    counts.forEach(el => el.innerText = totalItems);
    localStorage.setItem('royal_cart', JSON.stringify(cart));
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    const qtyInput = document.getElementById(`qty-${productId}`);
    const qty = parseInt(qtyInput.value);

    let existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ ...product, qty: qty });
    }
    
    updateCartUI();
    alert(`Success! ${qty}kg ${product.name} added to cart.\nReminder: Complimentary Liver & Kidneys are included!`);
}

function toggleMenu() {
    document.getElementById('sidebar').classList.toggle('active');
}

// Sidebar Active Link Highlighter
document.addEventListener("DOMContentLoaded", () => {
    updateCartUI();
    const currentPath = window.location.pathname.split("/").pop() || 'index.html';
    document.querySelectorAll('.sidebar a').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});
