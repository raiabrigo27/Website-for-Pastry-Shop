// Fetch all items
function fetchItems() {
    fetch('public/php/crud.php?action=read')  // Adjusted path if needed
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('itemTableBody');
            tbody.innerHTML = ''; // Clear table body
            console.log('Fetched items:', data);  // Debugging line

            if (data && data.length) {
                data.forEach(item => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${item.image ? `<img src="public/img/uploads/${item.image}" alt="Item Image" style="width: 80px; height: 80px;">` : 'No Image'}</td>
                        <td>${item.name}</td>
                        <td>₱ ${item.price}</td>
                        <td>${item.productType}</td>
                        <td>
                            <div class="buttons">
                                <button popovertarget="modal2" style="background-color: #344e41; color: #ffffff;" onclick="editItem(${item.id}, '${item.name}', '${item.price}', '${item.image}')">
                                    <i class="fa fa-edit"></i> Edit
                                </button>
                                <button style="background-color: #780000; color: #ffffff;" onclick="deleteItem(${item.id})">
                                    <i class="fa fa-trash"></i>Delete
                                </button>
                            </div>
                        </td>
                    `;
                    tbody.appendChild(row);
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="5">No items found.</td></tr>';
            }
        })
        .catch(error => {
            console.error('Error fetching items:', error);
            alert('An error occurred while fetching the items.');
        });
}

// Add a new item
document.getElementById('itemForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    fetch('public/php/crud.php?action=create', {  // Adjusted path
        method: 'POST',
        body: formData,
    })
        .then(response => response.text())
        .then(data => {
            alert(data);
            fetchItems();
            this.reset();
        })
        .catch(error => {
            console.error('Error adding item:', error);
            alert('Failed to add item.');
        });
});

// Update an item
document.getElementById('itemForm2').addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    fetch('public/php/crud.php?action=update', {  // Adjusted path
        method: 'POST',
        body: formData,
    })
        .then(response => response.text())
        .then(data => {
            alert(data);
            fetchItems();
            this.reset();
        })
        .catch(error => {
            console.error('Error updating item:', error);
            alert('Failed to update item.');
        });
});

// Prepare to edit an item
function editItem(id, name, price, image) {
    document.getElementById('itemId2').value = id;
    document.getElementById('name2').value = name;
    document.getElementById('price2').value = price;
}

// Delete an item
function deleteItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        fetch(`public/php/crud.php?action=delete&id=${id}`)  // Adjusted path
            .then(response => response.text())
            .then(data => {
                alert(data);
                fetchItems();
            })
            .catch(error => {
                console.error('Error deleting item:', error);
                alert('Failed to delete item.');
            });
    }
}

// Search for items
function searchItems() {
    const query = document.getElementById('searchInput').value;
    fetch(`public/php/crud.php?action=search&query=${encodeURIComponent(query)}`)  // Adjusted path
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('itemTableBody');
            tbody.innerHTML = '';
            console.log('Search results:', data);  // Debugging line

            if (data && data.length) {
                data.forEach(item => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td id='img_td'>${item.image ? `<img src="public/img/uploads/${item.image}" alt="Item Image" style="width: 80px; height: 80px;">` : 'No Image'}</td>
                        <td>${item.name}</td>
                        <td>₱ ${item.price}</td>
                        <td>${item.productType}</td>
                        <td>
                            <div class="buttons">
                                <button popovertarget="modal2" style="background-color: #344e41;" onclick="editItem(${item.id}, '${item.name}', '${item.price}', '${item.image}')">
                                    <i class="fa fa-edit"></i> Edit
                                </button>
                                <button style="background-color: #780000;" onclick="deleteItem(${item.id})">
                                    <i class="fa fa-trash"></i> Delete
                                </button>
                            </div>
                        </td>
                    `;
                    tbody.appendChild(row);
                });
            } else {
                tbody.innerHTML = '<tr><td colspan="5">No results found.</td></tr>';
            }
        })
        .catch(error => {
            console.error('Error searching items:', error);
            alert('Failed to search items.');
        });
}

// Load items on page load
fetchItems();
