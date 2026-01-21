<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");



include_once("config.php");
$conexion = obtenerConexion();

$response = [];

$sql = "SELECT id, nombre, genero, descripcion FROM sagas";
$resultado = $conexion->query($sql);

if ($resultado && $resultado->num_rows > 0) {
    $sagas = [];

    while ($fila = $resultado->fetch_assoc()) {
        $sagas[] = $fila;
    }

    $response["ok"] = true;
    $response["mensaje"] = "Listado de sagas obtenido correctamente.";
    $response["datos"] = $sagas;
} else {
    $response["ok"] = false;
    $response["mensaje"] = "No se encontraron sagas registradas.";
    $response["datos"] = [];
}

echo json_encode($response);
?>
