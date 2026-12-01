
import { leerDatos, guardarDatos } from "../servicios/almacenamiento.js";


class GestionAsignaturas extends HTMLElement {
  connectedCallback() {
    this.codigoEditando = null;

    this.innerHTML = `
      <h1 class="titulo-pagina">Gestión de materias</h1>
      <p class="subtitulo">Crea las materias que van a presentar los estudiantes</p>

      <section class="tarjeta">
        <h2 id="tituloFormExamen">Nueva materia</h2>
        <br>
        <form id="formExamen" novalidate>
          <div class="formulario-grid">
            <div class="campo">
              <label for="codigo">Código</label>
              <input type="text" id="codigo" placeholder="MAT01">
            </div>
            <div class="campo">
              <label for="titulo">Título</label>
              <input type="text" id="titulo" placeholder="Matemáticas básicas">
            </div>
            <div class="campo campo--completo">
              <label for="descripcion">Descripción</label>
              <textarea id="descripcion" rows="3" placeholder="¿De qué trata el examen?"></textarea>
            </div>
          </div>

          <p class="mensaje-error" id="errorMateria"></p>
          <p class="mensaje-exito" id="exitoMateria"></p>

          <div class="botones-formulario">
            <button type="submit" class="boton" id="botonGuardarMateria">Guardar Materia</button>
            <button type="button" class="boton boton--secundario" id="botonCancelarMateria">Cancelar</button>
          </div>
        </form>
      </section>

      <section class="tarjeta">
        <h2>Materias registradas</h2>
        <br>
        <div class="tabla-contenedor">
          <table class="tabla">
            <tbody id="cuerpoTablaMateria"></tbody>
          </table>
        </div>
      </section>
    `;
  }
}

customElements.define("gestion-asignaturas", GestionAsignaturas);



