"use strict";

class Saga {
  #id;
  #nombre;
  #genero;
  #descripcion;

  constructor(id, nombre, genero, descripcion) {
    this.#id = id;
    this.#nombre = nombre;
    this.#genero = genero;
    this.#descripcion = descripcion;
  }

  get id() {
    return this.#id;
  }
  get nombre() {
    return this.#nombre;
  }
  get genero() {
    return this.#genero;
  }
  get descripcion() {
    return this.#descripcion;
  }

  set id(id) {
    this.#id = id;
  }
  set nombre(nombre) {
    this.#nombre = nombre;
  }
  set genero(genero) {
    this.#genero = genero;
  }
  set descripcion(descripcion) {
    this.#descripcion = descripcion;
  }

  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      genero: this.#genero,
      descripcion: this.#descripcion,
    };
  }
}

class Pelicula {
  #id;
  #nombre;
  #descripcion;
  #saga_id;

  constructor(id, nombre, descripcion, saga_id) {
    this.#id = id;
    this.#nombre = nombre;
    this.#descripcion = descripcion;
    this.#saga_id = saga_id;
  }

  get id() {
    return this.#id;
  }
  get nombre() {
    return this.#nombre;
  }
  get descripcion() {
    return this.#descripcion;
  }
  get saga_id() {
    return this.#saga_id;
  }

  set id(id) {
    this.#id = id;
  }
  set nombre(nombre) {
    this.#nombre = nombre;
  }
  set descripcion(descripcion) {
    this.#descripcion = descripcion;
  }
  set saga_id(saga_id) {
    this.#saga_id = saga_id;
  }

  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      descripcion: this.#descripcion,
      saga_id: this.#saga_id,
    };
  }
}

class GestorSagasPeliculas {
  // sagas

  async altaSaga(oSaga) {
    let datos = new FormData();
    datos.append("saga", JSON.stringify(oSaga));
    return await peticionPOST("alta_saga.php", datos);
  }

  async modificarSaga(oSaga) {
    let datos = new FormData();
    datos.append("id", oSaga.id);
    datos.append("nombre", oSaga.nombre);
    datos.append("genero", oSaga.genero);
    datos.append("descripcion", oSaga.descripcion);
    return await peticionPOST("modificar_saga.php", datos);
  }

  async buscarSaga(nombre) {
    let datos = new FormData();
    datos.append("nombre", nombre);
    return await peticionPOST("buscar_saga.php", datos);
  }

  async borrarSaga(nombre) {
    let datos = new FormData();
    datos.append("nombre", nombre);
    return await peticionPOST("borrar_saga.php", datos);
  }

  async listarSagas() {
    return await peticionGET("listar_sagas.php", new FormData());
  }

  async listarSagasPorGenero(genero) {
    let datos = new FormData();
    datos.append("genero", genero);
    return await peticionGET("listar_sagas_genero.php", datos);
  }

  // Peliculas

  async altaPelicula(oPelicula) {
    let datos = new FormData();
    datos.append("pelicula", JSON.stringify(oPelicula));
    return await peticionPOST("alta_pelicula.php", datos);
  }

  async modificarPelicula(oPelicula) {
    let datos = new FormData();
    datos.append("id", oPelicula.id);
    datos.append("nombre", oPelicula.nombre);
    datos.append("descripcion", oPelicula.descripcion);
    datos.append("saga_id", oPelicula.saga_id);
    return await peticionPOST("modificar_pelicula.php", datos);
  }

  async buscarPelicula(nombre) {
    let datos = new FormData();
    datos.append("nombre", nombre);
    return await peticionPOST("buscar_pelicula.php", datos);
  }

  async borrarPelicula(nombre) {
    let datos = new FormData();
    datos.append("nombre", nombre);
    return await peticionPOST("borrar_pelicula.php", datos);
  }

  async listarPeliculas() {
    return await peticionGET("listar_peliculas.php", new FormData());
  }

  async listarPeliculasPorSaga(saga_id) {
    const datos = new FormData();
    datos.append("id", saga_id);

    const respuesta = await peticionGET(
      "backend/listar_peliculas_saga.php",
      datos
    );
    return respuesta;
  }
}
