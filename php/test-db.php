<?php
echo "<h2>Database Connection Test</h2>";

// Try connecting with your config values
$host = 'localhost';
$user = 'YOUR_USERNAME';  // Replace with your actual username
$pass = 'YOUR_PASSWORD';  // Replace with your actual password
$db = 'YOUR_DATABASE';    // Replace with your actual database name

echo "Trying to connect with:<br>";
echo "Host: " . $host . "<br>";
echo "User: " . $user . "<br>";
echo "Database: " . $db . "<br><br>";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo "❌ Connection FAILED: " . $conn->connect_error;
    echo "<br><br>💡 Possible solutions:<br>";
    echo "- Check if username has cPanel prefix (e.g., 'yourcpanelname_username')<br>";
    echo "- Check if database name has cPanel prefix<br>";
    echo "- Reset password in MySQL Databases<br>";
    echo "- Make sure user is added to database with ALL PRIVILEGES";
} else {
    echo "✅ Connection SUCCESSFUL!";
    $conn->close();
}
?>