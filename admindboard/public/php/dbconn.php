<?php
    class config
    {
        public function __construct(){

            $dbservername = 'localhost';
            $username = 'root';
            $password = '';
            $dbname = 'health_database';
            
            $conn = new mysqli($dbservername,$username,$password,$dbname);
            $this->conn = $conn;
            
        }
    }
?>