<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "convertidor_db";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(["error" => "Error DB: " . $conn->connect_error]));
}
$conn->set_charset("utf8");
?>
