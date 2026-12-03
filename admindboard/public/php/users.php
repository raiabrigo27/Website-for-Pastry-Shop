<?php
$conn = new mysqli('localhost', 'root', '', 'health_database');
$conn->set_charset('utf8');

if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

$action = $_GET['action'] ?? '';

if ($action == 'read') {
    $result = $conn->query('SELECT userID, lastName, firstName, gender, email, contactNum FROM registration ORDER BY userID ASC');
    $users = [];
    while ($row = $result->fetch_assoc()) {
        $users[] = $row;
    }
    echo json_encode($users);
    exit;
}

if ($action == 'search') {
    $query = $_GET['query'] ?? '';
    $stmt = $conn->prepare("SELECT userID, lastName, firstName, gender, email, contactNum FROM registration WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ? OR contactNum LIKE ?");
    $searchTerm = "%$query%";
    $stmt->bind_param('ssss', $searchTerm, $searchTerm, $searchTerm, $searchTerm);

    if ($stmt->execute()) {
        $result = $stmt->get_result();
        $users = [];
        while ($row = $result->fetch_assoc()) {
            $users[] = $row;
        }
        echo json_encode($users);
    } else {
        echo json_encode(['error' => 'Error executing search query.']);
    }
    exit;
}

echo 'Invalid action';
$conn->close();

?>
