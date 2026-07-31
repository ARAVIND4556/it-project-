<?php
// login.php - PHP Login backend support
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle OPTIONS preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Method Not Allowed. Only POST requests are allowed."
    ]);
    exit();
}

// Get the POST data (handling JSON and normal Form Submissions)
$username = '';
$password = '';
$role = 'student';

$contentType = isset($_SERVER["CONTENT_TYPE"]) ? trim($_SERVER["CONTENT_TYPE"]) : '';

if (stripos($contentType, 'application/json') !== false) {
    // Read raw input stream
    $content = file_get_contents("php://input");
    $decoded = json_decode($content, true);
    
    if (is_array($decoded)) {
        $username = isset($decoded['username']) ? trim($decoded['username']) : '';
        $password = isset($decoded['password']) ? trim($decoded['password']) : '';
        $role = isset($decoded['role']) ? trim($decoded['role']) : 'student';
    }
} else {
    // Normal form POST
    $username = isset($_POST['username']) ? trim($_POST['username']) : '';
    $password = isset($_POST['password']) ? trim($_POST['password']) : '';
    $role = isset($_POST['role']) ? trim($_POST['role']) : 'student';
}

// Validation
if (empty($username) || empty($password)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Username and password are required fields."
    ]);
    exit();
}

$is_valid = false;

if ($role === 'student' && $username === 'student' && $password === 'student123') {
    $is_valid = true;
} else if ($role === 'staff' && $username === 'staff' && $password === 'staff123') {
    $is_valid = true;
} else if ($username === 'admin' && $password === 'admin123') {
    $is_valid = true;
    $role = 'staff';
}

if ($is_valid) {
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "message" => "Login successful as " . ucfirst($role) . " (Validated by PHP backend)!",
        "role" => $role,
        "redirect" => "/classroom.html"
    ]);
} else {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Invalid " . $role . " credentials. Please try again."
    ]);
}
?>
