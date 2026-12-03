<?php
session_start();
require 'dbconn.php';

// Get the userID from the session
$userID = $_SESSION['userID'] ?? null;  // Check if userID is set in session

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the cart data from POST request
    $cartData = isset($_POST['cartData']) ? json_decode($_POST['cartData'], true) : null;

    if ($cartData === null || $userID === null) {
        echo json_encode(['success' => false, 'message' => 'Invalid cart data or user not logged in']);
        exit;
    }

    // Extract total amount from the cart data
    $total = $_POST['total'];

    // Check connection
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    // Insert order into database with the correct userID
    $stmt = $conn->prepare("INSERT INTO orders (userID, total, status) VALUES (?, ?, 'Pending')");
    $stmt->bind_param("ii", $userID, $total); // 'ii' for integer (userID and total)
    $stmt->execute();

    // Get the inserted order ID (if needed for reference)
    $orderId = $stmt->insert_id;

    // Close the connection
    $stmt->close();
    $conn->close();

    // Return a success response
    echo json_encode(['success' => true, 'orderId' => $orderId]);
} else {
    // Return an error if the request is not POST
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
