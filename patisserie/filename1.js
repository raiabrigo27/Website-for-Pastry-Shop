var totalPrice = 0;
var total = 0;

// Function to open the modal and fetch product details from the database
function openModal(price, image, name) {
    // Set the initial values
    document.getElementById('name').textContent = name;
    document.getElementById('price').textContent = price;
    document.getElementById('prodImage').src = `public/img/${image}`;

    document.getElementById('quantity').value = 1;

    // Initialize total price
    updateTotalPrice(price); // Show initial total price

    // Add event listener for quantity change
    document.getElementById('quantity').addEventListener('input', function () {
        const quantity = document.getElementById('quantity').value;
        updateTotalPrice(price, quantity);
    });

    $('#orderModal').modal('show');
}

// Function to update the total price in the modal
function updateTotalPrice(price, quantity = 1) {
    if (isNaN(price) || isNaN(quantity)) {
        console.error('Invalid price or quantity', price, quantity);
        return;
    }

    totalPrice = price * quantity; // Ensure totalPrice is a valid number
    document.getElementById('totalPrice').textContent = `₱${totalPrice.toFixed(2)}`; // Update total price in modal
}

// Function to update the total price in the cart modal
function updateTotal(total) {
    if (isNaN(total)) {
        console.error('Invalid total value:', total);
        return;
    }

    document.getElementById('total').textContent = `₱${total.toFixed(2)}`; // Update total price in cart modal
}

// Function to update the cart
function updateCart(name, quantity, totalPrice) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ name: name, quantity: quantity, totalPrice: totalPrice });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to handle "Add to Cart" button click
document.getElementById('addToCartBtn').addEventListener('click', function () {
    const name = document.getElementById('name').textContent;
    const quantity = parseInt(document.getElementById('quantity').value);

    updateCart(name, quantity, totalPrice);
    alert(`${quantity} ${name} ₱${totalPrice}.00 added to cart!`);
    $('#orderModal').modal('hide');
});

// Function to open the cart modal
function openCartModal() {
    displayCartItems();
    $('#cartModal').modal('show');
}

// Function to display cart items in the modal
function displayCartItems() {
    const cartItemsList = document.getElementById('cartItemsList');
    cartItemsList.innerHTML = ''; // Clear previous items

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    total = 0; // Reset total before recalculating it

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li>Your cart is empty</li>';
        updateTotal(total); // Ensure total is 0 when the cart is empty
    } else {
        cart.forEach((item, index) => {
            // Ensure totalPrice is a valid number
            if (isNaN(item.totalPrice)) {
                console.error('Invalid totalPrice for item', item);
                return;
            }

            const listItem = document.createElement('li');
            listItem.classList.add('d-flex', 'justify-content-between', 'align-items-center', 'mb-2');
            listItem.innerHTML = `
                <span>${item.quantity} x ${item.name} = ₱${item.totalPrice}.00</span>
                <button class="btn btn-danger btn-sm" onclick="deleteCartItem(${index})">Delete</button>`;
            cartItemsList.appendChild(listItem);

            total += item.totalPrice; // Add each item's totalPrice to the total
        });

        updateTotal(total); // After the loop, update the total price in the modal
    }
}

// Function to delete an item from the cart
function deleteCartItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1); // Remove the item from the cart
    localStorage.setItem('cart', JSON.stringify(cart)); // Save updated cart to localStorage
    displayCartItems(); // Re-render the cart modal and recalculate total
}

// Function to update the total in the cart modal
function updateTotal(total) {
    document.getElementById('total').textContent = `₱${total.toFixed(2)}`; // Update total price in cart
}



// Trigger the search automatically on page load
$(document).ready(function () {
    function performSearch() {
        const keyword = $('#keyword').val();
        const productType = $('#productType').val();
        const sortBy = $('#sort_by').val();
        const sortOrder = $('#sort_order').val();

        $.ajax({
            url: 'filename1.php',
            type: 'GET',
            data: {
                keyword: keyword,
                productType: productType,
                sort_by: sortBy,
                sort_order: sortOrder
            },
            success: function (response) {
                $('#results').html(response);
            },
            error: function () {
                $('#results').html('<p>An error occurred. Please try again.</p>');
            }
        });
    }

    // Automatically trigger the search on page load
    performSearch();

    // Event handler for the search button click
    $('#search-btn').on('click', function () {
        performSearch();
    });
});

$('#checkoutBtn').on('click', function () {
    let cartData = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;

    if (cartData.length === 0) {
        alert('Cart is empty.');
        return;
    }

    // Calculate the total of the items in the cart
    cartData.forEach(item => {
        if (!isNaN(item.totalPrice)) {
            total += item.totalPrice;
        }
    });

    // Send data to the server for checkout
    $.ajax({
        url: 'checkout.php',
        type: 'POST',
        data: {
            cartData: JSON.stringify(cartData),
            total: total // Send total as a separate parameter
        },
        success: function(response) {
            try {
                const jsonResponse = JSON.parse(response);
                if (jsonResponse.success) {
                    alert('Checkout successful!');
                    // Clear cart from localStorage
                    localStorage.removeItem('cart');
                    // Update the cart modal to show it's empty
                    displayCartItems();
                } else {
                    alert('Checkout failed: ' + jsonResponse.message);
                }
            } catch (e) {
                console.error('Response parsing error:', response);
                alert('An unexpected error occurred.');
            }
        },
        error: function(xhr, status, error) {
            console.error('AJAX Error:', error);
            alert('Checkout failed.');
        }
    });
});
