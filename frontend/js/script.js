// Select cart count element
let cartCount = document.getElementById("cart-count");

// Select all Add to cart buttons
let cartButtons = document.querySelectorAll("..add-to-cart");

// Initial cart count
let count = 0;

// Add clicks event to every buttons
cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {
        
        count++;

        cartCount.textContent = count;

        alert("Product added to cart!");
    });
});