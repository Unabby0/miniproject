<?php

require_once "bootstrap.php";

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    send_json([
        "success" => false,
        "message" => "Method not allowed"
    ], 405);
}

$entries = read_entries();

$totalCount = count($entries);
$totalIncome = 0.0;
$totalExpense = 0.0;

foreach ($entries as $entry) {
    $amount = (float) ($entry["amount"] ?? 0);
    $type = $entry["type"] ?? "expense";

    if ($type === "income") {
        $totalIncome += $amount;
    } elseif ($type === "expense") {
        $totalExpense += $amount;
    }
}

$balance = $totalIncome - $totalExpense;

send_json([
    "success" => true,
    "data" => [
        "totalCount" => $totalCount,
        "totalIncome" => round($totalIncome, 2),
        "totalExpense" => round($totalExpense, 2),
        "balance" => round($balance, 2)
    ]
]);