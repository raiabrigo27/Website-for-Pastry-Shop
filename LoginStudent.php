<?php
session_start();
require 'dbconn.php';

class LoginStudent {
    // Handle the login process
    public function doLogin($username, $password) {
        $config = new Config();
        $conn = $config->conn;

        if ($conn->connect_error) {
            return json_encode([
                'isSuccess' => false,
                'value' => 0,
                'msg' => 'Database connection error'
            ]);
        }

        // Query to verify both username and password
        $query = 'SELECT userID, password FROM users WHERE username = ?';

        if ($stmt = $conn->prepare($query)) {
            $stmt->bind_param('s', $username);

            if ($stmt->execute()) {
                $stmt->bind_result($userID, $hashedPassword);
                $stmt->store_result();

                if ($stmt->num_rows > 0) {
                    while ($stmt->fetch()) {
                        // Verify the password
                        if (crypt($password, $hashedPassword) === $hashedPassword) {
                            // Successful login
                            $_SESSION['userID'] = $userID;
                            $_SESSION['username'] = $username;

                            return json_encode([
                                'isSuccess' => true,
                                'value' => 1,
                                'msg' => 'Login Successful'
                            ]);
                        }
                    }

                    // If no match is found
                    return json_encode([
                        'isSuccess' => false,
                        'value' => 0,
                        'msg' => 'Invalid Login Credentials'
                    ]);
                } else {
                    return json_encode([
                        'isSuccess' => false,
                        'value' => 0,
                        'msg' => 'User not found'
                    ]);
                }

                $stmt->close();
            } else {
                return json_encode([
                    'isSuccess' => false,
                    'value' => 0,
                    'msg' => $stmt->error
                ]);
            }
        } else {
            return json_encode([
                'isSuccess' => false,
                'value' => 0,
                'msg' => $conn->error
            ]);
        }

        $conn->close();
    }
}

$app = new LoginStudent();

if (isset($_REQUEST['action'])) {
    if ($_REQUEST['action'] == 'isLogin') {
        $username = $_REQUEST['username'];
        $password = $_REQUEST['password'];

        $response = $app->doLogin($username, $password);

        echo $response;
        $decode_response = json_decode($response);

        if ($decode_response->isSuccess) {
            $_SESSION['username'] = $username;
        }
    }
} else {
    echo 'Error: No Direct Access';
}
?>
