<?php
class Config
{
    public $conn;  // Declare $conn as a public variable

    public function __construct()
    {
        $dbservername = 'localhost';
        $username = 'root';
        $password = '';
        $dbname = 'health_database';  // Make sure this is the correct DB name

        // Create the connection
        $this->conn = new mysqli($dbservername, $username, $password, $dbname);

        // Check for connection errors
        if ($this->conn->connect_error) {
            die("Connection failed: " . $this->conn->connect_error);
        }
    }
}

// Create an instance of the Config class and return the connection
$config = new Config();
$conn = $config->conn;
?>
