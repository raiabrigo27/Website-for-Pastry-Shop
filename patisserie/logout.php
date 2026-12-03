<?php
session_start();
session_unset();  // Unset all session variables
session_destroy();  // Destroy the session
header("Location: dboardregu.html");  // Redirect to the homepage or login page
exit;
?>
