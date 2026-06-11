<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Database configuration
$host = 'localhost';
$user = 'root';
$pass = 'root';  // Change to '' if on Windows
$db = 'sensenepal';

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

// Get category filter (if any)
$category = isset($_GET['category']) ? $_GET['category'] : 'all';

// Build query - NO LIMIT to get ALL pins
if ($category === 'all') {
    $sql = "SELECT id, title, category, subcategory, latitude, longitude, description, link_url, image_url FROM map_pins WHERE is_active = 1";
} else {
    $sql = "SELECT id, title, category, subcategory, latitude, longitude, description, link_url, image_url FROM map_pins WHERE category = '$category' AND is_active = 1";
}

$result = $conn->query($sql);

if (!$result) {
    echo json_encode(['success' => false, 'message' => 'Query failed: ' . $conn->error]);
    $conn->close();
    exit;
}

$pins = [];
while ($row = $result->fetch_assoc()) {
    // Convert coordinates to float
    $row['latitude'] = floatval($row['latitude']);
    $row['longitude'] = floatval($row['longitude']);
    $pins[] = $row;
}

echo json_encode([
    'success' => true,
    'count' => count($pins),
    'pins' => $pins
]);

$conn->close();
?>