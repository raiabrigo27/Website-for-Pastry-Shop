
function initUsersPage() {
    console.log("Initializing Users Page...");
    
    fetchUsers();

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keypress", (event) => {
            if (event.key === "Enter") {
                searchUsers();
            }
        });
    }
}

function fetchUsers() {
    console.log("Fetching users...");
    fetch("public/php/users.php?action=read")
        .then(response => {
            console.log("Response Status:", response.status);
            if (response.ok) {
                return response.json();
            } else {
                console.error("Error fetching users");
                throw new Error("Network response was not ok.");
            }
        })
        .then(data => {
            console.log("Fetched Data:", data);
            const tbody = document.getElementById("usersTableBody");
            if (tbody) {
                tbody.innerHTML = "";

                if (Array.isArray(data) && data.length > 0) {
                    data.forEach(user => {
                        // Make sure userID exists
                        if (user.userID) {
                            const row = document.createElement("tr");
                            row.innerHTML = `
                                <td>${user.userID}</td> <!-- Displaying user ID -->
                                <td>${user.lastName}</td>
                                <td>${user.firstName}</td>
                                <td>${user.gender}</td>
                                <td>${user.email}</td>
                                <td>${user.contactNum}</td>
                            `;
                            tbody.appendChild(row);
                        } else {
                            console.error("userID not found for user:", user);
                        }
                    });
                } else {
                    tbody.innerHTML = '<tr><td colspan="6">No users found.</td></tr>';
                }
            }
        })
        .catch(error => {
            console.error("Error fetching users:", error);
            alert("An error occurred while fetching the users.");
        });
}

function searchUsers() {
    const query = document.getElementById("searchInput").value.trim();
    if (!query) {
        fetchUsers();
        return;
    }

    console.log("Searching users for query:", query);
    fetch(`public/php/users.php?action=search&query=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById("usersTableBody");
            if (tbody) {
                tbody.innerHTML = "";

                if (Array.isArray(data) && data.length > 0) {
                    data.forEach(user => {
                        // Make sure userID exists
                        if (user.userID) {
                            const row = document.createElement("tr");
                            row.innerHTML = `
                                <td>${user.userID}</td> <!-- Displaying user ID -->
                                <td>${user.lastName}</td>
                                <td>${user.firstName}</td>
                                <td>${user.gender}</td>
                                <td>${user.email}</td>
                                <td>${user.contactNum}</td>
                            `;
                            tbody.appendChild(row);
                        } else {
                            console.error("userID not found for user:", user);
                        }
                    });
                } else {
                    tbody.innerHTML = '<tr><td colspan="6">No matching users found.</td></tr>';
                }
            }
        })
        .catch(error => {
            console.error("Error searching users:", error);
            alert("An error occurred while searching for users.");
        });
}



document.addEventListener("DOMContentLoaded", () => {
    const usersContainer = document.getElementById("usersTableBody");
    if (usersContainer) {
        initUsersPage();
    }
});
