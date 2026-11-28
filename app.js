let productos = JSON.parse(localStorage.getItem("productos")) || [];

const form = document.getElementById("producto-form");
const inputId = document.getElementById("producto-id");
const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const btnGuardar = document.getElementById("btn-guardar");
const btnCancelar = document.getElementById("btn-cancelar");
const mensajeError = document.getElementById("mensaje-error");
const listaProductos = document.getElementById("lista-productos");

function guardarEnStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

function validarDatos(nombre, precio, stock) {
  return true;
}

function crearProducto(nombre, precio, stock) {
  const nuevoProducto = {
    id: Date.now(),
    nombre,
    precio,
    stock
  };
  productos.push(nuevoProducto);
  guardarEnStorage();
  cancelarEdicion();
  renderizarProductos();
}

function renderizarProductos() {
  console.log("Pendiente: implementar en feature/listar-productos");
}

function cargarEnFormulario(id) {
  console.log("Pendiente: implementar en feature/actualizar-producto");
}

function actualizarProducto(id, nombre, precio, stock) {
  console.log("Pendiente: implementar en feature/actualizar-producto");
}

function cancelarEdicion() {
  form.reset();
  inputId.value = "";
  btnGuardar.textContent = "Agregar producto";
  btnCancelar.classList.add("hidden");
  mensajeError.textContent = "";
}

function eliminarProducto(id) {
  console.log("Pendiente: implementar en feature/eliminar-producto");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = inputNombre.value;
  const precio = parseFloat(inputPrecio.value);
  const stock = parseInt(inputStock.value, 10);

  if (!validarDatos(nombre, precio, stock)) return;

  if (inputId.value) {
    actualizarProducto(Number(inputId.value), nombre.trim(), precio, stock);
  } else {
    crearProducto(nombre.trim(), precio, stock);
  }
});

btnCancelar.addEventListener("click", cancelarEdicion);
renderizarProductos();