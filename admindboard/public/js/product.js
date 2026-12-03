// Fetch all items
function fetchItems() {
    fetch('public/php/crud.php?action=read')
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('itemTableBody');
            tbody.innerHTML = ''; // Clear table body
            data.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.image ? `<img src="public/img/uploads/${item.image}" alt="Item Image" style="width: 80px; height: 80px;">` : 'No Image'}</td>
                    <td>${item.name}</td>
                    <td>₱ ${item.price}</td>
                    <td>${item.productType}</td>
                    <!-- Removed the Edit and Delete buttons -->
                `;
                tbody.appendChild(row);
            });            
        })
        .catch(error => console.error('Error fetching items:', error));
}

// Search for items
function searchItems() {
    const query = document.getElementById('searchInput').value;
    fetch(`public/php/crud.php?action=search&query=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('itemTableBody');
            tbody.innerHTML = ''; // Clear table body
            data.forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.image ? `<img src="public/img/uploads/${item.image}" alt="Item Image" style="width: 80px; height: 80px;">` : 'No Image'}</td>
                    <td>${item.name}</td>
                    <td>₱ ${item.price}</td>
                    <td>${item.productType}</td>
                    <!-- Removed the Edit and Delete buttons -->
                `;
                tbody.appendChild(row);
            });            
        })
        .catch(error => console.error('Error searching items:', error));
}

// Load items on page load
fetchItems();
