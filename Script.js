// Simple Cart Counter Logic
let count = 0;
const cartBtn = document.querySelector('.cart-btn');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        count++;
        cartBtn.textContent = `Cart (${count})`;
        
        // Visual feedback
        button.textContent = "Added!";
        button.style.backgroundColor = "#28a745";
        button.style.color = "white";
        
        setTimeout(() => {
            button.textContent = "Add to Cart";
            button.style.backgroundColor = "transparent";
            button.style.color = "#007AFF";
        }, 1000);
    });
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});