<?php
require_once '../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        $query = "SELECT * FROM packages";
        $stmt = $conn->prepare($query);
        $stmt->execute();
        $packages = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($packages);
        break;
        
    default:
        echo json_encode(["error" => "Invalid method"]);
        break;
}
?>