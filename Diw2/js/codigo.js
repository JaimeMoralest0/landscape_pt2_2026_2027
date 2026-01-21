"use strict";

let gestor = new GestorSagasPeliculas();

registrarEventos();

function registrarEventos() {
  document
    .querySelector("#mnuAltaSaga")
    ?.addEventListener("click", () => mostrarFormulario("frmAltaSaga"));
  document
    .querySelector("#mnuBuscarSaga")
    ?.addEventListener("click", () => mostrarFormulario("frmBuscarSaga"));
  document
    .querySelector("#mnuModificarSaga")
    ?.addEventListener("click", () => mostrarFormulario("frmModificarSaga"));
  document
    .querySelector("#mnuEliminarSaga")
    ?.addEventListener("click", () => mostrarFormulario("frmEliminarSaga"));
  document
    .querySelector("#mnuListadoSagas")
    ?.addEventListener("click", () => mostrarFormulario("frmListadoSagas"));
  document
    .querySelector("#mnuListadoSagasGenero")
    ?.addEventListener("click", () => {
      mostrarFormulario("frmListadoSagasGenero");
    });

  document.querySelector("#mnuAltaPelicula")?.addEventListener("click", () => {
    actualizarListaSagas();
    mostrarFormulario("frmAltaPelicula");
  });
  document
    .querySelector("#mnuBuscarPelicula")
    ?.addEventListener("click", () => mostrarFormulario("frmBuscarPelicula"));
  document
    .querySelector("#mnuModificarPelicula")
    ?.addEventListener("click", () =>
      mostrarFormulario("frmModificarPelicula")
    );
  document
    .querySelector("#mnuEliminarPelicula")
    ?.addEventListener("click", () => mostrarFormulario("frmEliminarPelicula"));
  document
    .querySelector("#mnuListadoPeliculas")
    ?.addEventListener("click", () => mostrarFormulario("frmListadoPeliculas"));

  document
    .querySelector("#btnAceptarAltaSaga")
    ?.addEventListener("click", altaSaga);
  document
    .querySelector("#btnBuscarSaga")
    ?.addEventListener("click", buscarSaga);
  document
    .querySelector("#btnModificarSaga")
    ?.addEventListener("click", modificarSaga);
  document
    .querySelector("#btnEliminarSaga")
    ?.addEventListener("click", eliminarSaga);
  document
    .querySelector("#btnListarSagas")
    ?.addEventListener("click", listarSagas);
  document
    .querySelector("#btnListarSagasGenero")
    ?.addEventListener("click", listarSagasPorGenero);

  document
    .querySelector("#btnAceptarAltaPelicula")
    ?.addEventListener("click", altaPelicula);
  document
    .querySelector("#btnBuscarPelicula")
    ?.addEventListener("click", buscarPelicula);
  document
    .querySelector("#btnModificarPelicula")
    ?.addEventListener("click", modificarPelicula);
  document
    .querySelector("#btnEliminarPelicula")
    ?.addEventListener("click", eliminarPelicula);
  document
    .querySelector("#btnListarPeliculas")
    ?.addEventListener("click", listarPeliculas);
  document
    .querySelector("#btnFiltrarPeliculasPorSaga")
    ?.addEventListener("click", listarPeliculasPorSaga);
}

function mostrarFormulario(idFormulario) {
  const formularios = document.querySelectorAll("form");
  formularios.forEach((form) => form.classList.add("d-none"));
  document.getElementById("resultadoBusqueda").innerHTML = "";
  document.getElementById("listados").innerHTML = "";
  document.getElementById(idFormulario)?.classList.remove("d-none");

  if (idFormulario === "frmListadoSagasGenero") {
    document.querySelector("#txtGeneroFiltroSaga").value = ""; // limpiar campo
  }

  if (
    idFormulario === "frmAltaPelicula" ||
    idFormulario === "frmModificarPelicula"
  ) {
    actualizarListaSagas();
  }

  if (idFormulario === "frmPeliculasPorSaga") {
    cargarSagasParaListado();
  }
}

