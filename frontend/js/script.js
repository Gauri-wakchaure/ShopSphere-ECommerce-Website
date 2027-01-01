// Select cart count element
let cartCount = document.getElementById("cart-count");

// Select all Add to cart buttons
let cartButtons = document.querySelectorAll(".add-to-cart");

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

// Select favourite count 
let favouriteCount = document.getElementById("favourite-count");

// Select all favourite buttons
let favouriteButtons = document.querySelectorAll(".add-to-favourites");

// Initial Count
let favouriteTotal = 0;

// Add click event
favouriteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        favouriteTotal++;

        favouriteCount.textContent = favouriteTotal;

        button.textContent = "♥ Added to Favourites";

        button.disabled = true;
    });
});