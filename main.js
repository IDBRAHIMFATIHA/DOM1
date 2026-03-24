document.addEventListener("DOMContentLoaded", () => {
    const finalPrice = document.getElementById("final-price");

    // 1. Function to recalculate the Total Price
    function calculateTotal() {
        let sum = 0;
        const items = document.querySelectorAll(".item");
        
        items.forEach(item => {
            const price = parseFloat(item.querySelector(".unit-price").innerText);
            const qty = parseInt(item.querySelector(".quantity").innerText);
            sum += price * qty;
        });
        
        finalPrice.innerText = sum;
    }

    // 2. Add listeners to all items
    const cartItems = document.querySelectorAll(".item");

    cartItems.forEach(item => {
        const plusBtn = item.querySelector(".plus-btn");
        const minusBtn = item.querySelector(".minus-btn");
        const deleteBtn = item.querySelector(".delete-btn");
        const likeBtn = item.querySelector(".like-btn");
        const quantityText = item.querySelector(".quantity");

        // Quantity Plus
        plusBtn.addEventListener("click", () => {
            quantityText.innerText = parseInt(quantityText.innerText) + 1;
            calculateTotal();
        });

        // Quantity Minus
        minusBtn.addEventListener("click", () => {
            let currentQty = parseInt(quantityText.innerText);
            if (currentQty > 1) {
                quantityText.innerText = currentQty - 1;
                calculateTotal();
            }
        });

        // Delete Item
        deleteBtn.addEventListener("click", () => {
            item.remove(); // Removes the whole row
            calculateTotal(); // Update total after deleting
        });

        // Like Button (Toggle color)
        likeBtn.addEventListener("click", () => {
            likeBtn.classList.toggle("is-liked");
        });
    });
});