async function altaSaga(e) {
  const form = document.querySelector("#frmAltaSaga");

  const nombre = form.querySelector("#txtNombreSaga").value.trim();
  const genero = form.querySelector("#txtGeneroSaga").value.trim();
  const descripcion = form.querySelector("#txtDescripcionSaga").value.trim();

  if (!nombre || !genero) {
    alert("Nombre y género son obligatorios.");
    return;
  }

  const formData = new FormData();
  formData.append("nombre", nombre);
  formData.append("genero", genero);
  formData.append("descripcion", descripcion);

  const respuesta = await peticionPOST("alta_saga.php", formData);

  if (respuesta.ok) {
    alert(respuesta.mensaje);
    form.reset();
  } else {
    alert("Error: " + respuesta.mensaje);
  }
}

async function buscarSaga(e) {
  e.preventDefault();
  const nombre = document.querySelector("#txtBuscarNombreSaga").value.trim();
  if (!nombre) {
    alert("Introduce el nombre de la saga.");
    return;
  }

  const json = await gestor.buscarSaga(nombre);
  const resultadoDiv = document.querySelector("#resultadoBusqueda");
  resultadoDiv.innerHTML = "";

  if (json.ok) {
    const saga = json.saga;
    resultadoDiv.innerHTML = `
      <table class="table table-striped table-dark mt-3">
        <thead><tr><th>ID</th><th>Nombre</th><th>Género</th><th>Descripción</th></tr></thead>
        <tbody><tr><td>${saga.id}</td><td>${saga.nombre}</td><td>${saga.genero}</td><td>${saga.descripcion}</td></tr></tbody>
      </table>`;
  } else {
    resultadoDiv.innerHTML = `<div class="alert alert-danger mt-3">${json.mensaje}</div>`;
  }
  if (json.ok) document.querySelector("#frmBuscarSaga").reset();
}

async function modificarSaga(e) {
  e.preventDefault();

  const form = document.querySelector("#frmModificarSaga");
  const id = form.querySelector("#txtIdSagaMod").value;
  const nombre = form.querySelector("#txtNombreSagaMod").value.trim();
  const genero = form.querySelector("#txtGeneroSagaMod").value.trim();
  const descripcion = form.querySelector("#txtDescripcionSagaMod").value.trim();

  if (!id || !nombre || !genero) {
    mostrarToast("ID, nombre y género son obligatorios", "bg-danger");
    return;
  }

  const saga = new Saga(id, nombre, genero, descripcion);
  const json = await gestor.modificarSaga(saga);

  if (json.ok) {
    mostrarToast("Saga bien modificada", "bg-success");
  } else {
    mostrarToast("Error al modificar saga: " + json.mensaje, "bg-danger");
  }
}

// RUTA http://localhost/Diw2/index.html?#

function mostrarFormularioModificarSaga(saga) {
  if (typeof saga === "string") {
    try {
      saga = JSON.parse(saga);
    } catch (e) {}
  }

  mostrarFormulario("frmModificarSaga");

  document.querySelector("#txtIdSagaMod").value = saga.id ?? "";
  document.querySelector("#txtNombreSagaMod").value = saga.nombre ?? "";
  document.querySelector("#txtGeneroSagaMod").value = saga.genero ?? "";
  document.querySelector("#txtDescripcionSagaMod").value =
    saga.descripcion ?? "";
}
async function eliminarSaga(e) {
  e.preventDefault();
  const nombre = document.querySelector("#txtNombreEliminarSaga").value.trim();
  if (!nombre) {
    alert("Introduce el nombre de la saga para eliminar.");
    return;
  }

  const json = await gestor.borrarSaga(nombre);
  mostrarToast(json.mensaje, json.ok ? "bg-success" : "bg-danger");
  if (json.ok) document.querySelector("#frmEliminarSaga").reset();
}

