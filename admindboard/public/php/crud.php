<?php
// Database connection
$conn = new mysqli('localhost', 'root', '', 'health_database');
if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

// Get the action parameter
$action = $_GET['action'] ?? '';

// Fetch item count
if ($action == 'count') {
    $sql = "SELECT COUNT(*) as count FROM items";
    $result = $conn->query($sql);
    
    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();
        echo $row['count'];
    } else {
        echo 0;
    }
    exit;
}

// Fetch all items
if ($action == 'read') {
    $result = $conn->query('SELECT * FROM items ORDER BY id ASC');
    $items = [];
    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }
    echo json_encode($items); 
    exit;
}

// Add a new item
if ($action == 'create') {
    $name = $_POST['name'];
    $price = $_POST['price'];
    $productType = $_POST['productType'];
    $image = '';

    // Handle image upload
    if (!empty($_FILES['image']['name'])) {
        // Get the original filename (no timestamp)
        $image = basename($_FILES['image']['name']);
        
        // Define the upload directory
        $uploadDir = __DIR__ . '/public/img/uploads/';
        
        // Ensure the directory exists
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        // Define the target path for the uploaded image
        $targetPath = $uploadDir . $image;

        // Check if the file already exists
        if (file_exists($targetPath)) {
            // Optionally, append a unique suffix to avoid overwriting
            $fileInfo = pathinfo($image);
            $image = $fileInfo['filename'] . '_' . time() . '.' . $fileInfo['extension'];
            $targetPath = $uploadDir . $image;
        }

        // Move the uploaded file to the target path
        if (!move_uploaded_file($_FILES['image']['tmp_name'], $targetPath)) {
            echo 'Error uploading image.';
            exit;
        }
    }

    // Save the image name (without the path) in the database
    $imagePath = $image; // Save only the image name

    // Prepare the SQL statement to insert the new item
    $stmt = $conn->prepare("INSERT INTO items (name, image, price, productType) VALUES (?, ?, ?, ?)");
    $stmt->bind_param('ssss', $name, $imagePath, $price, $productType);

    if ($stmt->execute()) {
        echo 'Item added successfully!';
    } else {
        echo 'Error adding item: ' . $conn->error;
    }
    exit;
}



// Update an existing item
if ($action == 'update') {
    $id = $_POST['id2'];
    $name = $_POST['name2'];
    $price = $_POST['price2'];
    $productType = $_POST['productType2'];
    $image = '';  // Initialize the image variable

    // Handle image update (only if new image is uploaded)
    if (!empty($_FILES['image2']['name'])) {
        // Get the original filename (no timestamp added)
        $image = basename($_FILES['image2']['name']);
        
        // Define the upload directory
        $uploadDir = __DIR__ . '/public/img/uploads/';
        
        // Ensure the directory exists (create it if necessary)
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        // Define the target path for the uploaded image
        $targetPath = $uploadDir . $image;

        // If file exists, remove it (optional, if overwriting is allowed)
        if (file_exists($targetPath)) {
            // Optionally, remove the old file if it already exists
            unlink($targetPath);
        }

        // Move the uploaded file to the target path
        if (!move_uploaded_file($_FILES['image2']['tmp_name'], $targetPath)) {
            echo 'Error uploading image.';
            exit;
        }

        // Use the image name (without the path) for the database entry
        $imagePath = $image;

        // Prepare the SQL statement to update the item
        $stmt = $conn->prepare("UPDATE items SET name=?, price=?, productType=?, image=? WHERE id=?");
        $stmt->bind_param('ssssi', $name, $price, $productType, $imagePath, $id);
    } else {
        // If no image is provided, just update the other fields
        $stmt = $conn->prepare("UPDATE items SET name=?, price=?, productType=? WHERE id=?");
        $stmt->bind_param('sssi', $name, $price, $productType, $id);
    }

    if ($stmt->execute()) {
        echo 'Item updated successfully!';
    } else {
        echo 'Error updating item: ' . $conn->error;
    }
    exit;
}




// Delete an item
if ($action == 'delete') {
    $id = $_GET['id'];
    $stmt = $conn->prepare("DELETE FROM items WHERE id=?");
    $stmt->bind_param('i', $id);

    if ($stmt->execute()) {
        echo 'Item deleted successfully!';
    } else {
        echo 'Error deleting item: ' . $conn->error;
    }
    exit;
}

// Search for items
if ($action == 'search') {
    $query = $_GET['query'];
    $stmt = $conn->prepare("SELECT * FROM items WHERE name LIKE ? OR price LIKE ?");
    $searchTerm = "%$query%";
    $stmt->bind_param('ss', $searchTerm, $searchTerm);
    $stmt->execute();
    $result = $stmt->get_result();

    $items = [];
    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }
    echo json_encode($items);
    exit;
}

// Close the database connection
$conn->close();
?>
