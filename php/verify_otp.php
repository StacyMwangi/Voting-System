<?php
require_once 'config.php';
session_start();

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['otp'])) {
    echo json_encode(['success' => false, 'message' => 'OTP is required']);
    exit();
}

$otp = trim($data['otp']);

if (empty($otp) || !preg_match('/^\d{6}$/', $otp)) {
    echo json_encode(['success' => false, 'message' => 'Invalid OTP format']);
    exit();
}

if (!isset($_SESSION['otp']) || !isset($_SESSION['otp_expiry'])) {
    echo json_encode(['success' => false, 'message' => 'No OTP session found']);
    exit();
}

if (time() > $_SESSION['otp_expiry']) {
    unset($_SESSION['otp'], $_SESSION['otp_expiry'], $_SESSION['otp_email']);
    echo json_encode(['success' => false, 'message' => 'OTP expired']);
    exit();
}

if ($otp === $_SESSION['otp']) {
    unset($_SESSION['otp'], $_SESSION['otp_expiry'], $_SESSION['otp_email']);
    echo json_encode(['success' => true, 'message' => 'OTP verified']);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid OTP']);
}
?>