async function listarSagas(e) {
  e.preventDefault();
  const json = await gestor.listarSagas();
  const contenedor = document.querySelector("#listados");
  contenedor.innerHTML = "";

  if (!json.ok) {
    contenedor.innerHTML = `<div class="alert alert-danger">Error al listar sagas.</div>`;
    return;
  }

  if (!json.datos || json.datos.length === 0) {
    contenedor.innerHTML = `<div class="alert alert-warning">No hay sagas registradas.</div>`;
    return;
  }

  let html = `
    <table class="table table-dark table-striped table-hover mt-4">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Género</th>
          <th>Descripción</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>`;

  json.datos.forEach((saga) => {
    html += `
      <tr>
        <td>${saga.id}</td>
        <td>${saga.nombre}</td>
        <td>${saga.genero}</td>
        <td>${saga.descripcion}</td>
  <td>
  <div class="d-flex justify-content-end gap-2">
    <button class="btn btn-warning btn-sm" onclick='mostrarFormularioModificarSaga(${JSON.stringify(
      saga
    )})'>Modificar</button>
    <button class="btn btn-danger btn-sm" onclick='eliminarSagaDesdeListado(${
      saga.id
    }, "${saga.nombre}")'>Eliminar</button>
  </div>
</td>
      </tr>`;
  });

  html += "</tbody></table>";
  contenedor.innerHTML = html;
}

async function eliminarSagaDesdeListado(id, nombre) {
  if (!confirm(`¿Seguro que deseas eliminar la saga "${nombre}"?`)) return;

  const datos = new FormData();
  datos.append("id", id);

  try {
    const respuesta = await peticionPOST("borrar_saga.php", datos);

    if (respuesta.ok) {
      mostrarToast(`Saga "${nombre}" eliminada correctamente.`, "bg-success");
      document.querySelector("#btnListarSagas")?.click();
    } else {
      mostrarToast("Error: " + respuesta.mensaje, "bg-danger");
    }
  } catch (error) {
    console.error("Error al eliminar saga:", error);
    mostrarToast("Error al conectar con el servidor.", "bg-danger");
  }
}

document
  .querySelector("#mnuListadoSagasGenero")
  ?.addEventListener("click", () => {
    mostrarFormulario("frmListadoSagasGenero");
  });
async function listarSagasPorGenero(e) {
  if (e && e.preventDefault) e.preventDefault();

  const genero = document.querySelector("#txtGeneroFiltroSaga").value.trim();
  if (!genero) {
    alert("Introduce un género para filtrar.");
    return;
  }

  const json = await gestor.listarSagasPorGenero(genero);

  const contenedor = document.querySelector("#listados");
  contenedor.innerHTML = "";

  if (!json.ok) {
    contenedor.innerHTML = `<div class="alert alert-danger">Error al listar sagas por género.</div>`;
    return;
  }

  if (!json.datos || json.datos.length === 0) {
    contenedor.innerHTML = `<div class="alert alert-warning">No hay sagas con ese género.</div>`;
    return;
  }

  let html = `
    <table class="table table-dark table-striped table-hover mt-4">
      <thead><tr><th>ID</th><th>Nombre</th><th>Género</th><th>Descripción</th></tr></thead>
      <tbody>
  `;

  json.datos.forEach((saga) => {
    html += `
      <tr>
        <td>${saga.id}</td>
        <td>${saga.nombre}</td>
        <td>${saga.genero}</td>
        <td>${saga.descripcion}</td>
      </tr>
    `;
  });

  html += "</tbody></table>";
  contenedor.innerHTML = html;
}

async function altaPelicula(e) {
  e.preventDefault();
  const form = document.querySelector("#frmAltaPelicula");

  const nombre = form.querySelector("#txtNombrePelicula").value.trim();
  const descripcion = form
    .querySelector("#txtDescripcionPelicula")
    .value.trim();
  const saga_id = form.querySelector("#lstSagasPelicula").value;

  if (!nombre) {
    alert("El nombre de la película es obligatorio.");
    return;
  }

  const pelicula = new Pelicula(null, nombre, descripcion, saga_id || null);
  const json = await gestor.altaPelicula(pelicula);
  mostrarToast(json.mensaje, json.ok ? "bg-success" : "bg-danger");
  if (json.ok) form.reset();
}

