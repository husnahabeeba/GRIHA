import { products } from './products.js';

// Simple Cart State
let cart = JSON.parse(localStorage.getItem('griha_cart')) || [];

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        countElement.innerText = cart.length;
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        localStorage.setItem('griha_cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${product.name} added to cart!`);
    }
}

// Global exposure for onClick handlers (since we use type=module)
window.addToCart = addToCart;

// Init
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});
