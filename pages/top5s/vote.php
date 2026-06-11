<?php
header('Content-Type: application/json');
require_once '../../php/config.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Please login to vote']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

$item_id = $data['item_id'] ?? 0;
$category = $data['category'] ?? '';
$week_start = $data['week_start'] ?? date('Y-m-d', strtotime('monday this week'));
$user_id = $_SESSION['user_id'];

if (!$item_id || !$category) {
    echo json_encode(['success' => false, 'message' => 'Missing vote data']);
    exit;
}

$conn = getConnection();

// Check if user already voted in this category this week
$check = $conn->prepare("
    SELECT id FROM user_votes 
    WHERE user_id = ? AND category = ? AND week_start = ?
");
$check->bind_param("iss", $user_id, $category, $week_start);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'You already voted in this category this week']);
    $check->close();
    $conn->close();
    exit;
}
$check->close();

// Record the vote
$stmt = $conn->prepare("
    INSERT INTO user_votes (user_id, item_id, category, week_start) 
    VALUES (?, ?, ?, ?)
");
$stmt->bind_param("iiss", $user_id, $item_id, $category, $week_start);

if (!$stmt->execute()) {
    echo json_encode(['success' => false, 'message' => 'Failed to record vote']);
    $stmt->close();
    $conn->close();
    exit;
}
$stmt->close();

// Update vote count on the item
$update = $conn->prepare("
    UPDATE top5_items SET vote_count = vote_count + 1 
    WHERE id = ? AND week_start = ?
");
$update->bind_param("is", $item_id, $week_start);
$update->execute();
$update->close();

// Add 10 points to user
$pointsUpdate = $conn->prepare("
    INSERT INTO user_points (user_id, points) 
    VALUES (?, 10) 
    ON DUPLICATE KEY UPDATE points = points + 10
");
$pointsUpdate->bind_param("i", $user_id);
$pointsUpdate->execute();
$pointsUpdate->close();

// Get updated points
$pointsResult = $conn->prepare("SELECT points FROM user_points WHERE user_id = ?");
$pointsResult->bind_param("i", $user_id);
$pointsResult->execute();
$points = $pointsResult->get_result()->fetch_assoc();
$newPoints = $points['points'] ?? 10;

echo json_encode([
    'success' => true, 
    'message' => 'Vote counted!',
    'new_points' => $newPoints
]);

$conn->close();
?>