<?php
session_start();
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");

$data = json_decode(file_get_contents("php://input"), true);
$user = $data['username'] ?? '';
$pass = $data['password'] ?? '';

if ($user === "Elsabio" && $pass === "Elsabio123*") {
    $_SESSION['loggedin'] = true;
    echo json_encode(["success" => true, "msg" => "Login exitoso"]);
} else {
    echo json_encode(["success" => false, "msg" => "Usuario o contraseña incorrectos"]);
}
?>
