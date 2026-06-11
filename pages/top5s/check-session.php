<?php
header('Content-Type: application/json');
require_once 'config.php';

if (isset($_SESSION['user_id'])) {
    // Get user points
    $conn = getConnection();
    $stmt = $conn->prepare("SELECT points FROM user_points WHERE user_id = ?");
    $stmt->bind_param("i", $_SESSION['user_id']);
    $stmt->execute();
    $result = $stmt->get_result();
    $points = $result->fetch_assoc();
    
    echo json_encode([
        'logged_in' => true,
        'user' => [
            'id' => $_SESSION['user_id'],
            'fullname' => $_SESSION['user_name'],
            'email' => $_SESSION['user_email']
        ],
        'points' => $points['points'] ?? 0
    ]);
    $conn->close();
} else {
    echo json_encode(['logged_in' => false]);
}
?>