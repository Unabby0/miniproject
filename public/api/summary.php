<?php
 
require_once "bootstrap.php";
 
if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    send_json([
        "success" => false,
        "message" => "Method not allowed"
    ], 405);
}
 
$activities = read_activities();
 
$total = count($activities);
$completed = 0;
$pending = 0;
 
$categories = [
    "Academic" => 0,
    "Sports" => 0,
    "Volunteer" => 0,
    "Cultural" => 0
];
 
foreach ($activities as $activity) {
    if (($activity["status"] ?? "") === "Completed") {
        $completed++;
    }
 
    if (($activity["status"] ?? "") === "Pending") {
        $pending++;
    }
 
    $category = $activity["category"] ?? "";
 
    if (array_key_exists($category, $categories)) {
        $categories[$category]++;
    }
}
 
send_json([
    "success" => true,
    "data" => [
        "total" => $total,
        "completed" => $completed,
        "pending" => $pending,
        "categories" => $categories
    ]
]);