<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *"); // permite que React consuma la API
header("Access-Control-Allow-Methods: GET, POST");

require "db.php";

$action = $_GET['action'] ?? '';

switch ($action) {

    // =============== CONVERSOR ==================
    case "convert":
        $amount = floatval($_GET['amount'] ?? 0);
        $from   = $_GET['from'] ?? "NIO";
        $to     = $_GET['to'] ?? "USD";
        $apiKey = "019483357a16b19791923dc6151b575e"; // tu API key

        $url = "https://api.exchangerate.host/convert?access_key={$apiKey}&from={$from}&to={$to}&amount={$amount}";
        $resp = file_get_contents($url);
        $data = json_decode($resp, true);

        if (!$data || isset($data['success']) && $data['success'] === false) {
            echo json_encode(["error" => "No se pudo obtener la cotización"]);
            exit;
        }

        $rate   = $data['info']['rate'] ?? 0;
        $result = $data['result'] ?? 0;
        $date   = $data['date'] ?? date('Y-m-d');

        $stmt = $conn->prepare("INSERT INTO historial (cantidad,de_moneda,a_moneda,resultado,tasa,fecha_api) VALUES (?,?,?,?,?,?)");
        $stmt->bind_param("dssdds", $amount, $from, $to, $result, $rate, $date);
        $stmt->execute();

        echo json_encode([
            "from" => $from,
            "to" => $to,
            "amount" => $amount,
            "rate" => $rate,
            "result" => $result,
            "date" => $date
        ]);
    break;

    // =============== HISTORIAL ==================
    case "history":
        $res = $conn->query("SELECT * FROM historial ORDER BY fecha_registro DESC");
        $rows = [];
        while($r = $res->fetch_assoc()) $rows[] = $r;
        echo json_encode($rows);
    break;

    // =============== CLIMA ==================
    case "weather":
        $apiKey = "27c874d294dc662f8a178dcc462ad6d7";
        $city = "Leon,NI";
        $url = "https://api.openweathermap.org/data/2.5/weather?q={$city}&appid={$apiKey}&units=metric&lang=es";

        $resp = file_get_contents($url);
        $clima = json_decode($resp, true);

        echo json_encode([
            "temp" => $clima['main']['temp'] ?? null,
            "humidity" => $clima['main']['humidity'] ?? null,
            "desc" => $clima['weather'][0]['description'] ?? null
        ]);
    break;

    default:
        echo json_encode(["error" => "Acción no válida"]);
}
?>
