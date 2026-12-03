<?php
// Database connection
$conn = new mysqli('localhost', 'root', '', 'health_database');

$conn->set_charset('utf8');
if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

// Get the action parameter
$action = $_GET['action'] ?? '';

if ($action == 'read') {
    $result = $conn->query('SELECT orderID, userID, total, status FROM orders ORDER BY orderID ASC');
    $orders = [];
    while ($row = $result->fetch_assoc()) {
        $orders[] = $row;
    }
    echo json_encode($orders);
    exit;
}

if ($action == 'search') {
    $query = $_GET['query'] ?? '';
    $stmt = $conn->prepare("SELECT orderID, userID, total, status FROM orders WHERE userID LIKE ? OR orderID LIKE ? OR status LIKE ?");
    $searchTerm = "%$query%";
    $stmt->bind_param('sss', $searchTerm, $searchTerm, $searchTerm);
    $stmt->execute();
    $result = $stmt->get_result();
    $orders = [];
    while ($row = $result->fetch_assoc()) {
        $orders[] = $row;
    }
    echo json_encode($orders);
    exit;
}

if ($action == 'updateStatus') {
    $orderID = $_POST['orderID'];
    $status = $_POST['status'];

    $stmt = $conn->prepare("UPDATE orders SET status = ? WHERE orderID = ?");
    $stmt->bind_param('si', $status, $orderID);

    if ($stmt->execute()) {
        echo "Order status updated to $status.";
    } else {
        echo "Error updating status: " . $conn->error;
    }
    exit;
}

echo 'Invalid action';
$conn->close();
?>
