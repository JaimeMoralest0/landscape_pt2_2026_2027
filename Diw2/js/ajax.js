"use strict";

// Ruta base al backend de Películas y Sagas
const rutaBackend = "http://localhost/Diw2/backend/";

/**
 * Realiza una petición GET al backend.
 * @param {string} url - Nombre del script PHP, ej: 'listar_peliculas.php'
 * @param {FormData} parametros - Datos a enviar como parámetros GET
 * @returns {Promise<object>} - Respuesta en formato JSON
 */
async function peticionGET(url, parametros) {
  const oURL = new URL(rutaBackend);
  oURL.pathname += url;

  // Añadir parámetros a la URL
  for (let [clave, valor] of parametros.entries()) {
    oURL.searchParams.append(clave, valor);
  }

  try {
    const respuestaServidor = await fetch(oURL, { method: "GET" });

    if (respuestaServidor.ok) {
      return await respuestaServidor.json();
    } else {
      console.error(`Error GET: Status ${respuestaServidor.status}`);
      return {
        ok: false,
        mensaje: `Error al acceder al servidor (STATUS ${respuestaServidor.status})`,
        datos: null,
      };
    }
  } catch (error) {
    console.error("Error en petición GET:", error);
    return {
      ok: false,
      mensaje: "Excepción en petición GET: " + error.message,
      datos: null,
    };
  }
}

/**
 * Realiza una petición POST al backend.
 * @param {string} url - Nombre del script PHP, ej: 'alta_saga.php'
 * @param {FormData} parametros - Datos a enviar como cuerpo POST
 * @returns {Promise<object>} - Respuesta en formato JSON
 */
async function peticionPOST(url, parametros) {
  const oURL = new URL(rutaBackend);
  oURL.pathname += url;

  try {
    const respuestaServidor = await fetch(oURL, {
      method: "POST",
      body: parametros,
    });

    if (respuestaServidor.ok) {
      return await respuestaServidor.json();
    } else {
      console.error(`Error POST: Status ${respuestaServidor.status}`);
      return {
        ok: false,
        mensaje: `Error al acceder al servidor (STATUS ${respuestaServidor.status})`,
        datos: null,
      };
    }
  } catch (error) {
    console.error("Error en petición POST:", error);
    return {
      ok: false,
      mensaje: "Excepción en petición POST: " + error.message,
      datos: null,
    };
  }
}
