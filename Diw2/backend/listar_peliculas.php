<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once("config.php");
$conexion = obtenerConexion();

$response = [];

$sql = "SELECT p.id, p.nombre, p.descripcion, s.nombre AS sagaNombre
        FROM peliculas p
        LEFT JOIN sagas s ON p.saga_id = s.id";

$resultado = $conexion->query($sql);

if ($resultado && $resultado->num_rows > 0) {
    $peliculas = [];

    while ($fila = $resultado->fetch_assoc()) {
        $peliculas[] = $fila;
    }

    $response["ok"] = true;
    $response["mensaje"] = "Listado de películas obtenido correctamente.";
    $response["datos"] = $peliculas;
} else {
    $response["ok"] = false;
    $response["mensaje"] = "No se encontraron películas registradas.";
    $response["datos"] = [];
}

echo json_encode($response);
?>
