<?php


$basedatos = array(
    "basedatos" => "sagas_peliculas",
    "usuario" => "root",
    "password" => "test",
    "servidor" => "db",
    "puerto" => 3306
);



error_reporting(E_ERROR);

mysqli_report(MYSQLI_REPORT_OFF);



function obtenerConexion()
{
    global $basedatos;

    $conexion = mysqli_connect($basedatos["servidor"], $basedatos["usuario"], $basedatos["password"], $basedatos["basedatos"]) or die(mysqli_error($conexion));

    if ($conexion->connect_errno) {
        responder(null, true, "Error al conectar a la base de datos. \nCompruebe los parámetros de la conexión: " .
            $conexion->connect_error . " Código de error: " . $conexion->connect_errno, $conexion);
    }

    mysqli_set_charset($conexion, "utf8");
    return $conexion;
}


function responder($datos, $ok, $mensaje, $conexion)
{
    $respuesta["ok"] = $ok;
    $respuesta["datos"] = $datos;
    $respuesta["mensaje"] = $mensaje;


    echo json_encode($respuesta);

    mysqli_close($conexion);

    if ($ok == false) {
        exit(1);
    } else {
        exit(0);
    }
}