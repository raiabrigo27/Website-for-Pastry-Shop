<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$servername = "localhost";
$username = "root";
$password = "";
$database = "health_database";

$conn = new mysqli($servername, $username, $password, $database);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Fetch sales data
$sql_sales = "SELECT DATE(date) as date, number_of_orders, profit FROM daily_sales ORDER BY date";
$result_sales = $conn->query($sql_sales);
$sales_data = [];
if ($result_sales && $result_sales->num_rows > 0) {
    while ($row = $result_sales->fetch_assoc()) {
        $sales_data[] = $row;
    }
}

// Fetch only the first 3 pending orders
$sql_pending_orders = "SELECT orderID, total, status FROM orders";
$result_pending_orders = $conn->query($sql_pending_orders);
$pending_orders = [];
if ($result_pending_orders && $result_pending_orders->num_rows > 0) {
    while ($row = $result_pending_orders->fetch_assoc()) {
        $pending_orders[] = $row;
    }
}

$conn->close();

// Output the JSON response
echo json_encode([
    "sales" => $sales_data,
    "pendingOrders" => $pending_orders
]);
?>
