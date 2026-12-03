<?php
require 'dbconn.php';

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Retrieve search and sort parameters
$keyword = $_GET['keyword'] ?? '';
$productType = $_GET['productType'] ?? '';
$sortBy = $_GET['sort_by'] ?? 'name'; // Default sort by name
$sortOrder = $_GET['sort_order'] ?? 'ASC';  // Default sort order ASC

// Validate sort column and order to prevent SQL injection
$allowedSortColumns = ['name', 'price', 'productType'];
$allowedSortOrders = ['ASC', 'DESC'];
$sortBy = in_array($sortBy, $allowedSortColumns) ? $sortBy : 'name';
$sortOrder = in_array($sortOrder, $allowedSortOrders) ? $sortOrder : 'ASC';

// Start building the SQL query
$sql = "SELECT id, name, price, productType, image FROM items WHERE 1=1";

// Add search filters
if (!empty($keyword)) {
    $sql .= " AND name LIKE '%" . $conn->real_escape_string($keyword) . "%'";
}
if (!empty($productType)) {
    $sql .= " AND productType = '" . $conn->real_escape_string($productType) . "'";
}

// Add sorting
$sql .= " ORDER BY $sortBy $sortOrder";

$result = $conn->query($sql);

if (!$result) {
    die("Query failed: " . $conn->error); // Debugging output for SQL errors
}


// <!-- Results Section (New Row) -->
        if ($result->num_rows > 0) {
            // Iterate through the search results and create columns
            $columnCount = 0;

                // Start the first row
                echo '<div class="row">';

                while ($row = $result->fetch_assoc()) {
                    if ($columnCount % 4 == 0 && $columnCount != 0) {
                        // Close the previous row and start a new one
                        echo '</div><div class="row">';
                    }
                    echo '<div class="col-md-3 mb-4">';
                    echo "<div class='menu-item bg-white shadow-on-hover menu-item-img-container' style='border: 1px solid #ddd; padding: 10px;'>";
                    echo "<div style='position: relative; display: inline-block; margin-bottom: 20px;'>";
                    echo "<img src='public/img/" . htmlspecialchars($row['image']) . "' alt='" . htmlspecialchars($row['name']) . "' style='width: 150px; height: auto; display: block;'>";
                    echo "<button class='order-now-btn' onclick=\"openModal('".htmlspecialchars($row['price'])."', '".htmlspecialchars($row['image'])."', '".htmlspecialchars($row['name'])."')\">ORDER NOW</button>";
                    echo "</div>";
                    echo "<p><strong>{$row['name']}</strong></p>";
                    echo "<p>Price: ₱{$row['price']}</p>";
                    echo "</div>";
                    echo '</div>';

                    $columnCount++;
                }

                // Close the last row after the loop
                echo '</div>';

            echo '</div>'; // Close the last row
        } else {
            echo '<p>No results found.</p>';
        }



$id = $_GET['id'] ?? null;

if ($id !== null) {
    $sql = "SELECT name, price, image FROM items WHERE id = $id";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $row = $result->fetch_assoc();
        // Return the product data as JSON
        echo json_encode([
            'name' => $row['name'],
            'price' => $row['price'],
            'image' => $row['image']
        ]);
    } else {
        echo json_encode(['error' => 'Product not found']);
    }
} else {
    //echo json_encode(['error' => 'Invalid product ID']);
}

// Make sure that the request is coming via POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Extract total and cart data from POST
    $cartData = isset($_POST['cartData']) ? json_decode($_POST['cartData'], true) : null;
    $total = isset($_POST['total']) ? intval($_POST['total']) : null;

    if ($cartData === null || $total === null) {
        echo json_encode(['success' => false, 'message' => 'Invalid cart data or total']);
        exit;
    }

    // Assuming a static user ID for now, replace with actual user session logic
    $userID = 1; 

    // Insert into the database
    $stmt = $conn->prepare("INSERT INTO orders (userID, total, status) VALUES (?, ?, 'Pending')");
    if ($stmt) {
        $stmt->bind_param("ii", $userID, $total); // Use 'ii' for integer binding
        if ($stmt->execute()) {
            $orderId = $stmt->insert_id;
            echo json_encode(['success' => true, 'orderId' => $orderId]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to insert order']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Database error']);
    }
}



// Close the connection
$conn->close();
?>