async function buscarPelicula(e) {
  e.preventDefault();
  const nombre = document
    .querySelector("#txtBuscarNombrePelicula")
    .value.trim();
  if (!nombre) {
    alert("Introduce el nombre de la película.");
    return;
  }

  const json = await gestor.buscarPelicula(nombre);
  const resultadoDiv = document.querySelector("#resultadoBusqueda");
  resultadoDiv.innerHTML = "";

  if (json.ok) {
    const pelicula = json.pelicula;
    resultadoDiv.innerHTML = `
      <table class="table table-striped table-dark mt-3">
        <thead><tr><th>ID</th><th>Nombre</th><th>Descripción</th><th>Saga</th></tr></thead>
        <tbody><tr><td>${pelicula.id}</td><td>${pelicula.nombre}</td><td>${
      pelicula.descripcion
    }</td><td>${pelicula.sagaNombre || "Sin saga"}</td></tr></tbody>
      </table>`;
  } else {
    resultadoDiv.innerHTML = `<div class="alert alert-danger mt-3">${json.mensaje}</div>`;
  }
  if (json.ok) document.querySelector("#frmBuscarPelicula").reset();
}

async function modificarPelicula(e) {
  e.preventDefault();
  const form = document.querySelector("#frmModificarPelicula");
  const id = form.querySelector("#txtIdPeliculaMod").value;
  const nombre = form.querySelector("#txtNombrePeliculaMod").value.trim();
  const descripcion = form
    .querySelector("#txtDescripcionPeliculaMod")
    .value.trim();
  const saga_id = form.querySelector("#lstSagasPeliculaMod").value;

  if (!id || !nombre) {
    mostrarToast("ID y nombre son obligatorios", "bg-danger");
    return;
  }

  const pelicula = new Pelicula(id, nombre, descripcion, saga_id || null);
  const json = await gestor.modificarPelicula(pelicula);

  if (json.ok) {
    mostrarToast("Película bien modificada", "bg-success");
  } else {
    mostrarToast("Error al modificar película: " + json.mensaje, "bg-danger");
  }
}

async function eliminarPelicula(id, nombre) {
  if (!confirm(`¿Seguro que deseas eliminar la película "${nombre}"?`)) return;

  let gestor = new GestorSagasPeliculas();
  let datos = new FormData();
  datos.append("id", id);

  try {
    let respuesta = await peticionPOST("borrar_pelicula.php", datos);
    if (respuesta.ok) {
      mostrarToast("Película eliminada correctamente ");
      document.getElementById("btnListarPeliculas").click();
    } else {
      mostrarToast("Error: " + respuesta.mensaje);
    }
  } catch (error) {
    console.error("Error al eliminar película:", error);
    mostrarToast(" Error al conectar con el servidor.");
  }
}

async function listarPeliculas(e) {
  e.preventDefault();
  const json = await gestor.listarPeliculas();
  const contenedor = document.querySelector("#listados");
  contenedor.innerHTML = "";

  if (!json.ok) {
    contenedor.innerHTML = `<div class="alert alert-danger">Error al listar películas.</div>`;
    return;
  }

  if (!json.datos || json.datos.length === 0) {
    contenedor.innerHTML = `<div class="alert alert-warning">No hay películas registradas.</div>`;
    return;
  }

  let html = `
    <table class="table table-dark table-striped table-hover mt-4">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Saga</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>`;

  json.datos.forEach((pelicula) => {
    html += `
      <tr>
        <td>${pelicula.id}</td>
        <td>${pelicula.nombre}</td>
        <td>${pelicula.descripcion}</td>
        <td>${pelicula.sagaNombre || "Sin saga"}</td>
        <td>
          <div class="d-flex gap-2">
            <button class="btn btn-warning btn-sm" onclick='editarPelicula(${JSON.stringify(
              pelicula
            )})'>Modificar</button>
            <button class="btn btn-danger btn-sm" onclick='eliminarPelicula(${
              pelicula.id
            }, "${pelicula.nombre}")'>Eliminar</button>
          </div>
        </td>
      </tr>`;
  });

  html += "</tbody></table>";
  contenedor.innerHTML = html;
}


