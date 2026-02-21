<?php
// C:\xampp\htdocs\travel-backend\api\booking.php
require_once '../config/database.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Create bookings table if not exists
$createTable = "CREATE TABLE IF NOT EXISTS bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    package_id INT NOT NULL,
    package_title VARCHAR(255),
    booking_date DATE NOT NULL,
    travelers INT DEFAULT 1,
    total_price DECIMAL(10,2),
    customer_name VARCHAR(100),
    customer_email VARCHAR(100),
    customer_phone VARCHAR(20),
    special_requests TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";
$conn->exec($createTable);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        if (isset($_GET['user_id'])) {
            // Get user bookings
            $stmt = $conn->prepare("SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC");
            $stmt->execute([$_GET['user_id']]);
            $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($bookings);
        } else {
            // Get all bookings
            $stmt = $conn->query("SELECT * FROM bookings ORDER BY created_at DESC");
            $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($bookings);
        }
        break;
        
    case 'POST':
        try {
            $input = file_get_contents("php://input");
            $data = json_decode($input, true);
            
            if (!$data) {
                echo json_encode(["success" => false, "message" => "Invalid JSON data"]);
                break;
            }
            
            // Validate required fields
            $required = ['user_id', 'package_id', 'booking_date', 'travelers', 'total_price', 'customer_name', 'customer_email', 'customer_phone'];
            foreach ($required as $field) {
                if (!isset($data[$field])) {
                    echo json_encode(["success" => false, "message" => "Missing field: $field"]);
                    break 2;
                }
            }
            
            $sql = "INSERT INTO bookings (
                user_id, package_id, package_title, booking_date, travelers,
                total_price, customer_name, customer_email, customer_phone,
                special_requests, status
            ) VALUES (
                ?, ?, ?, ?, ?,
                ?, ?, ?, ?, ?,
                ?
            )";
            
            $stmt = $conn->prepare($sql);
            
            $success = $stmt->execute([
                $data['user_id'],
                $data['package_id'],
                $data['package_title'] ?? '',
                $data['booking_date'],
                $data['travelers'],
                $data['total_price'],
                $data['customer_name'],
                $data['customer_email'],
                $data['customer_phone'],
                $data['special_requests'] ?? '',
                $data['status'] ?? 'pending'
            ]);
            
            if ($success) {
                echo json_encode([
                    "success" => true,
                    "message" => "Booking created successfully",
                    "booking_id" => $conn->lastInsertId()
                ]);
            } else {
                echo json_encode([
                    "success" => false,
                    "message" => "Failed to create booking"
                ]);
            }
        } catch (PDOException $e) {
            echo json_encode([
                "success" => false,
                "message" => "Database error: " . $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        try {
            $input = file_get_contents("php://input");
            $data = json_decode($input, true);
            
            if (!$data) {
                echo json_encode(["success" => false, "message" => "Invalid JSON data"]);
                break;
            }
            
            if (isset($data['action']) && $data['action'] == 'cancel') {
                $stmt = $conn->prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ? AND user_id = ?");
                $success = $stmt->execute([$data['id'], $data['user_id']]);
                
                if ($success) {
                    echo json_encode(["success" => true, "message" => "Booking cancelled"]);
                } else {
                    echo json_encode(["success" => false, "message" => "Failed to cancel"]);
                }
            } else {
                echo json_encode(["success" => false, "message" => "Invalid action"]);
            }
        } catch (PDOException $e) {
            echo json_encode(["success" => false, "message" => $e->getMessage()]);
        }
        break;
        
    default:
        echo json_encode(["error" => "Method not allowed"]);
        break;
}
?>