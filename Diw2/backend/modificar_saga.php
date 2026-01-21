<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

require_once("config.php");

try {
    $conexion = obtenerConexion();

    $id = $_POST["id"] ?? null;
    $nombre = $_POST["nombre"] ?? null;
    $genero = $_POST["genero"] ?? null;
    $descripcion = $_POST["descripcion"] ?? null;

    file_put_contents("debug_modificar.txt", print_r($_POST, true));

    if (!$id || !$nombre || !$genero) {
        echo json_encode(["ok" => false, "mensaje" => "Faltan datos obligatorios."]);
        exit;
    }

    $sql = "UPDATE sagas SET nombre = ?, genero = ?, descripcion = ? WHERE id = ?";
    $stmt = mysqli_prepare($conexion, $sql);
    mysqli_stmt_bind_param($stmt, "sssi", $nombre, $genero, $descripcion, $id);
    $ok = mysqli_stmt_execute($stmt);

    $filasAfectadas = mysqli_stmt_affected_rows($stmt);

    if ($ok && $filasAfectadas > 0) {
        echo json_encode(["ok" => true, "mensaje" => "Saga modificada correctamente."]);
    } else {
        echo json_encode(["ok" => false, "mensaje" => "No se modificó ninguna fila. ID inexistente o datos iguales."]);
    }

    mysqli_close($conexion);
} catch (Exception $e) {
    echo json_encode(["ok" => false, "mensaje" => "Excepción: " . $e->getMessage()]);
}
?>