async function editarPelicula(pelicula) {
  mostrarFormulario("frmModificarPelicula");

  document.querySelector("#txtIdPeliculaMod").value = pelicula.id;
  document.querySelector("#txtIdPeliculaModVisible").value = pelicula.id;
  document.querySelector("#txtNombrePeliculaMod").value = pelicula.nombre;
  document.querySelector("#txtDescripcionPeliculaMod").value =
    pelicula.descripcion;

  const select = document.querySelector("#lstSagasPeliculaMod");
  select.innerHTML = '<option value="">Cargando sagas...</option>';

  try {
    const respuesta = await gestor.listarSagas();

    select.innerHTML = '<option value="">-- Selecciona una saga --</option>';

    if (respuesta.ok && respuesta.datos.length > 0) {
      respuesta.datos.forEach((saga) => {
        const option = document.createElement("option");
        option.value = saga.id;
        option.textContent = saga.nombre;

        if (pelicula.saga_id == saga.id) {
          option.selected = true;
        }

        select.appendChild(option);
      });
    } else {
      select.innerHTML = '<option value="">(No hay sagas disponibles)</option>';
    }
  } catch (error) {
    console.error("Error al cargar sagas:", error);
    select.innerHTML = '<option value="">Error al cargar sagas</option>';
  }
}

async function listarPeliculasPorSaga(e) {
  if (e) e.preventDefault();

  const select = document.querySelector("#lstSagasFiltro");
  if (!select) return;

  const sagaId = select.value;
  if (!sagaId) {
    alert("ID de saga no especificado.");
    return;
  }

  try {
    const response = await fetch(
      `backend/listar_peliculas_saga.php?id=${sagaId}`
    );
    const json = await response.json();

    const contenedor = document.querySelector("#listados");
    contenedor.innerHTML = "";

    if (!json.ok) {
      contenedor.innerHTML = `<div class="alert alert-danger">${json.mensaje}</div>`;
      return;
    }

    if (!json.datos || json.datos.length === 0) {
      contenedor.innerHTML = `<div class="alert alert-warning">No hay películas para esta saga.</div>`;
      return;
    }

    let html = `<table class="table table-dark table-striped table-hover mt-4">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Saga</th>
          
        </tr>
      </thead>
      <tbody>`;

    json.datos.forEach((pelicula) => {
      html += `
        <tr>
          <td>${pelicula.id}</td>
          <td>${pelicula.nombre}</td>
          <td>${pelicula.descripcion}</td>
          <td>${pelicula.sagaNombre || "Sin saga"}</td>
        </tr>`;
    });

    html += "</tbody></table>";
    contenedor.innerHTML = html;
  } catch (error) {
    console.error("Error al listar películas por saga:", error);
    document.querySelector(
      "#listados"
    ).innerHTML = `<div class="alert alert-danger">Error al conectar con el servidor.</div>`;
  }
}

async function actualizarListaSagas() {
  const select = document.querySelector("#lstSagasPelicula");
  if (!select) return;

  const json = await gestor.listarSagas();
  select.innerHTML = '<option value="">-- Seleccione Saga --</option>';
  if (json.ok && json.datos) {
    json.datos.forEach((saga) => {
      const option = document.createElement("option");
      option.value = saga.id;
      option.textContent = saga.nombre;
      select.appendChild(option);
    });
  }
}

async function cargarSagasParaListado() {
  const select = document.querySelector("#lstSagasFiltro");
  if (!select) return null;

  const json = await gestor.listarSagas();
  select.innerHTML = '<option value="">-- Seleccione Saga --</option>';

  if (json.ok && json.datos.length > 0) {
    json.datos.forEach((saga, index) => {
      const option = document.createElement("option");
      option.value = saga.id;
      option.textContent = saga.nombre;
      select.appendChild(option);
      if (index === 0) select.value = saga.id;
    });
    return select.value;
  }

  return null;
}

document
  .querySelector("#mnuListadoPeliculasPorSaga")
  ?.addEventListener("click", async () => {
    mostrarFormulario("frmPeliculasPorSaga");

    const primerId = await cargarSagasParaListado();

    if (primerId) {
      await listarPeliculasPorSaga();
    } else {
      document.querySelector(
        "#listados"
      ).innerHTML = `<div class="alert alert-warning">No hay sagas disponibles.</div>`;
    }
  });

function mostrarToast(mensaje, clase) {
  const contenedor = document.querySelector("#contenedorToast");
  if (!contenedor) return;

  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-white ${clase} border-0`;
  toast.role = "alert";
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${mensaje}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;

  contenedor.appendChild(toast);
  const bsToast = new bootstrap.Toast(toast, { delay: 4000 });
  bsToast.show();
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}
