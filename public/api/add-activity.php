<?php
 
require_once "bootstrap.php";
 
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    send_json([
        "success" => false,
        "message" => "Method not allowed"
    ], 405);
}
 
$input = file_get_contents("php://input");
$data = json_decode($input, true);
 
if (!is_array($data)) {
    send_json([
        "success" => false,
        "message" => "Invalid JSON data"
    ], 400);
}
 
$title = trim($data["title"] ?? "");
$category = $data["category"] ?? "";
$date = $data["date"] ?? "";
$description = trim($data["description"] ?? "");
$status = $data["status"] ?? "";
 
if (
    $title === "" ||
    $category === "" ||
    $date === "" ||
    $status === ""
) {
    send_json([
        "success" => false,
        "message" => "Please complete all required fields"
    ], 422);
}
 
$titleLength = function_exists("mb_strlen")
    ? mb_strlen($title, "UTF-8")
    : strlen($title);
 


if ($titleLength > 150) {
    send_json([
        "success" => false,
        "message" => "Activity name must not exceed 150 characters"
    ], 422);
}

$allowedCategories = [
    "Academic",
    "Sports",
    "Volunteer",
    "Cultural"
];

if (!in_array($category, $allowedCategories, true)) {
    send_json([
        "success" => false,
        "message" => "Invalid category"
    ], 422);
}

$dateParts = [];
 
if (
    !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) ||
    !preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $date, $dateParts) ||
    !checkdate(
        (int) $dateParts[2],
        (int) $dateParts[3],
        (int) $dateParts[1]
    )
) {
    send_json([
        "success" => false,
        "message" => "Invalid activity date. Use YYYY-MM-DD."
    ], 422);
}
 
$allowedStatuses = ["Pending", "Completed"];
 
if (!in_array($status, $allowedStatuses, true)) {
    send_json([
        "success" => false,
        "message" => "Invalid status"
    ], 422);
}
 
$activities = read_activities();
$ids = array_column($activities, "id");
$newId = empty($ids) ? 1 : max($ids) + 1;
 
$newActivity = [
    "id" => $newId,
    "title" => $title,
    "category" => $category,
    "date" => $date,
    "description" => $description,
    "status" => $status
];
 
$activities[] = $newActivity;
 
if (!save_activities($activities)) {
    send_json([
        "success" => false,
        "message" => "Unable to save activity"
    ], 500);
}
 
send_json([
    "success" => true,
    "message" => "Activity created successfully",
    "data" => $newActivity
], 201);

