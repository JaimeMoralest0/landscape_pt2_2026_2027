
<?php
file_put_contents("debug.txt", print_r($_POST, true));

include_once("config.php");
$conexion = obtenerConexion();

header('Content-Type: application/json; charset=utf-8');


$nombre = $_POST['nombre'] ?? $_GET['nombre'] ?? '';

if (empty($nombre)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Falta el nombre de la saga.'
    ]);
    exit;
}


$sql = "SELECT id, nombre, genero, descripcion FROM sagas WHERE nombre = ?";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("s", $nombre);
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado->num_rows > 0) {
    $saga = $resultado->fetch_assoc();
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Saga encontrada.',
        'saga' => $saga
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'No se encontró ninguna saga con ese nombre.'
    ]);
}
?>
