<?php
header('Content-Type: application/json');
require_once '../../php/config.php';

$category = $_GET['category'] ?? '';
$week_start = $_GET['week_start'] ?? date('Y-m-d', strtotime('monday this week'));
$action = $_GET['action'] ?? 'rankings';

$conn = getConnection();

// Get user's votes for this week
if ($action === 'user_votes' && isset($_SESSION['user_id'])) {
    $user_id = $_SESSION['user_id'];
    $stmt = $conn->prepare("
        SELECT category FROM user_votes 
        WHERE user_id = ? AND week_start = ?
    ");
    $stmt->bind_param("is", $user_id, $week_start);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $votes = [];
    while ($row = $result->fetch_assoc()) {
        $votes[$row['category']] = true;
    }
    
    echo json_encode(['success' => true, 'votes' => $votes]);
    $conn->close();
    exit;
}

// Get rankings for a category
if ($category && $action === 'rankings') {
    $stmt = $conn->prepare("
        SELECT id, item_name, description, image_url, location_city, location_region, vote_count 
        FROM top5_items 
        WHERE category = ? AND week_start = ? AND is_active = 1
        ORDER BY vote_count DESC, id ASC
        LIMIT 5
    ");
    $stmt->bind_param("ss", $category, $week_start);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $items = [];
    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }
    
    echo json_encode(['success' => true, 'items' => $items]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
}

$conn->close();
?>