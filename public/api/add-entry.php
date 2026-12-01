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

$type = $data["type"] ?? "expense";
$title = trim($data["title"] ?? "");
$amountRaw = $data["amount"] ?? "";
$category = $data["category"] ?? "";
$date = $data["date"] ?? "";

$allowedTypes = ["income", "expense"];

if (!in_array($type, $allowedTypes, true)) {
    send_json([
        "success" => false,
        "message" => "Invalid entry type"
    ], 422);
}

if (
    $amountRaw === "" ||
    $category === "" ||
    $date === ""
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
        "message" => "Title must not exceed 150 characters"
    ], 422);
}

if ($title === "") {
    $title = $category;
}

if (!is_numeric($amountRaw) || (float) $amountRaw <= 0) {
    send_json([
        "success" => false,
        "message" => "Amount must be a positive number"
    ], 422);
}

$amount = round((float) $amountRaw, 2);

// if ($type === "expense") {
//     $amount *= -1;
// }

$allowedCategories = [
    "Salary",
    "Gifts",
    "Investment",
    "Food and Drinks",
    "Travel",
    "Dormitory",
    "Other"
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
        "message" => "Invalid date. Use YYYY-MM-DD."
    ], 422);
}

$entries = read_entries();
$ids = array_column($entries, "id");
$newId = empty($ids) ? 1 : max($ids) + 1;

$newEntry = [
    "id" => $newId,
    "type" => $type,
    "title" => $title,
    "amount" => $amount,
    "category" => $category,
    "date" => $date
];

$entries[] = $newEntry;

if (!save_entries($entries)) {
    send_json([
        "success" => false,
        "message" => "Unable to save entry"
    ], 500);
}

send_json([
    "success" => true,
    "message" => "Entry saved successfully",
    "data" => $newEntry
], 201);