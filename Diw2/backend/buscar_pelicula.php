<?php
include_once("config.php");
$conexion = obtenerConexion();

header('Content-Type: application/json; charset=utf-8');

$nombre = $_POST['nombre'] ?? '';

if (empty($nombre)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Falta el nombre de la película.'
    ]);
    exit;
}

$sql = "SELECT peliculas.id, peliculas.nombre, peliculas.descripcion, sagas.nombre AS sagaNombre 
        FROM peliculas 
        LEFT JOIN sagas ON peliculas.saga_id = sagas.id 
        WHERE peliculas.nombre = ?";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("s", $nombre);
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado->num_rows > 0) {
    $pelicula = $resultado->fetch_assoc();
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Película encontrada.',
        'pelicula' => $pelicula
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'No se encontró ninguna película con ese nombre.'
    ]);
}
?>
