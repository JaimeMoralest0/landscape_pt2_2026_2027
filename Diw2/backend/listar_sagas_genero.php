<?php
header('Content-Type: application/json');
require_once 'config.php';

$genero = $_POST['genero'] ?? $_GET['genero'] ?? '';

if (empty($genero)) {
    echo json_encode(["ok" => false, "mensaje" => "No se recibió el género."]);
    exit;
}

$conexion = obtenerConexion();

$sql = "SELECT id, nombre, genero, descripcion FROM sagas WHERE genero LIKE ?";
$stmt = mysqli_prepare($conexion, $sql);
if (!$stmt) {
    responder(null, false, "Error al preparar la consulta: " . mysqli_error($conexion), $conexion);
}

$generoLike = "%$genero%";
mysqli_stmt_bind_param($stmt, "s", $generoLike);

if (!mysqli_stmt_execute($stmt)) {
    responder(null, false, "Error al ejecutar la consulta: " . mysqli_stmt_error($stmt), $conexion);
}

$resultado = mysqli_stmt_get_result($stmt);
$sagas = mysqli_fetch_all($resultado, MYSQLI_ASSOC);

if ($sagas && count($sagas) > 0) {
    responder($sagas, true, "Sagas encontradas", $conexion);
} else {
    responder(null, false, "No hay sagas con ese género.", $conexion);
}
?>
