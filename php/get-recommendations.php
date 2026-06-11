<?php
header('Content-Type: application/json');
require_once 'config.php';

$start_date = $_GET['start_date'] ?? '';
$end_date = $_GET['end_date'] ?? '';
$interests = $_GET['interests'] ?? '';

if (!$start_date || !$end_date) {
    echo json_encode(['success' => false, 'message' => 'Please provide start and end dates']);
    exit;
}

$start = new DateTime($start_date);
$end = new DateTime($end_date);
$start_month = (int)$start->format('n');
$end_month = (int)$end->format('n');

// Parse interests
$interest_array = $interests ? explode(',', $interests) : ['adventure', 'nature', 'festivals', 'heritage', 'lifestyle'];

// Build interest clause for SQL
$interest_placeholders = implode(',', array_fill(0, count($interest_array), '?'));
$interest_types = str_repeat('s', count($interest_array));

$conn = getConnection();

// Get seasonal recommendations (activities available during date range)
$seasonal_sql = "
    SELECT * FROM seasonal_activities 
    WHERE is_fixed_date = 0 
    AND category IN ($interest_placeholders)
    AND (
        (month_start <= month_end AND $start_month <= month_end AND $end_month >= month_start)
        OR 
        (month_start > month_end AND ($start_month >= month_start OR $end_month <= month_end))
    )
    ORDER BY is_best_season DESC, category
";

$stmt = $conn->prepare($seasonal_sql);
$stmt->bind_param($interest_types, ...$interest_array);
$stmt->execute();
$seasonal_result = $stmt->get_result();

$seasonal = [];
while ($row = $seasonal_result->fetch_assoc()) {
    $seasonal[] = $row;
}

// Get fixed-date festivals within date range
$festival_sql = "
    SELECT * FROM seasonal_activities 
    WHERE is_fixed_date = 1 
    AND category IN ($interest_placeholders)
    AND fixed_date BETWEEN ? AND ?
    ORDER BY fixed_date
";

$festival_stmt = $conn->prepare($festival_sql);
$festival_stmt->bind_param($interest_types . 'ss', ...array_merge($interest_array, [$start_date, $end_date]));
$festival_stmt->execute();
$festival_result = $festival_stmt->get_result();

$festivals = [];
while ($row = $festival_result->fetch_assoc()) {
    $festivals[] = $row;
}

// Group recommendations by category
$grouped = [];
foreach ($seasonal as $item) {
    $grouped[$item['category']][] = $item;
}
foreach ($festivals as $item) {
    $grouped[$item['category']][] = $item;
}

// Generate daily itinerary suggestions (simplified)
$days_diff = $start->diff($end)->days + 1;
$daily_suggestions = [];

for ($i = 0; $i < min($days_diff, 10); $i++) {
    $current_date = clone $start;
    $current_date->modify("+$i days");
    $current_month = (int)$current_date->format('n');
    
    $daily_suggestions[] = [
        'date' => $current_date->format('Y-m-d'),
        'day_number' => $i + 1,
        'activities' => []
    ];
}

echo json_encode([
    'success' => true,
    'start_date' => $start_date,
    'end_date' => $end_date,
    'days' => $days_diff,
    'recommendations' => $grouped,
    'festivals_during_trip' => $festivals,
    'daily_suggestions' => $daily_suggestions,
    'interests' => $interest_array
]);

$conn->close();
?>