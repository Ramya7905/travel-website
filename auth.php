<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once '../config/database.php';

header("Content-Type: application/json");

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

switch($action) {
    case 'register':
        if($method == 'POST') {
            $input = file_get_contents("php://input");
            $data = json_decode($input);
            
            if(!$data) {
                echo json_encode(["success" => false, "message" => "Invalid JSON data"]);
                exit();
            }
            
            // Check if email exists
            $checkQuery = "SELECT id FROM users WHERE email = :email";
            $checkStmt = $conn->prepare($checkQuery);
            $checkStmt->execute([':email' => $data->email]);
            
            if($checkStmt->rowCount() > 0) {
                echo json_encode([
                    "success" => false,
                    "message" => "Email already registered"
                ]);
                exit();
            }
            
            // Hash password
            $hashedPassword = password_hash($data->password, PASSWORD_DEFAULT);
            
            $query = "INSERT INTO users (name, email, password, phone) 
                      VALUES (:name, :email, :password, :phone)";
            
            $stmt = $conn->prepare($query);
            
            if($stmt->execute([
                ':name' => $data->username,
                ':email' => $data->email,
                ':password' => $hashedPassword,
                ':phone' => $data->phone
            ])) {
                echo json_encode([
                    "success" => true,
                    "message" => "Registration successful"
                ]);
            } else {
                echo json_encode([
                    "success" => false,
                    "message" => "Registration failed"
                ]);
            }
        } else {
            echo json_encode(["error" => "POST method required"]);
        }
        break;
        
    // C:\xampp\htdocs\travel-backend\api\auth.php

case 'login':
    if($method == 'POST') {
        $input = file_get_contents("php://input");
        $data = json_decode($input);
        
        // Debug - log incoming data
        error_log("Login attempt: " . print_r($data, true));
        
        // Check if user exists
        $query = "SELECT * FROM users WHERE email = :email";
        $stmt = $conn->prepare($query);
        $stmt->execute([':email' => $data->email]);
        
        if($stmt->rowCount() > 0) {
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // Verify password
            if(password_verify($data->password, $user['password'])) {
                echo json_encode([
                    "success" => true,
                    "message" => "Login successful",
                    "user" => [
                        "id" => $user['id'],
                        "name" => $user['name'],
                        "email" => $user['email']
                    ]
                ]);
            } else {
                // Password wrong
                echo json_encode([
                    "success" => false, 
                    "message" => "Invalid password"
                ]);
            }
        } else {
            // User not found
            echo json_encode([
                "success" => false, 
                "message" => "User not found"
            ]);
        }
    }
    break;
        
    default:
        echo json_encode(["error" => "Invalid action. Use ?action=register or ?action=login"]);
        break;
}
?>