<?php
include_once("config.php");
$conexion = obtenerConexion();

$datos = json_decode($_POST['pelicula'], true);

$nombre = $datos["nombre"];
$descripcion = $datos["descripcion"];
$saga_id = $datos["saga_id"];

$sql = "INSERT INTO peliculas (id, nombre, descripcion, saga_id) VALUES (NULL, ?, ?, ?)";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("ssi", $nombre, $descripcion, $saga_id);

$response = [];

if ($stmt->execute()) {
    $response["mensaje"] = "Película insertada correctamente.";
    $response["ok"] = true;
} else {
    $response["mensaje"] = "Error al insertar la película: " . $stmt->error;
    $response["ok"] = false;
}

echo json_encode($response);
?>
