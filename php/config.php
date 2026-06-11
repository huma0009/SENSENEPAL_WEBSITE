<?php
// Database configuration for NameSilo LIVE SERVER
define('DB_HOST', 'localhost');  // Usually 'localhost' on NameSilo
define('DB_USER', 'sens97847112_sensenepal_db');  // The username you created
define('DB_PASS', 'SenseNep@l2026');  // The password you created
define('DB_NAME', 'sens97847112_sensenepal_user');  // The database name you created

// Create connection
function getConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_error) {
        die(json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]));
    }
    return $conn;
}

// Start session
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
?>