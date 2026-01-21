<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

require_once("config.php");

try {
    $conexion = obtenerConexion();

    $id_saga = null;
    if (isset($_GET["id"]) && !empty($_GET["id"])) {
        $id_saga = intval($_GET["id"]);
    } elseif (isset($_POST["id"]) && !empty($_POST["id"])) {
        $id_saga = intval($_POST["id"]);
    }

    if (!$id_saga) {
        responder(null, false, "ID de saga no especificado.", $conexion);
    }

    $sql = "SELECT p.id, p.nombre, p.descripcion, s.nombre AS sagaNombre 
            FROM peliculas p
            LEFT JOIN sagas s ON p.saga_id = s.id
            WHERE p.saga_id = ?";

    $stmt = mysqli_prepare($conexion, $sql);
    mysqli_stmt_bind_param($stmt, "i", $id_saga);
    mysqli_stmt_execute($stmt);
    $resultado = mysqli_stmt_get_result($stmt);

    $peliculas = [];
    while ($fila = mysqli_fetch_assoc($resultado)) {
        $peliculas[] = $fila;
    }

    responder($peliculas, true, "Películas listadas correctamente.", $conexion);
} catch (Exception $e) {
    responder(null, false, "Error: " . $e->getMessage(), $conexion);
}
?>
