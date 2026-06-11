<?php
// Hardcoded database credentials
$host = 'localhost';
$user = 'sens97847112_sensenepal_user';
$pass = 'SenseNep@l2026';
$db = 'sens97847112_sensenepal_db';

echo "Testing database connection...<br>";
echo "Host: " . $host . "<br>";
echo "User: " . $user . "<br>";
echo "Database: " . $db . "<br><br>";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo "❌ Connection FAILED: " . $conn->connect_error;
} else {
    echo "✅ Connection SUCCESSFUL!<br><br>";
    
    // Check if map_pins table exists
    $result = $conn->query("SHOW TABLES LIKE 'map_pins'");
    if ($result->num_rows > 0) {
        $count = $conn->query("SELECT COUNT(*) as total FROM map_pins");
        $row = $count->fetch_assoc();
        echo "✅ map_pins table exists! Total pins: " . $row['total'];
    } else {
        echo "❌ map_pins table does NOT exist";
    }
    
    $conn->close();
}
?>