<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once("config.php");
$conexion = obtenerConexion();

$id = $_POST['id'] ?? '';

if (empty($id)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Falta el ID de la película.'
    ]);
    exit;
}

$sql = "DELETE FROM peliculas WHERE id = ?";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Película eliminada correctamente.'
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Error al eliminar película: ' . $conexion->error
    ]);
}

$stmt->close();
$conexion->close();
?>
