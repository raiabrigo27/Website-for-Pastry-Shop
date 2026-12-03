<?php
session_start();
require 'dbconn.php';

class LoginStudent {

    // Check if the username exists in the database
    public function checkUser($username) {
        error_reporting(E_ERROR);
        $config = new Config();

        $conn = $config->conn;

        if ($conn->connect_error) {
            return $conn->connect_error;
        } else {
            $query = 'SELECT username from users where username = ?';
        }

        if ($stmt = $conn->prepare($query)) {
            $stmt->bind_param('s', $username);

            if ($stmt->execute()) {
                $stmt->bind_result($username);
                $stmt->store_result();

                if ($stmt->num_rows > 0) {
                    return 'USER_FOUND';
                } else {
                    return 'USER_NOT_FOUND';
                }

                $stmt->close();
            } else {
                return $stmt->error;
            }
        } else {
            return $conn->error;
        }

        $conn->close();
    }

    // Get hashed password from the database
    public function getHashPassword($username) {
        error_reporting(E_ERROR);
        $config = new Config();

        $conn = $config->conn;

        if ($conn->connect_error) {
            return $conn->connect_error;
        } else {
            $query = 'SELECT password from users where username = ?';

            if ($stmt = $conn->prepare($query)) {
                $stmt->bind_param('s', $username);

                if ($stmt->execute()) {
                    $stmt->bind_result($password);
                    $stmt->store_result();

                    if ($stmt->num_rows > 0)
                        while ($stmt->fetch())
                            return $password;

                    $stmt->close();
                } else {
                    return $stmt->error;
                }
            } else {
                return $conn->error;
            }

            $conn->close();
        }
    }

    // Verify the password
    public function verifyInput($password, $hashpassword) {
        return crypt($password, $hashpassword) == $hashpassword;
    }

    // Get the userID from the database
    public function getUserID($username) {
        $config = new Config();
        $conn = $config->conn;

        if ($conn->connect_error) {
            return $conn->connect_error;
        } else {
            $query = 'SELECT userID from users where username = ?';

            if ($stmt = $conn->prepare($query)) {
                $stmt->bind_param('s', $username);

                if ($stmt->execute()) {
                    $stmt->bind_result($userID);
                    $stmt->store_result();

                    if ($stmt->num_rows > 0) {
                        $stmt->fetch();
                        return $userID;
                    } else {
                        return null;
                    }

                    $stmt->close();
                } else {
                    return $stmt->error;
                }
            } else {
                return $conn->error;
            }

            $conn->close();
        }
    }

    // Handle the login process
    public function doLogin($username, $password) {
        $app = new LoginStudent();
        $response = array();

        $checkUser = $app->checkUser($username);

        if ($checkUser == 'USER_FOUND') {
            $hashpassword = $app->getHashPassword($username);
            $verifyPassword = $app->verifyInput($password, $hashpassword);

            if ($verifyPassword == 1) {
                // Get userID and store it in the session
                $userID = $app->getUserID($username);
                if ($userID) {
                    $_SESSION['userID'] = $userID; // Store userID in session
                    $_SESSION['username'] = $username; // Store username in session
                }

                $response['isSuccess'] = true;
                $response['value'] = 1;
                $response['msg'] = 'Login Successful';
            } else {
                $response['isSuccess'] = false;
                $response['value'] = 0;
                $response['msg'] = 'Invalid Login Credentials';
            }
        } else if ($checkUser == 'USER_NOT_FOUND') {
            $response['isSuccess'] = false;
            $response['value'] = 0;
            $response['msg'] = 'User not found';
        } else {
            $response['isSuccess'] = false;
            $response['value'] = 0;
            $response['msg'] = $checkUser;
        }

        return json_encode($response);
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
