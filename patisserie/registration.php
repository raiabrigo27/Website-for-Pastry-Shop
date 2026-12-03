<?php
session_start();
require 'dbconn.php';

error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $firstName = $_POST['firstName'];
    $lastName = $_POST['lastName'];
    $gender = $_POST['gender'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $contactNum = $_POST['contactNum'];
    $username = $_POST['username'];

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    if ($conn) {
        // Insert into users table first
        $userStmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
        $userStmt->bind_param("ss", $username, $hashedPassword);

        if ($userStmt->execute()) {
            // Get the last inserted userID
            $userID = $conn->insert_id; 

            // Insert into registration table
            $stmt = $conn->prepare("INSERT INTO registration (userID, firstName, lastName, gender, email, contactNum) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->bind_param("isssss", $userID, $firstName, $lastName, $gender, $email, $contactNum);

            if ($stmt->execute()) {
                header("Location: login.html");
                exit();
            } else {
                echo "Error inserting into registration table: " . $stmt->error;
            }
        } else {
            echo "Error inserting into users table: " . $userStmt->error;
        }

        $stmt->close();
        $userStmt->close();
    } else {
        echo "Database connection failed!";
    }

    $conn->close();
}
?>