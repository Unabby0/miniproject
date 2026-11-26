<?php
 
require_once "bootstrap.php";
 
if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    send_json([
        "success" => false,
        "message" => "Method not allowed"
    ], 405);
}
 
$activities = read_activities();
 
usort($activities, function ($a, $b) {
    return strcmp($b["date"], $a["date"]);
});
 
send_json([
    "success" => true,
    "data" => $activities
]);
