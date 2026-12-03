// Initialize orders page functionality
function initOrdersPage() {
    console.log("Initializing Orders Page...");
    
    // Fetch and display orders
    fetchOrders();

    // Attach search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                searchOrders();
            }
        });
    }
}

// Fetch all orders
function fetchOrders() {
    console.log('Fetching orders...');
    fetch('public/php/orders.php?action=read')
        .then(response => {
            console.log('Response Status:', response.status);
            if (response.ok) {
                return response.json();
            } else {
                console.error('Error fetching orders');
                throw new Error('Network response was not ok.');
            }
        })
        .then(data => {
            console.log('Fetched Data:', data);
            const tbody = document.getElementById('orderTableBody');
            if (tbody) {
                tbody.innerHTML = ''; // Clear table

                if (data && data.length) {
                    data.forEach(order => {
                        const row = document.createElement('tr');
                        row.innerHTML = `
                            <td>${order.orderID}</td>
                            <td>${order.userID}</td>
                            <td>₱ ${parseFloat(order.total).toFixed(2)}</td>
                            <td>${order.status}</td>
                            <td>
                                <button class="approve-btn" style="background-color: #344e41;" onclick="updateOrderStatus(${order.orderID}, 'Approved')">Approve</button>
                                <button class="cancel-btn" style="background-color: #780000;" onclick="updateOrderStatus(${order.orderID}, 'Cancelled')">Cancel</button>
                            </td>
                        `;
                        tbody.appendChild(row);
                    });
                } else {
                    tbody.innerHTML = '<tr><td colspan="5">No orders found.</td></tr>';
                }
            }
        })
        .catch(error => {
            console.error('Error fetching orders:', error);
            alert('An error occurred while fetching the orders.');
        });
}

// Search for orders
function searchOrders() {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) {
        fetchOrders(); // Fetch all if search query is empty
        return;
    }

    fetch(`public/php/orders.php?action=search&query=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('orderTableBody');
            if (tbody) {
                tbody.innerHTML = ''; // Clear table

                if (data && data.length) {
                    data.forEach(order => {
                        const row = document.createElement('tr');
                        row.innerHTML = `
                            <td>${order.orderID}</td>
                            <td>${order.userID}</td>
                            <td>₱ ${parseFloat(order.total).toFixed(2)}</td>
                            <td>${order.status}</td>
                            <td>
                                <button class="approve-btn" style="background-color: #344e41;" onclick="updateOrderStatus(${order.orderID}, 'Approved')">Approve</button>
                                <button class="cancel-btn" style="background-color: #780000;" onclick="updateOrderStatus(${order.orderID}, 'Cancelled')">Cancel</button>
                            </td>
                        `;
                        tbody.appendChild(row);
                    });
                } else {
                    tbody.innerHTML = '<tr><td colspan="5">No matching orders found.</td></tr>';
                }
            }
        })
        .catch(error => {
            console.error('Error searching orders:', error);
            alert('An error occurred while searching for orders.');
        });
}

// Update the status of an order
function updateOrderStatus(orderID, status) {
    if (!confirm(`Are you sure you want to mark this order as "${status}"?`)) {
        return;
    }

    const formData = new FormData();
    formData.append('orderID', orderID);
    formData.append('status', status);

    fetch('public/php/orders.php?action=updateStatus', {
        method: 'POST',
        body: formData,
    })
        .then(response => response.text())
        .then(data => {
            alert(data); // Display success message
            fetchOrders(); // Refresh orders
        })
        .catch(error => {
            console.error(`Error updating status to "${status}":`, error);
            alert(`Failed to update order status to "${status}".`);
        });
}

// Attach initOrdersPage to DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    const ordersContainer = document.getElementById('orderTableBody');
    if (ordersContainer) {
        initOrdersPage();
    }
});
